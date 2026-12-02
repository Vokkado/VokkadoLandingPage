import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import IPhoneMockup from './common/IPhoneMockup';
import paltaNutri from '../images/nutri/palta-nutricionista.webp';
import capturaAnalisis from '../images/gallery/5alfajor.webp';
import Icono from './common/Icono';
import ProductoNutri from './nutri/ProductoNutri';

const EMAIL = 'contact@vokkado.com';
const SUBJECT = 'Quiero sumarme a Vokkado para nutricionistas';
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(SUBJECT)}`;
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`;

/* ──────────────────────────────────────────────────────────────
   1. Frases de consultorio: en primera persona, para que la
      nutricionista se reconozca. Marca la que le pasa y ve
      cómo queda resuelta.
   ────────────────────────────────────────────────────────────── */
interface Frase {
  dicho: string;
  respuesta: string;
}

const FRASES: Frase[] = [
  {
    dicho: 'Me escriben a las once de la noche para cambiar la hora.',
    respuesta: 'Tus pacientes piden hora desde la app, solo en los horarios que habilitaste. El recordatorio sale solo.',
  },
  {
    dicho: 'Tengo la ficha de hace ocho meses repartida entre un cuaderno, un Excel y tres audios de WhatsApp.',
    respuesta: 'Anamnesis, antecedentes y la evolución de cada consulta en una sola ficha, guardada y fechada.',
  },
  {
    dicho: 'Me quedo un domingo de noche armando un plan desde cero en el Word.',
    respuesta: 'El plan parte del diagnóstico que cargaste, calcula requerimientos y sale en PDF con tu nombre.',
  },
  {
    dicho: 'En cada control paso peso, talla y pliegues a una planilla para ver si algo cambió.',
    respuesta: 'Cargás la medición una vez, los indicadores se calculan y la curva se dibuja sola.',
  },
  {
    dicho: 'Vuelve a las tres semanas y lo que comió es lo que se acuerda.',
    respuesta: 'Si el paciente lo habilita, ves qué compró desde la última consulta y cuánto quedó marcado como no apto o con precaución.',
  },
  {
    dicho: 'Un sábado de tarde me llega la foto de una etiqueta desde el súper: ¿esto puedo comer? ¿es mejor este producto o este?',
    respuesta: 'Con la app escanea y sabe al toque si le sirve. Y si lo habilita, vos después ves qué terminó comprando.',
  },
];

interface FraseRowProps {
  frase: Frase;
  index: number;
  marcada: boolean;
  onToggle: () => void;
}

