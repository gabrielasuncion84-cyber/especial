const music = document.getElementById('bg-music');
const btn = document.getElementById('music-btn');

btn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        btn.innerText = "⏸ Pausar";
    } else {
        music.pause();
        btn.innerText = "🎵 Play Música";
    }
});

// ... (tu código JavaScript anterior para la música) ...

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️'; // Puedes cambiarlo a '💖' o '💕' si prefieres

    // Posición horizontal aleatoria
    heart.style.left = Math.random() * 100 + 'vw'; 
    
    // Duración de la animación aleatoria para que caigan a diferentes velocidades
    const animationDuration = Math.random() * 2 + 3; // Entre 3 y 5 segundos
    heart.style.animationDuration = animationDuration + 's';

    // Retraso aleatorio para que no aparezcan todos a la vez
    heart.style.animationDelay = Math.random() * 0.5 + 's';

    document.body.appendChild(heart);

    // Eliminar el corazón del DOM después de que termine la animación
    // Esto evita acumular miles de divs que ralentizarían la página
    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// Llamar a createHeart cada cierto tiempo (ej: cada 300 milisegundos)
// Puedes ajustar el intervalo para que caigan más o menos corazones
setInterval(createHeart, 300); 

// Para que lluevan más al inicio, puedes llamar a la función unas cuantas veces
// for (let i = 0; i < 10; i++) {
//     createHeart();
// }