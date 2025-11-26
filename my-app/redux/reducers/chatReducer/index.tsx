import { createSlice } from "@reduxjs/toolkit";

const chatReducer = createSlice({
  name: "chats",
  initialState: {email: null, messages: [], relatedQuestion: [] },
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    setRelatedQuestion: (state, action) => {
      state.relatedQuestion = action.payload
    }
  },
});

export const { setMessages, setRelatedQuestion } = chatReducer.actions;
export default chatReducer.reducer;
