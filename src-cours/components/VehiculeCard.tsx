import { Image } from 'expo-image'
import { router } from 'expo-router'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

type Vehicule = {
  photo: string,
  marque: string,
  modele: string,
  nbCh: number,
}


const VehiculeCard = (vehicule: Vehicule) => {
  return (
    <View style={{backgroundColor:"white", padding:10, borderRadius:10, gap:5, width:200}}>
          <Pressable onPress={() => {router.navigate({pathname:'/details/[id]', params:{id:vehicule.modele}})}}>
            <Text>Marque: {vehicule.marque}</Text>
          </Pressable> 
             
          <Text>Modele: {vehicule.modele}</Text>
          <Text>Nombre de chevaux: {vehicule.nbCh}</Text>
          <Image source={vehicule.photo} style={{width:200, height:100}}/>
    </View>    
  )
}

export default VehiculeCard

const styles = StyleSheet.create({})