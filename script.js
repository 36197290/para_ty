// Atrapamos los elementos en variables
const boton = document.getElementById('botonSorpresa');
const contenidoInicial = document.getElementById('contenidoInicial');
const mensajeOculto = document.getElementById('mensajeOculto');

// Función que se ejecuta al hacer clic
boton.addEventListener('click', function() {
    // 1. Ocultamos TODA la sección inicial (saludo y botón)
    contenidoInicial.style.display = 'none';
    
    // 2. Mostramos el mensaje final con el corazón
    mensajeOculto.classList.remove('oculto');
    mensajeOculto.classList.add('mostrar');
    
    // 3. ¡LANZAMOS CONFETI MÁGICO!
    lanzarConfeti();
});

// Función personalizada para la librería de confeti
function lanzarConfeti() {
    // Configuraciones para que se vea bonito en móvil
    
    // Ráfaga 1: Centro y arriba
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#ff4d4d', '#ffe6e6', '#cc0000', '#ffffff'] // Colores a juego
    });
    
    // Ráfaga 2: Izquierda (un pelín después)
    setTimeout(() => {
        confetti({
            particleCount: 100,
            angle: 60,
            spread: 80,
            origin: { x: 0, y: 0.65 },
            colors: ['#ff4d4d', '#ffe6e6']
        });
    }, 200);

    // Ráfaga 3: Derecha (un pelín después)
    setTimeout(() => {
        confetti({
            particleCount: 100,
            angle: 120,
            spread: 80,
            origin: { x: 1, y: 0.65 },
            colors: ['#cc0000', '#ffffff']
        });
    }, 400);
}