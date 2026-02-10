# App de Reportes de Incidencias Urbanas 

Este proyecto es una aplicación sencilla hecha en TypeScript para practicar
el uso de tipos e interfaces, usando como ejemplo una app de reportes de
problemas en la ciudad.

## Dominio
Reportes de incidencias urbanas.

## Entidad principal
- **Incidencia**: representa un problema reportado, como basura acumulada,
  fallas en la iluminación o daños en la vía pública.

## Tipos usados
- Se usan union types para definir los estados de una incidencia
  (pendiente, en proceso y resuelta).
- Se usan type literals para definir el tipo de incidencia.

## Funciones del proyecto
- Mostrar todas las incidencias.
- Filtrar las incidencias según su estado.

## Estructura
- `starter/`: contiene el código en TypeScript.
- `README.md`: explica de qué trata el proyecto.

## Cómo ejecutar el proyecto
Para ejecutar el proyecto se usan los siguientes comandos:

```bash
pnpm install
pnpm start
