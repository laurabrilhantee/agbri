import React, { useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";
import FormInput from "../components/FormInput";
import ProductCard from "../components/ProductCard";
import { parseProdutoForm, validarProduto } from "../utils/validacoes";

export default function CadastroListagemScreen({
  navigation,
  produtos,
  onAdicionarProduto
}) {
  const [form, setForm] = useState({
    nome: "",
    categoria: "",
    quantidade: "",
    preco: ""
  });
  const [erros, setErros] = useState({});

  function atualizarCampo(campo, valor) {
    setForm((estadoAtual) => ({ ...estadoAtual, [campo]: valor }));
  }

  function cadastrarProduto() {
    const novosErros = validarProduto(form);
    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      Alert.alert("Formulario invalido", "Revise os campos destacados.");
      return;
    }

    const produto = parseProdutoForm(form);
    onAdicionarProduto(produto);

    setForm({
      nome: "",
      categoria: "",
      quantidade: "",
      preco: ""
    });
    setErros({});
    Alert.alert("Sucesso", "Produto cadastrado com sucesso.");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Cadastrar Produto</Text>

      <FormInput
        label="Nome"
        value={form.nome}
        onChangeText={(texto) => atualizarCampo("nome", texto)}
        placeholder="Ex: Arroz"
        error={erros.nome}
      />
      <FormInput
        label="Categoria"
        value={form.categoria}
        onChangeText={(texto) => atualizarCampo("categoria", texto)}
        placeholder="Ex: Alimentos"
        error={erros.categoria}
      />
      <FormInput
        label="Quantidade"
        value={form.quantidade}
        onChangeText={(texto) => atualizarCampo("quantidade", texto)}
        keyboardType="numeric"
        placeholder="Ex: 10"
        error={erros.quantidade}
      />
      <FormInput
        label="Preco"
        value={form.preco}
        onChangeText={(texto) => atualizarCampo("preco", texto)}
        keyboardType="decimal-pad"
        placeholder="Ex: 12.50"
        error={erros.preco}
      />

      <AppButton title="Cadastrar" onPress={cadastrarProduto} />
      <AppButton
        title="Voltar para Inicio"
        onPress={() => navigation.goBack()}
        secondary
      />

      <Text style={styles.sectionTitle}>Lista de Produtos</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard produto={item} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum produto cadastrado ainda.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 14
  },
  sectionTitle: {
    marginTop: 10,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: "700",
    color: "#0f766e"
  },
  emptyText: {
    marginTop: 8,
    color: "#475569"
  }
});
