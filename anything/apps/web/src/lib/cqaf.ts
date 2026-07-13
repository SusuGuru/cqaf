import { useMutation } from '@tanstack/react-query';

export interface Session {
  id: string;
  mode: 'control' | 'cqaf';
}

export const useTrackEvent = () => {
  return useMutation({
    mutationFn: async (event: {
      sessionId: string;
      type: string;
      timestamp?: number;
      metadata?: Record<string, unknown>;
    }) => {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...event,
          timestamp: Date.now(), // Always authoritative — overwrites any placeholder
        }),
      });
      if (!res.ok) throw new Error('Failed to track event');
      return res.json();
    },
  });
};

const INTERVENTIONS = [
  // Cognitive load management
  'Pause for a moment — can you summarise what you just read in your own words?',
  'Working memory check: what are the two or three key ideas from this module?',
  'Your attention may be drifting. Try re-reading the last paragraph actively.',
  // Retrieval practice prompts
  'Before moving on, think of one real-world example that connects to this concept.',
  'Retrieval practice: without looking, what does CQAF stand for and what does it do?',
  'Quick recall: what happens to learning when cognitive load exceeds working memory capacity?',
  // Re-engagement
  "You're doing great — keep focused, you're almost through this module.",
  "Deep focus mode: try to engage with the next sentence as if you'll teach it to someone else.",
  'Attention reset: take one slow breath, then re-read the highlighted section.',
];

export const getAttentionIntervention = () => ({
  message: INTERVENTIONS[Math.floor(Math.random() * INTERVENTIONS.length)],
});
