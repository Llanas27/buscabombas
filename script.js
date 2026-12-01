//Variables ==============================================================================================================================================

//Menu Principal -----------------------------------------------------------------------------------------------------------------------------------------

const CONTENEDOR_ID = "tablero";

const IDS = {
    MODOS: "btnModos",
    TUTORIAL: "btnTutorial",
    NORMAL: "btnNormal",
    CONTRARRELOJ: "btnContrarreloj",
    INICIAR_CONTRARRELOJ: "btnIniciarContrarreloj",
    PRINCIPIANTE: "btnPrincipiante",
    INTERMEDIO: "btnIntermedio",
    EXPERTO: "btnExperto",
    PERSONALIZADO: "btnPersonalizado",
    VOLVER_INICIO: "btnVolverInicio",
    VOLVER_MODOS: "btnVolverModos",
    INICIAR_CUSTOM: "btnIniciarCustom"
};

let modoSeleccionado = "normal"; // "normal" o "contrareloj"

//Tutorial Interactivo -----------------------------------------------------------------------------------------------------------------------------------

let pasoTutorialActual = 0;

const PASOS_TUTORIAL = [
    {
        titulo: "1. OBJETIVO DEL JUEGO",
        texto: "Despeja todas las casillas seguras del campo minado sin detonar ninguna bomba. Tu primer clic siempre abre una zona segura.",
        renderDemo: (contenedorDemo, pista) => {
            pista.textContent = "Haz clic en el centro para despejar";
            const grid = document.createElement("div");
            grid.className = "tutorial-grid";

            const nums = [1, 1, 1, 1, 0, 1, 1, 1, 1];
            const celdas = [];

            for (let i = 0; i < 9; i++) {
                const cel = document.createElement("button");
                cel.className = "casillas";
                cel.addEventListener("click", () => {
                    celdas.forEach((c, idx) => {
                        if (idx === 0) return;
                        c.classList.remove("casillas");
                        c.classList.add("limpio");
                        if (nums[idx] > 0) {
                            c.textContent = nums[idx];
                            c.classList.add(`bomba${nums[idx]}`);
                        }
                    });
                    pista.textContent = "¡Zona segura despejada!";
                });
                celdas.push(cel);
                grid.appendChild(cel);
            }
            contenedorDemo.append(grid, pista);
        }
    },
    {
        titulo: "2. DETECTAR BOMBAS",
        texto: "Cada número indica cuántas bombas hay ocultas en las 8 casillas que lo rodean (arriba, abajo, lados y diagonales).",
        renderDemo: (contenedorDemo, pista) => {
            pista.textContent = "Haz clic en el '2' para ver su alcance";
            const grid = document.createElement("div");
            grid.className = "tutorial-grid";
            const celdas = [];
            let revelado = false;

            for (let i = 0; i < 9; i++) {
                const cel = document.createElement("button");
                if (i === 4) {
                    cel.className = "limpio bomba2";
                    cel.textContent = "2";
                    cel.addEventListener("click", () => {
                        revelado = !revelado;
                        celdas.forEach((c, idx) => {
                            if (idx === 4) return;
                            c.classList.toggle("casilla-resaltada", revelado);
                            if (idx === 0 || idx === 8) {
                                c.classList.toggle("casillas", !revelado);
                                c.classList.toggle("bomba", revelado);
                            }
                        });
                        pista.textContent = revelado
                            ? "2 bombas ocultas en sus 8 vecinas"
                            : "Haz clic en el '2' para ver su alcance";
                    });
                } else {
                    cel.className = "casillas";
                }
                celdas.push(cel);
                grid.appendChild(cel);
            }
            contenedorDemo.append(grid, pista);
        }
    },
    {
        titulo: "3. COLOCAR BANDERAS",
        texto: "Cuando deduzcas dónde hay una bomba, haz CLIC DERECHO sobre la casilla para marcarla con una bandera y evitar abrirla por accidente.",
        renderDemo: (contenedorDemo, pista) => {
            pista.textContent = "Haz clic derecho sobre las casillas";
            const grid = document.createElement("div");
            grid.className = "tutorial-grid";
            const layout = [
                "oculta", "1", "limpia",
                "1", "1", "limpia",
                "limpia", "limpia", "limpia"
            ];

            layout.forEach((tipo) => {
                const cel = document.createElement("button");
                if (tipo === "oculta") {
                    cel.className = "casillas";
                    cel.addEventListener("contextmenu", (e) => {
                        e.preventDefault();
                        cel.classList.toggle("bandera");
                        pista.textContent = cel.classList.contains("bandera")
                            ? "¡Bandera colocada! Casilla protegida"
                            : "Haz clic derecho sobre las casillas";
                    });
                } else {
                    cel.className = "limpio";
                    if (tipo === "1") {
                        cel.textContent = "1";
                        cel.classList.add("bomba1");
                    }
                }
                grid.appendChild(cel);
            });
            contenedorDemo.append(grid, pista);
        }
    },
    {
        titulo: "4. DESPEJAR CASILLAS VECINAS",
        texto: "Haz CLIC IZQUIERDO sobre el número de una casilla limpia para despejar de golpe el resto de sus vecinos.",
        renderDemo: (contenedorDemo, pista) => {
            pista.textContent = "Haz clic izquierdo en el '1' central";
            const grid = document.createElement("div");
            grid.className = "tutorial-grid";
            const celdas = [];

            const reiniciarDemo = () => {
                celdas.forEach((cel, idx) => {
                    cel.textContent = "";
                    cel.className = "";
                    if (idx === 0) {
                        cel.className = "casillas bandera";
                    } else if (idx === 4) {
                        cel.className = "limpio bomba1";
                        cel.textContent = "1";
                    } else {
                        cel.className = "casillas";
                    }
                });
                pista.textContent = "Haz clic izquierdo en el '1' central";
            };

            for (let i = 0; i < 9; i++) {
                const cel = document.createElement("button");
                if (i === 4) {
                    cel.addEventListener("click", () => {
                        celdas.forEach((c, idx) => {
                            if (idx !== 0 && idx !== 4) {
                                c.className = "limpio";
                            }
                        });
                        pista.textContent = "¡Vecinos despejados automáticamente!";
                    });
                }
                celdas.push(cel);
                grid.appendChild(cel);
            }

            reiniciarDemo();

            const btnReset = document.createElement("button");
            btnReset.textContent = "REPETIR DEMO";
            btnReset.className = "tutorial-btn-mini";
            btnReset.addEventListener("click", reiniciarDemo);

            contenedorDemo.append(grid, pista, btnReset);
        }
    },
    {
        titulo: "5. MARCADORES SUPERIORES",
        texto: "El marcador izquierdo muestra las bombas restantes y se reduce al colocar banderas. El marcador central es un cronómetro que mide tu tiempo.",
        renderDemo: (contenedorDemo, pista) => {
            let bombasDemo = 10;
            let conBandera = false;

            const filaMarcadores = document.createElement("div");
            filaMarcadores.className = "tutorial-marcadores-demo";

            const colBombas = document.createElement("div");
            const cajaBombas = document.createElement("div");
            cajaBombas.className = "marcadorCont";
            cajaBombas.textContent = "010";
            const lblBombas = document.createElement("div");
            lblBombas.className = "tutorial-marcador-etiqueta";
            lblBombas.textContent = "BOMBAS";
            colBombas.append(cajaBombas, lblBombas);

            const colReloj = document.createElement("div");
            const cajaReloj = document.createElement("div");
            cajaReloj.className = "marcadorCont";
            cajaReloj.textContent = "00:15";
            const lblReloj = document.createElement("div");
            lblReloj.className = "tutorial-marcador-etiqueta";
            lblReloj.textContent = "CRONÓMETRO";
            colReloj.append(cajaReloj, lblReloj);

            filaMarcadores.append(colBombas, colReloj);

            const btnProbarBandera = document.createElement("button");
            btnProbarBandera.className = "tutorial-btn-mini";
            btnProbarBandera.textContent = "SIMULAR BANDERA (-1)";
            btnProbarBandera.addEventListener("click", () => {
                conBandera = !conBandera;
                bombasDemo = conBandera ? 9 : 10;
                cajaBombas.textContent = String(bombasDemo).padStart(3, "0");
                btnProbarBandera.textContent = conBandera
                    ? "QUITAR BANDERA (+1)"
                    : "SIMULAR BANDERA (-1)";
            });

            pista.textContent = "Prueba cómo baja el contador al marcar";
            contenedorDemo.append(filaMarcadores, btnProbarBandera, pista);
        }
    },
    {
        titulo: "6. CÓMO GANAR LA PARTIDA",
        texto: "El juego se gana cuando todas las casillas sin bombas hayan sido limpiadas. Las minas restantes se marcarán automáticamente con bandera.",
        renderDemo: (contenedorDemo, pista) => {
            pista.textContent = "Limpia la última casilla segura";
            const grid = document.createElement("div");
            grid.className = "tutorial-grid";
            let celdaBomba = null;
            let celdaFinal = null;

            for (let i = 0; i < 9; i++) {
                const cel = document.createElement("button");
                if (i === 0) {
                    cel.className = "casillas";
                    celdaBomba = cel;
                } else if (i === 8) {
                    cel.className = "casillas";
                    celdaFinal = cel;
                    cel.addEventListener("click", () => {
                        celdaFinal.className = "limpio";
                        celdaBomba.classList.add("bandera");
                        pista.textContent = "¡VICTORIA! Campo 100% despejado";
                    });
                } else {
                    cel.className = "limpio";
                    if (i === 1 || i === 3 || i === 4) {
                        cel.textContent = "1";
                        cel.classList.add("bomba1");
                    }
                }
                grid.appendChild(cel);
            }
            contenedorDemo.append(grid, pista);
        }
    }
];

