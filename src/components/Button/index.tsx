import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { colors } from '../../theme';

type Props = {
  title: string;
  onPress: () => void;
};

export default function Button({ title, onPress }: Props): React.ReactElement {
  return (
    <TouchableOpacity style={{
      backgroundColor: colors.white, marginHorizontal: 20, borderRadius: 10, marginBottom: 20, paddingVertical: 15, alignItems: 'center', justifyContent: 'center'
    }} onPress={onPress}>
      <Text style={{ fontSize: 18, color: colors.black, }}>{title}</Text>
    </TouchableOpacity>
  )
}