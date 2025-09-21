import { createSlice, nanoid } from '@reduxjs/toolkit';

const createNewTask = (title, description, priority = 'Low') => ({
  id: `task-${nanoid()}`,
  title,
  description,
  priority,
  comments: 12,
  files: 0,
});

const initialState = {
  columns: {
    'todo': {
      id: 'todo',
      title: 'To Do',
      tasks: [
        createNewTask('Brainstorming', "Brainstorming brings team members' diverse experience into play.", 'Low'),
        createNewTask('Research', "User research helps you to create an optimal product for users.", 'High'),
      ],
    },
    'on-progress': {
      id: 'on-progress',
      title: 'On Progress',
      tasks: [
        createNewTask('Brainstorming', "Brainstorming brings team members' diverse experience into play.", 'Medium'),
      ],
    },
    'done': {
      id: 'done',
      title: 'Done',
      tasks: [
        createNewTask('Design System', "It just needs to adapt the UI from what you did before.", 'Completed'),
      ],
    },
  },
  columnOrder: ['todo', 'on-progress', 'done'],
};


const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setBoardState: (state, action) => {
      return action.payload;
    },
    addTask: (state, action) => {
      const { columnId, title, description, priority } = action.payload;
      const newTask = createNewTask(title, description, priority);
      state.columns[columnId].tasks.push(newTask);
    },
    deleteTask: (state, action) => {
      const { columnId, taskId } = action.payload;
      const column = state.columns[columnId];
      if (column) {
        column.tasks = column.tasks.filter(task => task.id !== taskId);
      }
    },
    setTaskPriority: (state, action) => {
      const { columnId, taskId, priority } = action.payload;
      const column = state.columns[columnId];
      if (column) {
        const task = column.tasks.find(task => task.id === taskId);
        if (task) {
          task.priority = priority;
        }
      }
    },
    moveTask: (state, action) => {
      const { sourceColumnId, destColumnId, sourceIndex, destIndex } = action.payload;
      const sourceColumn = state.columns[sourceColumnId];
      const destColumn = state.columns[destColumnId];

      if (!sourceColumn || !destColumn) return;

      const [movedTask] = sourceColumn.tasks.splice(sourceIndex, 1);
      if (movedTask) {
        destColumn.tasks.splice(destIndex, 0, movedTask);
      }
    },
  },
});

export const { addTask, deleteTask, setTaskPriority, moveTask, setBoardState } = tasksSlice.actions;

export default tasksSlice.reducer;
