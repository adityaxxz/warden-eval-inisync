/** @type {import('ts-jest').JestConfigWithTsJest} **/
module.exports = {
  testEnvironment: 'node',
  // Skip compiled copies of the tests in build/.
  testPathIgnorePatterns: ['/node_modules/', '/build/'],
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    '^.+.tsx?$': ['ts-jest', {useESM: true}],
  },
  transformIgnorePatterns: [],
};
