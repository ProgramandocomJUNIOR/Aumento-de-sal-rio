function calcular() {
    let sal,per,cal;
    sal = parseFloat(document.getElementById("salario").value);
    per = parseFloat(document.getElementById("percentual").value);
    cal = (sal * per) / 100;
    resultado.innerHTML = "O aumento de salário será de: R$ " + cal.toFixed(2) + "<br>O novo salário será de: R$ " + (parseFloat(sal) + cal).toFixed(2);
}