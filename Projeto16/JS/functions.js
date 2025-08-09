document.getElementById('formIdade').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const idade = parseInt(document.getElementById('idade').value);
    const nome = document.getElementById('nome').value;
    
    const idade2 = parseInt(document.getElementById('idade2').value);
    const nome2 = document.getElementById('nome2').value;

    verificarIdade(idade, nome, idade2, nome2);
});

function verificarIdade(idade, nome, idade2, nome2) {
    if (idade >= idade2) 
        {
        alert(nome +" tem "+ idade +" sendo mais velho que "+ nome2)
        //alert(nome + " é mais velho que " + nome2);
    } 
    else
    {   
        alert(nome +" tem "+ idade +" sendo mais novo que "+ nome2)
        //alert(nome + " é mais novo que "+ nome2);
    }

}