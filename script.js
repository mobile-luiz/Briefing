function calcularPreco() {
    const custoHora = parseFloat(document.getElementById('colaborador').value);
    const horas = parseFloat(document.getElementById('horas').value);
    const custosDiretos = parseFloat(document.getElementById('custosDiretos').value) || 0;
    
    const custoTotal = (custoHora * horas) + custosDiretos;

    // Premissas Globais (Simulado - Ideal vir da Planilha via API)
    const impostos = 0.15; // 15%
    const taxasFinanceiras = 0.05; // 5%
    const margemLucro = parseFloat(document.getElementById('margemLucro').value) / 100;

    // Lógica Markup Divisor
    const divisor = 1 - (impostos + taxasFinanceiras + margemLucro);
    const precoVenda = custoTotal / divisor;

    document.getElementById('precoFinal').innerText = precoVenda.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
    
    // Enviar para o Google Sheets
    enviarDadosParaPlanilha({custoTotal, precoVenda, margemLucro});
}

async function enviarDadosParaPlanilha(dados) {
    const URL_GAS = "https://script.google.com/macros/s/AKfycbyUYwI36yhDYtwL8QZc-tuPfHMPpqqoVp7FZtoxkuCvjaz-luVxhtG7dRmD_rpZiWqDLA/exec";
    await fetch(URL_GAS, {
        method: 'POST',
        body: JSON.stringify(dados)
    });
}