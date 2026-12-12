import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addHistoryItem, getHistory, deleteHistoryItem, clearHistory,
  saveAnswer, getSavedAnswers, unsaveAnswer, isAnswerSaved,
  saveThread, isThreadSaved, unsaveThread, persistResearchToHistory,
} from '@/lib/storage';
import { MOCK_RESEARCH_RESULT } from '@/lib/mockData';
import type { SearchHistoryItem, SavedAnswerItem, SavedThreadItem } from '@/lib/types';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const hist = (id: string, query: string): SearchHistoryItem =>
  ({ id, query, normalized_topic: 't', created_at: '2026-01-01T00:00:00Z', answer: MOCK_RESEARCH_RESULT.answer }) as SearchHistoryItem;

beforeEach(async () => { await AsyncStorage.clear(); });

describe('search history (local, AsyncStorage)', () => {
  it('adds newest first and replaces an older entry with the same query', async () => {
    await addHistoryItem(hist('1', 'acne'));
    await addHistoryItem(hist('2', 'hair'));
    await addHistoryItem(hist('3', 'acne'));
    expect((await getHistory()).map((h) => h.id)).toEqual(['3', '2']);
  });

  it('keeps at most 100 entries', async () => {
    for (let i = 0; i < 105; i++) await addHistoryItem(hist(String(i), `q${i}`));
    const list = await getHistory();
    expect(list).toHaveLength(100);
    expect(list[0].id).toBe('104');
  });

  it('deletes one entry and clears all', async () => {
    await addHistoryItem(hist('1', 'a'));
    await addHistoryItem(hist('2', 'b'));
    await deleteHistoryItem('1');
    expect((await getHistory()).map((h) => h.id)).toEqual(['2']);
    await clearHistory();
    expect(await getHistory()).toEqual([]);
  });

  it('persists a research result as a history item', async () => {
    const item = await persistResearchToHistory(MOCK_RESEARCH_RESULT);
    expect(item.id).toBe(MOCK_RESEARCH_RESULT.researchId);
    expect((await getHistory())[0].query).toBe(MOCK_RESEARCH_RESULT.answer.question);
  });
});

describe('saved answers and threads', () => {
  it('does not save the same answer twice and can unsave it', async () => {
    const a = { answer_id: 'x', question: 'q' } as unknown as SavedAnswerItem;
    await saveAnswer(a);
    await saveAnswer(a);
    expect(await getSavedAnswers()).toHaveLength(1);
    expect(await isAnswerSaved('x')).toBe(true);
    await unsaveAnswer('x');
    expect(await isAnswerSaved('x')).toBe(false);
  });

  it('dedupes saved threads by URL', async () => {
    const t = { url: 'https://example.org/t/1', title: 't' } as unknown as SavedThreadItem;
    await saveThread(t);
    await saveThread(t);
    expect(await isThreadSaved(t.url)).toBe(true);
    await unsaveThread(t.url);
    expect(await isThreadSaved(t.url)).toBe(false);
  });
});
