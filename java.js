const botonModoNocturno = document.getElementById("btn-modo-nocturno");
const textoModo = botonModoNocturno.querySelector(".texto-modo");
const iconoModo = botonModoNocturno.querySelector("i");

function activarModoNocturno(activar) {
    document.body.classList.toggle("modo-nocturno", activar);
    botonModoNocturno.setAttribute("aria-pressed", String(activar));

    if (activar) {
        textoModo.textContent = "Modo día";
        iconoModo.className = "fa-solid fa-sun";
        localStorage.setItem("modoNocturno", "activado");
    } else {
        textoModo.textContent = "Modo nocturno";
        iconoModo.className = "fa-solid fa-moon";
        localStorage.setItem("modoNocturno", "desactivado");
    }
}

// Al cargar la página, respeta lo guardado o la preferencia del sistema
const estadoGuardado = localStorage.getItem("modoNocturno");
const prefiereOscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

if (estadoGuardado === "activado" || (estadoGuardado === null && prefiereOscuro)) {
    activarModoNocturno(true);
}

// Acción al hacer clic en el botón
botonModoNocturno.addEventListener("click", () => {
    const estaActivo = document.body.classList.contains("modo-nocturno");
    activarModoNocturno(!estaActivo);
});
