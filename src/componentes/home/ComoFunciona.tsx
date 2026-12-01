import { motion } from 'motion/react'
import { cascada, emerger, viewportUnaVez } from '../../animaciones/movimiento'
import type { TextosDePortada } from '../../datos/tipos'
import Seccion from './Seccion'
import TarjetaDePaso from './TarjetaDePaso'

// El recorrido de cada tema, en pasos numerados: para que se entienda de un vistazo qué se hace acá. Cada
// tarjeta muestra solo su título y se abre para leer el texto. Los textos los edita la dueña (/admin/como-funciona); el número sale del orden. Sin tarjetas, no va.
// Se monta recién con los textos cargados: una lista con `whileInView` que se llena después nace oculta.
export default function ComoFunciona({ textos }: { textos: TextosDePortada }) {
  if (textos.pasos.length === 0) return null
  return (
    <Seccion id="como-funciona" titulo={textos.comoTitulo} texto={textos.comoTexto ?? undefined}>
      <motion.ol
        variants={cascada(0.08)}
        initial="oculto"
        whileInView="visible"
        viewport={viewportUnaVez}
        className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4 md:gap-5"
      >
        {textos.pasos.map((p, i) => (
          <motion.li key={i} variants={emerger}>
            <TarjetaDePaso paso={p} numero={i + 1} />
          </motion.li>
        ))}
      </motion.ol>
    </Seccion>
  )
}
