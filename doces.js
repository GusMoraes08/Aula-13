var doces = ["brigadeiro", "beijinho", "bala de coco"];

var listaCompartilhada = doces;

listaCompartilhada.push("paçoca");

listaCompartilhada[1] = "cajuzinho";

console.log("Lista original:", doces);

console.log("Lista compartilhada:", listaCompartilhada);