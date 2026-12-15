import {
  getInitials,
  createSlug,
  average,
  isPalindrome,
  findPostById,
  addPost,
  removePost,
} from './main';

// TIP: Snack 2 moved below, grouped with `posts` tests ↓

// Snack 1
describe('getInitials', () => {
  test('restituisce le iniziali di un nome completo', () => {
    expect(getInitials('Emanuele Favero')).toBe('E.F.');
    expect(getInitials('  Emanuele   Favero  ')).toBe('E.F.');
  });
});

// Snack 3
describe('average', () => {
  test('calcola la media aritmetica di un array di numeri', () => {
    expect(average([10, 20, 30])).toBe(20);
    expect(average([1, 2])).toBe(1.5);
    expect(average([5, 5])).toBe(5);
    expect(average([])).toBe(0);
  });

  test('lancia un errore se uno degli elementi array non è un numero', () => {
    expect(() => average([5, '5'])).toThrow(
      'Tutti gli elementi devono essere numeri',
    );
  });
});

// Snack 5
describe('isPalindrome', () => {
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

  // Snack 2
  describe('createSlug', () => {
    test('restituisce una stringa in lowercase', () => {
      expect(createSlug('Questo è un test')).toBe('questo-e-un-test');
    });

    // Snack 4
    test('sostituisce gli spazi con -', () => {
      expect(createSlug('Il mio slug')).toBe('il-mio-slug');
    });

    // Snack 6
    test('lancia un errore se il titolo è vuoto o non valido', () => {
      const errorMessage = 'Titolo non valido';
      expect(() => createSlug('')).toThrow(errorMessage);
      expect(() => createSlug('   ')).toThrow(errorMessage);
      expect(() => createSlug(1)).toThrow(errorMessage);
    });

    // Snack 10 (Bonus)
    test('Se viene passato un array di post come secondo argomento, incrementa il suffisso se lo slug esiste già', () => {
      expect(createSlug('Titolo 2', posts)).toBe('titolo-2-1');
      expect(createSlug('Titolo 4', posts)).toBe('titolo-4');

      // Aggiungiamo un nuovo post con lo slug generato per verificare che venga aggiunto correttamente (con suffisso incrementato se esiste già)
      const newPost = {
        id: 4,
        title: 'Titolo 4',
        slug: createSlug('Titolo 4', posts),
      };
      addPost(posts, newPost);
      const addedPost = posts[posts.length - 1];
      expect(addedPost.slug).toBe('titolo-4');
    });
  });

  // Snack 7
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
      expect(() => findPostById(posts, '2')).toThrow('"2" non è un id valido');
    });
  });

  // Snack 8A (Bonus)
  describe('addPost', () => {
    test("dopo aver aggiunto un nuovo post, l'array `posts` contiene il nuovo post", () => {
      const newPost = { id: 4, title: 'Titolo 4', slug: 'titolo-4' };
      const initialLength = posts.length;

      addPost(posts, newPost);

      expect(posts).toHaveLength(initialLength + 1);
      expect(posts).toContainEqual(newPost);
    });

    test('lancia un errore se il nuovo post non ha le chiavi corrette', () => {
      const invalidPost = { id: 5, title: 'Titolo 5' };
      expect(() => addPost(posts, invalidPost)).toThrow(
        'Struttura `newPost` non valida',
      );
    });

    test("lancia un errore se l'array di posts non ha le chiavi corrette", () => {
      const invalidPosts = [{ id: 1, title: 'Titolo 1' }];
      const newPost = { id: 4, title: 'Titolo 4', slug: 'titolo-4' };
      expect(() => addPost(invalidPosts, newPost)).toThrow(
        'Struttura `posts` non valida',
      );
    });

    // Snack 9 (Bonus)
    test('Se si tenta di aggiungere un post con un id o uno slug già esistente, la funzione addPost deve lanciare un errore.', () => {
      const duplicateIdPost = { id: 1, title: 'Titolo 1', slug: 'titolo-1' };
      const duplicateSlugPost = { id: 4, title: 'Titolo 4', slug: 'titolo-1' };

      expect(() => addPost(posts, duplicateIdPost)).toThrow('Id già esistente');
      expect(() => addPost(posts, duplicateSlugPost)).toThrow(
        'Slug già esistente',
      );
    });
  });

  // Snack 8B (Bonus)
  describe('removePost', () => {
    test("dopo aver rimosso un post, l'array `posts` deve contenere un elemento in meno", () => {
      const postToRemove = posts[1];
      const initialLength = posts.length;

      removePost(posts, postToRemove.id);

      expect(posts).toHaveLength(initialLength - 1);
      expect(posts).not.toContainEqual(postToRemove);
    });
  });
});
