/**
 * Dominio: App de Reportes de Incidencias Urbanas
 * Este archivo modela las entidades y operaciones básicas del sistema.
 */

/**
 * Estado posible de una incidencia
 * Impacto: permite controlar el flujo del reporte
 */
type EstadoIncidencia = "pendiente" | "en proceso" | "resuelta";

/**
 * Tipo de incidencia reportada
 * Impacto: clasifica el problema urbano
 */
type TipoIncidencia = "basura" | "iluminación" | "vía pública";

/**
 * Entidad principal: Incidencia
 * Representa un reporte hecho por un ciudadano
 */
interface Incidencia {
  id: number;
  descripcion: string;
  tipo: TipoIncidencia;
  estado: EstadoIncidencia;
}

/**
 * Lista de incidencias registradas
 */
const incidencias: Incidencia[] = [
  {
    id: 1,
    descripcion: "Basura acumulada en el parque",
    tipo: "basura",
    estado: "pendiente",
  },
  {
    id: 2,
    descripcion: "Farola dañada en la avenida",
    tipo: "iluminación",
    estado: "en proceso",
  },
  {
    id: 3,
    descripcion: "Hueco peligroso en la calle",
    tipo: "vía pública",
    estado: "resuelta",
  },
];

/**
 * Lista todas las incidencias
 * Para: mostrar reportes registrados
 */
function listarIncidencias(): Incidencia[] {
  return incidencias;
}

/**
 * Filtra incidencias por estado
 * Impacto: ayuda a gestionar prioridades
 */
function filtrarPorEstado(
  estado: EstadoIncidencia
): Incidencia[] {
  return incidencias.filter(
    (incidencia) => incidencia.estado === estado
  );
}



console.log(" App de Reportes de Incidencias Urbanas");
console.log(" Todas las incidencias:", listarIncidencias());
console.log(
  " Incidencias pendientes:",
  filtrarPorEstado("pendiente")
);
