import React, { useState } from 'react';
import { Encabezado, Punto, Segmentos, Tarjeta, TituloTarjeta } from './piezas';
import { TIPOS_TURNO } from './datos';

type Rango = '30' | '90' | '365';

const RANGOS: { valor: Rango; etiqueta: string }[] = [
  { valor: '30', etiqueta: '30 días' },
  { valor: '90', etiqueta: '90 días' },
  { valor: '365', etiqueta: '12 meses' },
];

interface Periodo {
  completados: number;
  asistencia: number;
  muestra: number;
  atendidos: number;
  nuevos: number;
  ocupacion: number;
  agendadas: number;
  ofrecidas: number;
  vuelven: number;
  meses: { nombre: string; vinieron: number; faltaron: number }[];
  tipos: number[];
}

const PERIODOS: Record<Rango, Periodo> = {
  '30': {
    completados: 39, asistencia: 91, muestra: 43, atendidos: 27, nuevos: 3, ocupacion: 68, agendadas: 54, ofrecidas: 80, vuelven: 74,
    meses: [{ nombre: 'Nov', vinieron: 39, faltaron: 4 }],
    tipos: [8, 24, 11],
  },
  '90': {
    completados: 112, asistencia: 89, muestra: 126, atendidos: 41, nuevos: 11, ocupacion: 64, agendadas: 152, ofrecidas: 238, vuelven: 71,
    meses: [
      { nombre: 'Set', vinieron: 34, faltaron: 5 },
      { nombre: 'Oct', vinieron: 39, faltaron: 5 },
      { nombre: 'Nov', vinieron: 39, faltaron: 4 },
    ],
    tipos: [21, 62, 43],
  },
  '365': {
    completados: 372, asistencia: 87, muestra: 430, atendidos: 96, nuevos: 58, ocupacion: 59, agendadas: 548, ofrecidas: 930, vuelven: 66,
    meses: [
      { nombre: 'Dic', vinieron: 22, faltaron: 5 }, { nombre: 'Ene', vinieron: 14, faltaron: 3 }, { nombre: 'Feb', vinieron: 24, faltaron: 5 },
      { nombre: 'Mar', vinieron: 31, faltaron: 6 }, { nombre: 'Abr', vinieron: 33, faltaron: 5 }, { nombre: 'May', vinieron: 35, faltaron: 6 },
      { nombre: 'Jun', vinieron: 34, faltaron: 5 }, { nombre: 'Jul', vinieron: 30, faltaron: 5 }, { nombre: 'Ago', vinieron: 37, faltaron: 4 },
      { nombre: 'Set', vinieron: 34, faltaron: 5 }, { nombre: 'Oct', vinieron: 39, faltaron: 5 }, { nombre: 'Nov', vinieron: 39, faltaron: 4 },
    ],
    tipos: [74, 228, 128],
  },
};

const Medidor: React.FC<{ porcentaje: number }> = ({ porcentaje }) => (
  <span className="block h-1.5 rounded-full bg-panel-tint overflow-hidden mt-2" aria-hidden="true">
    <span className="block h-full rounded-full bg-panel-brand transition-[width] duration-500" style={{ width: `${porcentaje}%` }} />
  </span>
);

