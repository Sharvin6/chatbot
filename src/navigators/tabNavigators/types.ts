import { NavigationProp } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export const enum Paths {
  Home = 'Home',
  Chat = 'Chat',
}

export type TRouteNames = keyof typeof Paths;

export type ApplicationNavigationParamList = {
  [Paths.Home]: undefined;
  [Paths.Chat]: undefined;
};

export type ApplicationNavigatorProps<S extends keyof ApplicationNavigationParamList = keyof ApplicationNavigationParamList> =
  NativeStackScreenProps<ApplicationNavigationParamList, S>;

