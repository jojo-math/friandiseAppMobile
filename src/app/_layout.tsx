import { ActionSheetProvider } from '@expo/react-native-action-sheet';
import { Stack } from "expo-router";
import { FC } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const RootLayout: FC = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <ActionSheetProvider>
      <Stack>
        <Stack.Screen name="index" options={{title:"Home"}}></Stack.Screen>
        {/* <Stack.Screen name="views/about" options={{title:"A propos"}}></Stack.Screen>
        <Stack.Screen name="views/td1" options={{title:"TD 1"}}></Stack.Screen> */}
      </Stack>
    </ActionSheetProvider>
  </GestureHandlerRootView>
);

export default RootLayout;
