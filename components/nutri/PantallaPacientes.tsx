import React, { useState } from 'react';
import { Avatar, Boton, Encabezado, FOCO, IconoPanel, Insignia, Segmentos, Tarjeta } from './piezas';
import { CON_PLAN, PACIENTES, TOTAL_ACTIVOS } from './datos';

type Estado = 'TODOS' | 'ACTIVO' | 'ALTA';

const ESTADOS: { valor: Estado; etiqueta: string }[] = [
  { valor: 'TODOS', etiqueta: 'Todos' },
  { valor: 'ACTIVO', etiqueta: 'Activos' },
  { valor: 'ALTA', etiqueta: 'De alta' },
];

const ORIGENES = ['Excel', 'Google Sheets', 'Word', 'CSV'];

const sinTildes = (texto: string) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const Importador: React.FC<{ onCerrar: () => void }> = ({ onCerrar }) => {
  const [hecho, setHecho] = useState(false);
  return (
    <div className="absolute inset-0 z-10 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-[color-mix(in_srgb,var(--p-sunken)_82%,transparent)] backdrop-blur-[2px] overflow-y-auto">
      <div
        role="dialog"
        aria-label="Importar pacientes"
        className="panel-entra w-full max-w-lg rounded-xl border border-panel-border bg-panel-surface shadow-xl p-4 sm:p-5"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h4 className="font-display text-lg font-semibold text-panel-text">Importar pacientes</h4>
            <p className="font-sans text-xs text-panel-faint mt-0.5">Subí tu planilla o pegá la tabla, tal como la tenés.</p>
          </div>
          <button type="button" onClick={onCerrar} aria-label="Cerrar" className={`p-1 rounded-md text-panel-faint hover:bg-panel-tint ${FOCO}`}>
            <IconoPanel name="x" size={16} />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {ORIGENES.map(origen => (
            <Insignia key={origen} tono="marca">
              <IconoPanel name="file-spreadsheet" size={12} />
              {origen}
            </Insignia>
          ))}
        </div>

        <p className="font-sans text-xs text-panel-soft leading-relaxed mb-4" aria-live="polite">
          {hecho ? (
            <span className="inline-flex items-center gap-1.5 text-panel-ok font-medium">
              <IconoPanel name="circle-check" size={14} />
              Listo: 38 fichas creadas y 112 consultas anteriores en la historia.
            </span>
          ) : (
            <>
              <strong className="font-semibold text-panel-text">38 pacientes</strong> para importar, 2 repetidos que no se tocan y{' '}
              <strong className="font-semibold text-panel-text">112 consultas anteriores</strong> que quedan en la historia de cada uno.
            </>
          )}
        </p>

        <div className="flex justify-end gap-2">
          <Boton variante="secundario" onClick={onCerrar}>
            {hecho ? 'Cerrar' : 'Cancelar'}
          </Boton>
          {!hecho && (
            <Boton variante="primario" icono="upload" onClick={() => setHecho(true)}>
              Importar 38
            </Boton>
          )}
        </div>
      </div>
    </div>
  );
};

