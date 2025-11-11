import "@/global.css";
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView>
      <View className="flex-1 items-center">
        <Text style={customize.header} className="text-pink-500">OCTOBRE ROSE</Text>
        <Image source={require('2.png')} style={customize.image} />
      </View>
  </SafeAreaView>
  );
}
const customize = StyleSheet.create({
  header:{
    fontSize: 30,
    fontWeight: 'bold',
    color: "red"
  },
  sizeText:{
    minHeight: 50, 
    minWidth: 50,
    marginRight: 10
  },
  image:{
    width:200, height:800
  }
})
