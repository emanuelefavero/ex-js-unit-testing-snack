import { getInitials, createSlug, average } from './main';

// SNACK 1
describe('getInitials', () => {
  test('restituisce le iniziali di un nome completo', () => {
    expect(getInitials('Emanuele Favero')).toBe('EF');
  });
});

// SNACK 2
describe('createSlug', () => {
  test('restituisce una stringa in lowercase', () => {
    expect(createSlug('Ciao')).toBe('ciao');
  });
});

// SNACK 3
describe('average', () => {
  test('calcola la media aritmetica di un array di numeri', () => {
    expect(average([10, 20, 30])).toBe(20);
    expect(average([1, 2, 3, 4])).toBe(2.5);
    expect(average([5, 5, 5, 5])).toBe(5);
    expect(average([])).toBe(0);
  });
});
