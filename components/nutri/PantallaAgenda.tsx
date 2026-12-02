import React, { useState } from 'react';
import { Encabezado, Insignia, Punto, Segmentos, Tarjeta, TituloTarjeta } from './piezas';
import { DIAS, HOY, TIPOS_TURNO, TURNOS, hora, nombreTipo, tonoDe, type TurnoDemo } from './datos';

type Vista = 'dia' | 'semana' | 'mes' | 'lista';

const VISTAS: { valor: Vista; etiqueta: string }[] = [
  { valor: 'dia', etiqueta: 'Día' },
  { valor: 'semana', etiqueta: 'Semana' },
  { valor: 'mes', etiqueta: 'Mes' },
  { valor: 'lista', etiqueta: 'Lista' },
];

const DESDE = 9;
const HASTA = 18;
const ALTO_HORA = 44;
const HORAS = Array.from({ length: HASTA - DESDE }, (_, i) => DESDE + i);

const Turno: React.FC<{ turno: TurnoDemo; amplio: boolean }> = ({ turno, amplio }) => (
  <div
    className={`panel-tono absolute inset-x-0.5 rounded-md px-1.5 py-0.5 overflow-hidden font-sans leading-tight`}
    style={{ '--tono': tonoDe(turno.tipo), top: (turno.inicio - DESDE) * ALTO_HORA + 1, height: turno.horas * ALTO_HORA - 2 } as React.CSSProperties}
    title={`${hora(turno.inicio)} ${turno.paciente}, ${nombreTipo(turno.tipo)}`}
  >
    <span className={`block font-semibold truncate ${amplio ? 'text-xs' : 'text-[10px] sm:text-[11px]'}`}>{amplio ? turno.paciente : turno.paciente.split(' ')[0]}</span>
    {(amplio || turno.horas >= 1) && (
      <span className="block text-[10px] opacity-80 truncate">
        {hora(turno.inicio)}
        {amplio ? ` · ${nombreTipo(turno.tipo)}` : ''}
      </span>
    )}
  </div>
);

