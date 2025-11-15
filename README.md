# Formulario de Contacto (React + TypeScript + Vite)

Proyecto sencillo para el portafolio de Carlos: formulario de contacto con validaciones usando `useState`, componentes reutilizables y Tailwind vía CDN.

## Tecnologías
- React + TypeScript + Vite
- Tailwind CSS (CDN en `index.html`)

## Estructura principal
```
src/
  components/
    Alerta.tsx
    MensajeExito.tsx
    FormularioContacto.tsx
  hooks/
    useFormularioContacto.ts
  types/
    contacto.ts
  App.tsx
```

## Validaciones
- Nombre obligatorio.
- Correo con formato válido.
- Mensaje obligatorio.
- Botón "Enviar" deshabilitado hasta que todo esté correcto.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abrir la URL que indique Vite (por defecto `http://localhost:5173`).

## Personalización rápida
- Colores y estilos: editar clases Tailwind en los componentes.
- Mensaje final: componente `MensajeExito`.
- Texto de errores: en función `validar` del hook `useFormularioContacto`.

## Notas
No se usa `alert()` nativo; se muestra componente `Alerta` para errores y un mensaje de éxito separado.

¡Listo para usar y adaptar! 
