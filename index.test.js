const helloWorld = require('./index');

describe('Hello World App', () => {
  it('should return "hello world"', () => {
    expect(helloWorld()).toBe('hello world');
  });
});