//Buscabombas --------------------------------------------------------------------------------------------------------------------------------------------

let ancho = 16;
let alto = 16;
let bombasNum = 49;
let bombasMarc = bombasNum;
let numCas = 1;
let tableroVirtual = [];
let cantCas = ancho * alto;

let enPartida = false;
let terminarJuego = false;
let estadoTerminado = null; // "victoria" | "derrota" | "tiempo"
let inicializarJuego = false;
let checkEvento = false;
let casIni = 0;

const MAX_ANCHO_TABLERO = 1000;
const MAX_ALTO_TABLERO = 620;

//Sonidos ------------------------------------------------------------------------------------------------------------------------------------------------

let sonidoActivo = true;
let btnSonido = null;

const SONIDOS = {
    menuClic: new Audio("./sounds/menuClic.wav"),
    casillaClic: new Audio("./sounds/casillaClic.wav"),
    bandera: new Audio("./sounds/bandera.wav"),
    victory: new Audio("./sounds/victory.wav"),
    pauseClic: new Audio("./sounds/pauseClic.wav"),
    gameover: new Audio("./sounds/gameover.wav"),
    countdown: new Audio("./sounds/countdown.wav"),
    alertTime: new Audio("./sounds/alertTime.wav"),
    banderaLock: new Audio("./sounds/banderaLock.wav")
};

//Contrarreloj -------------------------------------------------------------------------------------------------------------------------------------------

const TIEMPO_CONTRARRELOJ_MS = 30000;
let tiempoRestanteMs = TIEMPO_CONTRARRELOJ_MS;
let rondaContrarreloj = 1;
let intervaloPreRonda = null;
let timeoutSiguienteRonda = null;
let alertaTiempoReproducida = false;

//Marcador superior --------------------------------------------------------------------------------------------------------------------------------------

let tiempo = 0;
let intervalo = null;
let timeoutParpadeoContador = null;
const displayReloj = document.getElementById("reloj");
const displayCont = document.getElementById("contador");
const btnMenuJuego = document.getElementById("btnMenuJuego");
const contenedor = document.getElementById("tablero");

//Funciones ==============================================================================================================================================

//Auxiliares ---------------------------------------------------------------------------------------------------------------------------------------------

function numeroRandom(max) {
    return Math.floor(Math.random() * max);
}

