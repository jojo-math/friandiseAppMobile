import { Image } from 'expo-image';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { FlatList, ScrollView } from 'react-native-gesture-handler';
import "../../../global.css";

const vehiculesList = [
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

type Vehicule = {
  photo: string,
  marque: string,
  modele: string,
  nbCh: number,
}

const VehiculeCard = (vehicule: Vehicule) => {
  return (
    <View style={{backgroundColor:"white", padding:10, borderRadius:10, gap:5, width:200}}>
          <Text>Marque: {vehicule.marque}</Text>
      <Text>Modele: {vehicule.modele}</Text>
      <Text>Nombre de chevaux: {vehicule.nbCh}</Text>
      <Image source={vehicule.photo} style={{width:200, height:100}}/>
    </View>      
  );
}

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

type Lieu = {
  photo: string,
  adresse: string,
  ville: string
}

export default function travel() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Contenu principal scrollable */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text className="text-2xl font-bold text-blue-500" style={{textAlign:"center", marginTop:20}}>Véhicules</Text>
        {/* Galerie horizontale */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={240} // Largeur de l'image + marge
          snapToAlignment="start"
          decelerationRate="fast"
          contentContainerStyle={styles.imageRow}
        >
          <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={240}
        data={vehiculesList}
        renderItem={({item})=><VehiculeCard {...item}/>}
        keyExtractor={(item, index)=>index.toString()}
        />
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  imageRow: { paddingHorizontal: 16, gap: 16, marginVertical: 16 },
  scrollContent: { paddingBottom: 100 },
})