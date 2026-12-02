import { useState } from 'react';

const faqs = [
  {
    q: '¿La consulta es presencial o virtual?',
    a: 'El centro nació con atención virtual y hoy avanza hacia un espacio presencial en Trelew. La consulta se puede resolver a distancia, y cuando el caso lo requiere se coordina de manera presencial. Al escribir por WhatsApp te confirmamos la modalidad disponible.'
  },
  {
    q: '¿Es legal el tratamiento con cannabis medicinal?',
    a: 'Sí. Está regulado por la Ley 27.350 y su reglamentación. Con la indicación de un profesional matriculado y el REPROCANN aprobado, el acceso al tratamiento y al cultivo con fines medicinales es legal en todo el país.'
  },
  {
    q: '¿Necesito derivación de otro médico?',
    a: 'No hace falta derivación. Se puede coordinar la primera consulta directamente por WhatsApp. Si ya tenés estudios o indicaciones previas, conviene tenerlos a mano.'
  },
  {
    q: '¿Qué documentación tengo que llevar?',
    a: 'DNI, estudios o informes médicos relacionados con el motivo de consulta y, si los hay, el resumen de tratamientos previos. Para la carga del registro hace falta además tener clave para acceder a la plataforma oficial de salud.'
  },
  {
    q: '¿Cuánto tarda la aprobación del REPROCANN?',
    a: 'Los plazos los define el organismo oficial y pueden variar. Desde el centro se hace el seguimiento del trámite y se avisa cuando queda aprobado.'
  },
  {
    q: '¿Puedo cultivar para mi propio tratamiento?',
    a: 'El registro aprobado habilita el cultivo con fines medicinales dentro de las condiciones que fija la normativa. En la consulta se explica el alcance y las obligaciones que implica.'
  }
];

export default function Faq() {
  const [abierta, setAbierta] = useState(0);

  return (
    <section id="preguntas" className="seccion bg-crema">
      <div className="contenedor">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:w-[34%] lg:self-start">
            <p className="etiqueta">Preguntas frecuentes</p>
            <h2 className="mt-4">Las dudas con las que llega casi todo el mundo</h2>
            <span className="trazo mt-7" />
          </div>

          <div className="lg:w-[66%]">
            {faqs.map((faq, i) => {
              const activa = abierta === i;
              return (
                <div key={faq.q} className={i !== 0 ? 'border-t border-oliva/25' : ''}>
                  <h3 className="!text-[inherit]">
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={activa}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setAbierta(activa ? -1 : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-[1.25rem] font-semibold leading-snug text-verde md:text-[1.4rem]">
                        {faq.q}
                      </span>
                      <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                        <span className="absolute h-px w-4 bg-terracota" />
                        <span
                          className="absolute h-4 w-px bg-terracota transition-transform duration-300"
                          style={{ transform: activa ? 'rotate(90deg)' : 'rotate(0deg)' }}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ gridTemplateRows: activa ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-lectura pb-7 text-[0.97rem] leading-relaxed text-tinta/70">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
