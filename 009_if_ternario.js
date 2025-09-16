const aprovado  = true;
let mensagem = " ";
//modo no if tradicional
if(aprovado == true){
mensagem = "aprovado"
}else{
    mensagem = "Reprovado"
}

//operador ternário
//              condição        ? se verdadeiro : se falso
mensagem = (aprovado == true) ? "Parabéns, você foi aprovado!" : "Que pena, você foi reprovado!";