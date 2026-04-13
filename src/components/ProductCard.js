import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ProductCard({ produto }) {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{produto.nome}</Text>
      <Text style={styles.info}>Categoria: {produto.categoria}</Text>
      <Text style={styles.info}>Quantidade: {produto.quantidade}</Text>
      <Text style={styles.info}>Preco: R$ {produto.preco.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccfbf1",
    padding: 12,
    marginBottom: 10
  },
  nome: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f766e",
    marginBottom: 6
  },
  info: {
    color: "#134e4a",
    fontSize: 14
  }
});
