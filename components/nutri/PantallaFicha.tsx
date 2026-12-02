import React, { useState } from 'react';
import { Avatar, BarraPartes, Boton, FOCO, IconoPanel, Insignia, Punto, Segmentos, Tarjeta, TituloTarjeta, type PantallaProps } from './piezas';
import { COMPRAS, NO_APTOS, PESOS, type PacienteDemo } from './datos';

export type PestanaFicha = 'historia' | 'app';

const PESTANAS: { id: PestanaFicha; etiqueta: string }[] = [
  { id: 'historia', etiqueta: 'Historia clínica' },
  { id: 'app', etiqueta: 'App Vokkado' },
];

type Serie = 'kg' | 'grasa' | 'pliegues';

const SERIES: { valor: Serie; etiqueta: string }[] = [
  { valor: 'kg', etiqueta: 'Peso' },
  { valor: 'grasa', etiqueta: '% de grasa' },
  { valor: 'pliegues', etiqueta: 'Σ pliegues' },
];

const UNIDAD: Record<Serie, string> = { kg: 'kg', grasa: '%', pliegues: 'mm' };

const coma = (n: number) => n.toLocaleString('es-UY', { minimumFractionDigits: n % 1 ? 1 : 0, maximumFractionDigits: 1 });

/** La curva de una medida entre consultas, dibujada a mano para no traer una librería de gráficos. */
const Evolucion: React.FC = () => {
  const [serie, setSerie] = useState<Serie>('kg');
  const valores = PESOS.map(punto => punto[serie]);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const ANCHO = 300;
  const ALTO = 96;
  const x = (i: number) => 16 + (i * (ANCHO - 32)) / (valores.length - 1);
  const y = (v: number) => 18 + (1 - (v - min) / (max - min || 1)) * (ALTO - 36);
  const trazo = valores.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ');
  const cambio = valores[valores.length - 1] - valores[0];

  return (
    <Tarjeta className="p-3.5 sm:p-4">
      <TituloTarjeta aparte={<Insignia tono="ok">{`${coma(cambio)} ${UNIDAD[serie]} desde agosto`}</Insignia>}>Evolución</TituloTarjeta>
      <Segmentos opciones={SERIES} valor={serie} onCambio={setSerie} etiqueta="Qué medida ver" />
      <svg viewBox={`0 0 ${ANCHO} ${ALTO + 16}`} className="w-full mt-2" role="img" aria-label={`Evolución: de ${coma(valores[0])} a ${coma(valores[valores.length - 1])} ${UNIDAD[serie]}`}>
        <path d={trazo} fill="none" stroke="var(--p-brand)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        {valores.map((v, i) => (
          <g key={PESOS[i].fecha}>
            <circle cx={x(i)} cy={y(v)} r={3.5} fill="var(--p-surface)" stroke="var(--p-brand)" strokeWidth={2} />
            <text x={x(i)} y={y(v) - 8} textAnchor="middle" fontSize={10} fontWeight={600} fill="var(--p-text)" className="font-sans tabular-nums">
              {coma(v)}
            </text>
            <text x={x(i)} y={ALTO + 10} textAnchor="middle" fontSize={9} fill="var(--p-faint)" className="font-sans">
              {PESOS[i].fecha}
            </text>
          </g>
        ))}
      </svg>
    </Tarjeta>
  );
};

const CONSULTAS = [
  { fecha: '12 nov 2026', tipo: 'Control', resumen: '68,4 kg · plan ajustado a 1.650 kcal', importada: false },
  { fecha: '15 oct 2026', tipo: 'Control', resumen: '69,5 kg · objetivo de desayuno cumplido', importada: false },
  { fecha: '18 set 2026', tipo: 'Control', resumen: '70,6 kg · nota de tu planilla', importada: true },
  { fecha: '14 ago 2026', tipo: 'Primera consulta', resumen: '72,0 kg · nota de tu planilla', importada: true },
];

