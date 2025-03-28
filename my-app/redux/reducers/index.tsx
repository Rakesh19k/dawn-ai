import { combineReducers } from "redux";
import chatReducer from "./chatReducer"

const rootReducer = combineReducers({
  chat: chatReducer, // Handles counter state
});

export default rootReducer;
