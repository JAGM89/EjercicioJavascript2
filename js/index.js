const calcular=()=>{
    let n1=document.getElementById("nota1").value;
    let n2=document.getElementById("nota2").value;
    let n3=document.getElementById("nota3").value;


    if (n1===""||n1<0||n1>30) {
        alerta('No puede ser menor a 0 o mayor a 30, o valor en blanco en la Nota 1')
    }else if (n2===""||n2<0||n2>30) {
        alerta('No puede ser menor a 0 o mayor a 30, o valor en blanco en la Nota 2')
    }else if (n3===""||n3<0||n3>40) {
        alerta('No puede ser menor a 0 o mayor a 40, o valor en blanco en la Nota 3')
    } else {
        let resul=parseFloat(n1)+parseFloat(n2)+parseFloat(n3);
        if (resul >= 0 && resul <=59) {
            alerta('Reprobado')
        }else if (resul >= 60 && resul <=79) {
            alerta('Bueno')
        }else if (resul >= 80 && resul <=89) {
            alerta('Muy Bueno')
        }else if (resul >= 90 && resul <=100) {
            alerta('Sobresaliente')
        } else {
            alerta('Fuera')
        }
        document.getElementById("resultado").value=resul;
    }
}


const limpiar = () => {
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
    document.getElementById("resultado").value = "";
   
}

const alerta = (mensaje) => {
    Swal.fire({
        title: mensaje,
        icon: "warning"
    });
}


const bloquearNegativos = (id) => {
    const input = document.getElementById(id);

    input.addEventListener('keydown', function(e) {
        if (e.key === '-' || e.key === 'Subtract') {
            e.preventDefault();
        }
    });


}


bloquearNegativos("nota1");
bloquearNegativos("nota2");
bloquearNegativos("nota3");