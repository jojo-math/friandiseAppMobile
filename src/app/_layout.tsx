import { ActionSheetProvider } from '@expo/react-native-action-sheet';
import { Stack } from "expo-router";
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { Drawer } from '@react-navigation/drawer';

function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ActionSheetProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: "Home" }}></Stack.Screen>
        </Stack>
        {/* <Drawer>

        </Drawer> */}
      </ActionSheetProvider>
    </GestureHandlerRootView>
  );
}

export default RootLayout;
const styles = StyleSheet.create({
  titleContainer:{
    flex:1,
    alignContent:'center'
  }
});