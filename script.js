// Recupera histórico do localStorage
let historico = JSON.parse(localStorage.getItem("historicoTreinos")) || [];

// Configura gráfico de Score (Eletro)
let ctx = document.getElementById("graficoScore").getContext("2d");
let grafico = new Chart(ctx, {
    type: 'line',
    data: {
        labels: historico.map(h => h.dataHora),
        datasets: [{
            label: 'Score',
            data: historico.map(h => h.score),
            borderColor: 'cyan',
            backgroundColor: 'rgba(0,255,255,0.2)',
            fill: true,
            tension: 0.3
        }]
    },
    options: { scales: { y: { beginAtZero: true } } }
});

// Atualiza gráfico
function atualizarGrafico() {
    grafico.data.labels = historico.map(h => h.dataHora);
    grafico.data.datasets[0].data = historico.map(h => h.score);
    grafico.update();
}

// Função principal
function gerarScore() {
    let nome = document.getElementById("nomeAtleta").value.trim();
    let distancia = Number(document.getElementById("distancia").value);
    let unidade = document.getElementById("unidadeDistancia").value;
    let tempo = Number(document.getElementById("tempo").value);
    let velocidade = Number(document.getElementById("velocidade").value);
    let batimentos = Number(document.getElementById("batimentos").value);

    // validação básica
    if (!nome || isNaN(distancia) || !unidade || isNaN(tempo) || isNaN(velocidade) || isNaN(batimentos)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Converte metros para km se necessário
    let distanciaFinal = unidade === "m" ? distancia / 1000 : distancia;

    // Calcula Score
    let score = Math.round((distanciaFinal * 10) + (velocidade * 15) - (tempo * 0.5) - (batimentos * 0.1));

    // Define Nível
    let nivel = "Iniciante";
    if (score >= 50 && score < 100) nivel = "Intermediário";
    if (score >= 100 && score < 160) nivel = "Avançado";
    if (score >= 160) nivel = "Elite";

    // Sugestão de treino
    let sugestao = "Treino leve";
    if (score < 50) sugestao = "Treino mais intenso";
    else if (score >= 50 && score < 100) sugestao = "Treino moderado";
    else if (score >= 100 && score < 160) sugestao = "Treino avançado";
    else sugestao = "Treino de elite";

    // Evolução
    let ultimo = [...historico].reverse().find(h => h.nome === nome);
    let evolucao = "Treino anterior não encontrado.";
    if (ultimo) {
        if (score > ultimo.score) evolucao = "Melhorou ✅";
        else if (score < ultimo.score) evolucao = "Piorou ⚠️";
        else evolucao = "Mantido ➖";
    }

    // Condição cardíaca
    let condicaoCardiaca = "Boa ❤️";
    if (batimentos > 180) condicaoCardiaca = "Atenção: batimentos altos ⚠️";
    else if (batimentos < 50) condicaoCardiaca = "Atenção: batimentos baixos ⚠️";

    // Atualiza cards
    document.getElementById("cardAtleta").innerText = nome;
    document.getElementById("cardDistancia").innerText = `${distancia} ${unidade} (${distanciaFinal.toFixed(2)} km)`;
    document.getElementById("cardScore").innerText = score;
    document.getElementById("cardNivel").innerText = nivel;
    document.getElementById("cardSugestao").innerText = sugestao;
    document.getElementById("cardEvolucao").innerText = evolucao;
    document.getElementById("cardCardiaca").innerText = condicaoCardiaca;

    // Atualiza laudo
    document.getElementById("relatorio").innerText =
`Atleta: ${nome}
Distância: ${distancia} ${unidade} (${distanciaFinal.toFixed(2)} km)
Score: ${score} (${nivel})
Evolução: ${evolucao}
Cond. cardíaca: ${condicaoCardiaca}
Sugestão: ${sugestao}`;

    // Salva histórico
    let dataHora = new Date().toLocaleString();
    historico.push({ nome, score, nivel, sugestao, dataHora });
    localStorage.setItem("historicoTreinos", JSON.stringify(historico));

    atualizarGrafico();

    // Limpa campos
    document.getElementById("nomeAtleta").value = "";
    document.getElementById("distancia").value = "";
    document.getElementById("tempo").value = "";
    document.getElementById("velocidade").value = "";
    document.getElementById("batimentos").value = "";
}
