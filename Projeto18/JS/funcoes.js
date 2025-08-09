document.getElementById('formIdade').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página
    
    // Obtém os valores do formulário
    const idade = parseInt(document.getElementById('idade').value);
    const nome = document.getElementById('nome').value;
    const idade2 = parseInt(document.getElementById('idade2').value);
    const nome2 = document.getElementById('nome2').value;
    
    // Chama a função para verificar a idade e exibir no textarea
    verificarIdade(idade, nome, idade2, nome2);
});

function verificarIdade(idade, nome, idade2, nome2) {
    const textareaResultado = document.getElementById('resultado');
    const textareaResultado2 = document.getElementById('resultado2')
    
    textareaResultado.value = nome + ", você tem " + idade + " anos";

    textareaResultado2.value = nome2 + ", você tem " + idade2 + " anos";
}