const Historia: React.FC<{ plan: boolean; onAtender: () => void }> = ({ plan, onAtender }) => (
  <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.15fr_1fr]">
    <Tarjeta className="p-3.5 sm:p-4">
      <TituloTarjeta>Consultas</TituloTarjeta>
      <ul className="divide-y divide-panel-line">
        {CONSULTAS.map(consulta => (
          <li key={consulta.fecha} className="py-2.5 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-sans text-[13px] font-medium text-panel-text">{consulta.fecha}</span>
              <span className="font-sans text-xs text-panel-faint">{consulta.tipo}</span>
              {consulta.importada && <Insignia tono="marca">De tu planilla</Insignia>}
            </div>
            <p className="font-sans text-xs text-panel-soft mt-0.5">{consulta.resumen}</p>
          </li>
        ))}
      </ul>
    </Tarjeta>

    <div className="space-y-3">
      <Evolucion />
      <Tarjeta className="p-3.5 sm:p-4">
        <TituloTarjeta aparte={plan ? <Insignia tono="ok">Vigente</Insignia> : <Insignia tono="aviso">Sin plan</Insignia>}>Plan</TituloTarjeta>
        {plan ? (
          <>
            <p className="font-sans text-[13px] text-panel-text">
              <strong className="font-semibold">1.650 kcal</strong> · hidratos 45 %, proteínas 22 %, grasas 33 %
            </p>
            <p className="font-sans text-xs text-panel-faint mt-0.5">Desde el 12 de noviembre, cuatro comidas</p>
            <p className="flex items-center gap-1.5 font-sans text-[11px] text-panel-faint mt-3">
              <IconoPanel name="printer" size={13} />
              Se imprime o se guarda en PDF con tu marca.
            </p>
          </>
        ) : (
          <>
            <p className="font-sans text-xs text-panel-soft leading-relaxed">Todavía no tiene un plan vigente. Se arma en la Intervención de la consulta.</p>
            <Boton variante="primario" icono="plus" className="mt-3" onClick={onAtender}>
              Crear plan
            </Boton>
          </>
        )}
      </Tarjeta>
    </div>
  </div>
);

const PERMISOS = ['Escaneos', 'Carrito', 'Lista de compras', 'Restricciones'];

const AppVokkado: React.FC<{ paciente: PacienteDemo }> = ({ paciente }) => {
  const [copiado, setCopiado] = useState(false);

  if (!paciente.vinculado) {
    return (
      <Tarjeta className="p-4 sm:p-5 max-w-md">
        <TituloTarjeta>Vincular con la app</TituloTarjeta>
        <p className="font-sans text-xs text-panel-soft leading-relaxed">
          Pasale este código. Lo carga en la app de Vokkado y elige qué compartir con vos. Sirve una sola vez y vence en 7 días.
        </p>
        <div className="flex items-center gap-3 mt-3">
          <span className="font-display text-2xl font-semibold tracking-[0.18em] text-panel-brand tabular-nums">482 913</span>
          <Boton variante="secundario" onClick={() => setCopiado(true)}>
            {copiado ? 'Copiado' : 'Copiar'}
          </Boton>
        </div>
      </Tarjeta>
    );
  }

  const total = COMPRAS.aptos + COMPRAS.precaucion + COMPRAS.noAptos;
  return (
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.15fr_1fr]">
      <Tarjeta className="p-3.5 sm:p-4">
        <TituloTarjeta aparte={<span className="font-sans text-[11px] text-panel-faint">{COMPRAS.carritos} carritos confirmados</span>}>
          Lo que compró desde la última consulta
        </TituloTarjeta>
        <BarraPartes
          partes={[
            { nombre: 'Aptos', valor: COMPRAS.aptos, color: 'var(--p-ok)' },
            { nombre: 'Con precaución', valor: COMPRAS.precaucion, color: 'var(--p-warn)' },
            { nombre: 'No aptos', valor: COMPRAS.noAptos, color: 'var(--p-danger)' },
          ]}
        />
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2.5 font-sans text-xs text-panel-soft">
          <span className="inline-flex items-center gap-1.5">
            <Punto tono="ok" /> {COMPRAS.aptos} aptos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Punto tono="aviso" /> {COMPRAS.precaucion} con precaución
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Punto tono="peligro" /> {COMPRAS.noAptos} no aptos
          </span>
          <span className="text-panel-faint">de {total} productos</span>
        </div>
        <p className="font-sans text-[11px] font-semibold uppercase tracking-wide text-panel-faint mt-4 mb-1.5">
          No aptos para {paciente.etiquetas[0].toLowerCase()}
        </p>
        <ul className="divide-y divide-panel-line">
          {NO_APTOS.map(producto => (
            <li key={producto} className="flex items-center justify-between gap-3 py-2 last:pb-0">
              <span className="font-sans text-[13px] text-panel-text truncate">{producto}</span>
              <Insignia tono="peligro">No apto</Insignia>
            </li>
          ))}
        </ul>
      </Tarjeta>

      <Tarjeta className="p-3.5 sm:p-4 self-start">
        <TituloTarjeta>Lo que eligió compartir</TituloTarjeta>
        <ul className="space-y-2">
          {PERMISOS.map(permiso => (
            <li key={permiso} className="flex items-center gap-2 font-sans text-[13px] text-panel-text">
              <IconoPanel name="check" size={14} className="text-panel-ok" />
              {permiso}
            </li>
          ))}
        </ul>
        <p className="flex items-start gap-2 font-sans text-[11px] text-panel-faint leading-relaxed mt-3 pt-3 border-t border-panel-line">
          <IconoPanel name="lock" size={13} className="mt-0.5" />
          Puede sacar cualquiera de estos permisos cuando quiera, desde la app.
        </p>
      </Tarjeta>
    </div>
  );
};

