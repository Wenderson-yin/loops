/* let cont = Number(prompt("digite um numero para contar de 2 em 2"))

let numero = 0

while(numero <= cont){
    alert(numero)
    numero += 2
} */


// numero contando de um a um
/* let cont = Number(prompt("digite um numero"))

let numero = 0

while(numero <= cont){
    alert(numero)
    numero++
} */

// numero ao contrario
/* let cont = Number(prompt("digite um numero"))

while(cont >= 1){
    alert(cont)
    cont--
} */
// contador de 2 em 2 so até 20
/* let cont = 20

let num = 0

while(num <= cont){
    alert(num)
    num += 2 
}*/
/* let senha = ""

while(senha !== "1234"){
    senha = prompt("digite a senha: ")
    if(senha !== "1234"){
        alert("Senha incorreta")
    }
} 
alert("acesso liberado")
 */


let n = Number(prompt("digite um numero"))

if(!isNaN(n)){
    let cont = 0
        while(cont <= 1000){
    document.write(n + " x "+ cont +": " + n * cont + "<br>")
    cont++
    }

    document.write("saiu do jogo")
}else{
alert("digite apenas numeros")
}