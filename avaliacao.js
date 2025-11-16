function calculaMedia(n4, n6) {
    return (n4 + n6) / 2;
}

var alunos = [
    { nome: "Ana", modulo: "Front-end", nota_4: 7, nota_6: 5 },
    { nome: "Carlos", modulo: "Back-end", nota_4: 4, nota_6: 3 },
    { nome: "Fernanda", modulo: "Banco de Dados", nota_4: 9, nota_6: 8 },
    { nome: "João", modulo: "Programação", nota_4: 6, nota_6: 6 },
    { nome: "Rafaela", modulo: "Lógica de Programação", nota_4: 5, nota_6: 8 }
];

for (var aluno of alunos) {
    var media = calculaMedia(aluno.nota_4, aluno.nota_6);
    var status = media >= 6 ? "aprovado" : "reprovado";

    console.log(
        `Aluno: ${aluno.nome} | Módulo: ${aluno.modulo} | Média: ${media.toFixed(1)} | Situação: ${status}`
    );
}
calculaMedia();