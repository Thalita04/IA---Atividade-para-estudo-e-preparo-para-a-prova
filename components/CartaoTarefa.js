import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function CartaoTarefa({ titulo, categoria, prazo, concluida }) {

  function mostrarDetalhes() {
    Alert.alert("Detalhes", titulo + " - " + prazo);
  }

  return (
    <View style={styles.card}>
      <Text>{titulo}</Text>
      <Text>{categoria}</Text>
      <Text>{prazo}</Text>

      <Text style={concluida ? styles.verde : styles.vermelho}>
        {concluida ? "Concluída" : "Pendente"}
      </Text>

      <TouchableOpacity style={styles.botao} onPress={mostrarDetalhes}>
        <Text style={styles.textoBotao}>Ver Detalhes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    backgroundColor: '#fff'
  },
  verde: {
    color: 'green'
  },
  vermelho: {
    color: 'red'
  },
  botao: {
    backgroundColor: 'blue',
    padding: 10,
    marginTop: 10
  },
  textoBotao: {
    color: 'white'
  }
});