const FraseRow: React.FC<FraseRowProps> = ({ frase, index, marcada, onToggle }) => {
  const { ref } = useScrollAnimation<HTMLLIElement>({ animation: 'fade-up', delay: index * 70, threshold: 0.1 });
  return (
    <li ref={ref} className="border-t border-nutri-dark/15 dark:border-white/10 last:border-b">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={marcada}
        className="group w-full grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] gap-x-4 sm:gap-x-8 gap-y-4 items-start py-6 sm:py-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-nutri-dark dark:focus-visible:ring-nutri-light rounded-lg"
      >
        {/* Número */}
        <span
          className={`font-sans text-xs font-bold tabular-nums pt-2 transition-colors duration-300 ${
            marcada ? 'text-nutri-dark dark:text-nutri-light' : 'text-neutral-medium dark:text-white/35'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* La frase y, si la marcó, la respuesta */}
        <div className="min-w-0">
          <p
            className={`font-display text-xl sm:text-2xl lg:text-[1.75rem] leading-snug text-balance transition-colors duration-300 ${
              marcada
                ? 'text-neutral-darkest dark:text-white'
                : 'text-neutral-dark/80 dark:text-white/60 group-hover:text-neutral-darkest dark:group-hover:text-white'
            }`}
          >
            “{frase.dicho}”
          </p>
          <div
            className="grid transition-[grid-template-rows] duration-500 ease-out"
            style={{ gridTemplateRows: marcada ? '1fr' : '0fr' }}
            aria-hidden={!marcada}
          >
            <div className="overflow-hidden">
              <p
                className={`flex items-start gap-3 pt-4 sm:pt-5 font-sans text-sm sm:text-base leading-relaxed text-neutral-dark dark:text-white/75 transition-opacity duration-500 ${
                  marcada ? 'opacity-100 delay-150' : 'opacity-0'
                }`}
              >
                <span className="mt-0.5 w-6 h-6 rounded-full bg-nutri-dark dark:bg-nutri-light text-white dark:text-nightNutri-deep flex items-center justify-center shrink-0">
                  <Icono name="checkmark-outline" style={{ fontSize: '15px' }} aria-hidden="true" />
                </span>
                <span>{frase.respuesta}</span>
              </p>
            </div>
          </div>
        </div>

        {/* "Me pasa": en celular baja a la segunda fila, debajo de la frase */}
        <span
          className={`col-start-2 sm:col-start-3 justify-self-start sm:justify-self-end sm:mt-1 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
            marcada
              ? 'border-nutri-dark bg-nutri-dark text-white dark:border-nutri-light dark:bg-nutri-light dark:text-nightNutri-deep'
              : 'border-neutral-medium/50 text-neutral-dark dark:border-white/25 dark:text-white/70 group-hover:border-nutri-dark group-hover:text-nutri-dark dark:group-hover:border-nutri-light dark:group-hover:text-nutri-light'
          }`}
        >
          <span
            className={`w-3.5 h-3.5 rounded-full border-[1.5px] flex items-center justify-center transition-colors duration-300 ${
              marcada ? 'border-white/80 dark:border-nightNutri-deep/70' : 'border-current'
            }`}
            aria-hidden="true"
          >
            {marcada && <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-nightNutri-deep" />}
          </span>
          Me pasa
        </span>
      </button>
    </li>
  );
};

const FrasesDeConsultorio: React.FC = () => {
  const [marcadas, setMarcadas] = useState<Set<number>>(() => new Set());
  const cuantas = marcadas.size;

  const toggle = (i: number) =>
    setMarcadas(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const balance =
    cuantas === 0
      ? 'Marcá las que te pasan.'
      : cuantas === 1
        ? 'Te pasa una. Con una ya vale la pena seguir leyendo.'
        : cuantas < FRASES.length
          ? `Te pasan ${cuantas} de ${FRASES.length}. Cada una es tiempo que hoy no se cobra.`
          : 'Te pasan todas. Esta página la hicimos pensando en vos.';

  return (
    <div className="max-w-4xl mx-auto">
      <ul>
        {FRASES.map((f, i) => (
          <FraseRow key={f.dicho} frase={f} index={i} marcada={marcadas.has(i)} onToggle={() => toggle(i)} />
        ))}
      </ul>
      <p
        aria-live="polite"
        className={`mt-6 font-sans text-sm sm:text-base transition-colors duration-300 ${
          cuantas === 0 ? 'text-neutral dark:text-white/50' : 'text-nutri-dark dark:text-nutri-light font-medium'
        }`}
      >
        {balance}
      </p>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────
   3. El puente con la app que usan tus pacientes: el recorrido
      de tu criterio y lo que ve el paciente en el súper.
   ────────────────────────────────────────────────────────────── */
const BRIDGE = [
  {
    lugar: 'En tu consultorio',
    icon: 'key-outline',
    title: 'Vinculás a tu paciente con un código',
    desc: 'Desde su ficha generás un código de un solo uso. Tu paciente lo carga en la app y elige qué compartir con vos: escaneos, carrito, lista de compras o restricciones.',
  },
  {
    lugar: 'En el súper',
    icon: 'scan-outline',
    title: 'Tu paciente escanea y compra como siempre',
    desc: 'La app le dice si cada producto es apto, con precaución o no apto según sus restricciones, y le muestra los sellos de excesos. Cuando confirma el carrito, esa compra queda registrada.',
  },
  {
    lugar: 'De vuelta en tu consultorio',
    icon: 'stats-chart-outline',
    title: 'Ves lo que pasó de verdad',
    desc: 'Con su permiso, abrís su historial de escaneos, sus carritos confirmados y su lista. En el monitoreo tenés cuánto de lo que compró desde la última consulta quedó marcado como no apto o con precaución.',
  },
];

const Recorrido: React.FC = () => (
  <ol className="relative">
    {/* La línea que une los tres pasos */}
    <span className="absolute left-[19px] top-6 bottom-6 w-px bg-nutri-dark/15 dark:bg-white/15" aria-hidden="true" />
    {BRIDGE.map((b, i) => (
      <PasoRecorrido key={b.title} paso={b} index={i} />
    ))}
  </ol>
);

const PasoRecorrido: React.FC<{ paso: typeof BRIDGE[0]; index: number }> = ({ paso, index }) => {
  const { ref } = useScrollAnimation<HTMLLIElement>({ animation: 'fade-up', delay: index * 120, threshold: 0.15 });
  return (
    <li ref={ref} className="relative flex gap-5 sm:gap-6 pb-10 last:pb-0">
      <span className="relative z-10 w-10 h-10 shrink-0 rounded-full bg-white dark:bg-nightNutri-card border border-nutri-dark/20 dark:border-nutri-light/30 flex items-center justify-center text-nutri-dark dark:text-nutri-light">
        <Icono name={paso.icon} style={{ fontSize: '18px' }} aria-hidden="true" />
      </span>
      <div className="pt-1.5">
        <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-nutri-dark/70 dark:text-nutri-light/70">
          {paso.lugar}
        </span>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-neutral-darkest dark:text-white mt-1.5 mb-2 text-balance">
          {paso.title}
        </h3>
        <p className="font-sans text-sm sm:text-base text-neutral-dark dark:text-white/70 leading-relaxed max-w-md">{paso.desc}</p>
      </div>
    </li>
  );
};

/* Lo que ve el paciente cuando escanea: una captura real de la app,
   en el mismo mockup que usa el inicio. */
const PantallaDelPaciente: React.FC = () => {
  const { ref } = useScrollAnimation({ animation: 'fade-left', delay: 150, threshold: 0.15 });
  return (
    <div ref={ref} className="relative">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[80%] rounded-full bg-nutri-light/25 dark:bg-nutri/15 blur-3xl" aria-hidden="true" />
      <IPhoneMockup className="relative">
        <img loading="lazy" decoding="async"
          src={capturaAnalisis}
          alt="Análisis de un producto en la app de Vokkado: no es apto por las restricciones del paciente"
          className="w-full h-full object-cover"
          draggable={false}
        />
      </IPhoneMockup>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────
   4. Cómo empezás
   ────────────────────────────────────────────────────────────── */
const STEPS = [
  { n: '1', title: 'Creás tu cuenta', desc: 'Entrás con Google o con tu correo, cargás tus tipos de turno y tus horarios, y un recorrido de un minuto te muestra dónde está cada cosa.' },
  { n: '2', title: 'Traés tus pacientes', desc: 'Importás tu planilla de Excel, Sheets o Word. Cada paciente llega con su ficha y sus consultas anteriores, así seguís desde donde estabas.' },
  { n: '3', title: 'Los vinculás con la app', desc: 'Desde la ficha generás un código de un solo uso. Tu paciente lo carga en la app y elige qué compartir con vos.' },
];

const StepCard: React.FC<{ step: typeof STEPS[0]; index: number }> = ({ step, index }) => {
  const { ref } = useScrollAnimation({ animation: 'fade-up', delay: index * 120, threshold: 0.1 });
  return (
    <div ref={ref} className="bg-white dark:bg-nightNutri-card rounded-3xl p-8 border border-neutral-light dark:border-white/10 shadow-sm text-center">
      <div className="w-12 h-12 rounded-full bg-nutri-dark dark:bg-nutri-light text-white dark:text-nightNutri-deep font-sans font-bold text-lg flex items-center justify-center mx-auto mb-5">
        {step.n}
      </div>
      <h3 className="font-sans text-lg font-semibold text-neutral-darkest dark:text-white mb-2.5">{step.title}</h3>
      <p className="font-sans text-sm text-neutral dark:text-white/65 leading-relaxed">{step.desc}</p>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────
   Página
   ────────────────────────────────────────────────────────────── */
const NutritionistsPage: React.FC = () => {
  const { ref: heroTextRef } = useScrollAnimation({ animation: 'fade-right', threshold: 0.1 });
  const { ref: heroImgRef } = useScrollAnimation<HTMLImageElement>({ animation: 'fade-left', delay: 120, threshold: 0.1 });
  const { ref: productRef } = useScrollAnimation({ animation: 'fade-up', delay: 150, threshold: 0.05 });
  const { ref: painTitleRef } = useScrollAnimation({ animation: 'fade-up', threshold: 0.15 });
  const { ref: painClosingRef } = useScrollAnimation({ animation: 'fade-up', delay: 120, threshold: 0.15 });
  const { ref: quoteRef } = useScrollAnimation({ animation: 'fade-up', threshold: 0.15 });
  const { ref: bridgeTitleRef } = useScrollAnimation({ animation: 'fade-up', threshold: 0.15 });
  const { ref: privacyRef } = useScrollAnimation({ animation: 'fade-up', delay: 150, threshold: 0.15 });
  const { ref: stepsTitleRef } = useScrollAnimation({ animation: 'fade-up', threshold: 0.15 });
  const { ref: ctaRef } = useScrollAnimation({ animation: 'fade-up', threshold: 0.15 });

  return (
    /* La luz teal va acá, en el envoltorio, no en una capa hija con -z-10.
       Estaba así y no se veía: `relative` sin z-index no crea contexto de
       apilamiento, así que la capa negativa quedaba por detrás del color de
       fondo opaco de este mismo div. Es lo mismo que ya dice index.css sobre
       por qué el fondo de la landing vive en el elemento raíz. */
    <div className="relative fondo-luz-nutri text-neutral-dark dark:text-white/75 overflow-hidden">

      {/* ── Solo luz ──
          Acá había además una grilla de cuadraditos. Afuera: el fondo es
          iluminación y nada más, como en el resto del sitio. */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 right-[-120px] w-96 h-96 rounded-full bg-nutri-light/20 dark:bg-nutri/15 blur-3xl" />
        <div className="absolute top-[45%] left-[-160px] w-80 h-80 rounded-full bg-nutri-lightest/70 dark:bg-nutri-dark/30 blur-3xl" />
      </div>

      {/* ── Hero: el título, la palta chica y el producto entero ── */}
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="relative flex items-center justify-between gap-4 sm:gap-8 mb-8 sm:mb-10">
            <div ref={heroTextRef} className="min-w-0 max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-darkest dark:text-white tracking-tight leading-tight mb-4 sm:mb-5">
                Menos planillas, <br className="hidden sm:block" />
                <span className="text-nutri-dark dark:text-nutri-light">más consulta</span>
              </h1>
              <p className="font-sans text-base md:text-xl text-neutral-dark dark:text-white/75 leading-relaxed max-w-2xl mb-6 sm:mb-7">
                Estudiaste para acompañar personas, no para pelearte con una planilla. Tu agenda, tus fichas y tus consultas, en un solo lugar.
              </p>
              <div className="flex flex-wrap items-center gap-3 pr-24 sm:pr-0">
                <button
                  type="button"
                  onClick={() => document.getElementById('modulos')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 bg-nutri-dark dark:bg-nutri-light text-white dark:text-nightNutri-deep font-sans font-semibold text-sm px-5 sm:px-6 py-3 rounded-xl hover:bg-nutri dark:hover:bg-nutri-light/85 hover:scale-105 transition-all duration-200 shadow-sm"
                >
                  Recorrer el producto
                  <Icono name="arrow-down-outline" style={{ fontSize: '16px' }} />
                </button>
                <a
                  href={GMAIL_COMPOSE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-nutri-dark/25 dark:border-nutri-light/40 text-nutri-dark dark:text-nutri-light font-sans font-semibold text-sm px-5 sm:px-6 py-3 rounded-xl hover:bg-nutri-lightest dark:hover:bg-white/5 hover:scale-105 transition-all duration-200"
                >
                  Quiero probarla
                  <Icono name="mail-outline" style={{ fontSize: '16px' }} />
                </a>
              </div>
            </div>

            <img
              ref={heroImgRef}
              src={paltaNutri}
              alt="La palta nutricionista de Vokkado"
              className="absolute right-0 bottom-0 w-20 sm:static sm:w-28 md:w-36 lg:w-44 shrink-0 drop-shadow-[0_14px_28px_rgba(12,75,69,0.18)] dark:drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div id="modulos" ref={productRef} className="scroll-mt-20">
            <ProductoNutri />
          </div>

          <p className="font-sans text-sm text-neutral dark:text-white/55 text-center mt-10 max-w-2xl mx-auto">
            Lo que viene: facturación y cobros, y que tus pacientes pidan hora desde la app.
          </p>
        </div>
      </section>

      {/* ── Frases de consultorio ── */}
      <section className="relative py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={painTitleRef} className="text-center mb-12 sm:mb-14 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-darkest dark:text-white leading-tight">
              ¿Te suena <span className="text-nutri-dark dark:text-nutri-light">alguna?</span>
            </h2>
            <p className="font-sans mt-5 text-lg text-neutral-dark dark:text-white/75 max-w-2xl mx-auto">
              Son cosas que nos contaron nutricionistas de acá. Marcá las que te pasan y mirá cómo queda cada una cuando la resolvés una sola vez.
            </p>
          </div>

          <div className="mb-14">
            <FrasesDeConsultorio />
          </div>

          <div ref={painClosingRef} className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-xl sm:text-2xl text-neutral-darkest dark:text-white font-medium leading-relaxed">
              Tu criterio profesional no lo reemplaza ningún software.{' '}
              <span className="text-nutri-dark dark:text-nutri-light font-bold">
                Lo que sí podemos sacarte de encima es todo lo que te distrae de ejercerlo.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ── Bloque oscuro: qué nos hace distintos ── */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-nutri-dark">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)', backgroundSize: '28px 28px' }}
        />
        <div ref={quoteRef} className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center relative">
          <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug">
            Tu paciente elige solo,
            <span className="text-nutri-light"> parado en la góndola, </span>
            con el producto en la mano
          </blockquote>
          <p className="font-sans mt-8 text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            En ese momento no te puede llamar, y ahí es donde el plan se cumple o se cae. Vokkado está ahí con él: escanea, y la app le dice si le sirve. Y lo que pasa en esa góndola no se pierde.
          </p>
        </div>
      </section>

      {/* ── El puente con la app del paciente ── */}
      <section className="relative py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div ref={bridgeTitleRef} className="text-center mb-14 sm:mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-darkest dark:text-white leading-tight">
              De la góndola <span className="text-nutri-dark dark:text-nutri-light">a tu ficha</span>
            </h2>
            <p className="font-sans mt-5 text-lg text-neutral-dark dark:text-white/75 max-w-2xl mx-auto">
              Tres pasos, y tu paciente decide qué te muestra. Llegás a la próxima consulta sabiendo qué pasó, sin tener que preguntar.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_auto] gap-14 lg:gap-20 items-center max-w-5xl mx-auto">
            <Recorrido />
            <PantallaDelPaciente />
          </div>

          <div
            ref={privacyRef}
            className="mt-16 sm:mt-20 pt-8 border-t border-nutri-dark/15 dark:border-white/10 flex flex-col sm:flex-row gap-4 sm:gap-6 max-w-5xl mx-auto"
          >
            <Icono name="lock-closed-outline" style={{ fontSize: '22px' }} className="text-nutri-dark dark:text-nutri-light shrink-0 sm:mt-0.5" aria-hidden="true" />
            <p className="font-sans text-sm sm:text-base text-neutral-dark dark:text-white/70 leading-relaxed">
              <span className="font-semibold text-neutral-darkest dark:text-white">Acompañar no es vigilar.</span>{' '}
              El paciente elige qué comparte, dato por dato: escaneos, carrito, lista de compras o restricciones. Puede sacarte cualquiera de esos permisos cuando quiera, y si se desvincula se corta todo. Esa frontera es la que hace que se anime a compartir, y es lo que vuelve el dato confiable para vos.
            </p>
          </div>
        </div>
      </section>

      {/* ── Cómo empezás ── */}
      <section className="relative py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div ref={stepsTitleRef} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-darkest dark:text-white">Cómo empezás</h2>
            <p className="font-sans mt-4 text-neutral dark:text-white/65 max-w-2xl mx-auto">
              Sin migraciones eternas ni capacitaciones de una semana.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s, i) => (
              <StepCard key={s.n} step={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA exclusivo ── */}
      <section className="relative py-20 sm:py-24 dark:border-white/10">
        <div ref={ctaRef} className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-darkest dark:text-white mb-5 leading-tight">
            Estamos armando esto <span className="text-nutri-dark dark:text-nutri-light">con nutricionistas</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-neutral-dark dark:text-white/75 leading-relaxed mb-9">
            Si atendés en consultorio y querés entrar al grupo que la está probando, escribinos. Nos interesa tu forma de trabajar antes que tu firma, porque lo que nos cuentes se convierte en lo próximo que construimos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={GMAIL_COMPOSE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-nutri-dark dark:bg-nutri-light text-white dark:text-nightNutri-deep font-sans font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-nutri dark:hover:bg-nutri-light/85 hover:scale-105 transition-all duration-200 shadow-sm"
            >
              Sumarme desde Gmail
              <Icono name="arrow-forward-outline" style={{ fontSize: '16px' }} />
            </a>
            <a
              href={MAILTO}
              className="inline-flex items-center justify-center gap-2 border border-nutri-dark/25 dark:border-nutri-light/40 text-nutri-dark dark:text-nutri-light font-sans font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-white dark:hover:bg-white/5 hover:scale-105 transition-all duration-200"
            >
              Escribir a {EMAIL}
              <Icono name="mail-outline" style={{ fontSize: '16px' }} />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default NutritionistsPage;
