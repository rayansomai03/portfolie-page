// Kleine Helfer, die mehrere Module brauchen.

// Lädt eine JSON-Datei und wirft bei HTTP-Fehlern, damit der Aufrufer
// eine sichtbare Fehlermeldung zeigen kann statt einer leeren Sektion.
export async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`${path}: HTTP ${response.status}`);
  }
  return response.json();
}

// Erstellt ein Element. Text wird immer per textContent gesetzt, nie als HTML,
// damit Inhalte aus den JSON-Dateien keinen Code einschleusen können (XSS).
export function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

// Zeigt die Fehlermeldung einer Sektion an
export function showLoadError(section, error) {
  console.error(error);
  const message = section.querySelector('.load-error[hidden]');
  if (message) {
    message.hidden = false;
  }
}
