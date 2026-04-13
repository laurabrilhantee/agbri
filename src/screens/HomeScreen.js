import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";

export default function HomeScreen({
  navigation,
  quantidadeProdutos,
  totalEstoque
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AG - Sistema Mobile de Produtos</Text>
      <Text style={styles.subtitle}>
        App em React Native com cadastro, validacoes e listagem.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Produtos cadastrados</Text>
        <Text style={styles.cardValue}>{quantidadeProdutos}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Valor total do estoque</Text>
        <Text style={styles.cardValue}>R$ {totalEstoque.toFixed(2)}</Text>
      </View>

      <AppButton
        title="Ir para Cadastro e Listagem"
        onPress={() => navigation.navigate("CadastroListagem")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f766e",
    marginBottom: 8
  },
  subtitle: {
    color: "#134e4a",
    marginBottom: 18
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#a7f3d0",
    padding: 14,
    marginBottom: 12
  },
  cardLabel: {
    fontSize: 13,
    color: "#134e4a"
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#115e59",
    marginTop: 2
  }
});
