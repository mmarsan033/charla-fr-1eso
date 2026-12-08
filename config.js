// ============================================================
//  CONFIGURACIÓN DE LA ACTIVIDAD  (el profesorado solo edita esto)
// ============================================================
window.CONFIG = {
  // 1) URL de la aplicación web de Apps Script (termina en /exec).
  //    Debe empezar por https://script.google.com/ y terminar en /exec.
  //    Si no es válida, la página NO deja empezar a los alumnos (muestra un aviso en rojo).
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxjxHtIO3ewrSG8kY-tTHtPgy1GID2XLJun3De5vJLRRfBbyyYkXmZAdtMH1F0tmRWW/exec",  
  
  // 2) Grupos que aparecerán en el desplegable.
  GROUPS: ["1º A", "1º B", "1º C", "1º D"],

  // 3) Duración máxima de cada grabación (segundos).
  MAX_SECONDS: 60,

  // 4) Para usar solo algunas preguntas, lista sus números (ej.: [1,2,3,6,10]). Vacío [] = todas (30).
  ONLY_QUESTIONS: [],

  // 5) true = el alumno puede escuchar la respuesta modelo SOLO después de enviar la suya.
  SHOW_MODEL_AFTER_SEND: true
};
