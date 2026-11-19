import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";

import styles from "../styles/style.js";

export default function LoginScreen({ navigation }) {
  const [correo, setCorreo] = useState("");
  const [pin, setPin] = useState("");

  const iniciarSesion = () => {
    if (correo.trim() === "" || pin.trim() === "") {
      Alert.alert("Error", "Debes rellenar todos los campos");
      return;
    }

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo)) {
      Alert.alert("Error", "El correo electrónico no es válido");
      return;
    }

    if (!/^\d{6}$/.test(pin)) {
      Alert.alert("Error", "El PIN debe tener exactamente 6 dígitos");
      return;
    }

    Alert.alert(
      "Información",
      "Formulario correcto. Próximamente comprobaremos el usuario.",
    );
  };

  const crearCuenta = () => {
    navigation.navigate("Registro");
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/sevicilogo.png")}
        style={{ width: 400, height: 400 }}
      />
      <Text style={styles.tituloLogo}>SEVICI</Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={correo}
        onChangeText={(texto) => setCorreo(texto)}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Código PIN (6 dígitos)"
        value={pin}
        onChangeText={(texto) => setPin(texto)}
        keyboardType="numeric"
        secureTextEntry={true}
        maxLength={6}
      />

      <TouchableOpacity style={styles.boton} onPress={iniciarSesion}>
        <Text style={styles.textoBoton}>INICIAR SESIÓN</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          Alert.alert("Información", "Recuperación de PIN próximamente")
        }
      >
        <Text style={styles.enlace}>¿Olvidaste tu PIN?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonSecundario} onPress={crearCuenta}>
        <Text style={styles.textoBotonSecundario}>CREAR MI CUENTA</Text>
      </TouchableOpacity>
    </View>
  );
}
