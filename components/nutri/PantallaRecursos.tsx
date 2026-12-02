import React, { useState } from 'react';
import { Boton, Encabezado, IconoPanel, Insignia, Segmentos, Tarjeta } from './piezas';
import type { NombreIconoPanel } from './iconosPanel';

type Tipo = 'TEXTO' | 'ARCHIVO' | 'LINK';

const TIPOS: { valor: Tipo; etiqueta: string; icono: NombreIconoPanel; detalle: string }[] = [
  { valor: 'TEXTO', etiqueta: 'Textos', icono: 'file-text', detalle: 'Guías, recetas e indicaciones con tu marca' },
  { valor: 'ARCHIVO', etiqueta: 'Archivos', icono: 'image', detalle: 'PDFs e imágenes que ya tenés' },
  { valor: 'LINK', etiqueta: 'Links', icono: 'link', detalle: 'Videos y notas de otros sitios' },
];

const RECURSOS: { tipo: Tipo; titulo: string; detalle: string; entregas: number }[] = [
  { tipo: 'TEXTO', titulo: 'Cómo leer una etiqueta', detalle: 'Guía de dos páginas', entregas: 14 },
  { tipo: 'TEXTO', titulo: 'Ideas de desayuno sin gluten', detalle: 'Siete recetas', entregas: 6 },
  { tipo: 'TEXTO', titulo: 'Viandas para la oficina', detalle: 'Una semana armada', entregas: 9 },
  { tipo: 'TEXTO', titulo: 'Meriendas con poca azúcar', detalle: 'Diez opciones', entregas: 11 },
  { tipo: 'ARCHIVO', titulo: 'Lista de compras base.pdf', detalle: 'PDF, 1 página', entregas: 21 },
  { tipo: 'ARCHIVO', titulo: 'Plato de almuerzo.jpg', detalle: 'Foto de ejemplo para el plan', entregas: 17 },
  { tipo: 'ARCHIVO', titulo: 'Porciones con la mano.png', detalle: 'Imagen', entregas: 8 },
  { tipo: 'LINK', titulo: 'Rutina de 20 minutos en casa', detalle: 'Video', entregas: 5 },
  { tipo: 'LINK', titulo: 'Guía alimentaria para la población', detalle: 'Sitio del ministerio', entregas: 12 },
];

const PantallaRecursos: React.FC = () => {
  const [tipo, setTipo] = useState<Tipo>('TEXTO');
  const [entregados, setEntregados] = useState<string[]>([]);
  const actual = TIPOS.find(item => item.valor === tipo)!;

  return (
    <div>
      <Encabezado
        titulo="Recursos"
        bajada="Guías, archivos y links para mandarles a tus pacientes o sumar a sus planes."
        acciones={<Segmentos opciones={TIPOS} valor={tipo} onCambio={setTipo} etiqueta="Tipo de material" />}
      />

      <p className="font-sans text-xs text-panel-faint mb-3">{actual.detalle}</p>

      <div key={tipo} className="panel-entra grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {RECURSOS.filter(recurso => recurso.tipo === tipo).map(recurso => {
          const entregado = entregados.includes(recurso.titulo);
          return (
            <Tarjeta key={recurso.titulo} className="p-3.5 flex flex-col">
              <span className="w-9 h-9 rounded-lg bg-panel-brand-soft text-panel-brand flex items-center justify-center mb-3">
                <IconoPanel name={actual.icono} size={17} />
              </span>
              <p className="font-sans text-[13px] font-semibold text-panel-text leading-snug">{recurso.titulo}</p>
              <p className="font-sans text-xs text-panel-faint mt-0.5">{recurso.detalle}</p>
              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-panel-line">
                <span className="font-sans text-[11px] text-panel-faint tabular-nums" aria-live="polite">
                  Entregado a {recurso.entregas + (entregado ? 1 : 0)}
                </span>
                {entregado ? (
                  <Insignia tono="ok">
                    <IconoPanel name="check" size={11} />A Lucía
                  </Insignia>
                ) : (
                  <Boton variante="fantasma" icono="send" onClick={() => setEntregados(lista => [...lista, recurso.titulo])}>
                    Entregar
                  </Boton>
                )}
              </div>
            </Tarjeta>
          );
        })}
      </div>
    </div>
  );
};

export default PantallaRecursos;
