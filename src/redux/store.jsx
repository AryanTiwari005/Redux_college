import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './redux';

export const store = configureStore({
    reducer: {
        todos: todoReducer
    }
});