function Calcularimc() { //definindo uma função

    //entrada de dados
    let Peso1 = document.getElementById("peso").value;
    let Alt1 = document.getElementById("altura").value;

    //processamento
    let valorImc = Peso1 / (Alt1 * Alt1);

    //saída
    document.getElementById("resultado").textContent = "O seu IMC é: " + valorImc;
}