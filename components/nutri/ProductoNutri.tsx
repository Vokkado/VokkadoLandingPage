import React, { useEffect, useRef, useState } from 'react';
import logo from '../../images/Logo.png';
import wordmark from '../../images/nutri/vokkado-nutri-wordmark-teal.webp';
import wordmarkClaro from '../../images/nutri/vokkado-nutri-wordmark-light.webp';
import { Avatar, Boton, FOCO, IconoPanel, Punto, type Paso } from './piezas';
import type { NombreIconoPanel } from './iconosPanel';
import { PACIENTES, PROFESIONAL } from './datos';
import PantallaInicio from './PantallaInicio';
import PantallaPacientes from './PantallaPacientes';
import PantallaFicha, { type PestanaFicha } from './PantallaFicha';
import PantallaConsulta from './PantallaConsulta';
import PantallaAgenda from './PantallaAgenda';
import PantallaEstadisticas from './PantallaEstadisticas';
import PantallaMensajes from './PantallaMensajes';
import PantallaRecursos from './PantallaRecursos';

type Menu = 'inicio' | 'pacientes' | 'agenda' | 'estadisticas' | 'mensajes' | 'recursos';

/* El menú de la web, en el mismo orden y con los mismos iconos. */
const MENU: { id: Menu; titulo: string; icono: NombreIconoPanel }[] = [
  { id: 'inicio', titulo: 'Inicio', icono: 'house' },
  { id: 'pacientes', titulo: 'Pacientes', icono: 'users' },
  { id: 'agenda', titulo: 'Agenda', icono: 'calendar' },
  { id: 'estadisticas', titulo: 'Estadísticas', icono: 'chart-column' },
  { id: 'mensajes', titulo: 'Mensajes', icono: 'message-circle' },
  { id: 'recursos', titulo: 'Recursos', icono: 'book-open' },
];

interface Parada {
  id: Paso;
  menu: Menu;
  titulo: string;
  icono: NombreIconoPanel;
  desc: string;
  puntos: { texto: string; nuevo?: boolean }[];
}

/* Las pantallas del menú más las dos que viven adentro de Pacientes, en el orden en que las recorre el botón de abajo de la ventana. */
const RECORRIDO: Parada[] = [
  {
    id: 'inicio',
    menu: 'inicio',
    titulo: 'Inicio',
    icono: 'house',
    desc: 'Tu día de un vistazo: los turnos de hoy, lo que necesita tu atención y cómo viene tu práctica.',
    puntos: [{ texto: 'Turnos de hoy' }, { texto: 'Avisos de lo que importa', nuevo: true }, { texto: 'Tu práctica en números' }],
  },
  {
    id: 'pacientes',
    menu: 'pacientes',
    titulo: 'Pacientes',
    icono: 'users',
    desc: 'Todas tus fichas, con buscador y filtros. No empezás de cero: traés la planilla que ya usás y seguís desde donde estabas.',
    puntos: [{ texto: 'Traés tu planilla', nuevo: true }, { texto: 'Quién está sin plan', nuevo: true }, { texto: 'Buscador y filtros' }],
  },
  {
    id: 'ficha',
    menu: 'pacientes',
    titulo: 'Ficha',
    icono: 'file-text',
    desc: 'Todo lo de una persona en un lugar: su historia clínica, su evolución en gráficos y, si lo habilita, lo que compra con la app.',
    puntos: [{ texto: 'Historia clínica' }, { texto: 'Evolución en gráficos' }, { texto: 'Compras desde la app' }],
  },
  {
    id: 'consulta',
    menu: 'pacientes',
    titulo: 'Consulta',
    icono: 'stethoscope',
    desc: 'Evaluación, diagnóstico, intervención y monitoreo, a tu ritmo. Escribís como en tu cuaderno y la ficha se va completando.',
    puntos: [{ texto: 'La ficha se completa mientras escribís', nuevo: true }, { texto: 'Diagnóstico nutricional' }, { texto: 'Plan con el plato', nuevo: true }],
  },
  {
    id: 'agenda',
    menu: 'agenda',
    titulo: 'Agenda',
    icono: 'calendar',
    desc: 'Tu semana como en un calendario, con cada tipo de turno en su color, tu lista de espera y recordatorios que salen solos.',
    puntos: [{ texto: 'Colores por tipo de turno', nuevo: true }, { texto: 'Recordatorios por mail', nuevo: true }, { texto: 'Lista de espera' }],
  },
  {
    id: 'estadisticas',
    menu: 'estadisticas',
    titulo: 'Estadísticas',
    icono: 'chart-column',
    desc: 'Cómo viene tu práctica en 30 días, 90 días o el último año: asistencia, ocupación de tu agenda y cuántos pacientes vuelven.',
    puntos: [{ texto: 'Ocupación de la agenda', nuevo: true }, { texto: 'Pacientes que vuelven', nuevo: true }, { texto: 'Asistencia' }],
  },
  {
    id: 'mensajes',
    menu: 'mensajes',
    titulo: 'Mensajes',
    icono: 'message-circle',
    desc: 'Les escribís a tus pacientes por WhatsApp desde el panel y queda el registro de lo que le mandaste a cada uno.',
    puntos: [{ texto: 'WhatsApp desde el panel', nuevo: true }, { texto: 'Registro por paciente', nuevo: true }],
  },
  {
    id: 'recursos',
    menu: 'recursos',
    titulo: 'Recursos',
    icono: 'book-open',
    desc: 'Lo que explicás siempre, escrito una sola vez: guías con tu marca, archivos y links para entregarle a cada paciente.',
    puntos: [{ texto: 'Guías con tu marca', nuevo: true }, { texto: 'Archivos y links', nuevo: true }],
  },
];

