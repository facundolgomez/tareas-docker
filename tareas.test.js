import test from "node:test";
import assert from "node:assert/strict";
import { validarTitulo } from "./tareas.js";

test("saca los espacios de más", () => {
  assert.equal(validarTitulo(" Pann "), "Pan");
});

test("rechaza un título vacío", () => {
  assert.throws(() => validarTitulo("  "));
});
