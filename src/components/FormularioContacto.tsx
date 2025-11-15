import { useFormularioContacto } from '../hooks/useFormularioContacto';
import { Alerta } from './Alerta';
import { MensajeExito } from './MensajeExito';

export function FormularioContacto() {
  const { datos, errores, enviado, manejarCambio, manejarEnvio, formularioValido } = useFormularioContacto();

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4 text-center">Contacto</h1>
      <p className="text-sm text-gray-600 mb-6 text-center">Escríbeme y te responderé cuanto antes.</p>
      <form onSubmit={manejarEnvio} noValidate className="space-y-4 bg-white shadow rounded p-6">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium mb-1">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            value={datos.nombre}
            onChange={manejarCambio}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tu nombre"
            type="text"
          />
          {errores.nombre && <Alerta tipo="error" mensaje={errores.nombre} />}
        </div>
        <div>
          <label htmlFor="correo" className="block text-sm font-medium mb-1">Correo</label>
          <input
            id="correo"
            name="correo"
            value={datos.correo}
            onChange={manejarCambio}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="correo@ejemplo.com"
            type="email"
          />
          {errores.correo && <Alerta tipo="error" mensaje={errores.correo} />}
        </div>
        <div>
          <label htmlFor="mensaje" className="block text-sm font-medium mb-1">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              value={datos.mensaje}
              onChange={manejarCambio}
              className="w-full border rounded px-3 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Escribe tu mensaje"
            />
          {errores.mensaje && <Alerta tipo="error" mensaje={errores.mensaje} />}
        </div>
        <button
          type="submit"
          disabled={!formularioValido}
          className={`w-full py-2 rounded font-medium transition-colors ${formularioValido ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          Enviar
        </button>
      </form>
      {enviado && <MensajeExito />}
    </div>
  );
}