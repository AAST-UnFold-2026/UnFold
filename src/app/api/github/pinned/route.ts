import { NextRequest, NextResponse } from "next/server";

type GitHubProject = {
  name: string;
  description: string;
  repoUrl: string;
  deploymentUrl: string;
  topTechnology: string;
};

type GitHubPinnedDebug = {
  ok: boolean;
  step: "input" | "profile-fetch" | "parse-pinned" | "repo-fetch" | "done";
  message: string;
  username?: string;
  hasToken: boolean;
  profileStatus?: number;
  pinnedCount?: number;
  projectsCount?: number;
  rateLimited?: boolean;
};

type PackageJsonShape = {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  homepage?: string;
};

const HAS_GITHUB_TOKEN = Boolean(process.env.GITHUB_TOKEN);

const githubApiHeaders: Record<string, string> = {
  Accept: "application/vnd.github+json",
  "User-Agent": "UnFold-ATS-Resume",
};

const githubProfileHeaders: Record<string, string> = {
  Accept: "text/html,application/xhtml+xml",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
};

if (process.env.GITHUB_TOKEN) {
  githubApiHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

const GITHUB_FETCH_CACHE_OPTIONS = HAS_GITHUB_TOKEN
  ? ({ cache: "no-store" } as const)
  : ({ next: { revalidate: 900 } } as const);

function normalizeDeploymentUrl(input: string | null | undefined): string {
  if (!input) return "";
  const trimmed = input.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function hasAny(keys: Set<string>, candidates: string[]): boolean {
  return candidates.some((candidate) => keys.has(candidate));
}

function mapTechnologiesFromDependencies(pkg: PackageJsonShape | null): string[] {
  if (!pkg) return [];

  const allKeys = new Set<string>([
    ...Object.keys(pkg.dependencies ?? {}).map((k) => k.toLowerCase()),
    ...Object.keys(pkg.devDependencies ?? {}).map((k) => k.toLowerCase()),
  ]);

  const tech: string[] = [];

  if (hasAny(allKeys, ["next"])) tech.push("Next.js");
  if (hasAny(allKeys, ["react", "react-dom"])) tech.push("React");
  if (hasAny(allKeys, ["typescript", "ts-node"])) tech.push("TypeScript");
  if (hasAny(allKeys, ["tailwindcss"])) tech.push("Tailwind CSS");

  if (hasAny(allKeys, ["express"])) tech.push("Express");
  if (hasAny(allKeys, ["fastify"])) tech.push("Fastify");
  if (hasAny(allKeys, ["@nestjs/core", "@nestjs/common"])) tech.push("NestJS");

  if (hasAny(allKeys, ["mongoose"])) tech.push("Mongoose");
  if (hasAny(allKeys, ["mongodb", "mongodb-memory-server"])) tech.push("MongoDB");

  const hasSql = hasAny(allKeys, [
    "pg",
    "postgres",
    "mysql",
    "mysql2",
    "sqlite3",
    "better-sqlite3",
    "mssql",
    "sequelize",
    "typeorm",
    "prisma",
    "drizzle-orm",
    "knex",
  ]);
  if (hasSql) tech.push("SQL");

  if (hasAny(allKeys, ["pg", "postgres"])) tech.push("PostgreSQL");
  if (hasAny(allKeys, ["mysql", "mysql2"])) tech.push("MySQL");
  if (hasAny(allKeys, ["sqlite3", "better-sqlite3"])) tech.push("SQLite");
  if (hasAny(allKeys, ["mssql"])) tech.push("SQL Server");

  if (hasAny(allKeys, ["prisma"])) tech.push("Prisma");
  if (hasAny(allKeys, ["sequelize"])) tech.push("Sequelize");
  if (hasAny(allKeys, ["typeorm"])) tech.push("TypeORM");
  if (hasAny(allKeys, ["drizzle-orm"])) tech.push("Drizzle ORM");

  if (hasAny(allKeys, ["jsonwebtoken", "jose", "passport-jwt"])) tech.push("JWT");

  if (hasAny(allKeys, ["redis", "ioredis"])) tech.push("Redis");
  if (hasAny(allKeys, ["graphql", "apollo-server", "@apollo/server"])) tech.push("GraphQL");

  return tech;
}

function mapTechnologiesFromTopics(topics: string[] | null | undefined): string[] {
  if (!Array.isArray(topics) || topics.length === 0) return [];

  const normalized = topics.map((t) => t.toLowerCase());
  const tech: string[] = [];

  if (normalized.some((t) => t.includes("next"))) tech.push("Next.js");
  if (normalized.some((t) => t.includes("react"))) tech.push("React");
  if (normalized.some((t) => t.includes("node"))) tech.push("Node.js");
  if (normalized.some((t) => t.includes("express"))) tech.push("Express");
  if (normalized.some((t) => t.includes("nestjs") || t.includes("nest"))) tech.push("NestJS");
  if (normalized.some((t) => t.includes("typescript"))) tech.push("TypeScript");
  if (normalized.some((t) => t.includes("tailwind"))) tech.push("Tailwind CSS");
  if (normalized.some((t) => t.includes("mongodb") || t.includes("mongoose"))) {
    tech.push("MongoDB");
    tech.push("Mongoose");
  }
  if (normalized.some((t) => t.includes("jwt"))) tech.push("JWT");
  if (normalized.some((t) => t.includes("mysql") || t.includes("postgres") || t.includes("postgresql") || t.includes("sql"))) tech.push("SQL");
  if (normalized.some((t) => t.includes("prisma"))) tech.push("Prisma");

  return tech;
}

function inferTechnologiesFromText(input: string): string[] {
  const text = input.toLowerCase();
  const tech: string[] = [];

  if (text.includes("next")) tech.push("Next.js");
  if (text.includes("react")) tech.push("React");
  if (text.includes("node")) tech.push("Node.js");
  if (text.includes("express")) tech.push("Express");
  if (text.includes("nestjs") || text.includes("nest js")) tech.push("NestJS");
  if (text.includes("typescript")) tech.push("TypeScript");
  if (text.includes("tailwind")) tech.push("Tailwind CSS");
  if (text.includes("mongodb")) tech.push("MongoDB");
  if (text.includes("mongoose")) tech.push("Mongoose");
  if (text.includes("jwt") || text.includes("jsonwebtoken")) tech.push("JWT");
  if (text.includes("sql")) tech.push("SQL");
  if (text.includes("mysql")) tech.push("MySQL");
  if (text.includes("postgres") || text.includes("postgresql")) tech.push("PostgreSQL");
  if (text.includes("prisma")) tech.push("Prisma");
  if (text.includes("redux")) tech.push("Redux");
  if (text.includes("next-auth") || text.includes("nextauth")) tech.push("NextAuth");
  if (text.includes("socket.io") || text.includes("socketio")) tech.push("Socket.IO");
  if (text.includes("firebase")) tech.push("Firebase");
  if (text.includes("supabase")) tech.push("Supabase");
  if (text.includes("docker")) tech.push("Docker");

  return tech;
}

async function fetchRepoPackageJson(owner: string, repo: string): Promise<PackageJsonShape | null> {
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/package.json`, {
    headers: githubApiHeaders,
    ...GITHUB_FETCH_CACHE_OPTIONS,
  });

  if (!response.ok) return null;

  const payload = await response.json();
  const content = payload?.content;
  const encoding = payload?.encoding;

  if (!content || encoding !== "base64") return null;

  try {
    const raw = Buffer.from(content, "base64").toString("utf8");
    return JSON.parse(raw) as PackageJsonShape;
  } catch {
    return null;
  }
}

async function fetchRepoLanguages(owner: string, repo: string): Promise<string[]> {
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/languages`, {
    headers: githubApiHeaders,
    ...GITHUB_FETCH_CACHE_OPTIONS,
  });

  if (!response.ok) return [];

  const data = await response.json();
  return Object.entries(data as Record<string, number>)
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name);
}

