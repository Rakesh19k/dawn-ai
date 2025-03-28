import { setMessages } from "../reducers/chatReducer";
import { AppDispatch } from "../store";

// Example of a custom action creator (Thunk for async operations)
export const setMessageAction = (body:any) => (dispatch: AppDispatch) => {
    dispatch(setMessages(body));
};