const AVISOS = [
  { tono: 'peligro' as const, texto: 'Lucía Fernández compró 3 productos no aptos desde la última consulta' },
  { tono: 'marca' as const, texto: 'Camila Rodríguez confirmó su turno de las 15:00' },
  { tono: 'aviso' as const, texto: 'Rodrigo Núñez quedó a reagendar' },
];

const ProductoNutri: React.FC = () => {
  const [paso, setPaso] = useState<Paso>('inicio');
  const [pacienteId, setPacienteId] = useState('lucia');
  const [pestana, setPestana] = useState<PestanaFicha>('historia');
  const [avisos, setAvisos] = useState(false);
  const lienzo = useRef<HTMLDivElement>(null);

  const indice = RECORRIDO.findIndex(parada => parada.id === paso);
  const parada = RECORRIDO[indice];
  const paciente = PACIENTES.find(item => item.id === pacienteId)!;

  const ir = (destino: Paso) => {
    setPaso(destino);
    setAvisos(false);
  };

  useEffect(() => {
    lienzo.current?.scrollTo({ top: 0 });
  }, [paso]);

  const abrirFicha = (id: string, cual: PestanaFicha = 'historia') => {
    setPacienteId(id);
    setPestana(cual);
    ir('ficha');
  };

  const botonMenu = (id: Menu, titulo: string, icono: NombreIconoPanel) => {
    const activo = parada.menu === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => ir(id)}
        aria-current={activo ? 'page' : undefined}
        aria-label={titulo}
        title={titulo}
        className={`flex items-center justify-center lg:justify-start gap-3 w-full h-9 lg:px-3 rounded-xl font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${FOCO} ${
          activo ? 'bg-panel-brand-soft text-panel-brand' : 'text-panel-soft hover:bg-panel-tint hover:text-panel-text'
        }`}
      >
        <IconoPanel name={icono} size={17} />
        <span className="hidden lg:inline">{titulo}</span>
      </button>
    );
  };

  return (
    <div>
      <div className="relative">
        {/* La luz de atrás despega la ventana del fondo; la sombra en capas hace el resto. */}
        <div className="absolute inset-x-[6%] top-[12%] -bottom-6 rounded-[3rem] bg-nutri-light/45 dark:bg-nutri-light/15 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="panel-nutri panel-profundo relative rounded-2xl border border-panel-border bg-panel-surface overflow-hidden">
          {/* Barra de la ventana */}
          <div className="flex items-center px-4 h-9 border-b border-panel-line bg-panel-tint">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-panel-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-panel-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-panel-border" />
            </span>
          </div>

          <div className="grid md:grid-cols-[3.75rem_1fr] lg:grid-cols-[13.5rem_1fr] h-[580px] sm:h-[620px] lg:h-[680px]">
            {/* Menú lateral: en tablet va en iconos, como en la web. */}
            <aside className="hidden md:flex flex-col gap-1 p-2.5 border-r border-panel-line bg-panel-surface min-h-0 relative z-10 panel-lateral" aria-label="Menú del panel">
              <div className="flex items-center justify-center lg:justify-start gap-2 h-10 lg:px-2 mb-1">
                <img src={logo} alt="" className="w-7 h-7" />
                <img src={wordmark} alt="Vokkado nutri" className="h-[18px] w-auto hidden lg:block dark:lg:hidden" />
                <img src={wordmarkClaro} alt="" aria-hidden="true" className="h-[18px] w-auto hidden dark:lg:block" />
              </div>
              <div className="hidden lg:flex items-center gap-2 h-8 px-2.5 mb-1.5 rounded-lg border border-panel-border bg-panel-tint font-sans text-xs text-panel-faint" aria-hidden="true">
                <IconoPanel name="search" size={14} />
                Buscar
                <kbd className="ml-auto font-sans text-[10px] rounded border border-panel-line px-1">⌘K</kbd>
              </div>
              {MENU.map(item => botonMenu(item.id, item.titulo, item.icono))}
              <div className="flex-1" />
              <div className="flex items-center justify-center lg:justify-start gap-2.5 h-11 lg:px-2 mt-1 border-t border-panel-line pt-2">
                <Avatar nombre={PROFESIONAL.nombre} />
                <span className="hidden lg:block min-w-0">
                  <span className="block font-sans text-xs font-semibold text-panel-text truncate">{PROFESIONAL.nombre}</span>
                  <span className="block font-sans text-[10px] text-panel-faint truncate">{PROFESIONAL.titulo}</span>
                </span>
              </div>
            </aside>

            <div className="relative flex flex-col min-h-0 min-w-0 bg-panel-bg">
              {/* Banda del próximo turno y campana */}
              <div className="flex items-center gap-2 px-3 sm:px-5 h-12 shrink-0 border-b border-panel-line">
                <img src={logo} alt="" className="w-6 h-6 md:hidden" />
                <div className="flex items-center gap-2 min-w-0 font-sans text-xs text-panel-soft">
                  <IconoPanel name="clock" size={14} className="text-panel-brand hidden sm:block" />
                  <span className="truncate">
                    <span className="text-panel-faint">Próximo, 10:30</span> <strong className="font-semibold text-panel-text">Lucía Fernández</strong>
                  </span>
                  {paso !== 'consulta' && (
                    <Boton
                      variante="fantasma"
                      onClick={() => {
                        setPacienteId('lucia');
                        ir('consulta');
                      }}
                    >
                      Atender
                    </Boton>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setAvisos(valor => !valor)}
                  aria-expanded={avisos}
                  aria-label={`Novedades, ${AVISOS.length} sin ver`}
                  className={`relative ml-auto w-8 h-8 rounded-lg flex items-center justify-center text-panel-soft hover:bg-panel-tint ${FOCO}`}
                >
                  <IconoPanel name="bell" size={17} />
                  <span className="absolute top-1 right-1 min-w-[14px] h-[14px] px-0.5 rounded-full bg-panel-danger text-white font-sans text-[9px] font-bold flex items-center justify-center">
                    {AVISOS.length}
                  </span>
                </button>
                {avisos && (
                  <div className="panel-entra absolute right-3 sm:right-5 top-11 z-20 w-72 max-w-[calc(100%-1.5rem)] rounded-xl border border-panel-border bg-panel-surface shadow-xl p-2">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-wide text-panel-faint px-2 py-1.5">Novedades</p>
                    <ul>
                      {AVISOS.map((aviso, i) => (
                        <li key={aviso.texto}>
                          <button
                            type="button"
                            onClick={() => (i === 0 ? abrirFicha('lucia', 'app') : i === 1 ? abrirFicha('camila') : ir('agenda'))}
                            className={`w-full flex items-start gap-2 rounded-lg px-2 py-2 text-left font-sans text-xs text-panel-text leading-snug hover:bg-panel-tint ${FOCO}`}
                          >
                            <span className="mt-1">
                              <Punto tono={aviso.tono} />
                            </span>
                            {aviso.texto}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div ref={lienzo} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
                <div key={paso} className="panel-entra relative min-h-full min-w-0 p-3.5 sm:p-5 lg:p-6">
                  {paso === 'inicio' && <PantallaInicio ir={ir} onAbrirCompras={() => abrirFicha('lucia', 'app')} />}
                  {paso === 'pacientes' && <PantallaPacientes onAbrir={abrirFicha} />}
                  {paso === 'ficha' && <PantallaFicha ir={ir} paciente={paciente} pestana={pestana} onPestana={setPestana} />}
                  {paso === 'consulta' && <PantallaConsulta ir={ir} paciente={paciente} />}
                  {paso === 'agenda' && <PantallaAgenda />}
                  {paso === 'estadisticas' && <PantallaEstadisticas />}
                  {paso === 'mensajes' && <PantallaMensajes />}
                  {paso === 'recursos' && <PantallaRecursos />}
                </div>
              </div>

              {/* En el celular el menú lateral no entra: va abajo, en iconos. */}
              <nav className="md:hidden flex shrink-0 border-t border-panel-line bg-panel-surface px-1.5 py-1.5" aria-label="Menú del panel">
                {MENU.map(item => {
                  const activo = parada.menu === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => ir(item.id)}
                      aria-current={activo ? 'page' : undefined}
                      aria-label={item.titulo}
                      className={`flex-1 flex items-center justify-center h-10 rounded-xl transition-colors duration-150 ${FOCO} ${
                        activo ? 'bg-panel-brand-soft text-panel-brand' : 'text-panel-soft'
                      }`}
                    >
                      <IconoPanel name={item.icono} size={19} />
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

      </div>

      {/* Qué se está viendo, y lo que sigue */}
      <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-5 md:grid-cols-[1fr_auto] md:items-start max-w-5xl mx-auto">
        <div key={paso} className="texto-entra min-h-[9.5rem] md:min-h-[7.5rem]">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-neutral-darkest dark:text-white">{parada.titulo}</h3>
          <p className="font-sans text-sm sm:text-base text-neutral-dark dark:text-white/75 leading-relaxed mt-2 max-w-2xl">{parada.desc}</p>
          <ul className="flex flex-wrap gap-1.5 mt-4">
            {parada.puntos.map(punto => (
              <li
                key={punto.texto}
                className="inline-flex items-center gap-1.5 font-sans text-xs font-medium px-2.5 py-1 rounded-full border border-nutri-dark/20 dark:border-nutri-light/30 text-nutri-dark dark:text-nutri-light"
              >
                {punto.nuevo && <span className="w-1.5 h-1.5 rounded-full bg-nutri dark:bg-nutri-light" aria-hidden="true" />}
                {punto.texto}
                {punto.nuevo && <span className="sr-only">, nuevo</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex md:flex-col items-center md:items-end gap-3">
          <button
            type="button"
            onClick={() => ir(RECORRIDO[(indice + 1) % RECORRIDO.length].id)}
            className="inline-flex items-center gap-2 bg-nutri-dark dark:bg-nutri-light text-white dark:text-nightNutri-deep font-sans font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-nutri dark:hover:bg-nutri-light/85 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-nutri-dark dark:focus-visible:ring-nutri-light"
          >
            {RECORRIDO[(indice + 1) % RECORRIDO.length].titulo}
            <IconoPanel name="arrow-right" size={16} />
          </button>
          <span className="inline-flex items-center gap-1.5 font-sans text-xs text-neutral dark:text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-nutri dark:bg-nutri-light" aria-hidden="true" />
            Lo nuevo
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductoNutri;
