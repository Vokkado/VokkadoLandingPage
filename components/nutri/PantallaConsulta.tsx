import React, { useEffect, useRef, useState } from 'react';
import { BarraPartes, Boton, FOCO, IconoPanel, Insignia, Punto, Segmentos, Tarjeta, TituloTarjeta, miles, type PantallaProps } from './piezas';
import { COMPRAS, type PacienteDemo } from './datos';

type Fase = 'evaluacion' | 'diagnostico' | 'intervencion' | 'monitoreo';

const FASES: { id: Fase; etiqueta: string }[] = [
  { id: 'evaluacion', etiqueta: 'Evaluación' },
  { id: 'diagnostico', etiqueta: 'Diagnóstico' },
  { id: 'intervencion', etiqueta: 'Intervención' },
  { id: 'monitoreo', etiqueta: 'Monitoreo' },
];

/* ── Evaluación ─────────────────────────────────────────────── */

const NOTA: { texto: string; campo?: number }[] = [
  { texto: 'Viene a control, contenta con el cambio. Pesa ' },
  { texto: '67,3 kg', campo: 0 },
  { texto: ' y la cintura le dio ' },
  { texto: '86 cm', campo: 1 },
  { texto: '. Trajo análisis: glucemia ' },
  { texto: '112', campo: 2 },
  { texto: ' y colesterol total ' },
  { texto: '228', campo: 3 },
  { texto: '. Duerme ' },
  { texto: '6 horas', campo: 4 },
  { texto: ', se acuesta tarde. ' },
  { texto: 'Camina 3 veces por semana', campo: 5 },
  { texto: ', 40 minutos. Le cuesta la merienda en la oficina.' },
];

const RECONOCIDOS = [
  { nombre: 'Peso', valor: '67,3 kg', aparte: '−1,1 kg' },
  { nombre: 'Cintura', valor: '86 cm' },
  { nombre: 'Glucemia', valor: '112 mg/dL', alerta: 'Alta' },
  { nombre: 'Colesterol total', valor: '228 mg/dL', alerta: 'Alto' },
  { nombre: 'Sueño', valor: '6 h' },
  { nombre: 'Actividad', valor: 'Caminata, 3 por semana' },
];

const LARGO_NOTA = NOTA.reduce((suma, tramo) => suma + tramo.texto.length, 0);
const MS_POR_LETRA = 14;

