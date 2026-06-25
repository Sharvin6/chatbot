// src/screens/Chat/index.tsx
import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Platform
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { EnrichedMarkdownText } from 'react-native-enriched-markdown';

import { RootState } from '../../store';
import { addMessage } from '../../store/chatSlice';
import { useSendMessageMutation } from '../../store/api';
import { Message } from '../../types';
import { ApplicationNavigatorProps, Paths } from '../../navigators/tabNavigators/types';
import ChatBox from '../../components/ChatBox';

type Props = {
  message: Message;
};

const ChatScreen = ({ message }: Props): React.ReactElement => {
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const dispatch = useDispatch();
  const messages = useSelector((state: RootState) => state.chat.messages);
  const [sendMessage, { isLoading }] = useSendMessageMutation();

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userRawText = inputText;
    setInputText('');

    // 1. Inject User Log locally
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      text: userRawText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    dispatch(addMessage(userMsg));
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);

    try {
      // 2. Network transaction routed exclusively through RTK Query mutation hook
      const response = await sendMessage(userRawText).unwrap();

      // Extract target content payload string out of standard Gemini response maps
      const modelReplyText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "No reply content context generated.";

      const modelMsg: Message = {
        id: `model-${Date.now()}`,
        text: modelReplyText,
        sender: 'model',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      dispatch(addMessage(modelMsg));
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    } catch (error) {
      console.error("RTK Mutation Network failure Exception:", error);
    }
  };

  return (
    <View style={styles.container}>

      {messages.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Let's start the chat</Text>
          <Text style={styles.emptySubtitle}>Ask Gemini anything. Code snippets, queries, or thoughts.</Text>
        </View>
      ) : (
        /* 2. Scrollable conversation list */
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chatList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.sender === 'user' ? styles.userBubble : styles.modelBubble]}>
              {item.sender === 'user' ? (
                <Text style={styles.userText}>{item.text}</Text>
              ) : (
                <EnrichedMarkdownText
                  markdown={item.text || " "}
                  containerStyle={{ paddingVertical: 4 }}
                />
              )}
            </View>
          )}
        />
      )}

      {isLoading && (
        <View style={styles.loaderArea}>
          <ActivityIndicator size="small" color="#3B82F6" />
        </View>
      )}
      <ChatBox
        inputText={inputText}
        setInputText={setInputText}
        handleSend={handleSend}
        loading={isLoading}
      />

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 20, fontWeight: '600', color: '#111111', marginBottom: 6, textAlign: 'center' },
  emptySubtitle: { fontSize: 14, color: '#666666', textAlign: 'center', lineHeight: 20 },
  chatList: { padding: 16, paddingBottom: 30 },
  bubble: { padding: 14, borderRadius: 20, marginVertical: 6, maxWidth: '80%' },
  userBubble: { backgroundColor: '#F3F4F6', alignSelf: 'flex-end' },
  modelBubble: { backgroundColor: '#FFFFFF', alignSelf: 'flex-start' },
  userText: { color: '#1F2937', fontSize: 15, lineHeight: 21 },
  modelText: { color: '#111111', fontSize: 15, lineHeight: 22 },
  loaderArea: { paddingVertical: 8, alignItems: 'center' },
  inputOuterWrapper: { backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12 },
  inputCapsule: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center'
  },
  inputBox: { flex: 1, color: '#111111', fontSize: 15, maxHeight: 100, paddingVertical: Platform.OS === 'ios' ? 8 : 4 },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#111827', // Crisp dark icon background accent
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8
  },
  disabledBtn: { backgroundColor: '#9CA3AF' },
  arrowIcon: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginTop: -2 },
});

export default ChatScreen;