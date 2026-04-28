import { useReducer, useRef, type MouseEvent } from 'react';
import { reducer, initialState} from './utils/reducer';
import './App.css';

const COLORS = [
  '#378ADD','#1D9E75','#D85A30','#D4537E',
  '#7F77DD','#BA7517','#639922','#E24B4A'
];

export default function DrawingApp() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const counterRef = useRef<number>(0);

  const handleCanvasClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    counterRef.current += 1;
    dispatch({ type: 'ADD_POINT', payload: { x, y, id: counterRef.current } });
  };

  const handleClear = () => {
    counterRef.current = 0;
    dispatch({ type: 'CLEAR' });
  };

  const current = state.history[state.history.length - 1];
  const canUndo = state.history.length > 1;
  const canRedo = state.future.length > 0;

  return (
    <div className="app">
      <h2 className="sr-only">Drawing app with undo and redo using a history and future stack</h2>

      <div className="toolbar">
        <h1>Drawing App — Undo / Redo</h1>
        <button className="btn btn-clear" onClick={handleClear}>clear</button>
        <button 
          className="btn" 
          disabled={!canUndo} 
          onClick={() => dispatch({ type: 'UNDO' })}
        >
          ↩ undo <span className="btn-count">{state.history.length - 1}</span>
        </button>
        <button 
          className="btn" 
          disabled={!canRedo} 
          onClick={() => dispatch({ type: 'REDO' })}
        >
          ↪ redo <span className="btn-count">{state.future.length}</span>
        </button>
      </div>

      <div className="canvas-wrap" onClick={handleCanvasClick}>
        <div className="canvas-grid"></div>
        {current.length === 0 && (
          <div className="canvas-empty">
            click anywhere<br />to add a point
          </div>
        )}
        
        {current.map((pt, i) => (
          <div 
            key={pt.id} 
            className="point" 
            style={{ left: pt.x, top: pt.y }}
          >
            <div 
              className="point-dot" 
              style={{ background: COLORS[i % COLORS.length] }}
            ></div>
            <span className="point-label">P{pt.id}</span>
          </div>
        ))}
      </div>

      <div className="stats-bar">
        <div className="stat">
          <span className="stat-label">points</span>
          <span className="stat-value green">{current.length}</span>
        </div>
        <div className="stat">
          <span className="stat-label">history states</span>
          <span className="stat-value">{state.history.length}</span>
        </div>
        <div className="stat">
          <span className="stat-label">future states</span>
          <span className="stat-value amber">{state.future.length}</span>
        </div>
      </div>
    </div>
  );
}