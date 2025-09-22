import { Image } from 'expo-image'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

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
  )
}

export default VehiculeCard

const styles = StyleSheet.create({})