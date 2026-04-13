# Avaliacao Geral - Aplicacao Mobile em React Native

## Integrantes do grupo
- Luiz H.
- Isabella M.
- Alessa R.
- Guilherme B.

## Descricao
Aplicacao mobile desenvolvida em React Native para cadastro e listagem de produtos.

## Requisitos atendidos
- Desenvolvida em React Native.
- Possui 2 telas: `Inicio` e `CadastroListagem`.
- Implementa navegacao entre telas com React Navigation.
- Possui formulario com validacoes:
  - campos obrigatorios (`nome` e `categoria`);
  - `quantidade` numerica inteira e >= 0;
  - `preco` numerico e >= 0.
- Utiliza componentes reutilizaveis:
  - `AppButton`
  - `FormInput`
  - `ProductCard`
- Exibe dados em tela com `FlatList`.
- Possui fluxo funcional completo (inicio -> cadastro/listagem -> voltar).

## Estrutura do projeto
- `ag-mobile/App.js`
- `ag-mobile/src/screens/HomeScreen.js`
- `ag-mobile/src/screens/CadastroListagemScreen.js`
- `ag-mobile/src/components/AppButton.js`
- `ag-mobile/src/components/FormInput.js`
- `ag-mobile/src/components/ProductCard.js`
- `ag-mobile/src/utils/validacoes.js`

## Como executar
```bash
cd ag-mobile
npm install
npx expo start
