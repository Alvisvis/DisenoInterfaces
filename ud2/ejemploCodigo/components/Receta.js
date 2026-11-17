import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Button } from "react-native";

const API_URL = "https://dummyjson.com/recipes/1";

const Receta = () => {
  const [receta, setReceta] = useState(null);

  const obtenerDatosReceta = () => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((receta) => setReceta(receta));
  };

  const obtenerName = receta?.name;

  const obtenerIngredients = receta?.ingredients;

  const obtenerListaIngredientes = () => {
    return obtenerIngredients?.map((ingrediente, index) => (
      <Text key={index}>{ingrediente}</Text>
    ));
  };

  const obtenerListaInstrucciones = () => {
    return obtenerInstructions?.map((instruccion, index) => (
      <Text key={index}>{instruccion}</Text>
    ));
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nombre: {obtenerName}</Text>

      <Text style={styles.text}>Ingredientes:</Text>
      {obtenerListaIngredientes()}

      <Pressable style={styles.button} onPress={obtenerDatosReceta}>
        <Text style={styles.buttonText}>Cargar Receta</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#8ec59b",
    padding: 20,
  },
  text: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#18830a",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});

export default Receta;
