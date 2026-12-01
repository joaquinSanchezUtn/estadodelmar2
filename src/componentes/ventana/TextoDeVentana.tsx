// El texto largo de una ventana (migración 0023), entre la cabecera y los temas. Lo escribe la dueña en el
// panel: un renglón en blanco separa párrafos, y un salto simple se respeta dentro del párrafo.
export default function TextoDeVentana({ texto }: { texto: string }) {
  const parrafos = texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  return (
    <section aria-label="Sobre esta ventana" className="mx-auto flex w-full max-w-parrafo flex-col gap-4 rounded-burbuja border border-mar-bordeAgua bg-mar-blanco p-6 shadow-suave md:p-8">
      {parrafos.map((p, i) => (
        <p key={i} className="whitespace-pre-line text-destacado text-mar-tinta">
          {p}
        </p>
      ))}
    </section>
  )
}
