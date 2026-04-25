'use client';

import React from 'react';
import { Trophy, CheckCircle2, Clock, BookOpen, Star } from 'lucide-react';

interface Milestone {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  tasks: string[];
  resources: { name: string, url: string }[];
  isCompleted: boolean;
}

interface RoadmapExportProps {
  role: string;
  milestones: Milestone[];
}

export default function RoadmapExport({ role, milestones }: RoadmapExportProps) {
  return (
    <div id="roadmap-pdf-template" style={{ backgroundColor: '#ffffff', color: '#000000', fontFamily: 'sans-serif', width: '800px', padding: '48px', position: 'absolute', left: '-9999px', top: '0' }}>
      <div style={{ borderBottom: '4px solid #000000', paddingBottom: '32px', marginBottom: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '36px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '-0.05em', marginBottom: '8px' }}>Career Blueprint</h1>
          <p style={{ fontSize: '20px', fontWeight: '700', color: '#4b5563' }}>{role} Path</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#9ca3af' }}>Powered by UnFold AI</p>
          <p style={{ fontSize: '10px', color: '#9ca3af' }}>{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        {milestones.map((milestone, idx) => (
          <div key={milestone.id} style={{ position: 'relative', paddingLeft: '48px', borderLeft: '2px solid #e5e7eb' }}>
            <div style={{ position: 'absolute', left: '-11px', top: '0', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#ffffff', border: '4px solid #000000' }} />
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '4px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: '900' }}>{idx + 1}. {milestone.title}</h3>
                <span style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', padding: '4px 8px', backgroundColor: '#f3f4f6', borderRadius: '4px' }}>{milestone.duration}</span>
              </div>
              <p style={{ color: '#4b5563', lineHeight: '1.6' }}>{milestone.description}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginTop: '24px', backgroundColor: '#f9fafb', padding: '24px', borderRadius: '16px' }}>
              <div>
                <h4 style={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9ca3af', marginBottom: '12px' }}>Target Tasks</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {milestone.tasks.map((task, i) => (
                    <li key={i} style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#000000' }} />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9ca3af', marginBottom: '12px' }}>Recommended Resources</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {milestone.resources.map((res, i) => (
                    <li key={i} style={{ fontSize: '14px', fontWeight: '700', textDecoration: 'underline' }}>
                      {res.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '80px', paddingTop: '48px', borderTop: '2px solid #f3f4f6', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
         <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
            <Trophy size={32} />
         </div>
         <h2 style={{ fontSize: '24px', fontWeight: '900', marginBottom: '8px' }}>The UnFold Completionist</h2>
         <p style={{ color: '#6b7280', maxWidth: '400px', margin: '0 auto' }}>
            This blueprint represents a professional-grade learning path curated specifically for your profile. 
            Keep building, keep unfolding.
         </p>
      </div>
    </div>
  );
}
