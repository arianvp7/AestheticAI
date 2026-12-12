import { lightColors, darkColors, lightTheme, darkTheme } from '@/lib/theme';
import { APP_CONFIG } from '@/constants/config';

describe('theme', () => {
  it('defines the same color tokens in light and dark mode', () => {
    expect(Object.keys(darkColors).sort()).toEqual(Object.keys(lightColors).sort());
  });
  it('builds distinct light and dark themes', () => {
    expect(lightTheme).not.toEqual(darkTheme);
  });
});

describe('config', () => {
  it('documents that the prototype runs on mock data', () => {
    expect(APP_CONFIG.useMockData).toBe(true);
  });
});
