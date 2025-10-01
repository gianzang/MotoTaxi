let elementoGirado = null;
const musica = document.getElementById('musicaFondo');

document.addEventListener('click', function() {
    if (musica.paused) {
        musica.play().catch(error => {
            console.log("El navegador ha bloqueado la reproducción automática.");
        });
    }
}, { once: true }); 

function voltearFlor(motoElement) {

    if (elementoGirado && elementoGirado !== motoElement) {
        return; 
    }

    motoElement.classList.toggle('girada');

    if (motoElement.classList.contains('girada')) {
        elementoGirado = motoElement;
        
        document.addEventListener('click', revertirTodo, true); 
    } else {
        elementoGirado = null;
        document.removeEventListener('click', revertirTodo, true);
    }
}

function revertirTodo(event) {
    if (elementoGirado && !elementoGirado.contains(event.target)) {
        
        elementoGirado.classList.remove('girada');
        
        document.removeEventListener('click', revertirTodo, true);
        
        elementoGirado = null;
    }
}