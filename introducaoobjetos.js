function cadastroAlunos() {
    var aluno = {
        nome: "João",
        idade: "33",
        curso: "Front end",
        modalidade: "semi-presencial",
        endereço: "Rua blablabla",
        cpf: "111.111.111.11",
        time: "mengão",
    }
}


    var aluno2 = aluno;

    aluno2.idade = 30;

    console.log(aluno); 
    console.log(aluno.nome);
    console.log(aluno.time);

    console.log 