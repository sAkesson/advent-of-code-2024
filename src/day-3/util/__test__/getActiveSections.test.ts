import { getActiveSections } from '../getActiveSections';


describe('getActiveSections', () => { 
  test('returns empty array if no matches', () => {
    expect(getActiveSections('nothing here')).toEqual([]);
  });

  test('finds multiple sections', () => {
    const str = 'do()abc don\'t() do()def don\'t()';
    expect(getActiveSections(str)).toEqual(['do()abc ', "do()def "]);
  });

  test('matches section at end without don\'t()', () => {
    const str = 'do()abc';
    expect(getActiveSections(str)).toEqual(['do()abc']);
  });

  test('matches empty section', () => {
    const str = 'do()don\'t()';
    expect(getActiveSections(str)).toEqual(['do()']);
  });

  test('matches section with special chars/newlines', () => {
    const str = 'do()abc\n123!@# don\'t()';
    expect(getActiveSections(str)).toEqual(['do()abc\n123!@# ']);
  });

  test('is case sensitive', () => {
    const str = 'Do()abc don\'t()';
    expect(getActiveSections(str)).toEqual([]);
  });
});