import { Link } from "expo-router";
import { Alert, Button, Pressable, StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";

export default function Index() {
  return (
    <SafeAreaView>
      <View>
        <Text style={customize.header}>Welcome ISI 4 FR</Text>
        <Link href={"/views/about"} style={{color:"blue"}}>A propos de moi</Link>
        <View style={{justifyContent:"center", alignItems:"center", margin:12}}>
          <Link href={"/views/td1"} style={{color:"green"}} className="text-xl font-bold text-blue-500">Voyage</Link>
        </View>
        <Text className="text-xl font-bold text-blue-500">Developpement Mobile</Text>
        <Button title="Hello isi" onPress={()=>{alert("Hello class")}}></Button>
        <Pressable onPress={()=>{console.log("We are going to dinner")}}>
          <Text>Welcome ISI 4 FR</Text>
        </Pressable>
        <Button title="Hello ISI 4 FR" onPress={()=>{Alert.alert("FriandiseApp","Welcome to ISI 4 FR")}} color="black"/>
        <Button title="Hello ISI 4 FR" onPress={()=>{Alert.alert(
          "FriandiseApp",
          "Welcome to ISI 4 FR",
          [{text:'Annuler',onPress:()=>(console.log("Canceled"))},
          {text:'Confirmer',onPress:()=>(Alert.alert("One Piece","Welcome Luffy"))}])}} color="blue"/>
        
      <ScrollView horizontal>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text style={customize.sizeText}></Text>
        <Text></Text>
        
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
  </SafeAreaView>
  );
}
const customize = StyleSheet.create({
  header:{
    fontSize: 20,
    fontWeight: 300,
    color: "red"
  },
  sizeText:{
    minHeight: 50, 
    minWidth: 50,
    backgroundColor:"red",
    marginRight: 10
  }
})
