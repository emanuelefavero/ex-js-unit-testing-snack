import { getInitials, createSlug, average, isPalindrome } from './main';

describe('getInitials', () => {
  // SNACK 1
  test('restituisce le iniziali di un nome completo', () => {
    expect(getInitials('Emanuele Favero')).toBe('EF');
  });
});

describe('createSlug', () => {
  // SNACK 2
  test('restituisce una stringa in lowercase', () => {
    expect(createSlug('Ciao')).toBe('ciao');
  });

  // SNACK 4
  test('sostituisce gli spazi con -', () => {
    expect(createSlug('Il mio slug')).toBe('il-mio-slug');
  });

  // SNACK 6
  test('lancia un errore se il titolo è vuoto o non valido', () => {
    const errorMessage = 'Titolo non valido';
    expect(() => createSlug('')).toThrow(errorMessage);
    expect(() => createSlug('   ')).toThrow(errorMessage);
    expect(() => createSlug(1)).toThrow(errorMessage);
  });
});

describe('average', () => {
  // SNACK 3
  test('calcola la media aritmetica di un array di numeri', () => {
    expect(average([10, 20, 30])).toBe(20);
    expect(average([1, 2])).toBe(1.5);
    expect(average([5, 5])).toBe(5);
    expect(average([])).toBe(0);
  });
});

describe('isPalindrome', () => {
  // SNACK 5
  test('verifica se una stringa è un palindromo', () => {
    expect(isPalindrome('anna')).toBe(true);
    expect(isPalindrome('ciao')).toBe(false);
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
  });
});