const PantallaPacientes: React.FC<{ onAbrir: (id: string) => void }> = ({ onAbrir }) => {
  const [busqueda, setBusqueda] = useState('');
  const [estado, setEstado] = useState<Estado>('TODOS');
  const [sinPlan, setSinPlan] = useState(false);
  const [importando, setImportando] = useState(false);

  const visibles = PACIENTES.filter(
    paciente =>
      (estado === 'TODOS' || paciente.estado === estado) &&
      (!sinPlan || (!paciente.plan && paciente.estado === 'ACTIVO')) &&
      sinTildes(paciente.nombre).includes(sinTildes(busqueda.trim())),
  );
  const faltan = TOTAL_ACTIVOS - CON_PLAN;

  return (
    <div>
      <Encabezado
        titulo="Pacientes"
        bajada={`${TOTAL_ACTIVOS + 4} en total`}
        acciones={
          <Boton variante="primario" icono="upload" onClick={() => setImportando(true)}>
            Importar planilla
          </Boton>
        }
      />

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <label className="relative flex-1 min-w-[160px]">
          <span className="sr-only">Buscar pacientes</span>
          <IconoPanel name="search" size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-panel-faint" />
          <input
            type="search"
            value={busqueda}
            onChange={evento => setBusqueda(evento.target.value)}
            placeholder="Buscar por nombre"
            className={`w-full h-8 rounded-lg border border-panel-border bg-panel-surface pl-8 pr-2.5 font-sans text-xs text-panel-text placeholder:text-panel-faint ${FOCO}`}
          />
        </label>
        <Segmentos opciones={ESTADOS} valor={estado} onCambio={setEstado} etiqueta="Filtrar por estado" />
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-3 font-sans text-xs text-panel-soft">
        <IconoPanel name="utensils-crossed" size={14} className="text-panel-brand" />
        <span>
          <strong className="font-semibold text-panel-text">
            {CON_PLAN} de {TOTAL_ACTIVOS}
          </strong>{' '}
          activos con plan vigente
        </span>
        <button
          type="button"
          aria-pressed={sinPlan}
          onClick={() => setSinPlan(valor => !valor)}
          className={`font-semibold text-panel-brand underline-offset-2 hover:underline rounded ${FOCO}`}
        >
          {sinPlan ? 'Ver a todos' : `Ver los ${faltan} que faltan`}
        </button>
      </div>

      <Tarjeta className="overflow-hidden">
        <div className="hidden md:grid grid-cols-[1.6fr_0.8fr_0.9fr_0.7fr] gap-3 px-3.5 py-2 border-b border-panel-line bg-panel-tint font-sans text-[11px] font-semibold uppercase tracking-wide text-panel-faint">
          <span>Paciente</span>
          <span>Última consulta</span>
          <span>Próximo turno</span>
          <span>Plan</span>
        </div>
        <ul className="divide-y divide-panel-line">
          {visibles.map(paciente => (
            <li key={paciente.id}>
              <button
                type="button"
                onClick={() => onAbrir(paciente.id)}
                className={`w-full grid grid-cols-[1fr_auto] md:grid-cols-[1.6fr_0.8fr_0.9fr_0.7fr] items-center gap-3 px-3.5 py-2.5 text-left hover:bg-panel-tint transition-colors duration-150 ${FOCO}`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Avatar nombre={paciente.nombre} />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-sans text-[13px] font-medium text-panel-text">
                      <span className="truncate">{paciente.nombre}</span>
                      {paciente.vinculado && (
                        <span title="Vinculado a la app de Vokkado" className="text-panel-brand">
                          <IconoPanel name="smartphone" size={13} />
                        </span>
                      )}
                    </span>
                    <span className="block font-sans text-[11px] text-panel-faint truncate">
                      {paciente.edad} años · {paciente.etiquetas.join(', ')}
                    </span>
                  </span>
                </span>
                <span className="hidden md:block font-sans text-xs text-panel-soft">{paciente.ultima}</span>
                <span className="hidden md:block font-sans text-xs text-panel-soft">{paciente.proximo}</span>
                <span>
                  {paciente.plan ? (
                    <Insignia tono="ok">Vigente</Insignia>
                  ) : paciente.estado === 'ALTA' ? (
                    <Insignia tono="neutro">De alta</Insignia>
                  ) : (
                    <Insignia tono="aviso">Sin plan</Insignia>
                  )}
                </span>
              </button>
            </li>
          ))}
          {visibles.length === 0 && (
            <li className="px-3.5 py-8 text-center font-sans text-xs text-panel-faint">
              Ningún paciente coincide. Probá con otro nombre o sacá los filtros.
            </li>
          )}
        </ul>
      </Tarjeta>

      {importando && <Importador onCerrar={() => setImportando(false)} />}
    </div>
  );
};

export default PantallaPacientes;
