import { View, Text, TouchableOpacity, StyleSheet, TextInput, Platform } from 'react-native'
import React from 'react'
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  inputText: string;
  setInputText: (text: string) => void;
  handleSend: () => void;
  loading: boolean;
};
export default function ChatBox({ inputText, setInputText, handleSend, loading }: Props) {
  const { bottom } = useSafeAreaInsets();

  return (
    <KeyboardStickyView offset={{
      opened: 100 + bottom,
      closed: 0
    }}>
      <View style={styles.inputOuterWrapper}>
        <View style={styles.inputCapsule}>
          <TextInput
            style={styles.inputBox}
            placeholder="Type your prompt ideas here..."
            placeholderTextColor="#999"
            value={inputText}
            onChangeText={setInputText}
            editable={!loading}
            multiline
          />
          <TouchableOpacity
            style={[styles.arrowCircle, loading && styles.disabledBtn]}
            onPress={handleSend}
            disabled={loading}
          >
            <Text style={styles.arrowIcon}>↑</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardStickyView>
  )
};
const styles = StyleSheet.create({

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
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8
  },
  disabledBtn: { backgroundColor: '#9CA3AF' },
  arrowIcon: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginTop: -2 },
});