const Grilla: React.FC<{ dias: number[] }> = ({ dias }) => (
  <Tarjeta className="overflow-hidden">
    <div className="grid border-b border-panel-line" style={{ gridTemplateColumns: `2.5rem repeat(${dias.length}, minmax(0, 1fr))` }}>
      <span />
      {dias.map(dia => (
        <div key={dia} className="px-1 py-2 text-center border-l border-panel-line">
          <span className="block font-sans text-[10px] uppercase tracking-wide text-panel-faint">{DIAS[dia].corto}</span>
          <span
            className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-sans text-xs font-semibold tabular-nums ${
              dia === HOY ? 'bg-panel-brand text-panel-on-brand' : 'text-panel-text'
            }`}
          >
            {DIAS[dia].numero}
          </span>
        </div>
      ))}
    </div>
    <div className="grid" style={{ gridTemplateColumns: `2.5rem repeat(${dias.length}, minmax(0, 1fr))` }}>
      <div>
        {HORAS.map(h => (
          <div key={h} className="pr-1.5 text-right font-sans text-[10px] text-panel-faint tabular-nums" style={{ height: ALTO_HORA }}>
            <span className="relative -top-1.5">{h}:00</span>
          </div>
        ))}
      </div>
      {dias.map(dia => (
        <div key={dia} className={`relative border-l border-panel-line ${dia === HOY && dias.length > 1 ? 'bg-panel-tint' : ''}`}>
          {HORAS.map(h => (
            <div key={h} className="border-t border-panel-line first:border-t-0" style={{ height: ALTO_HORA }} />
          ))}
          {TURNOS.filter(turno => turno.dia === dia).map(turno => (
            <Turno key={`${turno.dia}-${turno.inicio}`} turno={turno} amplio={dias.length === 1} />
          ))}
        </div>
      ))}
    </div>
  </Tarjeta>
);

/* Diciembre de 2026 empieza un martes. */
const SEMANAS_DEL_MES = [
  [null, 1, 2, 3, 4],
  [7, 8, 9, 10, 11],
  [14, 15, 16, 17, 18],
  [21, 22, 23, 24, 25],
  [28, 29, 30, 31, null],
];

const CARGA: Record<number, number> = { 1: 4, 2: 3, 3: 5, 4: 2, 14: 4, 15: 3, 16: 2, 17: 4, 18: 3, 21: 3, 22: 4, 23: 2, 28: 1, 29: 2 };

const Mes: React.FC = () => (
  <Tarjeta className="overflow-hidden">
    <div className="grid grid-cols-5 border-b border-panel-line bg-panel-tint">
      {DIAS.map(dia => (
        <span key={dia.corto} className="py-1.5 text-center font-sans text-[10px] uppercase tracking-wide text-panel-faint">
          {dia.corto}
        </span>
      ))}
    </div>
    {SEMANAS_DEL_MES.map((semana, i) => (
      <div key={i} className="grid grid-cols-5 border-b border-panel-line last:border-b-0">
        {semana.map((numero, j) => {
          const turnos = numero === null ? 0 : numero >= 7 && numero <= 11 ? TURNOS.filter(turno => turno.dia === numero - 7).length : (CARGA[numero] ?? 0);
          const tipos = numero !== null && numero >= 7 && numero <= 11 ? TURNOS.filter(turno => turno.dia === numero - 7).map(turno => turno.tipo) : Array.from({ length: turnos }, (_, k) => TIPOS_TURNO[k % TIPOS_TURNO.length].id);
          return (
            <div key={j} className={`min-h-[64px] sm:min-h-[72px] p-1.5 border-l border-panel-line first:border-l-0 ${numero === 25 ? 'bg-panel-tint' : ''}`}>
              {numero !== null && (
                <>
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded-full font-sans text-[11px] tabular-nums ${
                      numero === 8 ? 'bg-panel-brand text-panel-on-brand font-semibold' : 'text-panel-soft'
                    }`}
                  >
                    {numero}
                  </span>
                  {numero === 25 ? (
                    <span className="block font-sans text-[10px] text-panel-faint mt-1">Feriado</span>
                  ) : (
                    turnos > 0 && (
                      <>
                        <span className="flex flex-wrap gap-0.5 mt-1.5">
                          {tipos.slice(0, 5).map((tipo, k) => (
                            <Punto key={k} color={tonoDe(tipo)} />
                          ))}
                        </span>
                        <span className="block font-sans text-[10px] text-panel-faint mt-1">{turnos} turnos</span>
                      </>
                    )
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    ))}
  </Tarjeta>
);

const Lista: React.FC = () => (
  <Tarjeta className="p-3.5 sm:p-4">
    <TituloTarjeta>Tus próximos turnos</TituloTarjeta>
    <div className="space-y-3">
      {DIAS.slice(HOY, HOY + 3).map((dia, i) => (
        <div key={dia.numero}>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-wide text-panel-faint mb-1">
            {i === 0 ? 'Hoy' : dia.largo} {dia.numero} de diciembre
          </p>
          <ul className="divide-y divide-panel-line">
            {TURNOS.filter(turno => turno.dia === HOY + i).map(turno => (
              <li key={turno.inicio} className="flex items-center gap-2.5 py-2">
                <span className="w-10 font-sans text-xs font-semibold tabular-nums text-panel-soft">{hora(turno.inicio)}</span>
                <Punto color={tonoDe(turno.tipo)} />
                <span className="font-sans text-[13px] text-panel-text truncate">{turno.paciente}</span>
                <span className="ml-auto font-sans text-[11px] text-panel-faint whitespace-nowrap hidden sm:inline">{nombreTipo(turno.tipo)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Tarjeta>
);

const ESPERA = [
  { nombre: 'Valentina Costa', detalle: 'Control, de mañana' },
  { nombre: 'Rodrigo Núñez', detalle: 'A reagendar' },
];

const PantallaAgenda: React.FC = () => {
  const [vista, setVista] = useState<Vista>(() => (typeof window !== 'undefined' && window.innerWidth < 640 ? 'dia' : 'semana'));

  const titulo = vista === 'dia' ? 'Martes 8 de diciembre de 2026' : vista === 'mes' ? 'Diciembre de 2026' : '7 al 11 de diciembre de 2026';

  return (
    <div>
      <Encabezado
        titulo="Agenda"
        bajada={titulo}
        acciones={
          <>
            <Segmentos opciones={VISTAS} valor={vista} onCambio={setVista} etiqueta="Vista" />
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1fr_13.5rem] items-start">
        <div key={vista} className="panel-entra min-w-0">
          {vista === 'semana' && <Grilla dias={[0, 1, 2, 3, 4]} />}
          {vista === 'dia' && <Grilla dias={[HOY]} />}
          {vista === 'mes' && <Mes />}
          {vista === 'lista' && <Lista />}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <Tarjeta className="p-3.5">
            <TituloTarjeta>Tipos de turno</TituloTarjeta>
            <ul className="space-y-2">
              {TIPOS_TURNO.map(tipo => (
                <li key={tipo.id} className="flex items-center gap-2 font-sans text-xs text-panel-soft">
                  <Punto color={tipo.tono} />
                  <span className="truncate">{tipo.nombre}</span>
                  <span className="ml-auto text-panel-faint tabular-nums">{tipo.minutos} min</span>
                </li>
              ))}
            </ul>
          </Tarjeta>
          <Tarjeta className="p-3.5">
            <TituloTarjeta aparte={<Insignia>{ESPERA.length}</Insignia>}>Lista de espera</TituloTarjeta>
            <ul className="space-y-2">
              {ESPERA.map(persona => (
                <li key={persona.nombre}>
                  <p className="font-sans text-xs font-medium text-panel-text">{persona.nombre}</p>
                  <p className="font-sans text-[11px] text-panel-faint">{persona.detalle}</p>
                </li>
              ))}
            </ul>
          </Tarjeta>
        </div>
      </div>
    </div>
  );
};

export default PantallaAgenda;
