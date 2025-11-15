interface PropsAlerta {
  tipo?: 'error' | 'exito' | 'info';
  mensaje: string;
}

export function Alerta({ tipo = 'info', mensaje }: PropsAlerta) {
  const colores: Record<string, string> = {
    error: 'bg-red-100 border-red-400 text-red-700',
    exito: 'bg-green-100 border-green-400 text-green-700',
    info: 'bg-blue-100 border-blue-400 text-blue-700'
  };
  return (
    <div className={`border rounded px-3 py-2 text-sm mb-3 ${colores[tipo]}`}>{mensaje}</div>
  );
}