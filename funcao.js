var a = 7;

function soma(valor) {
    valor = valor + 5;
    console.log("parâmetro", a);
}

soma(a);

console.log("Variável", a);

/////////////////////////////////////////////////////////////////////////////////////////     

const nomesArray = ["Papai Noel", "Vovó Mafalda", "Coelhinho da Páscoa"];

function nomes(nome){
    nome[1] = "Fada do Dente";

    console.log(nome);
}

nomes(nomesArray);

console.log(nomesArray);