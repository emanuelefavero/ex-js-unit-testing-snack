const getInitials = fullName => {
  return fullName
    .split(' ')
    .map(name => name[0] + '.')
    .join('');
};

console.log(getInitials('Emanuele Favero'));
