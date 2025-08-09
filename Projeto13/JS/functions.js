document.getElementById('formIdade').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página
    
    // Obtém o valor da idade do formulário
    const idade = parseInt(document.getElementById('idade').value);
    
    // Chama a função para verificar a idade
    verificarIdade(idade);
});

function verificarIdade(idade) {
    if (idade >= 18) {
        alert("Você é maior de idade");
    } else {
        alert("Você é menor de idade");
    }
}