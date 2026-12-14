import {
  validatePosts,
  validatePost,
  validateId,
  validateUniqueId,
  validateUniqueSlug,
} from './utils/posts.js';

export const getInitials = fullName =>
  fullName
    .split(' ')
    .filter(Boolean) // rimuove stringhe vuote tra gli spazi multipli "   "
    .map(name => name.charAt(0).toUpperCase() + '.')
    .join('');

export const createSlug = (str, posts = []) => {
  if (typeof str !== 'string' || !str.trim())
    throw new Error('Titolo non valido');

  const baseSlug = str
    .trim()
    .toLowerCase()
    .normalize('NFD') // caratteri accentati -> carattere base + diacritico
    .replace(/\p{Diacritic}/gu, '') // rimuove i caratteri diacritici
    .replaceAll(' ', '-');

  let slug = baseSlug;
  let counter = 1;

  while (posts.some(post => post.slug === slug)) {
    slug = `${baseSlug}-${counter++}`;
  }

  return slug;
};

export const average = nums => {
  if (!nums || nums.length === 0) return 0;

  const hasNonNumber = nums.some(num => typeof num !== 'number');
  if (hasNonNumber) throw new Error('Tutti gli elementi devono essere numeri');

  const sum = nums.reduce((total, num) => total + num, 0);
  return sum / nums.length;
};

export const isPalindrome = str => {
  const s = str.toLowerCase().replace(/[^a-z0-9]/g, ''); // alphanumeric only

  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }

  return true;
};

export const findPostById = (posts, id) => {
  if (!validatePosts(posts)) throw new Error('Struttura `posts` non valida');
  if (!validateId(id)) throw new Error(`"${id}" non è un id valido`);

  return posts.find(p => p.id === id); // .find returns undefined if not found
};

export const addPost = (posts, newPost) => {
  if (!validatePost(newPost)) throw new Error('Struttura `newPost` non valida');
  if (!validatePosts(posts)) throw new Error('Struttura `posts` non valida');
  if (validateUniqueId(posts, newPost)) throw new Error('Id già esistente');
  if (validateUniqueSlug(posts, newPost)) throw new Error('Slug già esistente');
  posts.push(newPost);
};

export const removePost = (posts, id) => {
  if (!validatePosts(posts)) throw new Error('Struttura `posts` non valida');
  if (!validateId(id)) throw new Error(`"${id}" non è un id valido`);

  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) posts.splice(index, 1);
};
