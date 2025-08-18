nota = 8;
recuperacion = false;

if(nota >= 7 && recuperacion == false){
    console.log("Paso");
}
else if(nota <=6 && recuperacion == true){
    console.log("Viene a Repcocición y a gastar pasaje");
}
else if(nota <=5 && recuperacion == false){
    console.log("Reprobado");
}