
import '@testing-library/jest-dom';

declare module 'jest' {
  interface Assertion<T = any> extends jest.Matchers<void, T> {}
}