function formatearTiempo(segundosTotales) {
    const mins = Math.floor(segundosTotales / 60);
    const secs = segundosTotales % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatearTiempoContrarreloj(ms) {
    const segundos = Math.floor(ms / 1000);
    const centesimas = Math.floor((ms % 1000) / 10);
    return `${String(segundos).padStart(2, "0")}:${String(centesimas).padStart(2, "0")}`;
}

function reproducirSonido(nombre) {
    if (!sonidoActivo || !SONIDOS[nombre]) return;

    const audio = SONIDOS[nombre];
    audio.currentTime = 0; // Reinicia el audio para permitir clics rápidos seguidos
    audio.play().catch(() => {}); // Evita errores en consola si el navegador bloquea la reproducción
}

function alternarSonido() {
    sonidoActivo = !sonidoActivo;

    if (!sonidoActivo) {
        Object.values(SONIDOS).forEach((audio) => {
            audio.pause();
            audio.currentTime = 0;
        });
    } else {
        reproducirSonido("menuClic");
    }

    if (btnSonido) {
        btnSonido.textContent = sonidoActivo ? "🔊" : "🔇";
        btnSonido.classList.toggle("silenciado", !sonidoActivo);
        btnSonido.setAttribute("aria-label", sonidoActivo ? "Silenciar sonidos" : "Activar sonidos");
        btnSonido.title = sonidoActivo ? "Silenciar sonidos" : "Activar sonidos";
    }
}

function crearBotonSonido() {
    if (document.getElementById("btnSonido")) return;

    btnSonido = document.createElement("button");
    btnSonido.id = "btnSonido";
    btnSonido.type = "button";
    btnSonido.className = "btn-sonido";
    btnSonido.textContent = "🔊";
    btnSonido.setAttribute("aria-label", "Silenciar sonidos");
    btnSonido.title = "Silenciar sonidos";

    btnSonido.addEventListener("click", alternarSonido);
    document.body.appendChild(btnSonido);
}

//Marcador superior --------------------------------------------------------------------------------------------------------------------------------------

function parpadearContadorBanderas() {
    displayCont.classList.remove("parpadeo-rojo");
    void displayCont.offsetWidth; // Reinicia la animación si se pulsa varias veces seguidas
    displayCont.classList.add("parpadeo-rojo");

    clearTimeout(timeoutParpadeoContador);
    timeoutParpadeoContador = setTimeout(() => {
        displayCont.classList.remove("parpadeo-rojo");
    }, 500);
}

//Cronometro y Temporizador ------------------------------------------------------------------------------------------------------------------------------

function iniciarCronometro() {
    if (intervalo) return;

    intervalo = setInterval(() => {
        tiempo++;
        const mins = Math.floor(tiempo / 60);
        const secs = tiempo % 60;
        displayReloj.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }, 1000);
}

function pausarCronometro() {
    clearInterval(intervalo);
    intervalo = null;
}

function reiniciarCronometro() {
    pausarCronometro();
    tiempo = 0;
    displayReloj.classList.remove("tiempo-verde", "tiempo-naranja", "tiempo-rojo", "tiempo-critico");
    displayReloj.textContent = "00:00";
}

function actualizarColorTemporizadorContrarreloj(ms) {
    const segundos = Math.floor(ms / 1000);
    displayReloj.classList.remove("tiempo-verde", "tiempo-naranja", "tiempo-rojo", "tiempo-critico");

    if (segundos >= 21) {
        displayReloj.classList.add("tiempo-verde");
    } else if (segundos >= 11) {
        displayReloj.classList.add("tiempo-naranja");
    } else {
        displayReloj.classList.add("tiempo-rojo");
        if (!alertaTiempoReproducida) {
            reproducirSonido("alertTime");
            alertaTiempoReproducida = true;
        }
    }
}

function prepararTemporizadorContrarreloj() {
    pausarCronometro();
    tiempoRestanteMs = TIEMPO_CONTRARRELOJ_MS;
    displayReloj.textContent = formatearTiempoContrarreloj(tiempoRestanteMs);
    actualizarColorTemporizadorContrarreloj(tiempoRestanteMs);
    alertaTiempoReproducida = false;
}

function iniciarTemporizador() {
    if (intervalo) return;

    const tiempoObjetivo = Date.now() + tiempoRestanteMs;

    intervalo = setInterval(() => {
        tiempoRestanteMs = Math.max(0, tiempoObjetivo - Date.now());
        displayReloj.textContent = formatearTiempoContrarreloj(tiempoRestanteMs);
        actualizarColorTemporizadorContrarreloj(tiempoRestanteMs);

        if (tiempoRestanteMs === 0) {
            pausarCronometro();
            terminarJuego = true;
            estadoTerminado = "tiempo";
            checkEvento = false;
            revelarTableroDerrota();
            reproducirSonido("gameover");
            mostrarModalFin("tiempo");
        }
    }, 10);
}

//Renderizacion de pantallas de menu ---------------------------------------------------------------------------------------------------------------------

function limpiarContenedor() {
    enPartida = false;
    cerrarModalFin();
    cerrarModalPausa();
    cerrarOverlayRonda();
    btnMenuJuego.textContent = "";
    btnMenuJuego.disabled = true;

    const contenedor = document.getElementById(CONTENEDOR_ID);
    contenedor.classList.add("en-menu");
    contenedor.innerHTML = "";
    contenedor.style.gridTemplateRows = "";
    contenedor.style.gridTemplateColumns = "1fr";

    window.scrollTo({ top: 0, behavior: "smooth" });
    return contenedor;
}

function crearBoton(texto, id) {
    const btn = document.createElement("button");
    btn.textContent = texto;
    btn.id = id;
    btn.classList.add("btnmenu");
    return btn;
}

function mostrarMenuPrincipal() {
    reiniciarCronometro();
    displayCont.textContent = "000";

    const contenedor = limpiarContenedor();
    contenedor.append(
        crearBoton("MODOS DE JUEGO", IDS.MODOS),
        crearBoton("TUTORIAL", IDS.TUTORIAL)
    );
}

function mostrarMenuModos() {
    const contenedor = limpiarContenedor();
    contenedor.append(
        crearBoton("NORMAL", IDS.NORMAL),
        crearBoton("CONTRARRELOJ", IDS.CONTRARRELOJ),
        crearBoton("VOLVER", IDS.VOLVER_INICIO)
    );
}

function mostrarMenuContrarreloj() {
    const contenedor = limpiarContenedor();

    const titulo = document.createElement("h2");
    titulo.textContent = "MODO CONTRARRELOJ";
    titulo.className = "menu-titulo";

    const descripcion = document.createElement("p");
    descripcion.textContent = "Este es un modo para gente experimentada. Consiste en completar partidas con un limite de tiempo de 30 segundos cada una. Completa la mayor cantidad de partidas que puedas.";

    contenedor.append(
        titulo,
        descripcion,
        crearBoton("EMPEZAR", IDS.INICIAR_CONTRARRELOJ),
        crearBoton("VOLVER", IDS.VOLVER_MODOS)
    );
}

function mostrarMenuDificultad() {
    const contenedor = limpiarContenedor();
    contenedor.append(
        crearBoton("PRINCIPIANTE (9x9)", IDS.PRINCIPIANTE),
        crearBoton("INTERMEDIO (16x16)", IDS.INTERMEDIO),
        crearBoton("EXPERTO (30x16)", IDS.EXPERTO),
        crearBoton("PERSONALIZADO", IDS.PERSONALIZADO),
        crearBoton("VOLVER", IDS.VOLVER_MODOS)
    );
}

function mostrarMenuPersonalizado() {
    const UMBRAL_DENSIDAD_ALTA = 25; // Porcentaje a partir del cual aparece la advertencia

    const contenedor = limpiarContenedor();
    contenedor.innerHTML = `
        <div class="custom-campo">
            <label for="inputAncho" class="custom-label">ANCHO: <span id="valAncho">16</span></label>
            <div class="custom-control-fila">
                <button type="button" class="btn-ajuste" data-target="inputAncho" data-delta="-1" aria-label="Reducir ancho">-</button>
                <input type="range" id="inputAncho" min="5" max="50" value="16">
                <button type="button" class="btn-ajuste" data-target="inputAncho" data-delta="1" aria-label="Aumentar ancho">+</button>
            </div>
        </div>
        <div class="custom-campo">
            <label for="inputAlto" class="custom-label">ALTO: <span id="valAlto">16</span></label>
            <div class="custom-control-fila">
                <button type="button" class="btn-ajuste" data-target="inputAlto" data-delta="-1" aria-label="Reducir alto">-</button>
                <input type="range" id="inputAlto" min="5" max="50" value="16">
                <button type="button" class="btn-ajuste" data-target="inputAlto" data-delta="1" aria-label="Aumentar alto">+</button>
            </div>
        </div>
        <div class="custom-campo">
            <label for="inputBombas" class="custom-label">BOMBAS: <span id="valBombas">40</span></label>
            <div class="custom-control-fila">
                <button type="button" class="btn-ajuste" data-target="inputBombas" data-delta="-1" aria-label="Reducir bombas">-</button>
                <input type="range" id="inputBombas" min="1" max="247" value="40">
                <button type="button" class="btn-ajuste" data-target="inputBombas" data-delta="1" aria-label="Aumentar bombas">+</button>
            </div>
        </div>
        <div class="custom-densidad-info">
            DENSIDAD: <span id="valDensidad">15.6%</span>
        </div>
        <p id="alertaDensidad" class="custom-alerta-densidad oculto">
            ⚠ Alta densidad de bombas: el juego puede volverse muy difícil o imposible sin adivinar.
        </p>
    `;
    contenedor.append(
        crearBoton("COMENZAR", IDS.INICIAR_CUSTOM),
        crearBoton("VOLVER", IDS.VOLVER_MODOS)
    );

    const inputAncho = document.getElementById("inputAncho");
    const inputAlto = document.getElementById("inputAlto");
    const inputBombas = document.getElementById("inputBombas");

    const valAncho = document.getElementById("valAncho");
    const valAlto = document.getElementById("valAlto");
    const valBombas = document.getElementById("valBombas");
    const valDensidad = document.getElementById("valDensidad");
    const alertaDensidad = document.getElementById("alertaDensidad");

    const actualizarRangos = () => {
        const w = Number(inputAncho.value);
        const h = Number(inputAlto.value);
        const totalCasillas = w * h;
        const maxBombas = totalCasillas - 9;

        valAncho.textContent = w;
        valAlto.textContent = h;

        inputBombas.max = maxBombas;
        if (Number(inputBombas.value) > maxBombas) {
            inputBombas.value = maxBombas;
        }

        const b = Number(inputBombas.value);
        valBombas.textContent = b;

        const densidad = (b / totalCasillas) * 100;
        valDensidad.textContent = `${densidad.toFixed(1)}%`;

        const esAltaDensidad = densidad >= UMBRAL_DENSIDAD_ALTA;
        valDensidad.classList.toggle("densidad-alta", esAltaDensidad);
        alertaDensidad.classList.toggle("oculto", !esAltaDensidad);
    };

    inputAncho.addEventListener("input", actualizarRangos);
    inputAlto.addEventListener("input", actualizarRangos);
    inputBombas.addEventListener("input", actualizarRangos);

    contenedor.querySelectorAll(".btn-ajuste").forEach((btn) => {
        btn.addEventListener("click", () => {
            const input = document.getElementById(btn.dataset.target);
            const delta = Number(btn.dataset.delta);
            const min = Number(input.min);
            const max = Number(input.max);

            input.value = Math.max(min, Math.min(max, Number(input.value) + delta));
            actualizarRangos();
        });
    });

    actualizarRangos();
}

//Tutorial Interactivo (Modal) ---------------------------------------------------------------------------------------------------------------------------

function cerrarTutorialModal() {
    const modal = document.getElementById("modalTutorial");
    if (modal) modal.classList.add("oculto");
}

function renderizarPasoTutorial() {
    const paso = PASOS_TUTORIAL[pasoTutorialActual];
    document.getElementById("tutProgreso").textContent = `PASO ${pasoTutorialActual + 1} DE ${PASOS_TUTORIAL.length}`;
    document.getElementById("tutTitulo").textContent = paso.titulo;
    document.getElementById("tutTexto").textContent = paso.texto;

    const contenedorDemo = document.getElementById("tutDemo");
    contenedorDemo.innerHTML = "";
    const pista = document.createElement("p");
    pista.className = "tutorial-pista";
    paso.renderDemo(contenedorDemo, pista);

    document.getElementById("btnTutAnterior").disabled = pasoTutorialActual === 0;
    document.getElementById("btnTutSiguiente").disabled = pasoTutorialActual === PASOS_TUTORIAL.length - 1;
}

function abrirTutorial() {
    let modal = document.getElementById("modalTutorial");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modalTutorial";
        modal.className = "modal-overlay oculto";
        modal.innerHTML = `
            <div class="modal-caja modal-tutorial-caja">
                <div id="tutProgreso" class="tutorial-progreso"></div>
                <h2 id="tutTitulo" class="modal-titulo victoria"></h2>
                <p id="tutTexto" class="tutorial-texto"></p>
                <div id="tutDemo" class="tutorial-demo-contenedor"></div>
                <div class="tutorial-navegacion">
                    <button id="btnTutAnterior" class="btnmenu btn-flecha" aria-label="Anterior">◄</button>
                    <button id="btnTutCerrar" class="btnmenu">CERRAR</button>
                    <button id="btnTutSiguiente" class="btnmenu btn-flecha" aria-label="Siguiente">►</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById("btnTutAnterior").addEventListener("click", () => {
            if (pasoTutorialActual > 0) {
                pasoTutorialActual--;
                renderizarPasoTutorial();
                reproducirSonido("casillaClic");
            }
        });

        document.getElementById("btnTutSiguiente").addEventListener("click", () => {
            if (pasoTutorialActual < PASOS_TUTORIAL.length - 1) {
                pasoTutorialActual++;
                renderizarPasoTutorial();
                reproducirSonido("casillaClic");
            }
        });

        document.getElementById("btnTutCerrar").addEventListener("click", cerrarTutorialModal);

        modal.addEventListener("click", (e) => {
            if (e.target === modal) cerrarTutorialModal();
        });

        document.addEventListener("keydown", (e) => {
            if (modal.classList.contains("oculto")) return;
            if (e.key === "ArrowLeft" && pasoTutorialActual > 0) {
                pasoTutorialActual--;
                renderizarPasoTutorial();
            } else if (e.key === "ArrowRight" && pasoTutorialActual < PASOS_TUTORIAL.length - 1) {
                pasoTutorialActual++;
                renderizarPasoTutorial();
            } else if (e.key === "Escape") {
                cerrarTutorialModal();
            }
        });
    }

    pasoTutorialActual = 0;
    renderizarPasoTutorial();
    modal.classList.remove("oculto");
}

//Modal de menu durante la partida -----------------------------------------------------------------------------------------------------------------------

function cerrarModalPausa() {
    const modal = document.getElementById("modalPausa");
    if (modal) modal.classList.add("oculto");
}

function reanudarDesdeModalPausa() {
    cerrarModalPausa();
    reproducirSonido("menuClic");
    if (enPartida && !inicializarJuego && !terminarJuego) {
        if (modoSeleccionado === "contrareloj") {
            iniciarTemporizador();
        } else {
            iniciarCronometro();
        }
    }
}

function abrirModalPausa() {
    if (!enPartida) return;

    reproducirSonido("pauseClic");
    pausarCronometro();

    let modal = document.getElementById("modalPausa");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modalPausa";
        modal.className = "modal-overlay oculto";
        modal.innerHTML = `
            <div class="modal-caja">
                <h2 class="modal-titulo victoria">PAUSA</h2>
                <p id="pausaInfo" class="modal-info">¿Qué deseas hacer?</p>
                <div class="modal-botones">
                    <button id="btnPausaReiniciar" class="btnmenu">REINICIAR PARTIDA</button>
                    <button id="btnPausaModos" class="btnmenu">MODOS DE JUEGO</button>
                    <button id="btnPausaContinuar" class="btnmenu">CONTINUAR</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById("btnPausaReiniciar").addEventListener("click", () => {
            cerrarModalPausa();
            reproducirSonido("menuClic");
            if (modoSeleccionado === "contrareloj") {
                iniciarModoContrarreloj(1);
            } else {
                lanzarPartidaSegunModo(ancho, alto, bombasNum);
            }
        });

        document.getElementById("btnPausaModos").addEventListener("click", () => {
            cerrarModalPausa();
            reproducirSonido("menuClic");
            reiniciarCronometro();
            displayCont.textContent = "000";
            mostrarMenuModos();
        });

        document.getElementById("btnPausaContinuar").addEventListener("click", reanudarDesdeModalPausa);

        modal.addEventListener("click", (e) => {
            if (e.target === modal) reanudarDesdeModalPausa();
            reproducirSonido("menuClic");
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !modal.classList.contains("oculto")) {
                reproducirSonido("menuClic");
                reanudarDesdeModalPausa();
            }
        });
    }

    const pausaInfo = document.getElementById("pausaInfo");
    pausaInfo.textContent = modoSeleccionado === "contrareloj"
        ? `Contrarreloj — Ronda ${rondaContrarreloj} (${ancho}x${alto})`
        : "¿Qué deseas hacer?";

    modal.classList.remove("oculto");
}