const PantallaEstadisticas: React.FC = () => {
  const [rango, setRango] = useState<Rango>('90');
  const datos = PERIODOS[rango];
  const tope = Math.max(...datos.meses.map(mes => mes.vinieron + mes.faltaron));
  const totalTipos = datos.tipos.reduce((suma, n) => suma + n, 0);

  const metricas = [
    { nombre: 'Turnos completados', valor: String(datos.completados), detalle: 'todos cerrados' },
    { nombre: 'Tasa de asistencia', valor: `${datos.asistencia}%`, detalle: `sobre ${datos.muestra} turnos cerrados`, medidor: datos.asistencia },
    { nombre: 'Pacientes atendidos', valor: String(datos.atendidos), detalle: 'distintos, en el período' },
    { nombre: 'Pacientes nuevos', valor: String(datos.nuevos), detalle: 'en el período' },
    { nombre: 'Ocupación de la agenda', valor: `${datos.ocupacion}%`, detalle: `${datos.agendadas} h agendadas de ${datos.ofrecidas} h ofrecidas`, medidor: datos.ocupacion },
    { nombre: 'Pacientes que vuelven', valor: `${datos.vuelven}%`, detalle: 'tienen más de una consulta', medidor: datos.vuelven },
  ];

  return (
    <div>
      <Encabezado titulo="Estadísticas" bajada="Cómo viene tu práctica." acciones={<Segmentos opciones={RANGOS} valor={rango} onCambio={setRango} etiqueta="Período" />} />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {metricas.map(metrica => (
          <Tarjeta key={metrica.nombre} className="p-3 sm:p-3.5">
            <p className="font-sans text-[11px] sm:text-xs text-panel-faint">{metrica.nombre}</p>
            <p className="font-display text-2xl font-semibold text-panel-text mt-1 tabular-nums">{metrica.valor}</p>
            {metrica.medidor !== undefined && <Medidor porcentaje={metrica.medidor} />}
            <p className="font-sans text-[11px] text-panel-faint mt-1.5 leading-snug">{metrica.detalle}</p>
          </Tarjeta>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.4fr_1fr] mt-3">
        <Tarjeta className="p-3.5 sm:p-4">
          <TituloTarjeta
            aparte={
              <span className="flex gap-3 font-sans text-[11px] text-panel-faint">
                <span className="inline-flex items-center gap-1.5">
                  <Punto color="var(--p-carb)" /> Vinieron
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Punto color="var(--p-prot)" /> Faltaron
                </span>
              </span>
            }
          >
            Turnos por mes
          </TituloTarjeta>
          <div className="flex items-end gap-1.5 sm:gap-2 h-32" role="img" aria-label={datos.meses.map(mes => `${mes.nombre}: ${mes.vinieron} vinieron, ${mes.faltaron} faltaron`).join('. ')}>
            {datos.meses.map(mes => (
              <div key={mes.nombre} className="flex-1 max-w-[3.5rem] mx-auto flex flex-col items-center gap-1 h-full justify-end">
                <span className="font-sans text-[10px] font-semibold text-panel-soft tabular-nums">{mes.vinieron + mes.faltaron}</span>
                <span className="w-full flex flex-col gap-0.5 transition-[height] duration-500" style={{ height: `${((mes.vinieron + mes.faltaron) / tope) * 78}%` }}>
                  <span className="w-full rounded-t-[4px]" style={{ flex: mes.faltaron, background: 'var(--p-prot)' }} />
                  <span className="w-full rounded-b-[2px]" style={{ flex: mes.vinieron, background: 'var(--p-carb)' }} />
                </span>
                <span className="font-sans text-[10px] text-panel-faint">{mes.nombre}</span>
              </div>
            ))}
          </div>
        </Tarjeta>

        <Tarjeta className="p-3.5 sm:p-4">
          <TituloTarjeta aparte={<span className="font-sans text-[11px] text-panel-faint">por tipo de consulta</span>}>Qué atendés</TituloTarjeta>
          <ul className="space-y-3">
            {TIPOS_TURNO.map((tipo, i) => {
              const parte = Math.round((datos.tipos[i] / totalTipos) * 100);
              return (
                <li key={tipo.id}>
                  <span className="flex items-center justify-between gap-2 font-sans text-xs text-panel-soft">
                    <span className="truncate">{tipo.nombre}</span>
                    <span className="font-semibold text-panel-text tabular-nums">{parte}%</span>
                  </span>
                  <span className="block h-2 rounded-full bg-panel-tint overflow-hidden mt-1">
                    <span className="block h-full rounded-full transition-[width] duration-500" style={{ width: `${parte}%`, background: tipo.tono }} />
                  </span>
                </li>
              );
            })}
          </ul>
        </Tarjeta>
      </div>
    </div>
  );
};

export default PantallaEstadisticas;
