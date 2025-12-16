import { useUndoRedo } from '../hooks/useUndoRedo';
import './UndoRedoDemo.css';

export function UndoRedoDemo() {
  const { state, setState, undo, redo, canUndo, canRedo } = useUndoRedo({
    counter: 0,
  });

  return (
    <div className='undo-redo-container'>
      <h2>Undo/Redo Demo</h2>
      <p>Counter: {state.counter}</p>
      <div className='button-group'>
        <button onClick={() => setState({ counter: state.counter + 1 })}>
          Increment
        </button>
        <button onClick={() => setState({ counter: state.counter - 1 })}>
          Decrement
        </button>
        <button onClick={undo} disabled={!canUndo}>
          Undo
        </button>
        <button onClick={redo} disabled={!canRedo}>
          Redo
        </button>
      </div>
    </div>
  );
}
