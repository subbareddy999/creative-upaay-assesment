import { configureStore } from '@reduxjs/toolkit';
import tasksReducer, { setBoardState } from './slices/tasksSlice';
import filterReducer from './slices/filterSlice';

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('boardState');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Could not load state", err);
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('boardState', serializedState);
  } catch (err) {
    console.error("Could not save state", err);
  }
};

const preloadedState = { tasks: loadState() };

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filter: filterReducer,
  },

  ...(preloadedState.tasks && { preloadedState }),
});

if (!loadState()) {
  saveState(store.getState().tasks);
} else {
    store.dispatch(setBoardState(loadState()));
}


store.subscribe(() => {
  saveState(store.getState().tasks);
});
