import { columnsFor, layoutFor } from '../src/hooks/useLayout';
import { filterResources, learningResources } from '../src/data/learning';
it('reflows narrow, unfolded and large-text windows without overflowing', () => {
  expect(layoutFor(320, 568).compact).toBe(true);
  expect(layoutFor(1200, 900).sidebar).toBe(true);
  expect(layoutFor(600, 900).sidebar).toBe(false);
  for (const width of [280, 327, 600, 760, 1000]) {
    for (const fontScale of [1, 1.5, 2]) {
      const count = columnsFor(width, 300, fontScale);
      const item = (width - (count - 1) * 16) / count;
      expect(count).toBeGreaterThanOrEqual(1);
      expect(item).toBeGreaterThan(0);
      expect(item * count + (count - 1) * 16).toBeLessThanOrEqual(width + 0.01);
    }
  }
  expect(columnsFor(700, 300, 2)).toBe(1);
});
it('combines resource search, media filters and saved-only selection', () => {
  expect(
    filterResources('  SCORE  ', 'Article', false, []).map(r => r.id),
  ).toContain('scoring');
  expect(
    filterResources('', 'Video', false, []).every(r => r.kind === 'Video'),
  ).toBe(true);
  expect(filterResources('', 'All', true, ['approach']).map(r => r.id)).toEqual(
    ['approach'],
  );
  expect(filterResources('', 'All', true, [])).toEqual([]);
  expect(learningResources.every(r => r.url.startsWith('https://'))).toBe(true);
});

it('moves navigation to a rail on short landscape windows and back in portrait', () => {
  for (const [width, height] of [
    [667, 375],
    [852, 393],
    [844, 390],
    [951, 669],
  ]) {
    expect(layoutFor(width, height).sidebar).toBe(true);
    expect(layoutFor(height, width).sidebar).toBe(false);
  }
  expect(layoutFor(600, 600).sidebar).toBe(false);
});
