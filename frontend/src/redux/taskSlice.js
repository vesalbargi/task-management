import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import API from '../services/api';

// get tasks
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  const response = await API.get('/tasks');

  return response.data;
});

// create task
export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData) => {
    const response = await API.post('/tasks', taskData);

    return response.data;
  }
);

// update task
export const editTask = createAsyncThunk(
  'tasks/editTask',
  async ({ id, updatedTask }) => {
    const response = await API.put(`/tasks/${id}`, updatedTask);

    return response.data;
  }
);

// delete task
export const removeTask = createAsyncThunk('tasks/removeTask', async (id) => {
  await API.delete(`/tasks/${id}`);

  return id;
});

const taskSlice = createSlice({
  name: 'tasks',

  initialState: {
    tasks: [],
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // get tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })

      // create
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })

      // update
      .addCase(editTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(
          (task) => task._id === action.payload._id
        );

        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })

      // delete
      .addCase(removeTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((task) => task._id !== action.payload);
      });
  },
});

export default taskSlice.reducer;

// import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//   tasks: [],
// };

// const taskSlice = createSlice({
//   name: 'tasks',
//   initialState,
//   reducers: {
//     addTask: (state, action) => {
//       state.tasks.push(action.payload);
//     },

//     updateTask: (state, action) => {
//       const index = state.tasks.findIndex(
//         (task) => task.id === action.payload.id
//       );

//       if (index !== -1) {
//         state.tasks[index] = action.payload;
//       }
//     },

//     deleteTask: (state, action) => {
//       state.tasks = state.tasks.filter(
//         (task) => task.id !== action.payload
//       );
//     },
//   },
// });

// export const {
//   addTask,
//   updateTask,
//   deleteTask,
// } = taskSlice.actions;

// export default taskSlice.reducer;