function mergeTechnologies(primaryLanguage: string, detectedTech: string[], repoLanguages: string[]): string {
  const ordered = [...detectedTech, ...repoLanguages, primaryLanguage]
    .map((item) => item.trim())
    .filter(Boolean);

  const unique: string[] = [];
  const seen = new Set<string>();

  for (const tech of ordered) {
    const key = tech.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(tech);
  }

  return unique.slice(0, 8).join(", ");
}

function buildFallbackProject(owner: string, repo: string): GitHubProject {
  const repoNameText = repo.replace(/[-_]+/g, " ");
  const inferred = inferTechnologiesFromText(repoNameText);
  const topTechnology = mergeTechnologies("", inferred, []);

  return {
    name: repo,
    description: "Pinned repository imported in fallback mode (GitHub API rate limit).",
    repoUrl: `https://github.com/${owner}/${repo}`,
    deploymentUrl: "",
    topTechnology: topTechnology || "JavaScript",
  };
}

async function fetchRawPackageJson(owner: string, repo: string): Promise<PackageJsonShape | null> {
  const branches = ["main", "master"];

  for (const branch of branches) {
    try {
      const response = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/package.json`, {
        ...GITHUB_FETCH_CACHE_OPTIONS,
      });
      if (!response.ok) continue;
      const text = await response.text();
      return JSON.parse(text) as PackageJsonShape;
    } catch {
      // try next branch
    }
  }

  return null;
}

async function fetchRawReadme(owner: string, repo: string): Promise<string> {
  const branches = ["main", "master"];
  const readmeNames = ["README.md", "readme.md", "Readme.md"];

  for (const branch of branches) {
    for (const readmeName of readmeNames) {
      try {
        const response = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${readmeName}`, {
          ...GITHUB_FETCH_CACHE_OPTIONS,
        });
        if (!response.ok) continue;
        return await response.text();
      } catch {
        // try next readme/branch
      }
    }
  }

  return "";
}

