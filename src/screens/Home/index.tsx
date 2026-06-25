import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ApplicationNavigatorProps, Paths } from '../../navigators/tabNavigators/types';
import { colors } from '../../theme';
import Button from '../../components/Button';

const HomeScreen = ({ navigation }: ApplicationNavigatorProps<Paths.Home>): React.ReactElement => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Gemini Chatbot AI</Text>
        <Text style={styles.subtitle}>Welcome! Tap below to start a chat.</Text>
      </View>
      <Button title={"Get Started"} onPress={() => navigation.navigate(Paths.Chat)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.darkPurple,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.lightPurple,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
    textAlign: 'center',
  },
});

export default HomeScreen;
