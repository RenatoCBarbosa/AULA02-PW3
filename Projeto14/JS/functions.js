document.getElementById('formIdade').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página
    
    // Obtém o valor da idade do formulário
    const idade = parseInt(document.getElementById('idade').value);
    
    // Chama a função para verificar a idade
    verificarIdade(idade);
});

function verificarIdade(idade) {
    if (idade >= 18) {
        var name = prompt ("Digite seu nome."); //var é variavel
        alert(name + ", você é maior de idade"); 
    } else {
        var name = prompt ("Digite seu nome.");
        alert(name + ", você é menor de idade");
    }
}