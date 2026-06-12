class Parquimetro {
    constructor() {
        // Definição das tarifas com base no enunciado
        this.tarifas = [
            { valor: 3.00, tempo: 120 }, // Tempo máximo
            { valor: 1.75, tempo: 60  },
            { valor: 1.00, tempo: 30  }
        ];
    }

    // O método AGORA está dentro da classe correta e sem o ";" impeditivo
    processarPagamento(valorInserido) {
        // Validação inicial para valor insuficiente 
        if (valorInserido < 1.00) {
            return {
                sucesso: false,
                mensagem: "Valor insuficiente. O valor mínimo é R$ 1,00."
            };
        }   
            
        let tempoCalculado = 0;
        let troco = 0;

        // Se o valor for exatamente igual ou maior que o limite máximo (R$ 3,00)
        if (valorInserido >= 3.00) {
            tempoCalculado = 120; 
            troco = valorInserido - 3.00; 
        }
        // Se o valor estiver entre R$ 1,75 e R$ 2,99
        else if (valorInserido >= 1.75) {
            tempoCalculado = 60; 
            troco = valorInserido - 1.75; 
        }
        // Se o valor estiver entre R$ 1,00 e R$ 1,74
        else if (valorInserido >= 1.00) {
            tempoCalculado = 30; 
            troco = valorInserido - 1.00; 
        }

        return {
            sucesso: true,
            tempo: tempoCalculado,
            troco: parseFloat(troco.toFixed(2)) 
        };
    }
} // Chave de fechamento da classe Parquimetro vai AQUI no final dela!

// -- INTERAÇÃO COM O DOM --

// Garante que o script espere a página HTML carregar 100%
document.addEventListener('DOMContentLoaded', function() {

    // Instanciação do objeto Parquimetro
    const meuparquimetro = new Parquimetro();

    // Captura dos elementos do HTML (Corrigido para 'parquimetroForm')
    const form = document.getElementById('parquimetroForm');
    const resultadoDiv = document.getElementById('resultado');

    // Só adiciona o evento se o formulário realmente existir na página
    if (form && resultadoDiv) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Previne o comportamento padrão de recarregar a página

            // Captura do valor inserido pelo usuário
            const inputValor = document.getElementById('valorInserido');
            const valor = parseFloat(inputValor.value);

            // Execução da lógica através do nosso objeto da classe Parquimetro
            const resultado = meuparquimetro.processarPagamento(valor);

            // Limpa classes anteriores de estilo do bloco de resultado
            resultadoDiv.className = 'resultado-box';

            // Exibição dos resultados na interface gráfica
            if (!resultado.sucesso) {
                resultadoDiv.classList.add('erro');
                // Corrigido o '<' que faltava no strong antes
                resultadoDiv.innerHTML = `<p><strong>Aviso:</strong> ${resultado.mensagem}</p>`;
            } else {
                resultadoDiv.classList.add('sucesso');
                resultadoDiv.innerHTML = `
                    <p><strong>Pagamento Confirmado!</strong></p>
                    <p>Tempo concedido: <strong>${resultado.tempo} minutos</strong></p>
                    <p>Troco a receber: <strong>R$ ${resultado.troco.toFixed(2).replace('.', ',')}</strong></p>
                `;
            }
        });
    }
});