import { getInitials, createSlug } from './main';

// SNACK 1
describe('getInitials', () => {
  test('restituisce le iniziali di un nome completo', () => {
    const result = getInitials('Emanuele Favero');
    expect(result).toBe('EF');
  });
});

// SNACK 2
describe('createSlug', () => {
  test('restituisce una stringa in lowercase', () => {
    expect(createSlug('Ciao')).toBe('ciao');
  });
});
