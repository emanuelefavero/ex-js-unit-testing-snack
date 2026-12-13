export const getInitials = fullName => {
  return fullName
    .split(' ')
    .map(name => name[0].toUpperCase())
    .join('');
};

export const createSlug = str => {
  return str.toLowerCase();
};
