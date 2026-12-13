export const validatePost = post =>
  typeof post?.id === 'number' &&
  typeof post?.title === 'string' &&
  typeof post?.slug === 'string';

export const validatePosts = posts =>
  Array.isArray(posts) && posts.every(post => validatePost(post));

export const validateId = id => typeof id === 'number';
