import { initialState, reducer } from './reducer';

describe('reducer', () => {
  it('adds a point as a new history state and clears future entries', () => {
    const withPoint = reducer(initialState, {
      type: 'ADD_POINT',
      payload: { x: 10, y: 20, id: 1 },
    });
    const withUndo = reducer(withPoint, { type: 'UNDO' });

    const result = reducer(withUndo, {
      type: 'ADD_POINT',
      payload: { x: 30, y: 40, id: 2 },
    });

    expect(result.history).toEqual([
      [],
      [{ x: 30, y: 40, id: 2 }],
    ]);
    expect(result.future).toEqual([]);
  });

  it('undoes, redoes, and clears state history correctly', () => {
    const stateWithTwoPoints = reducer(
      reducer(initialState, {
        type: 'ADD_POINT',
        payload: { x: 10, y: 20, id: 1 },
      }),
      {
        type: 'ADD_POINT',
        payload: { x: 30, y: 40, id: 2 },
      }
    );

    const undone = reducer(stateWithTwoPoints, { type: 'UNDO' });
    expect(undone.history[undone.history.length - 1]).toEqual([
      { x: 10, y: 20, id: 1 },
    ]);
    expect(undone.future).toEqual([
      [
        { x: 10, y: 20, id: 1 },
        { x: 30, y: 40, id: 2 },
      ],
    ]);

    const redone = reducer(undone, { type: 'REDO' });
    expect(redone).toEqual(stateWithTwoPoints);

    expect(reducer(redone, { type: 'CLEAR' })).toEqual(initialState);
  });

  it('returns the same state for empty undo, empty redo, and unknown actions', () => {
    expect(reducer(initialState, { type: 'UNDO' })).toBe(initialState);
    expect(reducer(initialState, { type: 'REDO' })).toBe(initialState);
    expect(
      reducer(initialState, { type: 'UNKNOWN_ACTION' } as never)
    ).toBe(initialState);
  });
});
