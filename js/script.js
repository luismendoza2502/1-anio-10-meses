
/* ==========================================
   1. ELEMENTOS PRINCIPALES
========================================== */

const botonSobre = document.getElementById("botonAbrirSobre");
const sobre = document.getElementById("sobre");
const pantallaSobre = document.getElementById("sobrePantalla");

const portada = document.getElementById("portada");
const contenido = document.getElementById("contenido");

const musica = document.getElementById("musica");
const botonMusica = document.getElementById("control-musica");
const textoMusica = document.getElementById("texto-musica");
const iconoMusica = document.getElementById("icono-musica");


/* ==========================================
   2. CONFIGURACIÓN DE FECHAS
========================================== */

// FECHA DE INICIO DE LA RELACIÓN
// 02 DE FEBRERO DE 2025 - 00:00

const FECHA_INICIO = Date.UTC(
    2025, 1, 2, 0, 0, 0
);

// PRÓXIMO ANIVERSARIO
// 02 DE FEBRERO DE 2027 - 00:00

const FECHA_ANIVERSARIO = Date.UTC(
    2027, 1, 2, 0, 0, 0
);

// DIFERENCIA HORARIA DE PERÚ: UTC-5
const DIFERENCIA_PERU = 5 * 60 * 60 * 1000;


/* ==========================================
   3. OBTENER LA HORA DE PERÚ
========================================== */

function obtenerHoraPeru() {

    // Convertimos la hora UTC a la hora peruana.
    // Se utiliza UTC para evitar depender de la
    // zona horaria de la computadora o del celular.

    return new Date(
        Date.now() - DIFERENCIA_PERU
    );
}


/* ==========================================
   4. FORMATO DE NÚMEROS
========================================== */

function formato(numero) {

    return String(numero).padStart(2, "0");

}


/* ==========================================
   5. CALCULAR EL TIEMPO DE RELACIÓN
========================================== */

function calcularTiempoRelacion(inicio, ahora) {

    const fechaInicio = new Date(inicio);

    let anios =
        ahora.getUTCFullYear() -
        fechaInicio.getUTCFullYear();

    let meses =
        ahora.getUTCMonth() -
        fechaInicio.getUTCMonth();

    let mesesTotales = anios * 12 + meses;

    // Calcular los meses completos transcurridos.

    function sumarMeses(fecha, cantidad) {

        return new Date(
            Date.UTC(
                fecha.getUTCFullYear(),
                fecha.getUTCMonth() + cantidad,
                fecha.getUTCDate(),
                fecha.getUTCHours(),
                fecha.getUTCMinutes(),
                fecha.getUTCSeconds()
            )
        );

    }

    let fechaBase = sumarMeses(
        fechaInicio,
        mesesTotales
    );

    if (fechaBase > ahora) {

        mesesTotales--;

        fechaBase = sumarMeses(
            fechaInicio,
            mesesTotales
        );

    }

    // Separar años y meses.

    anios = Math.floor(mesesTotales / 12);

    meses = mesesTotales % 12;

    // Calcular días, horas, minutos y segundos.

    let diferencia = ahora.getTime() - fechaBase.getTime();

    const dias = Math.floor(
        diferencia / 86400000
    );

    diferencia %= 86400000;

    const horas = Math.floor(
        diferencia / 3600000
    );

    diferencia %= 3600000;

    const minutos = Math.floor(
        diferencia / 60000
    );

    diferencia %= 60000;

    const segundos = Math.floor(
        diferencia / 1000
    );

    return {
        anios,
        meses,
        dias,
        horas,
        minutos,
        segundos
    };

}


/* ==========================================
   6. ACTUALIZAR TIEMPO QUE LLEVAMOS JUNTOS
========================================== */

function actualizarTiempoJuntos(ahora) {

    const tiempo = calcularTiempoRelacion(
        FECHA_INICIO,
        ahora
    );

    document.getElementById("anios").textContent =
        formato(tiempo.anios);

    document.getElementById("meses").textContent =
        formato(tiempo.meses);

    document.getElementById("dias").textContent =
        formato(tiempo.dias);

    document.getElementById("horas").textContent =
        formato(tiempo.horas);

    document.getElementById("minutos").textContent =
        formato(tiempo.minutos);

    document.getElementById("segundos").textContent =
        formato(tiempo.segundos);

}


/* ==========================================
   7. ACTUALIZAR ESTADÍSTICAS
========================================== */

function actualizarEstadisticas(ahora) {

    const diferencia =
        ahora.getTime() - FECHA_INICIO;

    const totalDias = Math.floor(
        diferencia / 86400000
    );

    const totalSemanas = Math.floor(
        totalDias / 7
    );

    const totalHoras = Math.floor(
        diferencia / 3600000
    );

    document.getElementById("totalDias").textContent =
        totalDias.toLocaleString("es-PE");

    document.getElementById("totalSemanas").textContent =
        totalSemanas.toLocaleString("es-PE");

    document.getElementById("totalHoras").textContent =
        totalHoras.toLocaleString("es-PE");

}


/* ==========================================
   8. CUENTA REGRESIVA AL 02/02/2027
========================================== */