/** Escribe la nota de a poco: cada dato que se termina de tipear aparece en "En la ficha". */
const NotaLibre: React.FC = () => {
  const [letras, setLetras] = useState(LARGO_NOTA);
  const reloj = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(reloj.current), []);

  const repetir = () => {
    window.clearInterval(reloj.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setLetras(0);
    /* Por tiempo transcurrido y no por tics: si la pestaña queda en segundo plano, al volver se pone al día. */
    const inicio = performance.now();
    reloj.current = window.setInterval(() => {
      const escritas = Math.min(LARGO_NOTA, Math.floor((performance.now() - inicio) / MS_POR_LETRA));
      setLetras(escritas);
      if (escritas >= LARGO_NOTA) window.clearInterval(reloj.current);
    }, 28);
  };

  let recorrido = 0;
  const escritos = new Set<number>();
  const tramos = NOTA.map(tramo => {
    const desde = recorrido;
    recorrido += tramo.texto.length;
    if (tramo.campo !== undefined && letras >= recorrido) escritos.add(tramo.campo);
    return { ...tramo, visible: tramo.texto.slice(0, Math.max(0, letras - desde)) };
  });
  const escribiendo = letras < LARGO_NOTA;

  return (
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.2fr_1fr]">
      <Tarjeta className="p-3.5 sm:p-4">
        <TituloTarjeta
          aparte={
            <Boton variante="fantasma" onClick={repetir} disabled={escribiendo} className="disabled:opacity-50">
              Ver cómo se completa
            </Boton>
          }
        >
          Nota de la consulta
        </TituloTarjeta>
        <p className="font-sans text-[13px] leading-[1.9] text-panel-text min-h-[150px]" aria-live="off">
          {tramos.map((tramo, i) =>
            tramo.campo === undefined ? (
              <React.Fragment key={i}>{tramo.visible}</React.Fragment>
            ) : (
              tramo.visible && (
                <mark key={i} className="rounded px-1 py-0.5 bg-panel-brand-soft text-panel-brand font-medium">
                  {tramo.visible}
                </mark>
              )
            ),
          )}
          {escribiendo && <span className="inline-block w-px h-4 align-middle bg-panel-brand ml-0.5 animate-pulse" />}
        </p>
        <p className="font-sans text-[11px] text-panel-faint mt-2">Escribís de corrido mientras el paciente habla. No hay que frenar para buscar el campo.</p>
      </Tarjeta>

      <Tarjeta className="p-3.5 sm:p-4">
        <TituloTarjeta aparte={<span className="font-sans text-[11px] text-panel-faint tabular-nums">{escritos.size} de {RECONOCIDOS.length}</span>}>
          En la ficha
        </TituloTarjeta>
        <ul className="space-y-1.5">
          {RECONOCIDOS.map((campo, i) => {
            const listo = escritos.has(i);
            return (
              <li
                key={campo.nombre}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-all duration-300 ${
                  listo ? 'border-panel-line bg-panel-tint opacity-100' : 'border-dashed border-panel-line opacity-40'
                }`}
              >
                <IconoPanel name="check" size={13} className={listo ? 'text-panel-ok' : 'text-panel-faint'} />
                <span className="font-sans text-xs text-panel-faint">{campo.nombre}</span>
                <span className="ml-auto font-sans text-xs font-semibold text-panel-text tabular-nums text-right">{listo ? campo.valor : '…'}</span>
                {listo && campo.aparte && <Insignia tono="ok">{campo.aparte}</Insignia>}
                {listo && campo.alerta && <Insignia tono="aviso">{campo.alerta}</Insignia>}
              </li>
            );
          })}
        </ul>
      </Tarjeta>
    </div>
  );
};

/* ── Diagnóstico ────────────────────────────────────────────── */

const PES = {
  problema: 'Ingesta energética excesiva',
  etiologia: 'porciones grandes en la cena y picoteo de tarde en la oficina',
  signos: 'recordatorio de 24 h por encima del requerimiento, IMC 25,6 y cintura de 86 cm',
};

const Diagnostico: React.FC = () => (
  <Tarjeta className="p-3.5 sm:p-4 max-w-3xl">
    <TituloTarjeta aparte={<Insignia tono="ok">En mejoría</Insignia>}>Diagnóstico nutricional</TituloTarjeta>
    <dl className="grid grid-cols-1 gap-x-3 gap-y-1.5 sm:grid-cols-[7.5rem_1fr] font-sans text-xs">
      <dt className="font-semibold text-panel-faint">Problema</dt>
      <dd className="text-panel-text font-medium">{PES.problema}</dd>
      <dt className="font-semibold text-panel-faint">Etiología</dt>
      <dd className="text-panel-soft">{PES.etiologia}</dd>
      <dt className="font-semibold text-panel-faint">Signos y síntomas</dt>
      <dd className="text-panel-soft">{PES.signos}</dd>
    </dl>
    <p className="font-sans text-[13px] text-panel-text leading-relaxed mt-3 pt-3 border-t border-panel-line">
      {PES.problema} <span className="text-panel-brand font-medium">relacionada con</span> {PES.etiologia},{' '}
      <span className="text-panel-brand font-medium">evidenciada por</span> {PES.signos}.
    </p>
  </Tarjeta>
);

/* ── Intervención ───────────────────────────────────────────── */

const KCAL = 1650;
const MACROS = [
  { nombre: 'Hidratos', gramos: 186, parte: 45, color: 'var(--p-carb)' },
  { nombre: 'Proteínas', gramos: 91, parte: 22, color: 'var(--p-prot)' },
  { nombre: 'Grasas', gramos: 61, parte: 33, color: 'var(--p-fat)' },
];

/** El plato en tres sectores: medio de verduras, un cuarto de proteínas y un cuarto de cereales. */
const Plato: React.FC = () => (
  <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28 shrink-0" role="img" aria-label="Plato: mitad verduras, un cuarto proteínas, un cuarto cereales">
    <circle cx="60" cy="60" r="58" fill="var(--p-tint)" stroke="var(--p-border)" strokeWidth="1.5" />
    <path d="M60 60 L60 10 A50 50 0 0 0 60 110 Z" fill="var(--p-ok)" opacity="0.85" />
    <path d="M60 60 L60 10 A50 50 0 0 1 110 60 Z" fill="var(--p-prot)" opacity="0.85" />
    <path d="M60 60 L110 60 A50 50 0 0 1 60 110 Z" fill="var(--p-warn)" opacity="0.85" />
    <path d="M60 10 V110 M60 60 H110" stroke="var(--p-surface)" strokeWidth="2.5" />
  </svg>
);

const Intervencion: React.FC = () => (
  <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
    <Tarjeta className="p-3.5 sm:p-4">
      <TituloTarjeta>Plan de esta consulta</TituloTarjeta>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-3xl font-semibold text-panel-brand tabular-nums">{miles(KCAL)}</span>
        <span className="font-sans text-xs text-panel-faint">kcal por día, en cuatro comidas</span>
      </div>
      <div className="mt-4">
        <BarraPartes partes={MACROS.map(macro => ({ nombre: macro.nombre, valor: macro.parte, color: macro.color }))} alto="h-3" />
      </div>
      <ul className="grid grid-cols-3 gap-2 mt-3">
        {MACROS.map(macro => (
          <li key={macro.nombre}>
            <span className="flex items-center gap-1.5 font-sans text-[11px] text-panel-faint">
              <Punto color={macro.color} />
              {macro.nombre}
            </span>
            <span className="block font-sans text-sm font-semibold text-panel-text tabular-nums mt-0.5">
              {macro.gramos} g <span className="font-normal text-panel-faint text-[11px]">{macro.parte} %</span>
            </span>
          </li>
        ))}
      </ul>
    </Tarjeta>

    <Tarjeta className="p-3.5 sm:p-4">
      <TituloTarjeta>El plato</TituloTarjeta>
      <div className="flex items-center gap-4">
        <Plato />
        <ul className="space-y-1.5 font-sans text-xs text-panel-soft">
          <li className="flex items-center gap-1.5">
            <Punto color="var(--p-ok)" /> Medio plato de verduras
          </li>
          <li className="flex items-center gap-1.5">
            <Punto color="var(--p-prot)" /> Un cuarto de proteínas
          </li>
          <li className="flex items-center gap-1.5">
            <Punto color="var(--p-warn)" /> Un cuarto de cereales
          </li>
          <li className="text-panel-faint">Al costado: fruta y agua</li>
        </ul>
      </div>
    </Tarjeta>
  </div>
);

/* ── Monitoreo ──────────────────────────────────────────────── */

type Plazo = '2' | '4' | '6';

const FECHAS: Record<Plazo, string> = { '2': 'martes 22 de diciembre', '4': 'martes 5 de enero', '6': 'martes 19 de enero' };

const OBJETIVOS = [
  { nombre: 'Llegar a 66 kg', detalle: 'De 72,0 a 67,3 kg', evidencia: 'Medición', estado: 'En camino', tono: 'marca' as const },
  { nombre: 'Desayunar 5 días por semana', detalle: 'Lo sostuvo las últimas 4 semanas', evidencia: 'Diario con fotos', estado: 'Cumplido', tono: 'ok' as const },
  { nombre: 'Menos productos no aptos en el carrito', detalle: '3 no aptos en 41 productos', evidencia: 'Compras de la app', estado: 'A reforzar', tono: 'aviso' as const },
];

const Monitoreo: React.FC = () => {
  const [plazo, setPlazo] = useState<Plazo>('4');
  const [cerrada, setCerrada] = useState(false);

  return (
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.2fr_1fr]">
      <Tarjeta className="p-3.5 sm:p-4">
        <TituloTarjeta>Objetivos, con su evidencia</TituloTarjeta>
        <ul className="divide-y divide-panel-line">
          {OBJETIVOS.map(objetivo => (
            <li key={objetivo.nombre} className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="font-sans text-[13px] font-medium text-panel-text">{objetivo.nombre}</p>
                <p className="font-sans text-xs text-panel-faint mt-0.5">
                  {objetivo.detalle} · {objetivo.evidencia}
                </p>
              </div>
              <Insignia tono={objetivo.tono}>{objetivo.estado}</Insignia>
            </li>
          ))}
        </ul>
      </Tarjeta>

      <div className="space-y-3">
        <Tarjeta className="p-3.5 sm:p-4">
          <TituloTarjeta>Adherencia de compras</TituloTarjeta>
          <BarraPartes
            partes={[
              { nombre: 'Aptos', valor: COMPRAS.aptos, color: 'var(--p-ok)' },
              { nombre: 'Con precaución', valor: COMPRAS.precaucion, color: 'var(--p-warn)' },
              { nombre: 'No aptos', valor: COMPRAS.noAptos, color: 'var(--p-danger)' },
            ]}
          />
          <p className="font-sans text-xs text-panel-soft mt-2.5">
            {COMPRAS.aptos} aptos, {COMPRAS.precaucion} con precaución y {COMPRAS.noAptos} no aptos en {COMPRAS.carritos} carritos confirmados.
          </p>
        </Tarjeta>

        <Tarjeta className="p-3.5 sm:p-4">
          <TituloTarjeta>Próximo control</TituloTarjeta>
          <Segmentos
            opciones={[
              { valor: '2', etiqueta: '2 semanas' },
              { valor: '4', etiqueta: '4 semanas' },
              { valor: '6', etiqueta: '6 semanas' },
            ]}
            valor={plazo}
            onCambio={valor => {
              setPlazo(valor);
              setCerrada(false);
            }}
            etiqueta="Cuándo vuelve"
          />
          <p className="font-sans text-xs leading-relaxed mt-2.5" aria-live="polite">
            {cerrada ? (
              <span className="inline-flex items-start gap-1.5 text-panel-ok font-medium">
                <IconoPanel name="circle-check" size={14} className="mt-0.5" />
                Consulta cerrada. El control quedó agendado para el {FECHAS[plazo]}, 10:30.
              </span>
            ) : (
              <span className="text-panel-soft">Al cerrar, el turno del {FECHAS[plazo]} se agenda solo.</span>
            )}
          </p>
          {!cerrada && (
            <Boton variante="primario" icono="check" className="mt-3" onClick={() => setCerrada(true)}>
              Cerrar consulta
            </Boton>
          )}
        </Tarjeta>
      </div>
    </div>
  );
};

/* ── La consulta ────────────────────────────────────────────── */

const PantallaConsulta: React.FC<PantallaProps & { paciente: PacienteDemo }> = ({ ir, paciente }) => {
  const [fase, setFase] = useState<Fase>('evaluacion');

  return (
    <div>
      <button type="button" onClick={() => ir('ficha')} className={`inline-flex items-center gap-1 font-sans text-xs font-medium text-panel-faint hover:text-panel-brand mb-3 rounded ${FOCO}`}>
        <IconoPanel name="chevron-left" size={14} />
        {paciente.nombre}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="font-display text-xl sm:text-[22px] font-semibold text-panel-text leading-tight">Consulta de control</h3>
          <Insignia tono="marca">
            <IconoPanel name="clock" size={11} />
            18 min
          </Insignia>
        </div>
        <span className="font-sans text-xs text-panel-faint">Se guarda sola mientras escribís</span>
      </div>

      <div role="tablist" aria-label="Fases de la consulta" className="flex gap-1.5 overflow-x-auto scrollbar-hide mb-4">
        {FASES.map((item, i) => {
          const activa = item.id === fase;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activa}
              onClick={() => setFase(item.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-2.5 sm:px-3 h-9 font-sans text-xs sm:text-[13px] whitespace-nowrap transition-colors duration-150 ${FOCO} ${
                activa
                  ? 'border-transparent bg-panel-brand text-panel-on-brand font-semibold'
                  : 'border-panel-border bg-panel-surface text-panel-soft hover:bg-panel-tint'
              }`}
            >
              <span className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${activa ? 'bg-panel-on-brand text-panel-brand' : 'bg-panel-tint text-panel-faint'}`}>
                {i + 1}
              </span>
              {item.etiqueta}
            </button>
          );
        })}
      </div>

      <div key={fase} className="panel-entra">
        {fase === 'evaluacion' && <NotaLibre />}
        {fase === 'diagnostico' && <Diagnostico />}
        {fase === 'intervencion' && <Intervencion />}
        {fase === 'monitoreo' && <Monitoreo />}
      </div>
    </div>
  );
};

export default PantallaConsulta;
