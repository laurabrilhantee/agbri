import React, { useMemo, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/HomeScreen";
import CadastroListagemScreen from "./src/screens/CadastroListagemScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [produtos, setProdutos] = useState([]);

  function adicionarProduto(novoProduto) {
    setProdutos((estadoAtual) => [
      ...estadoAtual,
      {
        ...novoProduto,
        id: `${Date.now()}-${Math.random()}`
      }
    ]);
  }

  const totalEstoque = useMemo(() => {
    return produtos.reduce((acc, produto) => {
      return acc + produto.preco * produto.quantidade;
    }, 0);
  }, [produtos]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#0f766e" },
          headerTintColor: "#ffffff",
          contentStyle: { backgroundColor: "#f7f7f5" }
        }}
      >
        <Stack.Screen name="Inicio">
          {(props) => (
            <HomeScreen
              {...props}
              quantidadeProdutos={produtos.length}
              totalEstoque={totalEstoque}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="CadastroListagem"
          options={{ title: "Cadastro e Listagem" }}
        >
          {(props) => (
            <CadastroListagemScreen
              {...props}
              produtos={produtos}
              onAdicionarProduto={adicionarProduto}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
