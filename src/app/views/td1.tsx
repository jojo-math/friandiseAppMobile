import { Image } from 'expo-image';
import React from 'react';
import { Alert, Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { FlatList, Pressable, ScrollView } from 'react-native-gesture-handler';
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

const LieuCard = (lieu: Lieu) => {
  return (
    <View style={{backgroundColor:"white", padding:10, borderRadius:10, gap:5, width:200, borderEndEndRadius:50}}>
      <Image source={lieu.photo} style={{width:200, height:100}}/>
      <Pressable onPress={showAlert}>
      <Text>Adresse: {lieu.adresse}</Text>
      <Text>Ville: {lieu.ville}</Text>
      </Pressable>
    </View>      
  );
}

// boutons Alert
const showAlert = () =>
  Alert.alert(
    'Options',
    'My Alert Msg',
    [
      {
        text: 'Annuler',
        onPress: () => Alert.alert('Annulé'),
        style: 'cancel',
      },
      {
        text: `S'y rendre`,
        onPress: () => Alert.alert('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Plus tard',
        onPress: () => Alert.alert('Cancel Pressed'),
        style: 'cancel',
      },
    ],
    {
      cancelable: true,
      onDismiss: () =>
        Alert.alert(
          'N hesitez pas a choisir votre desstination.',
        ),
    },
  );

export default function travel() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Contenu principal scrollable */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text className="text-2xl font-bold text-blue-500" style={{textAlign:"center", marginTop:20}}>Véhicules</Text>
        {/* Galerie horizontale : véhicules */}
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
        {/* Galerie verticale : lieux */}
        <Text className="text-2xl font-bold text-blue-500" style={{textAlign:"center", marginTop:20}}>Lieux</Text>
        <ScrollView
          showsVerticalScrollIndicator={false}
          snapToInterval={240} // Largeur de l'image + marge + hauteur de texte
          snapToAlignment="start"
          decelerationRate="fast"
          >
            <FlatList
            data={lieuxList}
            renderItem={({item}) => <LieuCard {...item}/>}
            keyExtractor={(item, index) => index.toString()}
            />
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
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  imageRow: { paddingHorizontal: 16, gap: 16, marginVertical: 16 },
  scrollContent: { paddingBottom: 100 },

  voyageContent:{
    width:"90%",
    backgroundColor:"white", padding:10, borderRadius:10, gap:5, margin:10, 
    shadowColor:"#000", shadowOffset:{width:0, height:2}, shadowOpacity:0.25, 
    shadowRadius:3.84, elevation:5,
    justifyContent:"center", alignItems:"center"
  }
})