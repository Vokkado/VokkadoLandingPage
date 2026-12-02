import React from 'react';
import { ICONOS_PANEL, type NombreIconoPanel } from './iconosPanel';

export type Paso =
  | 'inicio'
  | 'pacientes'
  | 'ficha'
  | 'consulta'
  | 'agenda'
  | 'estadisticas'
  | 'mensajes'
  | 'recursos';

export interface PantallaProps {
  ir: (paso: Paso) => void;
}

interface IconoPanelProps {
  name: NombreIconoPanel;
  size?: number;
  className?: string;
}

export const IconoPanel: React.FC<IconoPanelProps> = ({ name, size = 16, className }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={`shrink-0 ${className ?? ''}`}
    dangerouslySetInnerHTML={{ __html: ICONOS_PANEL[name] }}
  />
);

export const FOCO =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-panel-brand focus-visible:ring-offset-1 focus-visible:ring-offset-panel-surface';

export const Tarjeta: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <div className={`rounded-xl border border-panel-border bg-panel-surface panel-tarjeta ${className ?? ''}`}>{children}</div>
);

export const TituloTarjeta: React.FC<{ children: React.ReactNode; aparte?: React.ReactNode }> = ({ children, aparte }) => (
  <div className="flex items-center justify-between gap-3 mb-3">
    <h4 className="font-sans text-[13px] font-semibold text-panel-text">{children}</h4>
    {aparte}
  </div>
);

type Tono = 'neutro' | 'marca' | 'ok' | 'aviso' | 'peligro';

const TONOS: Record<Tono, string> = {
  neutro: 'bg-panel-tint text-panel-soft border border-panel-line',
  marca: 'bg-panel-brand-soft text-panel-brand',
  ok: 'bg-panel-ok-soft text-panel-ok',
  aviso: 'bg-panel-warn-soft text-panel-warn',
  peligro: 'bg-panel-danger-soft text-panel-danger',
};

export const Insignia: React.FC<{ tono?: Tono; className?: string; children: React.ReactNode }> = ({
  tono = 'neutro',
  className,
  children,
}) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-sans text-[11px] font-medium whitespace-nowrap ${TONOS[tono]} ${className ?? ''}`}
  >
    {children}
  </span>
);

const PUNTOS: Record<Tono, string> = {
  neutro: 'bg-panel-faint',
  marca: 'bg-panel-brand',
  ok: 'bg-panel-ok',
  aviso: 'bg-panel-warn',
  peligro: 'bg-panel-danger',
};

export const Punto: React.FC<{ tono?: Tono; color?: string }> = ({ tono = 'neutro', color }) => (
  <span
    className={`inline-block w-2 h-2 rounded-full shrink-0 ${color ? '' : PUNTOS[tono]}`}
    style={color ? { background: color } : undefined}
    aria-hidden="true"
  />
);

interface BotonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primario' | 'secundario' | 'fantasma';
  icono?: NombreIconoPanel;
}

const VARIANTES = {
  primario: 'bg-panel-brand text-panel-on-brand hover:opacity-90',
  secundario: 'border border-panel-border bg-panel-surface text-panel-text hover:bg-panel-tint',
  fantasma: 'text-panel-brand hover:bg-panel-brand-soft',
};

export const Boton: React.FC<BotonProps> = ({ variante = 'secundario', icono, className, children, ...rest }) => (
  <button
    type="button"
    {...rest}
    className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 h-8 font-sans text-xs font-semibold whitespace-nowrap transition-colors duration-150 active:scale-[0.98] ${VARIANTES[variante]} ${FOCO} ${className ?? ''}`}
  >
    {icono && <IconoPanel name={icono} size={14} />}
    {children}
  </button>
);

interface SegmentosProps<T extends string> {
  opciones: { valor: T; etiqueta: string }[];
  valor: T;
  onCambio: (valor: T) => void;
  etiqueta: string;
  className?: string;
}

export function Segmentos<T extends string>({ opciones, valor, onCambio, etiqueta, className }: SegmentosProps<T>) {
  return (
    <div
      role="group"
      aria-label={etiqueta}
      className={`inline-flex max-w-full overflow-x-auto scrollbar-hide rounded-lg border border-panel-border bg-panel-tint p-0.5 ${className ?? ''}`}
    >
      {opciones.map(op => (
        <button
          key={op.valor}
          type="button"
          aria-pressed={op.valor === valor}
          onClick={() => onCambio(op.valor)}
          className={`rounded-md px-2.5 h-7 font-sans text-xs font-medium whitespace-nowrap transition-colors duration-150 ${FOCO} ${
            op.valor === valor
              ? 'bg-panel-surface text-panel-brand shadow-sm font-semibold'
              : 'text-panel-soft hover:text-panel-text'
          }`}
        >
          {op.etiqueta}
        </button>
      ))}
    </div>
  );
}

export const Avatar: React.FC<{ nombre: string; grande?: boolean }> = ({ nombre, grande }) => {
  const iniciales = nombre
    .split(' ')
    .slice(0, 2)
    .map(parte => parte[0])
    .join('');
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-panel-brand-soft text-panel-brand font-sans font-semibold shrink-0 ${
        grande ? 'w-11 h-11 text-sm' : 'w-7 h-7 text-[11px]'
      }`}
      aria-hidden="true"
    >
      {iniciales}
    </span>
  );
};

interface EncabezadoProps {
  titulo: string;
  bajada?: React.ReactNode;
  acciones?: React.ReactNode;
}

export const Encabezado: React.FC<EncabezadoProps> = ({ titulo, bajada, acciones }) => (
  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2.5 mb-4">
    <div className="min-w-0">
      <h3 className="font-display text-xl sm:text-[22px] font-semibold text-panel-text leading-tight">{titulo}</h3>
      {bajada && <p className="font-sans text-xs sm:text-[13px] text-panel-faint mt-1 leading-relaxed max-w-2xl">{bajada}</p>}
    </div>
    {acciones && <div className="flex flex-wrap items-center gap-2">{acciones}</div>}
  </div>
);

/** Barra apilada de un total repartido en partes; cada parte con su color. */
export const BarraPartes: React.FC<{ partes: { valor: number; color: string; nombre: string }[]; alto?: string }> = ({
  partes,
  alto = 'h-2.5',
}) => {
  const total = partes.reduce((suma, parte) => suma + parte.valor, 0);
  return (
    <div
      className={`flex w-full gap-0.5 ${alto}`}
      role="img"
      aria-label={partes.map(parte => `${parte.nombre}: ${parte.valor}`).join(', ')}
    >
      {partes.map(parte => (
        <span
          key={parte.nombre}
          className="h-full rounded-sm first:rounded-l-full last:rounded-r-full transition-[width] duration-300"
          style={{ width: `${(parte.valor / total) * 100}%`, background: parte.color }}
        />
      ))}
    </div>
  );
};

export const miles = (n: number) => Math.round(n).toLocaleString('es-UY');
