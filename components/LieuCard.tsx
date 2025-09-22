import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

type Lieu = {
  photo: string,
  adresse: string,
  ville: string,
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
        onPress: () => Alert.alert('Bon voyage!'),
        style: 'cancel',
      },
      {
        text: 'Plus tard',
        onPress: () => Alert.alert('Nous vous rappellerons plus tard'),
        style: 'cancel',
      },
    ],
    {
      cancelable: true,
      onDismiss: () =>
        Alert.alert(
          `N'hésitez pas à choisir votre destination.`,
        ),
    },
  );
  
  const LieuCard = (lieu: Lieu) => {
    return (
      <View style={styles.lieuContent}>
          <Pressable onPress={showAlert}>
            <Image source={lieu.photo} style={{width:200, height:100}}/>
            <Text>Adresse: {lieu.adresse}</Text>
            <View style={{position:"absolute", top:5, left:5, backgroundColor:"white", padding:5, borderRadius:5}}>
              <Ionicons name={"home"} size={16} color="black"/>
            </View>
            <Text>Ville: {lieu.ville}</Text>
          </Pressable>
    </View> 
    )
  }
  
  export default LieuCard

  const styles = StyleSheet.create({
    lieuContent:{
    width:"90%",
    backgroundColor:"white", padding:10, borderRadius:10, gap:5, margin:10, 
    shadowColor:"#000", shadowOffset:{width:0, height:2}, shadowOpacity:0.25, 
    shadowRadius:3.84, elevation:5,
    justifyContent:"center", alignItems:"center"
  }
  })