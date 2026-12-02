import React, { useState } from 'react';
import { Avatar, Encabezado, FOCO, Tarjeta } from './piezas';

interface Enviado {
  texto: string;
  cuando: string;
}

const HILOS: Record<string, Enviado[]> = {
  'Lucía Fernández': [
    { texto: 'Hola Lucía, te dejo tu plan de esta etapa. Cualquier duda con las porciones me escribís.', cuando: '12 nov, 11:10' },
    { texto: 'Hola Lucía, te recuerdo tu turno del martes 8 a las 10:30.', cuando: 'Ayer, 18:02' },
  ],
  'Diego Acosta': [{ texto: 'Hola Diego, ¿cómo venís con las caminatas? Contame qué te costó más.', cuando: '2 dic, 9:40' }],
  'Camila Rodríguez': [{ texto: 'Hola Camila, te recuerdo tu turno del martes 8 a las 15:00.', cuando: 'Ayer, 18:03' }],
};

const PantallaMensajes: React.FC = () => {
  const [paciente, setPaciente] = useState('Lucía Fernández');

  return (
    <div>
      <Encabezado titulo="Mensajes" bajada="Lo que les mandaste a tus pacientes por WhatsApp." />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[14rem_1fr] items-start">
        <Tarjeta className="overflow-hidden">
          <ul className="flex lg:block overflow-x-auto scrollbar-hide divide-x lg:divide-x-0 lg:divide-y divide-panel-line">
            {Object.entries(HILOS).map(([quien, enviados]) => {
              const activo = quien === paciente;
              return (
                <li key={quien} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    aria-pressed={activo}
                    onClick={() => setPaciente(quien)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors duration-150 ${FOCO} ${activo ? 'bg-panel-brand-soft' : 'hover:bg-panel-tint'}`}
                  >
                    <Avatar nombre={quien} />
                    <span className="min-w-0">
                      <span className={`block font-sans text-xs truncate ${activo ? 'font-semibold text-panel-brand' : 'font-medium text-panel-text'}`}>{quien}</span>
                      <span className="block font-sans text-[11px] text-panel-faint truncate">
                        {enviados.length} {enviados.length === 1 ? 'mensaje' : 'mensajes'}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Tarjeta>

        <Tarjeta className="p-3.5 sm:p-4">
          <ul key={paciente} className="panel-entra space-y-2.5">
            {HILOS[paciente].map(mensaje => (
              <li key={mensaje.cuando} className="ml-auto max-w-[26rem] w-fit">
                <div className="rounded-xl rounded-br-sm bg-panel-brand-soft px-3 py-2">
                  <p className="font-sans text-[13px] text-panel-text leading-relaxed">{mensaje.texto}</p>
                </div>
                <p className="font-sans text-[10px] text-panel-faint text-right mt-1">{mensaje.cuando}</p>
              </li>
            ))}
          </ul>
        </Tarjeta>
      </div>
    </div>
  );
};

export default PantallaMensajes;
