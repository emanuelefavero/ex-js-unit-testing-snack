export const getInitials = fullName => {
  return fullName
    .split(' ')
    .map(name => name[0].toUpperCase())
    .join('');
};
