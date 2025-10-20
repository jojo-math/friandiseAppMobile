import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { vehiculesList } from '../views/td1';


export default function Id() {
const { id } = useLocalSearchParams();
const objVehicule = vehiculesList.find(e => e.modele === id);
  return (
    <View>
      <Text>{objVehicule?.marque}</Text>
      <Text>{objVehicule?.modele}</Text>
      <Text>{objVehicule?.nbCh}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})