//Mensaje modal ------------------------------------------------------------------------------------------------------------------------------------------

function cerrarModalFin() {
    const modal = document.getElementById("modalFinPartida");
    if (modal) modal.classList.add("oculto");
}

function mostrarModalFin(resultado) {
    let modal = document.getElementById("modalFinPartida");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modalFinPartida";
        modal.className = "modal-overlay oculto";
        modal.innerHTML = `
            <div class="modal-caja">
                <h2 id="modalTitulo" class="modal-titulo"></h2>
                <p id="modalInfo" class="modal-info"></p>
                <div class="modal-botones">
                    <button id="btnModalReintentar" class="btnmenu">JUGAR DE NUEVO</button>
                    <button id="btnModalMenu" class="btnmenu">MENÚ PRINCIPAL</button>
                    <button id="btnModalCerrar" class="btnmenu">VER TABLERO</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById("btnModalReintentar").addEventListener("click", () => {
            cerrarModalFin();
            if (modoSeleccionado === "contrareloj") {
                iniciarModoContrarreloj(1);
            } else {
                lanzarPartidaSegunModo(ancho, alto, bombasNum);
            }
        });

        document.getElementById("btnModalMenu").addEventListener("click", () => {
            cerrarModalFin();
            mostrarMenuPrincipal();
        });

        document.getElementById("btnModalCerrar").addEventListener("click", () => {
            cerrarModalFin();
        });
    }

    const titulo = document.getElementById("modalTitulo");
    const info = document.getElementById("modalInfo");
    const btnReintentar = document.getElementById("btnModalReintentar");

    if (modoSeleccionado === "contrareloj") {
        btnReintentar.textContent = "REINTENTAR (RONDA 1)";
        if (resultado === "tiempo") {
            titulo.textContent = "¡TIEMPO AGOTADO!";
            titulo.className = "modal-titulo derrota";
            info.innerHTML = `Superaste ${rondaContrarreloj - 1} ronda(s)<br>Caíste en la Ronda ${rondaContrarreloj} (${ancho}x${alto})`;
        } else {
            titulo.textContent = "¡DERROTA!";
            titulo.className = "modal-titulo derrota";
            info.innerHTML = `Detonaste una mina en la Ronda ${rondaContrarreloj} (${ancho}x${alto})<br>Rondas completadas: ${rondaContrarreloj - 1}`;
        }
    } else {
        btnReintentar.textContent = "JUGAR DE NUEVO";
        if (resultado === "victoria") {
            titulo.textContent = "¡VICTORIA!";
            titulo.className = "modal-titulo victoria";
            info.innerHTML = `Despejaste el campo (${ancho}x${alto})<br>Tiempo: ${displayReloj.textContent}`;
        } else {
            titulo.textContent = "¡DERROTA!";
            titulo.className = "modal-titulo derrota";
            info.innerHTML = `Detonaste una mina (${ancho}x${alto})<br>Tiempo: ${displayReloj.textContent}`;
        }
    }

    setTimeout(() => {
        if (terminarJuego) {
            modal.classList.remove("oculto");
        }
    }, 450);
}

//Aviso de dispositivo movil -----------------------------------------------------------------------------------------------------------------------------

function esDispositivoMovil() {
    const apiMovil = navigator.userAgentData ? navigator.userAgentData.mobile : false;
    const uaMovil = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    // Detecta pantallas táctiles pequeñas (incluyendo tablets en modo escritorio) sin afectar laptops táctiles
    const tactilPequeno = window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 900;

    return apiMovil || uaMovil || tactilPequeno;
}

function mostrarAvisoMovil() {
    if (!esDispositivoMovil()) return;

    const modal = document.createElement("div");
    modal.id = "modalAvisoMovil";
    modal.className = "modal-overlay";
    modal.innerHTML = `
        <div class="modal-caja">
            <h2 class="modal-titulo derrota">AVISO</h2>
            <p class="modal-info">
                Esta página no está optimizada para dispositivos móviles.<br><br>
                Para una mejor experiencia, ábrela desde una computadora.
            </p>
            <div class="modal-botones">
                <button id="btnCerrarAvisoMovil" class="btnmenu">ENTENDIDO</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const cerrarAviso = () => modal.remove();

    document.getElementById("btnCerrarAvisoMovil").addEventListener("click", cerrarAviso);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) cerrarAviso();
    });
}

