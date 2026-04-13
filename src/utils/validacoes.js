export function validarProduto(form) {
  const erros = {};

  if (!form.nome || !form.nome.trim()) {
    erros.nome = "Nome obrigatorio.";
  }

  if (!form.categoria || !form.categoria.trim()) {
    erros.categoria = "Categoria obrigatoria.";
  }

  const quantidade = Number(form.quantidade);
  if (form.quantidade === "" || Number.isNaN(quantidade)) {
    erros.quantidade = "Quantidade deve ser numero inteiro.";
  } else if (!Number.isInteger(quantidade) || quantidade < 0) {
    erros.quantidade = "Quantidade deve ser inteiro maior ou igual a zero.";
  }

  const preco = Number(String(form.preco).replace(",", "."));
  if (form.preco === "" || Number.isNaN(preco)) {
    erros.preco = "Preco deve ser numero valido.";
  } else if (preco < 0) {
    erros.preco = "Preco deve ser maior ou igual a zero.";
  }

  return erros;
}

export function parseProdutoForm(form) {
  return {
    nome: form.nome.trim(),
    categoria: form.categoria.trim(),
    quantidade: Number(form.quantidade),
    preco: Number(String(form.preco).replace(",", "."))
  };
}
