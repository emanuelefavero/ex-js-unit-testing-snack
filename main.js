import { validatePosts } from './utils/posts.js';

export const getInitials = fullName =>
  fullName
    .split(' ')
    .map(name => name[0].toUpperCase())
    .join('');

export const createSlug = str => {
  if (typeof str !== 'string' || !str.trim())
    throw new Error('Titolo non valido');

  return str.trim().toLowerCase().replaceAll(' ', '-');
};

export const average = nums =>
  nums.reduce((acc, curr) => acc + curr / nums.length, 0);

export const isPalindrome = str => {
  const s = str.toLowerCase().replace(/[^a-z0-9]/g, '');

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

  if (typeof id !== 'number') throw new Error('`id` deve essere un numero');

  return posts.find(p => p.id === id);
};
