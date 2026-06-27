// texto.js

// Función de flecha que aplica la técnica de Sliding Window
export const encontrarPalabraMasLarga = (parrafo) => {
    // Pista 1: Convertimos el texto en un arreglo de palabras limpias
    const palabras = parrafo.split(' ');
    
    // Pista 3: Inicializamos la variable para guardar la palabra más larga hasta el momento
    let longestWord = "";

    // Pista 2: Deslizamos la ventana recorriendo cada palabra del arreglo
    for (let i = 0; i < palabras.length; i++) {
        const ventanaActual = palabras[i];
        
        // Limpiamos la palabra de signos de puntuación comunes (. o ,) para medir solo las letras
        const palabraLimpia = ventanaActual.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");

        // Comparamos las longitudes utilizando la propiedad .length
        if (palabraLimpia.length > longestWord.length) {
            longestWord = palabraLimpia; // Actualizamos nuestro registro óptimo
        }
    }

    return longestWord;
};