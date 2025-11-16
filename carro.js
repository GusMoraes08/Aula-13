class Carro {
  constructor(marca, modelo, ano, cor) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
    this.cor = cor;
  }
  descricao() {
    return `${this.marca} ${this.modelo} (${this.ano}) - Cor: ${this.cor}`;
  }
}
let fusca = new Carro("Volkswagen", "Fusca", 1972, "azul");
let chevette = new Carro("Chevrolet", "Chevette", 1980, "bege");
console.log(fusca.descricao());
console.log(chevette.descricao());