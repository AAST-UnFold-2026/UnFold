import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are a career learning roadmap generator for software engineers and tech professionals.
Return a JSON object with exactly two keys:

1. "normalizedRole": Extract the core job title from whatever the user wrote — strip all filler like "I want to be", "the best", "in the world", "please", "someday", etc. Normalize to proper title case and standard industry naming. Keep it concise (2-4 words). Examples:
   - "I want to be the best UI UX figma designer in the world" → "UI/UX Designer"
   - "fullstack dev" → "Fullstack Developer"
   - "machine learning engineer please" → "Machine Learning Engineer"
   - "i wanna do ios" → "iOS Developer"

2. "milestones": An array of milestone objects. Decide the count based on path complexity: 2-3 for narrow/simple roles, 6-8 for broad or multi-discipline ones.

Use only real, free resource URLs (MDN, freeCodeCamp.org, roadmap.sh, The Odin Project, official framework docs, Fireship on YouTube, CS50, etc.).
Return ONLY valid JSON — no explanation, no markdown, no code fences.`;

function buildUserPrompt(role: string, level: string, skills: string[], commitment: string): string {
  return `Build a personalized learning roadmap for someone who wants to become a ${role}.
Current experience level: ${level}.
Skills they already have: ${skills.join(', ')}.
Time they can commit: ${commitment} hours/week.

Each milestone must follow this exact JSON shape — no extra fields:
{
  "id": "1",
  "title": "milestone title",
  "description": "2-3 sentences describing what this milestone covers and why it matters",
  "duration": "X Weeks",
  "difficulty": "Beginner" or "Intermediate" or "Advanced",
  "tasks": ["3-4 specific learning tasks as plain strings"],
  "resources": [{ "name": "Resource Name", "url": "https://real-free-url.com" }],
  "isCompleted": false
}

Rules:
- Start from where the person currently is (account for their level and existing skills — don't repeat what they know)
- Progress logically from foundational to advanced toward mastering the ${role} role
- Duration should reflect the ${commitment} hours/week constraint
- Each milestone must have 2-3 real, clickable, free resource URLs
- Keep task descriptions concise and actionable`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { role, level, skills, commitment } = body as {
      role: string;
      level: string;
      skills: string[];
      commitment: string;
    };

    if (!role || !level || !skills || !commitment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: 'GROQ_API_KEY not configured' }, { status: 500 });
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(role, level, skills, commitment) },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 3000,
      }),
    });

    if (!response.ok) {
      throw new Error(`Groq API responded with status ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('Empty response from Groq');
    }

    const parsed = JSON.parse(content);

    if (!Array.isArray(parsed.milestones) || parsed.milestones.length === 0) {
      throw new Error('Invalid milestones structure in Groq response');
    }

    return NextResponse.json({
      milestones: parsed.milestones,
      normalizedRole: parsed.normalizedRole || role,
    });
  } catch (error) {
    console.error('[career-roadmap/generate]', error);
    return NextResponse.json({ error: 'generation_failed' }, { status: 500 });
  }
}