//Contrarreloj -------------------------------------------------------------------------------------------------------------------------------------------

function obtenerConfigRondaContrarreloj(ronda) {
    const nuevoAncho = Math.min(20, 7 + Math.floor(ronda / 2));
    const nuevoAlto = Math.min(16, 7 + Math.floor((ronda - 1) / 2));
    const totalCasillas = nuevoAncho * nuevoAlto;
    const densidad = Math.min(0.22, 0.12 + (ronda - 1) * 0.01);
    const nuevasBombas = Math.max(6, Math.min(totalCasillas - 9, Math.round(totalCasillas * densidad)));

    return {
        ancho: nuevoAncho,
        alto: nuevoAlto,
        bombas: nuevasBombas
    };
}

function cerrarOverlayRonda() {
    clearInterval(intervaloPreRonda);
    intervaloPreRonda = null;

    clearTimeout(timeoutSiguienteRonda);
    timeoutSiguienteRonda = null;

    const overlay = document.getElementById("overlayRonda");
    if (overlay) overlay.classList.add("oculto");
}

function revelarPrimeraCasillaAutomatica() {
    const centroV = Math.ceil(alto / 2);
    const centroH = Math.ceil(ancho / 2);
    const idCentro = (centroV - 1) * ancho + centroH;

    const btnCentro = document.getElementById(String(idCentro));
    if (btnCentro) {
        btnCentro.click();
    }
}

