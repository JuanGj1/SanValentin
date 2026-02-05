document.getElementById('btnSorpresa').addEventListener('click', function() {
    const boton = this;
    const contenido = document.getElementById('contenidoSorpresa');
    
    // 1. Ocultar el botón para que no estorbe
    boton.style.display = 'none';
    
    // 2. Mostrar el collage y el mensaje con animación
    contenido.classList.remove('hidden');
    contenido.classList.add('fade-in');
    
    // 3. Lanzar la lluvia de corazones
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 80);
    }
});

// --- CONFIGURACIÓN: Fecha en que se hicieron novios ---
// Nota: El mes 5 es JUNIO (Enero=0, Febrero=1, Marzo=2, Abril=3, Mayo=4, Junio=5)
const fechaInicio = new Date(2025, 5, 5,); 

document.getElementById('btnSorpresa').addEventListener('click', function() {
    const boton = this;
    const contenido = document.getElementById('contenidoSorpresa');
    const musica = document.getElementById('musica');
    
    boton.style.display = 'none';
    contenido.classList.remove('hidden');
    contenido.classList.add('fade-in');

    // Reproducir música
    musica.play().catch(error => console.log("El navegador bloqueó el audio:", error));
    
    // Iniciar contador inmediatamente y luego cada segundo
    actualizarContador();
    setInterval(actualizarContador, 1000);
    
    // Lanzar corazones
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 80);
    }
});

// ESTA ES LA FUNCIÓN QUE TE FALTABA
function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    // Cálculos matemáticos basados en milisegundos
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Seleccionamos el div del HTML y metemos el texto
    const elementoContador = document.getElementById('contador');
    if (elementoContador) {
        elementoContador.innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}