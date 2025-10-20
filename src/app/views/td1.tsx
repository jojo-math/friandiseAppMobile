import LieuCard from "@/src/components/LieuCard";
import VehiculeCard from "@/src/components/VehiculeCard";
import { ActionSheetOptions, useActionSheet } from "@expo/react-native-action-sheet";
import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { Image } from 'expo-image';
import React from 'react';
import { Alert, Button, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { FlatList, GestureHandlerRootView, ScrollView } from 'react-native-gesture-handler';
import "../../../global.css";

export const vehiculesList = [
  {
    photo: "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg",
    marque: "Toyota",
    modele: "Yaris",
    nbCh: 75
  },
  {
    photo: "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg",
    marque: "Renault",
    modele: "Clio",
    nbCh: 95
  },
  {
    photo: "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg",
    marque: "Peugeot",
    modele: "208",
    nbCh: 100
  }
];

const lieuxList = [
  {
    photo: "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg",
    adresse: "10 rue de Paris",
    ville: "Paris"
  },
  {
    photo: "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg",
    adresse: "20 avenue de Lyon",
    ville: "Lyon"
  },
  {
    photo: "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg",
    adresse: "30 boulevard de Marseille",
    ville: "Marseille"
  }
];


const objOptions: ActionSheetOptions ={
  title: "Que voulez-vous faire ?",
  message:"Choisissez une option :",
  options: ["Supprimer", "Enrgistrer", "Annuler"],
  cancelButtonIndex: 2,
}


function handleActions(elt?:number){
  if (elt === 0){
    return alert("Supprimee")
  }
  else if (elt === 1)
    return alert("Action terminee")
  else
    return alert("Action annulee")
}


export default function Travel() {
  const { showActionSheetWithOptions } = useActionSheet();
  const displayActionSheet = () => {
    // const options = ["Supprimer", "Enrgistrer", "Annuler"];
    showActionSheetWithOptions(objOptions, handleActions);
  };
  return (
    <SafeAreaView style={styles.container}>
      <GestureHandlerRootView>
        <BottomSheet
        snapPoints={['50%','20%']}
        index={0}>
          <BottomSheetView>
            <View style={{alignItems:"center", margin:10}}>
              <Ionicons name="airplane" size={50} color="blue"/>
              <Text className="text-2xl blur-2xl shadow-slate-400">Welcome ISI</Text>
            </View>
          </BottomSheetView>
        </BottomSheet>
        {/* Action Sheet */}
      <View className="flex max-w-[20vh] justify-center items-center float-right">
        <Pressable onPress={displayActionSheet} className="items-center">
          <Ionicons name="options" size={30} color="blue" style={{textAlign:"center"}}/>
          <Text style={{textAlign:"center", margin:10, fontSize:20, color:"blue"}}>Options</Text>
        </Pressable>
      </View>
      {/* Contenu principal scrollable */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text className="dark:bg-black dark:text-white text-2xl rounded-2xl text-center bg-green-500 m-1 mx-40">Welcome ISI</Text>
        <Text className="text-2xl font-bold text-blue-500" style={{textAlign:"center", marginTop:20}}>
          Véhicules</Text>
        {/* Galerie horizontale : véhicules */}
        
          <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={240}
        data={vehiculesList}
        renderItem={({item})=><VehiculeCard {...item}/>}
        keyExtractor={(item, index)=>index.toString()}
        />
        {/* Galerie verticale : lieux */}
        <Text className="text-2xl font-bold text-blue-500" style={{textAlign:"center", marginTop:20}}>Lieux</Text>
        <ScrollView
          showsVerticalScrollIndicator={false}
          snapToInterval={240} // Largeur de l'image + marge + hauteur de texte
          snapToAlignment="start"
          decelerationRate="fast"
          >
            <View>
              <FlatList
              style={styles.voitureContent}
              data={lieuxList}
              renderItem={({item}) => <LieuCard {...item}/>}
              keyExtractor={(item, index) => index.toString()}
              />
            </View>
        </ScrollView>
        <Text className="text-2xl font-bold text-blue-500" style={{textAlign:"center", marginTop:20}}>Carte de Voyage</Text>
        <View style={styles.voyageContent}>
          <Image source={"https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg"} style={{width:"80%", height:200}}/>
          <Text>Nom du lieu : Bastos</Text>
          <Text>Pays : Cameroun</Text>
          <Text>Description : Le quartier le plus huppé de Yaoundé</Text>
          <View style={{flexDirection:"row", justifyContent:"space-around", width:"100%"}}>
            <Button title="Visiter" onPress={()=>{Alert.alert("Modifier le lieu")}}></Button>
            <Button title="Voir le lieu" onPress={()=>{Alert.alert("Supprimer le lieu")}} color="red"></Button>
          </View>
        </View>
      </ScrollView>
      </GestureHandlerRootView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  imageRow: { paddingHorizontal: 16, gap: 16, marginVertical: 16 },
  scrollContent: { paddingBottom: 100 },
  voitureContent:{
    width:"100%", margin:'auto'
  },
  voyageContent:{
    width:"90%",
    backgroundColor:"white", padding:10, borderRadius:10, gap:5, margin:10, 
    shadowColor:"#000", shadowOffset:{width:0, height:2}, shadowOpacity:0.25, 
    shadowRadius:3.84, elevation:5,
    justifyContent:"center", alignItems:"center"
  }
})