async function fetchRepoHtmlSignals(owner: string, repo: string): Promise<{ deploymentUrl: string; topics: string[]; primaryLanguage: string }> {
  try {
    const response = await fetch(`https://github.com/${owner}/${repo}`, {
      headers: githubProfileHeaders,
      ...GITHUB_FETCH_CACHE_OPTIONS,
    });

    if (!response.ok) {
      return { deploymentUrl: "", topics: [], primaryLanguage: "" };
    }

    const html = await response.text();

    const deploymentPattern = /(https?:\/\/[^"'\s<]*(?:vercel\.app|netlify\.app|onrender\.com|herokuapp\.com|fly\.dev|railway\.app|azurewebsites\.net|pages\.dev|github\.io)[^"'\s<]*)/gi;
    const deploymentUrl = html.match(deploymentPattern)?.[0] ?? "";

    const topicMatches = [...html.matchAll(/\/topics\/([a-z0-9-]+)/gi)].map((m) => m[1]);
    const topics = Array.from(new Set(topicMatches)).slice(0, 12);

    const languageMatch = html.match(/\"programmingLanguage\"\s*:\s*\"([^\"]+)\"/i);
    const primaryLanguage = languageMatch?.[1]?.trim() ?? "";

    return { deploymentUrl, topics, primaryLanguage };
  } catch {
    return { deploymentUrl: "", topics: [], primaryLanguage: "" };
  }
}

function extractDeploymentUrlFromText(input: string): string {
  if (!input) return "";

  const providerPattern = /(https?:\/\/[^\s)\]"']*(?:vercel\.app|netlify\.app|onrender\.com|herokuapp\.com|fly\.dev|railway\.app|azurewebsites\.net|pages\.dev|github\.io)[^\s)\]"']*)/i;
  const providerMatch = input.match(providerPattern);
  if (providerMatch?.[1]) return providerMatch[1].trim();

  const liveLine = input
    .split(/\r?\n/)
    .find((line) => /live|demo|deployment|website|preview/i.test(line) && /https?:\/\//i.test(line));

  if (liveLine) {
    const urlMatch = liveLine.match(/https?:\/\/[^\s)\]"']+/i);
    if (urlMatch?.[0]) return urlMatch[0].trim();
  }

  return "";
}

async function buildFallbackProjectWithRaw(owner: string, repo: string): Promise<GitHubProject> {
  const basic = buildFallbackProject(owner, repo);
  const [rawPkg, readmeText, htmlSignals] = await Promise.all([
    fetchRawPackageJson(owner, repo),
    fetchRawReadme(owner, repo),
    fetchRepoHtmlSignals(owner, repo),
  ]);

  const depTech = mapTechnologiesFromDependencies(rawPkg);
  const nameTech = inferTechnologiesFromText(repo.replace(/[-_]+/g, " "));
  const readmeTech = inferTechnologiesFromText(readmeText);
  const topicTech = mapTechnologiesFromTopics(htmlSignals.topics);
  const merged = mergeTechnologies(htmlSignals.primaryLanguage, [...depTech, ...topicTech, ...readmeTech, ...nameTech], []);

  const deploymentFromPkg = normalizeDeploymentUrl(rawPkg?.homepage);
  const deploymentFromReadme = extractDeploymentUrlFromText(readmeText);
  const deploymentFromHtml = normalizeDeploymentUrl(htmlSignals.deploymentUrl);
  const deploymentUrl = deploymentFromPkg || deploymentFromReadme || deploymentFromHtml;

  return {
    ...basic,
    deploymentUrl,
    topTechnology: merged || basic.topTechnology,
    description: (rawPkg || readmeText)
      ? "Pinned repository imported in fallback mode with stack inferred from package.json and README."
      : basic.description,
  };
}

function extractPinnedRepoNames(html: string, username: string): string[] {
  const sectionMatch = html.match(/Pinned[\s\S]*?<\/ol>/i);
  const candidateHtml = sectionMatch?.[0] ?? html;

  const regex = new RegExp(`href=\"\\/${username}\\/([^\"\\/#?]+)`, "gi");
  const names = new Set<string>();

  for (const match of candidateHtml.matchAll(regex)) {
    const repoName = match[1]?.trim();
    if (!repoName) continue;
    if (["followers", "following", "stars", "repositories", "projects", username.toLowerCase()].includes(repoName.toLowerCase())) continue;
    names.add(repoName);
  }

  const maxRepos = 6;
  return Array.from(names).slice(0, maxRepos);
}

async function fetchRepo(owner: string, repo: string): Promise<GitHubProject | null> {
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: githubApiHeaders,
    ...GITHUB_FETCH_CACHE_OPTIONS,
  });

  if (!response.ok) {
    // Fallback for unauthenticated rate limits so ATS still gets pinned repos.
    if (!HAS_GITHUB_TOKEN && (response.status === 403 || response.status === 429)) {
      return buildFallbackProjectWithRaw(owner, repo);
    }
    return null;
  }

  const data = await response.json();
  const textTech = inferTechnologiesFromText(`${data?.name ?? ""} ${data?.description ?? ""}`);
  const topicTech = mapTechnologiesFromTopics((data?.topics as string[] | undefined) ?? []);

  let detectedTech = [...topicTech, ...textTech];
  let repoLanguages: string[] = [];

  if (HAS_GITHUB_TOKEN) {
    const [pkg, languages] = await Promise.all([
      fetchRepoPackageJson(owner, repo),
      fetchRepoLanguages(owner, repo),
    ]);
    detectedTech = [...mapTechnologiesFromDependencies(pkg), ...detectedTech];
    repoLanguages = languages;
  }

  const topTechnology = mergeTechnologies(data?.language ?? "", detectedTech, repoLanguages);

  return {
    name: data?.name ?? repo,
    description: data?.description ?? "",
    repoUrl: data?.html_url ?? `https://github.com/${owner}/${repo}`,
    deploymentUrl: normalizeDeploymentUrl(data?.homepage),
    topTechnology,
  };
}

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get("username")?.trim();
  const forceFresh = req.nextUrl.searchParams.get("fresh") === "1";
  if (!username) {
    const debug: GitHubPinnedDebug = {
      ok: false,
      step: "input",
      message: "Missing username query parameter",
      hasToken: HAS_GITHUB_TOKEN,
    };
    return NextResponse.json({ projects: [], debug }, { status: 200 });
  }

  try {
    const profileResponse = await fetch(`https://github.com/${encodeURIComponent(username)}`, {
      headers: githubProfileHeaders,
      ...(forceFresh ? ({ cache: "no-store" } as const) : GITHUB_FETCH_CACHE_OPTIONS),
    });

    if (!profileResponse.ok) {
      const debug: GitHubPinnedDebug = {
        ok: false,
        step: "profile-fetch",
        message: `GitHub profile fetch failed with status ${profileResponse.status}`,
        username,
        hasToken: HAS_GITHUB_TOKEN,
        profileStatus: profileResponse.status,
        rateLimited: profileResponse.status === 403,
      };
      return NextResponse.json({ projects: [], debug }, { status: 200 });
    }

    const html = await profileResponse.text();
    const repoNames = extractPinnedRepoNames(html, username);

    if (repoNames.length === 0) {
      const debug: GitHubPinnedDebug = {
        ok: false,
        step: "parse-pinned",
        message: "No pinned repositories found on profile",
        username,
        hasToken: HAS_GITHUB_TOKEN,
        profileStatus: profileResponse.status,
        pinnedCount: 0,
      };
      return NextResponse.json({ projects: [], debug }, { status: 200 });
    }

    const repos = await Promise.all(repoNames.map((repo) => fetchRepo(username, repo)));
    const projects = repos.filter((repo): repo is GitHubProject => Boolean(repo));
    const usedFallback = !HAS_GITHUB_TOKEN && projects.some((p) => p.description.includes("fallback mode"));

    const debug: GitHubPinnedDebug = {
      ok: projects.length > 0,
      step: projects.length > 0 ? "done" : "repo-fetch",
      message: projects.length > 0
        ? usedFallback
          ? "Projects fetched using fallback mode due to GitHub API rate limiting"
          : "Projects fetched successfully"
        : "Pinned repos found but GitHub repo API returned no usable projects",
      username,
      hasToken: HAS_GITHUB_TOKEN,
      profileStatus: profileResponse.status,
      pinnedCount: repoNames.length,
      projectsCount: projects.length,
      rateLimited: usedFallback || (projects.length === 0 && !HAS_GITHUB_TOKEN),
    };

    return NextResponse.json({ projects, debug }, { status: 200 });
  } catch {
    const debug: GitHubPinnedDebug = {
      ok: false,
      step: "repo-fetch",
      message: "Unexpected server error while fetching pinned repositories",
      username,
      hasToken: HAS_GITHUB_TOKEN,
    };
    return NextResponse.json({ projects: [], debug }, { status: 200 });
  }
}
