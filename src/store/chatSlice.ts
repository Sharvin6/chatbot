// src/store/chatSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Message } from '../types';

interface ChatState {
  messages: Message[];
}

const initialState: ChatState = {
  messages: [],
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },
    clearChat: (state) => {
      state.messages = [];
    }
  },
});

export const { addMessage, clearChat } = chatSlice.actions;
export default chatSlice.reducer;