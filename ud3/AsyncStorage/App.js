import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert
} from 'react-native';

import styles from './styles/style';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');

  const [nombreGuardado, setNombreGuardado] = useState('');
  const [emailGuardado, setEmailGuardado] = useState('');

  const guardarDatos = async () => {

    if (nombre.trim() === '' || email.trim() === '') {
      Alert.alert('Error', 'Introduce el nombre y el email.');
      return;
    }

    try {
      await AsyncStorage.setItem('@nombre_usuario', nombre);
      await AsyncStorage.setItem('@correo_usuario', email);

      // Actualizar los estados para mostrar los datos
      setNombreGuardado(nombre);
      setEmailGuardado(email);

      Alert.alert('Datos guardados', 'El nombre y el correo han sido guardados.');

    } catch (e) {
      console.error('Error al guardar los datos:', e);
      Alert.alert('Error', 'No se pudieron guardar los datos.');
    }
  };

  // CARGAR DATOS
  const cargarDatos = async () => {

    try {
      const nombreAlmacenado = await AsyncStorage.getItem('@nombre_usuario');
      const correoAlmacenado = await AsyncStorage.getItem('@correo_usuario');

      if (nombreAlmacenado !== null) {
        setNombreGuardado(nombreAlmacenado);
      }

      if (correoAlmacenado !== null) {
        setEmailGuardado(correoAlmacenado);
      }

    } catch (e) {
      console.error('Error al cargar los datos:', e);
    }
  };

  // BORRAR DATOS
  const borrarDatos = async () => {

    try {
      await AsyncStorage.removeItem('@nombre_usuario');
      await AsyncStorage.removeItem('@correo_usuario');

      // Limpiar los estados y los campos
      setNombre('');
      setEmail('');
      setNombreGuardado('');
      setEmailGuardado('');

      Alert.alert('Datos borrados', 'Los datos han sido eliminados.');

    } catch (e) {
      console.error('Error al borrar los datos:', e);
      Alert.alert('Error', 'No se pudieron borrar los datos.');
    }
  };

  // CARGAR DATOS AL INICIAR LA APLICACIÓN
  useEffect(() => {
    cargarDatos();
  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Ejemplo de AsyncStorage
      </Text>

      <TextInput
        style={styles.entrada}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.entrada}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.botonesContainer}>
        <Button
          title="Guardar Datos"
          onPress={guardarDatos}
          color="#007BFF"
        />

        <Button
          title="Borrar Datos"
          onPress={borrarDatos}
          color="#FF5733"
        />
      </View>

      <View style={styles.contResult}>

        <Text style={styles.titResult}>
          Datos Guardados:
        </Text>

        <Text style={styles.textResult}>
          Nombre: {nombreGuardado || 'No guardado'}
        </Text>

        <Text style={styles.textResult}>
          Email: {emailGuardado || 'No guardado'}
        </Text>

      </View>

    </View>
  );
}