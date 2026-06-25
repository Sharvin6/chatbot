import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { type ApplicationNavigationParamList, Paths } from '../tabNavigators/types';
import HomeScreen from '../../screens/Home';
import ChatScreen from '../../screens/ChatModule';

const Stack = createNativeStackNavigator<ApplicationNavigationParamList>();

const ApplicationStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={Paths.Home}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        fullScreenGestureEnabled: true,
      }}
    >
      <Stack.Screen name={Paths.Home} component={HomeScreen} />
      <Stack.Screen name={Paths.Chat} component={ChatScreen} />
    </Stack.Navigator>
  )
};

export default ApplicationStack;