interface FichaProps extends PantallaProps {
  paciente: PacienteDemo;
  pestana: PestanaFicha;
  onPestana: (pestana: PestanaFicha) => void;
}

const PantallaFicha: React.FC<FichaProps> = ({ ir, paciente, pestana, onPestana }) => (
  <div>
    <button type="button" onClick={() => ir('pacientes')} className={`inline-flex items-center gap-1 font-sans text-xs font-medium text-panel-faint hover:text-panel-brand mb-3 rounded ${FOCO}`}>
      <IconoPanel name="chevron-left" size={14} />
      Pacientes
    </button>

    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
      <div className="flex items-start gap-3 min-w-0">
        <Avatar nombre={paciente.nombre} grande />
        <div className="min-w-0">
          <h3 className="font-display text-xl sm:text-[22px] font-semibold text-panel-text leading-tight">{paciente.nombre}</h3>
          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
            <span className="font-sans text-xs text-panel-faint">{paciente.edad} años</span>
            {paciente.etiquetas.map(etiqueta => (
              <Insignia key={etiqueta}>{etiqueta}</Insignia>
            ))}
            {paciente.vinculado && (
              <Insignia tono="marca">
                <IconoPanel name="smartphone" size={11} />
                Vinculado a la app
              </Insignia>
            )}
          </div>
          <p className="font-sans text-xs text-panel-soft italic mt-2 max-w-md">“Quiero ordenar las comidas y bajar un poco sin pasar hambre.”</p>
        </div>
      </div>
      <Boton variante="primario" icono="stethoscope" onClick={() => ir('consulta')}>
        Atender
      </Boton>
    </div>

    <div role="tablist" aria-label="Secciones de la ficha" className="flex gap-1 overflow-x-auto scrollbar-hide border-b border-panel-line mb-4">
      {PESTANAS.map(item => {
        const activa = item.id === pestana;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activa}
            onClick={() => onPestana(item.id)}
            className={`px-2.5 pb-2 pt-1 font-sans text-xs sm:text-[13px] whitespace-nowrap border-b-2 -mb-px transition-colors duration-150 rounded-t ${FOCO} ${
              activa ? 'border-panel-brand text-panel-brand font-semibold' : 'border-transparent text-panel-soft hover:text-panel-text'
            }`}
          >
            {item.etiqueta}
          </button>
        );
      })}
    </div>

    <div key={pestana} className="panel-entra">
      {pestana === 'historia' && <Historia plan={paciente.plan} onAtender={() => ir('consulta')} />}
      {pestana === 'app' && <AppVokkado paciente={paciente} />}
    </div>
  </div>
);

export default PantallaFicha;
