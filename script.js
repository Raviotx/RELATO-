// Ex.: botão enviar
document.getElementById('enviar').addEventListener('click', function(){
  // validações...
  const carta = document.getElementById('carta');
  carta.classList.remove('hidden'); // mostra a carta
});
