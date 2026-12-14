const TOTAL_VAGAS = 10;
let veiculosGuardados = 0;
let valorArrecadado = 0;

const form = document.getElementById('form-entrada');
const inputPlaca = document.getElementById('placa');
const selectTipo = document.getElementById('tipo-veiculo');
const inputHoras = document.getElementById('horas');
const aviso = document.getElementById('aviso');
const listaVeiculos = document.getElementById('lista-veiculos');

const elVagasLivres = document.getElementById('vagas-livres');
const elVeiculosGuardados = document.getElementById('veiculos-guardados');
const elValorTotal = document.getElementById('valor-total');

// Calcula o valor exato conforme as regras da atividade
function calcularTarifa(tipo, horas) {
  const tabela = {
    carro: { fixo: 12, extra: 3 },
    moto: { fixo: 7, extra: 2 },
    caminhao: { fixo: 25, extra: 5 }
  };

  const regra = tabela[tipo];

  if (horas <= 2) {
    return regra.fixo;
  } else {
    const horasExtras = horas - 2;
    return regra.fixo + (horasExtras * regra.extra);
  }
}

// Atualiza o painel superior
function atualizarPainel() {
  elVagasLivres.textContent = TOTAL_VAGAS - veiculosGuardados;
  elVeiculosGuardados.textContent = veiculosGuardados;
  elValorTotal.textContent = valorArrecadado.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  aviso.textContent = '';

  if (veiculosGuardados >= TOTAL_VAGAS) {
    aviso.textContent = '⚠️ Estacionamento lotado! Não há vagas disponíveis.';
    return;
  }

  const placa = inputPlaca.value.trim().toUpperCase();
  const tipo = selectTipo.value;
  const horas = parseInt(inputHoras.value);

  if (placa === '' || isNaN(horas) || horas < 1) {
    aviso.textContent = '⚠️ Preencha a placa e um tempo válido em horas.';
    return;
  }

  const valor = calcularTarifa(tipo, horas);
  const nomesTipo = {
    carro: '🚗 Carro',
    moto: '🏍️ Moto',
    caminhao: '🚚 Caminhão'
  };

  veiculosGuardados++;
  valorArrecadado += valor;
  atualizarPainel();

  const card = document.createElement('div');
  card.classList.add('item-veiculo');

  const valorFormatado = valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  card.innerHTML = `
    <div class="dados-veiculo">
      <strong>${nomesTipo[tipo]} • Placa: ${placa}</strong>
      <p>Permanência: ${horas} hora(s)</p>
    </div>
    <div class="acoes-veiculo">
      <span class="valor-cobrado">${valorFormatado}</span>
      <button type="button" class="btn-sair">Liberar Vaga</button>
    </div>
  `;

  card.querySelector('.btn-sair').addEventListener('click', function () {
    card.remove();
    veiculosGuardados--;
    aviso.textContent = '';
    atualizarPainel();
  });

  listaVeiculos.appendChild(card);

  inputPlaca.value = '';
  inputHoras.value = '';
  inputPlaca.focus();
});
