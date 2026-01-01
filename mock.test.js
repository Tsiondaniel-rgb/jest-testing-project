const myMock = jest.fn();
myMock('hello');

test('mock function called', () => {
    expect(myMock).toHaveBeenCalledWith('hello');
});
