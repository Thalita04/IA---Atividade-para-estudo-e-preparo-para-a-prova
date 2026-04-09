import React from 'react';
import { SafeAreaView } from 'react-native';
import CartaoTarefa from './components/CartaoTarefa';

export default function App() {
  return (
    <SafeAreaView>
      <CartaoTarefa
        titulo="Estudar React Native"
        categoria="Estudo"
        prazo="10/04/2026"
        concluida={false}
      />
    </SafeAreaView>
  );
}