import { configureStore } from '@reduxjs/toolkit';

import taskReducer from '../redux/taskSlice';

import userReducer from '../redux/userSlice';

import authReducer from '../redux/authSlice';

const store = configureStore({
  reducer: {
    tasks: taskReducer,
    users: userReducer,
    auth: authReducer,
  },
});

export default store;
