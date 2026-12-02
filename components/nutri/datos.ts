/* Datos de muestra del panel. Son personas inventadas: nada de esto sale de una cuenta real. */

export const PROFESIONAL = { nombre: 'Ana Suárez', titulo: 'Lic. en Nutrición' };

export interface PacienteDemo {
  id: string;
  nombre: string;
  edad: number;
  etiquetas: string[];
  ultima: string;
  proximo: string;
  plan: boolean;
  vinculado: boolean;
  estado: 'ACTIVO' | 'ALTA';
}

export const PACIENTES: PacienteDemo[] = [
  { id: 'lucia', nombre: 'Lucía Fernández', edad: 42, etiquetas: ['Diabetes tipo 2'], ultima: '12 nov', proximo: 'Hoy, 10:30', plan: true, vinculado: true, estado: 'ACTIVO' },
  { id: 'martin', nombre: 'Martín Pereira', edad: 35, etiquetas: ['Celiaquía'], ultima: '26 nov', proximo: 'Hoy, 11:30', plan: true, vinculado: true, estado: 'ACTIVO' },
  { id: 'camila', nombre: 'Camila Rodríguez', edad: 28, etiquetas: ['Vegetariana', 'Deporte'], ultima: '19 nov', proximo: 'Hoy, 15:00', plan: true, vinculado: false, estado: 'ACTIVO' },
  { id: 'jorge', nombre: 'Jorge Silva', edad: 58, etiquetas: ['Hipertensión'], ultima: '5 nov', proximo: 'Mañana, 9:00', plan: true, vinculado: true, estado: 'ACTIVO' },
  { id: 'valentina', nombre: 'Valentina Costa', edad: 31, etiquetas: ['Intolerancia a la lactosa'], ultima: '21 oct', proximo: 'Sin turno', plan: true, vinculado: false, estado: 'ACTIVO' },
  { id: 'sofia', nombre: 'Sofía Méndez', edad: 24, etiquetas: ['Alergia al maní'], ultima: '24 nov', proximo: 'Sin turno', plan: false, vinculado: false, estado: 'ACTIVO' },
  { id: 'diego', nombre: 'Diego Acosta', edad: 47, etiquetas: ['Dislipemia'], ultima: '28 nov', proximo: 'Jue, 17:00', plan: false, vinculado: true, estado: 'ACTIVO' },
  { id: 'elena', nombre: 'Elena Cabrera', edad: 66, etiquetas: ['Osteoporosis'], ultima: '2 set', proximo: 'Sin turno', plan: false, vinculado: false, estado: 'ALTA' },
];

export const TOTAL_ACTIVOS = 27;
export const CON_PLAN = 22;

/* Los tonos de los tipos de turno son los de la paleta real de la agenda. */
export const TIPOS_TURNO = [
  { id: 'primera', nombre: 'Primera consulta', minutos: 60, tono: '#3b6fb6' },
  { id: 'control', nombre: 'Control', minutos: 30, tono: '#5c9a5e' },
  { id: 'online', nombre: 'Seguimiento online', minutos: 30, tono: '#8667c9' },
] as const;

export type TipoTurnoId = (typeof TIPOS_TURNO)[number]['id'];

export const tonoDe = (tipo: TipoTurnoId) => TIPOS_TURNO.find(t => t.id === tipo)!.tono;
export const nombreTipo = (tipo: TipoTurnoId) => TIPOS_TURNO.find(t => t.id === tipo)!.nombre;

export interface TurnoDemo {
  dia: number;
  inicio: number;
  horas: number;
  paciente: string;
  tipo: TipoTurnoId;
}

/* Semana del lunes 7 al viernes 11 de diciembre de 2026. El martes 8 es "hoy". */
export const HOY = 1;
export const DIAS = [
  { corto: 'Lun', largo: 'Lunes', numero: 7 },
  { corto: 'Mar', largo: 'Martes', numero: 8 },
  { corto: 'Mié', largo: 'Miércoles', numero: 9 },
  { corto: 'Jue', largo: 'Jueves', numero: 10 },
  { corto: 'Vie', largo: 'Viernes', numero: 11 },
];

export const TURNOS: TurnoDemo[] = [
  { dia: 0, inicio: 9, horas: 1, paciente: 'Rodrigo Núñez', tipo: 'primera' },
  { dia: 0, inicio: 10.5, horas: 0.5, paciente: 'Paula Giménez', tipo: 'control' },
  { dia: 0, inicio: 15, horas: 0.5, paciente: 'Inés Barrios', tipo: 'online' },
  { dia: 0, inicio: 16, horas: 0.5, paciente: 'Jorge Silva', tipo: 'control' },
  { dia: 1, inicio: 9, horas: 1, paciente: 'Bruno Olivera', tipo: 'primera' },
  { dia: 1, inicio: 10.5, horas: 0.5, paciente: 'Lucía Fernández', tipo: 'control' },
  { dia: 1, inicio: 11.5, horas: 0.5, paciente: 'Martín Pereira', tipo: 'control' },
  { dia: 1, inicio: 15, horas: 0.5, paciente: 'Camila Rodríguez', tipo: 'online' },
  { dia: 1, inicio: 16, horas: 1, paciente: 'Agustina Lema', tipo: 'primera' },
  { dia: 2, inicio: 9, horas: 0.5, paciente: 'Jorge Silva', tipo: 'control' },
  { dia: 2, inicio: 10, horas: 1, paciente: 'Micaela Sosa', tipo: 'primera' },
  { dia: 2, inicio: 14, horas: 0.5, paciente: 'Andrés Viera', tipo: 'online' },
  { dia: 3, inicio: 11, horas: 0.5, paciente: 'Florencia Rey', tipo: 'control' },
  { dia: 3, inicio: 14.5, horas: 0.5, paciente: 'Tomás Cardozo', tipo: 'online' },
  { dia: 3, inicio: 17, horas: 0.5, paciente: 'Diego Acosta', tipo: 'control' },
  { dia: 4, inicio: 9.5, horas: 1, paciente: 'Natalia Pintos', tipo: 'primera' },
  { dia: 4, inicio: 11, horas: 0.5, paciente: 'Paula Giménez', tipo: 'control' },
  { dia: 4, inicio: 12, horas: 0.5, paciente: 'Inés Barrios', tipo: 'online' },
];

export const hora = (valor: number) => {
  const h = Math.floor(valor);
  return `${h}:${valor % 1 ? '30' : '00'}`;
};

/* Lo que el paciente compró desde la última consulta, si comparte su carrito. */
export const COMPRAS = { carritos: 3, aptos: 33, precaucion: 5, noAptos: 3 };

export const NO_APTOS = ['Galletitas rellenas de chocolate', 'Refresco cola 1,5 L', 'Barra de cereal con miel'];

export const PESOS = [
  { fecha: '14 ago', kg: 72.0, grasa: 36.1, pliegues: 104 },
  { fecha: '18 set', kg: 70.6, grasa: 35.2, pliegues: 99 },
  { fecha: '15 oct', kg: 69.5, grasa: 34.4, pliegues: 95 },
  { fecha: '12 nov', kg: 68.4, grasa: 33.6, pliegues: 92 },
];
