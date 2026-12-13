import { getInitials } from './main';

// SNACK 1
describe('getInitials', () => {
  test('restituisce le iniziali di un nome completo', () => {
    const result = getInitials('Emanuele Favero');
    expect(result).toBe('EF');
  });
});
