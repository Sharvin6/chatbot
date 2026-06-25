import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { GEMINI_API_KEY } from '../constants/config';

export const geminiApi = createApi({
  reducerPath: 'geminiApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/'
  }),
  endpoints: (builder) => ({
    sendMessage: builder.mutation<any, string>({
      query: (prompt) => ({
        url: `models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        method: 'POST',
        body: {
          contents: [{ parts: [{ text: prompt }] }]
        },
      }),
    }),
  }),
});

export const { useSendMessageMutation } = geminiApi;