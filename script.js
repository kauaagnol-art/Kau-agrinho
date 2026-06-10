function calcularEconomia() {
    // Pega o valor digitado pelo usuário
    const tamanhoArea = document.getElementById('tamanho').value;
    const resultadoDiv = document.getElementById('resultado');

    // Validação simples para garantir que o usuário digitou um número válido
    if (tamanhoArea === "" || tamanhoArea <= 0) {
        resultadoDiv.className = "result-box"; // Remove o 'hidden'
        resultadoDiv.style.borderLeftColor = "#ff5252"; // Borda vermelha para erro
        resultadoDiv.innerHTML = "<strong>Por favor, digite um tamanho de área válido maior que zero.</strong>";
        return;
    }

    // Base de cálculo fictícia: economia média de 40 litros de água por m² ao mês
    const litrosEconomizados = tamanhoArea * 40;

    // Mostra o resultado na tela com formatação
    resultadoDiv.className = "result-box"; // Garante que o bloco apareça
    resultadoDiv.style.borderLeftColor = "#81c784"; // Borda verde de sucesso
    resultadoDiv.innerHTML = `
        <h3>¡Parabéns pelo interesse!</h3>
        <p>Ao utilizar o gotejamento em uma área de <strong>${tamanhoArea} m²</strong>, você economizará aproximadamente <strong>${litrosEconomizados} litros</strong> de água por mês em comparação aos métodos tradicionais de irrigação.</p>
    `;
}