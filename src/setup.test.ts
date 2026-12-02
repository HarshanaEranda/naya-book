describe('test setup', () => {
  it('runs TypeScript tests', () => {
    // Arrange
    const amounts: number[] = [1000, 2500, 500];

    // Act
    const total = amounts.reduce((sum, amount) => sum + amount, 0);

    // Assert
    expect(total).toBe(4000);
  });
});