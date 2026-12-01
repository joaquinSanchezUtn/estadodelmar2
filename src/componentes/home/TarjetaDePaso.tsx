import { useRef } from 'react'
import type { Paso } from '../../datos/tipos'
import { Cerrar } from '../base/iconos'

// Una tarjeta de «Cómo funciona»: en la home se ve solo el número y el título (pedido de la dueña,
// 2026-12-01); al tocarla se abre su texto completo. Va con un <dialog> nativo: el navegador ya resuelve el
// foco, el Escape y que no se pueda tocar lo de atrás. Tocar fuera de la tarjeta también la cierra.
export default function TarjetaDePaso({ paso, numero }: { paso: Paso; numero: number }) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const parrafos = paso.texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

  return (
    <>
      <button
        type="button"
        onClick={() => dialogo.current?.showModal()}
        aria-haspopup="dialog"
        className="flex h-full w-full flex-col items-start gap-4 rounded-burbuja border border-mar-bordeAgua bg-mar-blanco p-6 text-left shadow-suave transition-shadow hover:shadow-alzada"
      >
        <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-tarjeta bg-mar-primarioSuave text-destacado font-bold text-mar-primario">
          {numero}
        </span>
        <h3 className="text-titulo-s">{paso.titulo}</h3>
        <span className="mt-auto text-meta font-bold text-mar-primario">Leer más →</span>
      </button>

      <dialog
        ref={dialogo}
        aria-labelledby={`paso-${numero}`}
        onClick={(e) => e.target === dialogo.current && dialogo.current.close()}
        className="w-full max-w-parrafo rounded-burbuja bg-mar-blanco p-0 text-mar-tinta shadow-alzada backdrop:bg-mar-tinta/40"
      >
        <div className="flex flex-col gap-4 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-tarjeta bg-mar-primarioSuave text-destacado font-bold text-mar-primario">
              {numero}
            </span>
            <button type="button" onClick={() => dialogo.current?.close()} aria-label="Cerrar" className="-m-2 flex size-12 shrink-0 items-center justify-center rounded-full text-mar-tintaSuave hover:bg-mar-primarioSuave">
              <Cerrar className="size-5" />
            </button>
          </div>
          <h3 id={`paso-${numero}`} className="text-titulo-m">
            {paso.titulo}
          </h3>
          {parrafos.map((p, i) => (
            <p key={i} className="whitespace-pre-line text-destacado text-mar-tintaSuave">
              {p}
            </p>
          ))}
        </div>
      </dialog>
    </>
  )
}
