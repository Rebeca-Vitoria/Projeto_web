const form = document.getElementById('form-compras');
const inputProduto = document.getElementById('produto');
const selectCategoria = document.getElementById('categoria');

// Atualiza o contador de produtos de uma categoria
function atualizarContador(categoria) {
  const lista = document.getElementById(`lista-${categoria}`);
  const contador = document.getElementById(`qtd-${categoria}`);
  contador.textContent = lista.children.length;
}

// Adiciona o item na lista correspondente ao enviar o formulário
form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nomeProduto = inputProduto.value.trim();
  const categoriaEscolhida = selectCategoria.value;

  if (nomeProduto === '') return;

  const listaDestino = document.getElementById(`lista-${categoriaEscolhida}`);

  // Cria o elemento <li> da lista ordenada
  const itemLista = document.createElement('li');

  // Cria o texto do produto (clicar marca/desmarca como comprado)
  const spanTexto = document.createElement('span');
  spanTexto.textContent = nomeProduto;
  spanTexto.classList.add('texto-item');
  spanTexto.title = 'Clique para marcar como comprado';

  spanTexto.addEventListener('click', function () {
    spanTexto.classList.toggle('comprado');
  });

  // Cria o botão X para excluir o item
  const btnExcluir = document.createElement('button');
  btnExcluir.textContent = '✖';
  btnExcluir.type = 'button';
  btnExcluir.classList.add('btn-excluir');
  btnExcluir.title = 'Excluir item';

  btnExcluir.addEventListener('click', function () {
    itemLista.remove();
    atualizarContador(categoriaEscolhida);
  });

  // Monta o item na tela
  itemLista.appendChild(spanTexto);
  itemLista.appendChild(btnExcluir);
  listaDestino.appendChild(itemLista);

  // Atualiza a quantidade da categoria e limpa o campo de texto
  atualizarContador(categoriaEscolhida);
  inputProduto.value = '';
  inputProduto.focus();
});
