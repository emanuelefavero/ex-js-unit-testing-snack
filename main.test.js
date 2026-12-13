import {
  getInitials,
  createSlug,
  average,
  isPalindrome,
  findPostById,
} from './main';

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

describe('posts', () => {
  let posts;

  beforeEach(() => {
    posts = [
      { id: 1, title: 'Titolo 1', slug: 'titolo-1' },
      { id: 2, title: 'Titolo 2', slug: 'titolo-2' },
      { id: 3, title: 'Titolo 3', slug: 'titolo-3' },
    ];
  });

  afterEach(() => {
    posts = [];
  });

  describe('findPostById', () => {
    test("restituisce il post corretto dato l'array di post e l'id", () => {
      expect(findPostById(posts, 2)).toEqual({
        id: 2,
        title: 'Titolo 2',
        slug: 'titolo-2',
      });
    });

    test('restituisce undefined se il post non è stato trovato', () => {
      expect(findPostById(posts, 4)).toBeUndefined();
    });

    test('lancia un errore se i posts non hanno le chiavi corrette', () => {
      const invalidPosts = [{ id: 1, title: 'Titolo 1' }];
      expect(() => findPostById(invalidPosts, 1)).toThrow(
        'Struttura `posts` non valida',
      );
    });

    test("lancia un errore se l'id non è un numero", () => {
      expect(() => findPostById(posts, '2')).toThrow(
        '`id` deve essere un numero',
      );
    });
  });
});
