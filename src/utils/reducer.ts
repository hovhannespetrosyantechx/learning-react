

interface Point {
  x: number;
  y: number;
  id: number;
}

type History = Point[];

interface AppState {
  history: History[];
  future: History[];
}

interface AddPointAction {
  type: 'ADD_POINT';
  payload: Point;
}

interface UndoAction {
  type: 'UNDO';
}

interface RedoAction {
  type: 'REDO';
}

interface ClearAction {
  type: 'CLEAR';
}

type Action = AddPointAction | UndoAction | RedoAction | ClearAction;

export const initialState: AppState = {
  history: [[]],
  future: []
};


export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_POINT': {
      const current = state.history[state.history.length - 1];
      return {
        history: [...state.history, [...current, action.payload]],
        future: []
      };
    }
    case 'UNDO': {
      if (state.history.length <= 1) return state;
      const newHistory = state.history.slice(0, -1);
      const undone = state.history[state.history.length - 1];
      return {
        history: newHistory,
        future: [undone, ...state.future]
      };
    }
    case 'REDO': {
      if (state.future.length === 0) return state;
      const [next, ...remaining] = state.future;
      return {
        history: [...state.history, next],
        future: remaining
      };
    }
    case 'CLEAR': {
      return initialState;
    }
    default:
      return state;
  }
}
