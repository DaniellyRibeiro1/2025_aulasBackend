let diaSemana = 'Sexta'
switch (diaSemana){
    case 'segunda': //if  (diaSemana == 'segunda')
    console.log('Hoje tem SENAI');
    break;
    case 'terça': //else if  (diaSemana == 'segunda')
    console.log('Hoje tem SENAI');
    break;
    case 'quarta': //else if  (diaSemana == 'quarta' || diaSemana == 'quinta' || diaSemana)
    case 'quinta':
    case 'sexta':
    console.log('Hoje tem aula do SESI');
    break;
    default:        //else
        console.log('Hoje não tem aula');
        break;



}