document.getElementById('formIdade').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página
    
    // Obtém o valor da idade do formulário
    const idade = parseInt(document.getElementById('idade').value);
    const nome = document.getElementById('nome').value;
    
    // Chama a função para verificar a idade
    verificarIdade(idade, nome);
});

function verificarIdade(idade, nome) {
    if (idade >= 18) {
        alert(nome + " Você é maior de idade");
    } else {
        alert(nome + " Você é menor de idade");
    }
}