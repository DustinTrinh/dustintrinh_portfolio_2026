// The running order, in seconds. Everything on screen is worked out from one clock, so the film loops cleanly.
export const LOOP = 31
export const STEPS = [
  { name: 'Ideation' },
  { name: 'Information Gathering' },
  {
    name: 'AI Agent Orchestration',
    parts: ['Validate', 'Plan', 'Evaluate', 'Improve'],
  },
  { name: 'Executing' },
  { name: 'Final product' },
]
export const BEATS = [
  { at: 0, step: 0, code: 'idea = brainstorm()' },
  { at: 2.9, step: 1, code: 'data = gather(idea, sources=6)' },
  { at: 8.6, step: 2, part: 0, code: 'data = validator.check(data)' },
  { at: 11, step: 2, part: 1, code: 'draft = planner.build(idea, data)' },
  { at: 13.5, step: 2, part: 2, code: 'score = evaluator.score(draft)' },
  { at: 14.9, step: 2, part: 3, code: 'final = improver.refine(draft)' },
  { at: 18, step: 3, code: 'app = build(final).test()' },
  { at: 22.8, step: 4, code: 'ship(app, version="1.0")' },
]
export const END = 28
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const lerp = (a, b, k) => a + (b - a) * k
export const ease = (k) => {
  k = clamp(k)
  return k * k * k * (k * (k * 6 - 15) + 10)
}
export const seg = (s, a, b) => ease((s - a) / (b - a))
export const lin = (s, a, b) => clamp((s - a) / (b - a))
export const back = (k) => {
  k = clamp(k)
  const c = 1.9
  return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2
}
