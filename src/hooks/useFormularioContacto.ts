import { useState } from 'react';
import type { DatosContacto, ErroresContacto } from '../types/contacto';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useFormularioContacto() {
  const [datos, setDatos] = useState<DatosContacto>({ nombre: '', correo: '', mensaje: '' });
  const [errores, setErrores] = useState<ErroresContacto>({});
  const [enviado, setEnviado] = useState(false);

  function validar(valores: DatosContacto) {
    const nuevosErrores: ErroresContacto = {};
    if (!valores.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    }
    if (!valores.correo.trim()) {
      nuevosErrores.correo = 'El correo es obligatorio';
    } else if (!emailRegex.test(valores.correo)) {
      nuevosErrores.correo = 'Formato de correo inválido';
    }
    if (!valores.mensaje.trim()) {
      nuevosErrores.mensaje = 'El mensaje es obligatorio';
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  function manejarCambio(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setDatos(prev => {
      const actualizados = { ...prev, [name]: value } as DatosContacto;
      validar(actualizados);
      return actualizados;
    });
  }

  function manejarEnvio(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const esValido = validar(datos);
    if (esValido) {
      setEnviado(true);
    }
  }

  // Evitar llamar validar en cada render: derivar basado en errores y campos llenos
  const formularioValido = Object.keys(errores).length === 0 &&
    datos.nombre.trim() !== '' &&
    datos.correo.trim() !== '' &&
    datos.mensaje.trim() !== '';

  return { datos, errores, enviado, manejarCambio, manejarEnvio, formularioValido };
}
