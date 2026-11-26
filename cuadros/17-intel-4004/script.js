
// ======================================
// MUSEO DIGITAL - INTEL 4004
// Archivo de interactividad
// ======================================


// 1. CAMBIAR ENTRE MODO OSCURO Y CLARO

const botonTema = document.createElement("button");

botonTema.textContent = "☀️ Cambiar tema";
botonTema.className = "boton-tema";

document.body.appendChild(botonTema);

botonTema.addEventListener("click", function() {

    document.body.classList.toggle("modo-claro");

    if (document.body.classList.contains("modo-claro")) {
        botonTema.textContent = "🌙 Modo oscuro";
    } else {
        botonTema.textContent = "☀️ Modo claro";
    }

});


// 2. AUMENTAR EL TAMAÑO DEL TEXTO

const botonTexto = document.createElement("button");

botonTexto.textContent = "A+ Tamaño del texto";
botonTexto.className = "boton-texto";

document.body.appendChild(botonTexto);

let textoGrande = false;

botonTexto.addEventListener("click", function() {

    textoGrande = !textoGrande;

    document.body.classList.toggle("texto-grande", textoGrande);

    botonTexto.textContent = textoGrande
        ? "A- Texto normal"
        : "A+ Aumentar texto";

});


// 3. INDICADOR DE PROGRESO DE LECTURA

const barraProgreso = document.createElement("div");

barraProgreso.className = "barra-progreso";

const progreso = document.createElement("div");

progreso.className = "progreso";

barraProgreso.appendChild(progreso);

document.body.prepend(barraProgreso);


window.addEventListener("scroll", function() {

    const alturaTotal =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const posicion = window.scrollY;

    const porcentaje = alturaTotal > 0
        ? (posicion / alturaTotal) * 100
        : 0;

    progreso.style.width = porcentaje + "%";

});


// 4. MENSAJE DE BIENVENIDA EN LA CONSOLA

console.log("Bienvenido al Museo Digital del Intel 4004.");

console.log("Explora la historia del primer microprocesador comercial.");