function iniciarCuentaRegresivaRonda() {
    cerrarOverlayRonda();

    btnMenuJuego.textContent = "";
    btnMenuJuego.disabled = true;

    let overlay = document.getElementById("overlayRonda");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "overlayRonda";
        overlay.className = "overlay-ronda oculto";
        overlay.innerHTML = `
            <h2 id="rondaTitulo" class="ronda-titulo"></h2>
            <p id="rondaNumero" class="ronda-numero"></p>
        `;
        document.body.appendChild(overlay);
    }

    const titulo = document.getElementById("rondaTitulo");
    const numero = document.getElementById("rondaNumero");

    let cuenta = 3;
    titulo.textContent = `RONDA ${rondaContrarreloj}`;
    numero.textContent = String(cuenta);
    overlay.classList.remove("oculto");
    reproducirSonido("countdown");

    intervaloPreRonda = setInterval(() => {
        cuenta--;

        if (cuenta > 0) {
            numero.textContent = String(cuenta);
            reproducirSonido("countdown");
        } else {
            cerrarOverlayRonda();
            btnMenuJuego.textContent = "MENÚ";
            btnMenuJuego.disabled = false;
            revelarPrimeraCasillaAutomatica();
        }
    }, 1000);
}

//Motor del juego ----------------------------------------------------------------------------------------------------------------------------------------

function iniciarModoNormal(nuevoAncho, nuevoAlto, nuevasBombas) {
    modoSeleccionado = "normal";
    reiniciarCronometro();
    construirTablero(nuevoAncho, nuevoAlto, nuevasBombas);
}

