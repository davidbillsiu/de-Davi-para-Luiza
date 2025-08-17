const dataInicio = new Date("2025-05-17T00:00:00");
const agora = new Date();

function atualizarTempo() {
  const agora = new Date();
  const diferenca = agora - dataInicio;

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = agora.getHours();
  const minutos = agora.getMinutes();
  const segundos = agora.getSeconds();

  const tempoTexto = `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;

  document.getElementById("tempo-juntos").textContent = tempoTexto;
}

setInterval(atualizarTempo, 1000);
