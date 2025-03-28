import { createSlice } from "@reduxjs/toolkit";

const chatReducer = createSlice({
  name: "counter",
  initialState: { messages: [] },
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    }
  },
});

export const { setMessages } = chatReducer.actions;
export default chatReducer.reducer;
