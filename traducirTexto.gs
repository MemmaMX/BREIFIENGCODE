/**
 * traducirTexto(texto, targetLang)
 * Traduce cualquier texto del español al idioma destino usando LanguageApp.
 * Usado por ShowsMaya.html para traducir el nombre del Show.
 */
function traducirTexto(texto, targetLang) {
  try {
    if (!texto || targetLang === 'es') return texto;
    return LanguageApp.translate(texto, 'es', targetLang);
  } catch(e) {
    Logger.log('traducirTexto error: ' + e);
    return texto;
  }
}
