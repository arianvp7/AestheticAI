import { isValidAnswer, isValidResearchResult, ratingLabel, ratingDescription, VALID_RATINGS } from '@/lib/validation';
import { MOCK_RESEARCH_RESULT, generateMockResult } from '@/lib/mockData';

describe('research result validation', () => {
  it('accepts the bundled mock result (the data the UI renders)', () => {
    expect(isValidResearchResult(MOCK_RESEARCH_RESULT)).toBe(true);
  });

  it('accepts generated mock results for any question and keeps the question text', () => {
    const r = generateMockResult('How do I reduce puffiness?');
    expect(isValidResearchResult(r)).toBe(true);
    expect(r.answer.question).toBe('How do I reduce puffiness?');
  });

  it('returns the curated dark-circles result for matching questions', () => {
    expect(generateMockResult('Why do I have DARK CIRCLES?')).toBe(MOCK_RESEARCH_RESULT);
  });

  it('rejects malformed answers so the UI never renders garbage', () => {
    expect(isValidAnswer(null)).toBe(false);
    expect(isValidAnswer({ ...MOCK_RESEARCH_RESULT.answer, question: '' })).toBe(false);
    expect(isValidAnswer({ ...MOCK_RESEARCH_RESULT.answer, related_questions: [1, 2] })).toBe(false);
    expect(isValidResearchResult({ ...MOCK_RESEARCH_RESULT, sources: 'none' })).toBe(false);
  });
});

describe('evidence ratings', () => {
  it('has a label and a description for every rating', () => {
    for (const r of VALID_RATINGS) {
      expect(ratingLabel(r)).toMatch(/^[A-Z]/);
      expect(ratingDescription(r).length).toBeGreaterThan(20);
    }
  });
});
