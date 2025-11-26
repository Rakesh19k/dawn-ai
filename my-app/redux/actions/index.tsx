import { setMessages, setRelatedQuestion } from "../reducers/chatReducer";
import { AppDispatch } from "../store";
import { getSettingsAPI } from "../../api/miscApi"

// Example of a custom action creator (Thunk for async operations)
export const setMessageAction = (body:any) => (dispatch: AppDispatch) => {
    dispatch(setMessages(body));
};

export const setRelatedQuestionAction = (body:any) => (dispatch: AppDispatch) => {
    dispatch(setRelatedQuestion(body));
};

// Update getSettingsAction to return a thunk
export const getSettingsAction = () => async (dispatch: AppDispatch) => {
    const results = await getSettingsAPI();
    // Dispatch an action with the results if needed
    // For example, if you want to set the settings in the state:
    // dispatch(setSettings(results.data));
    return results?.data; // Return the data if needed
};