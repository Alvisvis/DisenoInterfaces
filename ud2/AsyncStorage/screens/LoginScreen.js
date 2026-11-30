import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../styles/Styles';


export default function LoginScreen({ navigation }) {
	// 1. COMPLETAR: Crear el estado username
const iniciarSesion = async () => {
	 //  2. COMPLETAR: Comprobar que el username no esté vacío


  


    try {


      // 3. COMPLETAR: Guardar username en AsyncStorage


      // 4. COMPLETAR: Navegar a Home


    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el usuario');
    }
  };


  return (
    <View style={styles.loginContainer}>


      <Text style={styles.loginTitulo}>
        Iniciar sesión
      </Text>
{/* 5. COMPLETAR: Crear el TextInput para introducir el username */}
      <TextInput
        style={styles.loginInput}
       />
{/* 6. Crear el botón para iniciar sesión */}


    </View>
  );
}
