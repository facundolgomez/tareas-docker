export function validarTitulo(titulo) {
  if (!titulo?.trim()) {
    throw new Error("Falta el titulo");
  }

  return titulo.trim();
}
