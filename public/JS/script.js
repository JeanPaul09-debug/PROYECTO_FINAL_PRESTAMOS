// VECTORES DONDE SE GUARDA LA INFORMACION DE LOS CLIENTES
let nombres = [];
let fechas = [];
let profesiones = [];
let promedios = [];

// PROMEDIO MINIMO PARA APROBAR EL PRESTAMO
const MINIMO_APROBADO = 3000000;

// VALOR MINIMO
const SALARIO_MINIMO = 50;

// LIMITES DE EDAD
const EDAD_MINIMA = 18;
const EDAD_MAXIMA = 88;

// VIDEO CORPORATIVO 
const URL_VIDEO = "https://www.youtube.com/watch?v=ot003Sku_RU";

// PROMEDIO CALCULADO PARA EL CLIENTE QUE ESTA EN EL FORMULARIO
let promedioActual = null;

// FUNCION DE LOGIN
function ingresar() {
    const usuario = document.getElementById("usuario").value;
    const clave = document.getElementById("clave").value;
    const mensaje = document.getElementById("mensaje");

    if (usuario === "" || clave === "") {
        mensaje.innerText = "DEBE INGRESAR USUARIO Y CONTRASEÑA";
        return;
    }

    if (usuario === "Admin1" && clave === "Empresa1") {
        location.href = "principal.html";
    } else {
        mensaje.innerText = "USUARIO O CONTRASEÑA INCORRECTOS";
    }
}

// FUNCION PARA CAMBIAR ENTRE LAS PESTAÑAS
function mostrarPestana(id) {
    document.getElementById("quienes").classList.add("oculto");
    document.getElementById("registro").classList.add("oculto");
    document.getElementById(id).classList.remove("oculto");

    document.getElementById("tabQuienes").classList.remove("activa");
    document.getElementById("tabRegistro").classList.remove("activa");

    if (id === "quienes") {
        document.getElementById("tabQuienes").classList.add("activa");
    } else {
        document.getElementById("tabRegistro").classList.add("activa");
    }
}


function abrirVideo() {
    window.open(URL_VIDEO, "_blank");
}

// FUNCION PARA CERRAR SESION 
function cerrarSesion() {
    location.href = "index.html";
}

// FUNCION PARA VALIDAR QUE EL SALARIO SOLO TENGA NUMEROS
function esNumero(valor) {
    return /^[0-9]+$/.test(valor);
}

// FUNCION PARA VALIDAR QUE EL NOMBRE SOLO TENGA LETRAS Y ESPACIOS
function esNombreValido(valor) {
    return /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(valor);
}

// FUNCION PARA CALCULAR LA EDAD A PARTIR DE LA FECHA DE NACIMIENTO
function calcularEdad(fechaNacimiento) {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    return edad;
}

// FUNCION PARA CALCULAR EL PROMEDIO 
function calcularPromedio() {
    const salario1 = document.getElementById("salario1").value;
    const salario2 = document.getElementById("salario2").value;
    const salario3 = document.getElementById("salario3").value;
    const resultado = document.getElementById("resultado");

    resultado.className = "";

    if (salario1 === "" || salario2 === "" || salario3 === "") {
        promedioActual = null;
        resultado.innerText = "DEBE INGRESAR LOS 3 SALARIOS";
        return;
    }

    // LOS 3 SALARIOS DEBEN SER NUMEROS
    if (!esNumero(salario1) || !esNumero(salario2) || !esNumero(salario3)) {
        promedioActual = null;
        resultado.innerText = "LOS SALARIOS SOLO DEBEN CONTENER NUMEROS";
        return;
    }

    // SALARIOS MAYORESA A $50
    if (Number(salario1) < SALARIO_MINIMO || Number(salario2) < SALARIO_MINIMO || Number(salario3) < SALARIO_MINIMO) {
        promedioActual = null;
        resultado.innerText = "LOS SALARIOS NO PUEDEN SER MENORES A $50";
        return;
    }

    const promedio = (Number(salario1) + Number(salario2) + Number(salario3)) / 3;
    promedioActual = promedio;

    if (promedio > MINIMO_APROBADO) {
        resultado.className = "aprobado";
        resultado.innerText = "Promedio: $" + formatearPesos(promedio) + " - PRESTAMO APROBADO";
    } else {
        resultado.className = "rechazado";
        resultado.innerText = "Promedio: $" + formatearPesos(promedio) + " - PRESTAMO RECHAZADO";
    }
}

