import { getAllMulCalcsFromInput } from '../getAllMulCalcsFromInput';

describe('getAllMulCalcsFromInput', () => { 
  test('should find subject in simple formats', () => {
    const input = `mul(2,3)add(1,2)mul(4,5)sub(6,1)`;
    expect(getAllMulCalcsFromInput(input)).toStrictEqual(['mul(2,3)', 'mul(4,5)']);
  });

  test('should ignore operations when they incude spaces', () => {
    const input = `mul(2,3)add(1,2)mul(4 ,5)sub(6,1)`;
    expect(getAllMulCalcsFromInput(input)).toStrictEqual(['mul(2,3)']);
  });

  test('should ignore operations when they incude other characters', () => {
    const input = `mul(2,3)add(1,2)mul(4-,5)sub(6,1)`;
    expect(getAllMulCalcsFromInput(input)).toStrictEqual(['mul(2,3)']);
  });

  test('should ignore operations when they use [] instead of ()', () => {
    const input = `mul(2,3)add(1,2)mul[4,5]sub(6,1)`;
    expect(getAllMulCalcsFromInput(input)).toStrictEqual(['mul(2,3)']);
  });
});