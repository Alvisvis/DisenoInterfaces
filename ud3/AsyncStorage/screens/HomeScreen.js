import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../styles/Styles';


export default function HomeScreen() {
// 1. COMPLETAR: Crear el estado username
  // 2. COMPLETAR: Crear la función para recuperar el username
  const cargarUsuario = async () => {


    try {


      // 3. COMPLETAR: Recuperar el username de AsyncStorage


      // 4. COMPLETAR: Comprobar si existe el username
      // y actualizar el estado


    } catch (error) {
      console.error('Error al recuperar el usuario', error);
    }
  };


  // 5. COMPLETAR: Ejecutar cargarUsuario al iniciar Home
  useEffect(() => {


  }, []);


  return (
    <View style={styles.homeContainer}>


      <Text style={styles.homeTitulo}>
        Home
      </Text>


      {/* 6. COMPLETAR: Mostrar el mensaje de bienvenida
          con el username recuperado */}
    </View>
  );
}
