export const validatePost = post =>
  typeof post?.id === 'number' &&
  typeof post?.title === 'string' &&
  typeof post?.slug === 'string';

export const validatePosts = posts =>
  Array.isArray(posts) && posts.every(post => validatePost(post));

export const validateId = id => typeof id === 'number';

export const validateUniqueId = (posts, newPost) =>
  posts.some(post => post.id === newPost.id);

export const validateUniqueSlug = (posts, newPost) =>
  posts.some(post => post.slug === newPost.slug);
