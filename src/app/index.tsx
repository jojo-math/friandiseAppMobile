import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        margin: 0,
      }}
    >
      <Text style={customize.header}>Welcome ISI 4 FR</Text>
      <ScrollView horizontal>
        <Image style={{
          minHeight: 200,
          shadowColor: "blue"
        }}>

        </Image>
      </ScrollView>
      <ScrollView>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
        <Text>Developpement Mobile</Text>
      </ScrollView>
    </View>
  );
}
const customize = StyleSheet.create({
  header:{
    fontSize: 20,
    fontWeight: 300,
    color: "red"
  }
})