import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducers";

const store = configureStore({
  reducer: rootReducer, // Combines all reducers
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(), // Thunk included by default
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
