import React, { useState } from 'react';
import { Boton, Encabezado, Insignia, Punto, Tarjeta, TituloTarjeta, type PantallaProps } from './piezas';
import { HOY, PROFESIONAL, TURNOS, hora, nombreTipo, tonoDe } from './datos';

const DE_HOY = TURNOS.filter(turno => turno.dia === HOY);
const VIRTUAL = 'online';

const METRICAS = [
  { nombre: 'Pacientes activos', valor: '27', detalle: '+3 nuevos este mes' },
  { nombre: 'Tasa de asistencia', valor: '91%', detalle: 'sobre 43 turnos, 30 días' },
  { nombre: 'Turnos en 7 días', valor: '18', detalle: '2 sin confirmar' },
];

const PantallaInicio: React.FC<PantallaProps & { onAbrirCompras: () => void }> = ({ ir, onAbrirCompras }) => {
  const [confirmado, setConfirmado] = useState(false);
  const pendientes = confirmado ? 2 : 3;

  return (
    <div>
      <Encabezado
        titulo={`Buen día, ${PROFESIONAL.nombre.split(' ')[0]}`}
        bajada={
          <>
            Hoy tenés 4 turnos más (ya atendiste 1), el próximo a las 10:30 con Lucía Fernández.{' '}
            Hay {pendientes} cosas que necesitan tu atención.
          </>
        }
        acciones={
          <Boton variante="secundario" icono="plus" onClick={() => ir('agenda')}>
            Agendar turno
          </Boton>
        }
      />

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.35fr_1fr]">
        <Tarjeta className="p-3.5 sm:p-4">
          <TituloTarjeta aparte={<span className="font-sans text-[11px] text-panel-faint">Martes 8 de diciembre</span>}>
            Hoy
          </TituloTarjeta>
          <ul className="divide-y divide-panel-line">
            {DE_HOY.map((turno, i) => {
              const atendido = i === 0;
              const proximo = i === 1;
              return (
                <li key={turno.paciente} className="flex items-center gap-2.5 sm:gap-3 py-2.5 first:pt-0 last:pb-0">
                  <span className="w-10 font-sans text-xs font-semibold tabular-nums text-panel-soft">{hora(turno.inicio)}</span>
                  <Punto color={tonoDe(turno.tipo)} />
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-[13px] font-medium text-panel-text truncate">{turno.paciente}</p>
                    <p className="font-sans text-[11px] text-panel-faint truncate">
                      {nombreTipo(turno.tipo)} · {turno.tipo === VIRTUAL ? 'Virtual' : 'Presencial'}
                    </p>
                  </div>
                  {atendido ? (
                    <Insignia tono="ok">Completado</Insignia>
                  ) : (
                    <>
                      <Insignia tono="neutro" className="hidden sm:inline-flex">
                        Confirmado
                      </Insignia>
                      <Boton variante={proximo ? 'primario' : 'secundario'} onClick={() => ir('consulta')}>
                        Iniciar
                      </Boton>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </Tarjeta>

        <Tarjeta className="p-3.5 sm:p-4">
          <TituloTarjeta>Necesita tu atención</TituloTarjeta>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5">
                <Punto tono="peligro" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-[13px] font-medium text-panel-text">Lucía Fernández</p>
                <p className="font-sans text-xs text-panel-faint leading-snug">
                  Compró 3 productos no aptos desde la última consulta
                </p>
              </div>
              <Boton variante="fantasma" onClick={onAbrirCompras}>
                Ver
              </Boton>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5">
                <Punto tono={confirmado ? 'ok' : 'aviso'} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-[13px] font-medium text-panel-text">Jorge Silva</p>
                <p className="font-sans text-xs text-panel-faint leading-snug" aria-live="polite">
                  {confirmado ? 'Turno confirmado, mañana 9:00' : 'Turno sin confirmar, mañana 9:00'}
                </p>
              </div>
              {!confirmado && (
                <Boton variante="fantasma" onClick={() => setConfirmado(true)}>
                  Confirmar
                </Boton>
              )}
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5">
                <Punto tono="aviso" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-[13px] font-medium text-panel-text">Valentina Costa</p>
                <p className="font-sans text-xs text-panel-faint leading-snug">Control vencido hace 12 días</p>
              </div>
              <Boton variante="fantasma" onClick={() => ir('agenda')}>
                Agendar
              </Boton>
            </li>
          </ul>
        </Tarjeta>
      </div>

      <p className="font-sans text-[11px] font-semibold uppercase tracking-wide text-panel-faint mt-5 mb-2">Tu práctica</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {METRICAS.map(metrica => (
          <Tarjeta key={metrica.nombre} className="p-3.5">
            <p className="font-sans text-xs text-panel-faint">{metrica.nombre}</p>
            <p className="font-display text-2xl font-semibold text-panel-text mt-1 tabular-nums">{metrica.valor}</p>
            <p className="font-sans text-[11px] text-panel-faint mt-0.5">{metrica.detalle}</p>
          </Tarjeta>
        ))}
      </div>
    </div>
  );
};

export default PantallaInicio;
