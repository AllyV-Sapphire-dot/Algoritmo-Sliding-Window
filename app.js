// app.js

import { encontrarPalabraMasLarga } from './texto.js';

const iniciarAnalisisTexto = () => {
    console.log("=== 📝 ANALIZADOR DE TEXTO: SLIDING WINDOW ===");
    
    const parrafoPrueba = "La programación web con JavaScript y React es completamente maravillosa y llena de retos.";
    console.log(`Texto a analizar: "${parrafoPrueba}"\n`);

    // Ejecutamos el algoritmo
    const palabraGanadora = encontrarPalabraMasLarga(parrafoPrueba);

    console.log("=============================================");
    console.log(`🏆 La palabra más larga encontrada es: "${palabraGanadora}"`);
    console.log(`📏 Longitud: ${palabraGanadora.length} caracteres.`);
    console.log("=============================================");
};

// Iniciar la aplicación
iniciarAnalisisTexto();