function actualizarCuentaRegresiva(ahora) {

    const diferencia =
        FECHA_ANIVERSARIO - ahora.getTime();

    // SI YA LLEGÓ EL ANIVERSARIO

    if (diferencia <= 0) {

        document.getElementById("faltanDias").textContent = "00";

        document.getElementById("faltanHoras").textContent = "00";

        document.getElementById("faltanMinutos").textContent = "00";

        document.getElementById("faltanSegundos").textContent = "00";

        document.getElementById("mensajeAniversario").textContent =
            "¡Feliz aniversario, mi amor! Hoy cumplimos dos años juntos. ♥";

        return;

    }

    // CONVERTIR MILISEGUNDOS A TIEMPO

    let restante = Math.floor(
        diferencia / 1000
    );

    const dias = Math.floor(
        restante / 86400
    );

    restante %= 86400;

    const horas = Math.floor(
        restante / 3600
    );

    restante %= 3600;

    const minutos = Math.floor(
        restante / 60
    );

    const segundos = restante % 60;


    // MOSTRAR RESULTADOS

    document.getElementById("faltanDias").textContent =
        formato(dias);

    document.getElementById("faltanHoras").textContent =
        formato(horas);

    document.getElementById("faltanMinutos").textContent =
        formato(minutos);

    document.getElementById("faltanSegundos").textContent =
        formato(segundos);

    document.getElementById("mensajeAniversario").textContent =
        "¡Cada segundo nos acerca a nuestro segundo aniversario! ♥";

}


/* ==========================================
   9. FUNCIÓN GENERAL DEL CONTADOR
========================================== */

function actualizarContadorAmor() {

    const ahora = obtenerHoraPeru();

    if (ahora.getTime() < FECHA_INICIO) {
        return;
    }

    actualizarTiempoJuntos(ahora);

    actualizarEstadisticas(ahora);

    actualizarCuentaRegresiva(ahora);

}

// ACTUALIZAR AL CARGAR

actualizarContadorAmor();

// ACTUALIZAR CADA SEGUNDO

setInterval(
    actualizarContadorAmor,
    1000
);


/* ==========================================
   10. ANIMACIÓN DEL SOBRE
========================================== */

let regaloAbierto = false;

botonSobre.addEventListener("click", async function () {

    if (regaloAbierto) return;

    regaloAbierto = true;

    // ABRIR SOBRE

    sobre.classList.add("abriendo");

    // INTENTAR REPRODUCIR LA MÚSICA

    try {

        await musica.play();

        actualizarBotonMusica(true);

    } catch (error) {

        actualizarBotonMusica(false);

        console.log(
            "La música puede iniciarse desde el botón."
        );

    }

    // ESPERAR ANIMACIÓN

    setTimeout(function () {

        pantallaSobre.classList.add("cerrado");

// MOSTRAR LA PORTADA CON FOTO4
portada.classList.remove("oculto");

// MOSTRAR EL RESTO DEL CONTENIDO
contenido.classList.remove("oculto");

contenido.classList.add("aparecer");

// ACTUALIZAR CONTADOR
actualizarContadorAmor();

// INICIAR CORAZONES
iniciarCorazones();

// MOSTRAR LA PORTADA
portada.scrollIntoView({
    behavior: "smooth"
});
        // ACTUALIZAR CONTADOR AL MOSTRAR LA PÁGINA

        actualizarContadorAmor();

        // COMENZAR ANIMACIÓN DE CORAZONES

        iniciarCorazones();

        // IR A LA PRIMERA SECCIÓN

        document.getElementById("inicio").scrollIntoView({
            behavior: "smooth"
        });

    }, 1600);

});


/* ==========================================
   11. CONTROL DE MÚSICA
========================================== */

function actualizarBotonMusica(reproduciendo) {

    textoMusica.textContent = reproduciendo
        ? "Pausar música"
        : "Reproducir música";

    iconoMusica.textContent = reproduciendo
        ? "Ⅱ"
        : "♫";

}

botonMusica.addEventListener("click", async function () {

    if (musica.paused) {

        try {

            await musica.play();

            actualizarBotonMusica(true);

        } catch (error) {

            actualizarBotonMusica(false);

            console.log("No se pudo reproducir la música.");

        }

    } else {

        musica.pause();

        actualizarBotonMusica(false);

    }

});

// ACTUALIZAR ESTADO SI LA MÚSICA SE PAUSA O TERMINA

musica.addEventListener("pause", function () {
    actualizarBotonMusica(false);
});

musica.addEventListener("play", function () {
    actualizarBotonMusica(true);
});


/* ==========================================
   12. CORAZONES FLOTANTES
========================================== */

let intervaloCorazones = null;

function crearCorazon() {

    const corazon = document.createElement("span");

    corazon.textContent =
        Math.random() > 0.5 ? "♥" : "♡";

    corazon.style.position = "fixed";

    corazon.style.left =
        Math.random() * 100 + "vw";

    corazon.style.bottom = "-30px";

    corazon.style.zIndex = "2";

    corazon.style.pointerEvents = "none";

    corazon.style.color =
        Math.random() > 0.5
            ? "#d65b76"
            : "#e9aab7";

    corazon.style.fontSize =
        (12 + Math.random() * 18) + "px";

    corazon.style.opacity = "0.75";

    corazon.style.transition =
        "transform 6s linear, opacity 6s linear";

    document.body.appendChild(corazon);

    requestAnimationFrame(function () {

        corazon.style.transform =
            `translateY(-${window.innerHeight + 80}px) rotate(${Math.random() * 100 - 50}deg)`;

        corazon.style.opacity = "0";

    });

    setTimeout(function () {

        corazon.remove();

    }, 6200);

}

function iniciarCorazones() {

    if (intervaloCorazones !== null) return;

    intervaloCorazones = setInterval(
        crearCorazon,
        850
    );

}