// FUNCION PARA GUARDAR AL CLIENTE EN LOS 4 VECTORES
function guardarCliente() {
    const nombre = document.getElementById("nombre").value.trim();
    const fecha = document.getElementById("fecha").value;
    const profesion = document.getElementById("profesion").value.trim();
    const resultado = document.getElementById("resultado");

    if (nombre === "" || fecha === "" || profesion === "") {
        resultado.className = "rechazado";
        resultado.innerText = "COMPLETE TODOS LOS CAMPOS";
        return;
    }

    // EL NOMBRE NO PUEDE CONTENER NUMEROS O SIMBOLOS
    if (!esNombreValido(nombre)) {
        resultado.className = "rechazado";
        resultado.innerText = "EL NOMBRE SOLO PUEDE CONTENER LETRAS";
        return;
    }

    // PRESTAMO SOLO A MAYORES DE EDAD Y RECHAZA FECHAS NO VALIDAS
    const edad = calcularEdad(fecha);

    if (edad < EDAD_MINIMA || edad > EDAD_MAXIMA) {
        resultado.className = "rechazado";
        resultado.innerText = "EL CLIENTE DEBE SER MAYOR DE " + EDAD_MINIMA + " AÑOS";
        return;
    }

    // SI NO SE HA CALCULADO EL PROMEDIO NO SE PUEDE GUARDAR
    if (promedioActual === null) {
        resultado.className = "rechazado";
        resultado.innerText = "PRIMERO CALCULE EL PROMEDIO";
        return;
    }

    nombres.push(nombre);
    fechas.push(fecha);
    profesiones.push(profesion);
    promedios.push(promedioActual);

    mostrarClientes();
    limpiarCampos();
}

// FUNCION PARA MOSTRAR LOS CLIENTES GUARDADOS EN LA TABLA
function mostrarClientes() {
    let filas = "";

    for (let i = 0; i < nombres.length; i++) {
        const aprobado = promedios[i] > MINIMO_APROBADO;
        const estado = aprobado ? "APROBADO" : "RECHAZADO";
        const claseFila = aprobado ? "fila-aprobada" : "fila-rechazada";

        filas += `
        <tr class="${claseFila}">
            <td>${nombres[i]}</td>
            <td>${fechas[i]}</td>
            <td>${profesiones[i]}</td>
            <td>$${formatearPesos(promedios[i])}</td>
            <td>${estado}</td>
        </tr>
        `;
    }

    document.getElementById("tabla").innerHTML = filas;
}

// FUNCION PARA ACOTAR EL CALENDARIO
function configurarRangoFecha() {
    const campoFecha = document.getElementById("fecha");

    if (campoFecha === null) {
        return;
    }

    const hoy = new Date();
    const fechaMax = new Date(hoy.getFullYear() - EDAD_MINIMA, hoy.getMonth(), hoy.getDate());
    const fechaMin = new Date(hoy.getFullYear() - EDAD_MAXIMA, hoy.getMonth(), hoy.getDate());

    campoFecha.max = fechaMax.toISOString().split("T")[0];
    campoFecha.min = fechaMin.toISOString().split("T")[0];
}

configurarRangoFecha();

// FUNCION PARA LIMPIAR EL FORMULARIO
function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("profesion").value = "";
    document.getElementById("salario1").value = "";
    document.getElementById("salario2").value = "";
    document.getElementById("salario3").value = "";
    promedioActual = null;
}

// FUNCION PARA MOSTRAR LOS VALORES CON PUNTOS DE MILES
function formatearPesos(valor) {
    return Math.round(valor).toLocaleString("es-CO");
}