function iniciarModoContrarreloj(ronda = 1) {
    modoSeleccionado = "contrareloj";
    rondaContrarreloj = ronda;
    const config = obtenerConfigRondaContrarreloj(rondaContrarreloj);
    prepararTemporizadorContrarreloj();
    construirTablero(config.ancho, config.alto, config.bombas);
    iniciarCuentaRegresivaRonda();
}

function lanzarPartidaSegunModo(w, h, b) {
    if (modoSeleccionado === "normal") {
        iniciarModoNormal(w, h, b);
    } else {
        iniciarModoContrarreloj(1);
    }
}

function revelarTableroDerrota() {
    for (let k = 1; k <= cantCas; k++) {
        const btnCheck = document.getElementById(String(k));

        if (tableroVirtual[btnCheck.v][btnCheck.h] == 1 && !btnCheck.exp && !btnCheck.bandera) {
            btnCheck.classList.remove("casillas");
            btnCheck.classList.add("bomba");
        }

        if (btnCheck.bandera && tableroVirtual[btnCheck.v][btnCheck.h] != 1) {
            btnCheck.classList.remove("bandera");
            btnCheck.classList.add("banderaX");
        }
    }
}

function construirTablero(nuevoAncho, nuevoAlto, nuevasBombas) {
    cerrarModalFin();

    ancho = nuevoAncho;
    alto = nuevoAlto;
    bombasNum = nuevasBombas;
    cantCas = ancho * alto;
    bombasMarc = bombasNum;
    numCas = 1;
    tableroVirtual = [];

    enPartida = true;
    btnMenuJuego.textContent = "MENÚ";
    btnMenuJuego.disabled = false;
    terminarJuego = false;
    estadoTerminado = null;
    inicializarJuego = true;
    checkEvento = false;

    displayCont.textContent = String(bombasMarc).padStart(3, "0");

    contenedor.classList.remove("en-menu");
    contenedor.innerHTML = "";
    ajustarTamanoTablero();

    for (let fila = 0; fila <= alto + 1; fila++) {
        tableroVirtual[fila] = [];
        for (let col = 0; col <= ancho + 1; col++) {
            tableroVirtual[fila][col] = 9;
        }
    }

    for (let j = 1; j <= alto; j++) {
        for (let i = 1; i <= ancho; i++) {
            const v = j;
            const h = i;

            tableroVirtual[v][h] = 0;

            const boton = document.createElement("button");
            const idCas = numCas;

            boton.bombasCer = 0;
            boton.v = v;
            boton.h = h;
            boton.bandera = false;
            boton.limpio = false;
            boton.idCas = idCas;
            boton.check = false;
            boton.exp = false;

            boton.setAttribute("id", String(numCas));
            boton.classList.add("casillas");

            boton.addEventListener("click", () => {
                if (terminarJuego || boton.bandera) return;

                checkEvento = true;

                if (boton.limpio) {
                    for (let dy = -1; dy <= 1; dy++) {
                        for (let dx = -1; dx <= 1; dx++) {
                            const vecV = boton.v + dy;
                            const vecH = boton.h + dx;

                            if (vecV >= 1 && vecV <= alto && vecH >= 1 && vecH <= ancho) {
                                const idVecino = boton.idCas + (ancho * dy) + dx;
                                const btnVecino = document.getElementById(String(idVecino));

                                if (!btnVecino.limpio && !btnVecino.bandera) {
                                    if (tableroVirtual[vecV][vecH] == 0) {
                                        btnVecino.limpio = true;
                                    }
                                    if (tableroVirtual[vecV][vecH] == 1) {
                                        btnVecino.classList.remove("casillas");
                                        btnVecino.classList.add("explosion");
                                        btnVecino.exp = true;

                                        terminarJuego = true;
                                        estadoTerminado = "derrota";
                                    }
                                }
                            }
                        }
                    }
                }

                if (inicializarJuego) {
                    casIni = idCas;
                    inicializarJuego = false;

                    if (modoSeleccionado === "contrareloj") {
                        iniciarTemporizador();
                    } else {
                        iniciarCronometro();
                    }

                    let bomColocadas = 0;

                    while (bomColocadas < bombasNum) {
                        let randX = numeroRandom(ancho) + 1;
                        let randY = numeroRandom(alto) + 1;

                        const esAreaSegura = Math.abs(randX - h) <= 1 && Math.abs(randY - v) <= 1;

                        if (!esAreaSegura && tableroVirtual[randY][randX] === 0) {
                            tableroVirtual[randY][randX] = 1;
                            bomColocadas++;
                        }
                    }

                    for (let k = 1; k <= cantCas; k++) {
                        let btnCheck = document.getElementById(String(k));
                        if (tableroVirtual[btnCheck.v][btnCheck.h] === 0) {
                            for (let i2 = -1; i2 < 2; i2++) {
                                for (let j2 = -1; j2 < 2; j2++) {
                                    if (tableroVirtual[btnCheck.v + i2][btnCheck.h + j2] === 1) {
                                        btnCheck.bombasCer++;
                                    }
                                }
                            }
                        } else {
                            btnCheck.bombasCer = 9;
                        }
                    }
                }

                if (tableroVirtual[v][h] == 0 && !boton.bandera) {
                    boton.classList.remove("casillas");
                    boton.classList.add("limpio");
                    boton.limpio = true;
                    reproducirSonido("casillaClic");
                }

                if (tableroVirtual[v][h] == 1) {
                    boton.classList.remove("casillas");
                    boton.classList.add("explosion");
                    boton.exp = true;

                    terminarJuego = true;
                    estadoTerminado = "derrota";
                }

                if (terminarJuego && estadoTerminado === "derrota") {
                    pausarCronometro();
                    checkEvento = false;
                    revelarTableroDerrota();
                    mostrarModalFin("derrota");
                    reproducirSonido("gameover");
                }
            });

            boton.addEventListener("contextmenu", (e) => {
                e.preventDefault();

                if (!boton.limpio && !terminarJuego) {
                    if (bombasMarc != 0) {
                        boton.bandera = !boton.bandera;
                        boton.classList.toggle("bandera");

                        if (boton.bandera) {
                            bombasMarc--;
                        } else {
                            bombasMarc++;
                        }

                        reproducirSonido("bandera");
                    } else {
                        if (boton.bandera) {
                            boton.bandera = false;
                            boton.classList.toggle("bandera");
                            bombasMarc++;
                            reproducirSonido("bandera");
                        } else {
                            parpadearContadorBanderas();
                            reproducirSonido("banderaLock");
                        }
                    }

                    displayCont.textContent = String(bombasMarc).padStart(3, "0");
                }
            });

            contenedor.appendChild(boton);
            numCas++;
        }
    }

    requestAnimationFrame(() => {
        contenedor.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

function ajustarTamanoTablero() {
    if (!enPartida) return;

    const limiteAncho = Math.min(MAX_ANCHO_TABLERO, window.innerWidth - 40);
    const limiteAlto = Math.min(MAX_ALTO_TABLERO, window.innerHeight - 180);

    const tamanoCasilla = Math.max(
        18,
        Math.floor(Math.min(limiteAncho / ancho, limiteAlto / alto))
    );

    contenedor.style.setProperty("--tamano-casilla", `${tamanoCasilla}px`);
    contenedor.style.gridTemplateColumns = `repeat(${ancho}, var(--tamano-casilla))`;
    contenedor.style.gridTemplateRows = `repeat(${alto}, var(--tamano-casilla))`;
}

//Codigo =================================================================================================================================================

//Eventos del tablero y partida --------------------------------------------------------------------------------------------------------------------------

document.addEventListener("click", (e) => {
    if (!enPartida || terminarJuego || !e.target.closest(`#${CONTENEDOR_ID}`)) return;

    while (checkEvento) {
        checkEvento = false;
        for (let i = 1; i <= cantCas; i++) {
            let btnCheck = document.getElementById(String(i));

            if (btnCheck.limpio && btnCheck.bombasCer === 0 && !btnCheck.check) {
                btnCheck.check = true;

                for (let dy = -1; dy <= 1; dy++) {
                    for (let dx = -1; dx <= 1; dx++) {
                        const vecV = btnCheck.v + dy;
                        const vecH = btnCheck.h + dx;

                        if (vecV >= 1 && vecV <= alto && vecH >= 1 && vecH <= ancho) {
                            const idVecino = i + (ancho * dy) + dx;
                            const btnVecino = document.getElementById(String(idVecino));

                            if (!btnVecino.limpio && !btnVecino.bandera) {
                                btnVecino.limpio = true;
                                if (btnVecino.bombasCer === 0) {
                                    checkEvento = true;
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    for (let i2 = 1; i2 <= cantCas; i2++) {
        let btnCheck = document.getElementById(String(i2));

        if (btnCheck.limpio) {
            btnCheck.classList.remove("casillas");
            btnCheck.classList.add("limpio");

            if (btnCheck.bombasCer >= 1 && btnCheck.bombasCer <= 8) {
                btnCheck.textContent = btnCheck.bombasCer;
                btnCheck.classList.add(`bomba${btnCheck.bombasCer}`);
            }
        }
    }

    if (!inicializarJuego) {
        let casillasLimpias = 0;
        for (let i = 1; i <= cantCas; i++) {
            if (document.getElementById(String(i)).limpio) {
                casillasLimpias++;
            }
        }

        if (casillasLimpias === cantCas - bombasNum) {
            terminarJuego = true;
            estadoTerminado = "victoria";
            pausarCronometro();
            bombasMarc = 0;
            displayCont.textContent = "000";

            for (let i = 1; i <= cantCas; i++) {
                let btnCheck = document.getElementById(String(i));
                if (tableroVirtual[btnCheck.v][btnCheck.h] == 1 && !btnCheck.bandera) {
                    btnCheck.bandera = true;
                    btnCheck.classList.add("bandera");
                }
            }

            if (modoSeleccionado === "contrareloj") {
                btnMenuJuego.disabled = true;
                timeoutSiguienteRonda = setTimeout(() => {
                    iniciarModoContrarreloj(rondaContrarreloj + 1);
                }, 1500);
            } else {
                mostrarModalFin("victoria");
            }
            reproducirSonido("victory");
        }
    }
});

//Eventos de navegacion y controles ----------------------------------------------------------------------------------------------------------------------

contenedor.addEventListener("click", (e) => {
    if (enPartida || e.target.tagName !== "BUTTON") return;

    reproducirSonido("menuClic");
    switch (e.target.id) {
        case IDS.MODOS:
            mostrarMenuModos();
            break;
        case IDS.TUTORIAL:
            abrirTutorial();
            break;

        case IDS.NORMAL:
            modoSeleccionado = "normal";
            mostrarMenuDificultad();
            break;
        case IDS.CONTRARRELOJ:
            mostrarMenuContrarreloj();
            break;
        case IDS.INICIAR_CONTRARRELOJ:
            iniciarModoContrarreloj(1);
            break;

        case IDS.PRINCIPIANTE:
            lanzarPartidaSegunModo(9, 9, 10);
            break;
        case IDS.INTERMEDIO:
            lanzarPartidaSegunModo(16, 16, 40);
            break;
        case IDS.EXPERTO:
            lanzarPartidaSegunModo(30, 16, 99);
            break;
        case IDS.PERSONALIZADO:
            mostrarMenuPersonalizado();
            break;
        case IDS.INICIAR_CUSTOM:
            const w = Math.max(5, Math.min(50, Number(document.getElementById("inputAncho").value) || 16));
            const h = Math.max(5, Math.min(50, Number(document.getElementById("inputAlto").value) || 16));
            const maxBombas = (w * h) - 9;
            const b = Math.max(1, Math.min(maxBombas, Number(document.getElementById("inputBombas").value) || 10));
            lanzarPartidaSegunModo(w, h, b);
            break;

        case IDS.VOLVER_INICIO:
            mostrarMenuPrincipal();
            break;
        case IDS.VOLVER_MODOS:
            mostrarMenuModos();
            break;
    }
});

btnMenuJuego.addEventListener("click", abrirModalPausa);

window.addEventListener("resize", ajustarTamanoTablero);

document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
});

//Inicializacion -----------------------------------------------------------------------------------------------------------------------------------------

displayReloj.textContent = "00:00";
displayCont.textContent = "000";
crearBotonSonido();
mostrarMenuPrincipal();
mostrarAvisoMovil();