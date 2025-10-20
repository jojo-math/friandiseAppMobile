import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const bgAbout = require("@/assets/images/icon.png")
const bgAbout2 = require("@/assets/images/2.png")
export default function About() {
  return (
    <View>
        <Text style={{color:"red", textAlign:"center", fontSize:20}}> A propos de moi</Text>
        <ScrollView horizontal >
            <Image source={bgAbout} style={customizeImage.sizeImage}></Image>
            <Image source={bgAbout2} style={customizeImage.sizeImage}></Image>
            <Image source={bgAbout} style={customizeImage.sizeImage}></Image>
            <Image source={bgAbout2} style={customizeImage.sizeImage}></Image>
        </ScrollView>
    </View>
    )
}
const customizeImage = StyleSheet.create({
    sizeImage:{
        height:200,
        width:200,
        borderColor: "red",
        borderStyle: "solid",
        borderLeftColor: "blue",
        borderRadius: 40,
        marginTop: 20
    }
})