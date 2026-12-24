'use client';

import { useState } from 'react';
import ContactButton from './contact-button';
import styles from './service-tools.module.css';

function Range({ id, label, value, onChange }) {
  return <div className={styles.control}>
    <div className={styles.row}>
      <label htmlFor={id}>{label}</label><strong>{value}</strong>
    </div>
    <input id={id} type="range" min="1" max="30" value={value}
      onChange={event => onChange(event.target.valueAsNumber)} />
  </div>;
}

export function TimeCalculator() {
  const [minutes, setMinutes] = useState(5);
  const [times, setTimes] = useState(12);
  const monthly = minutes * times * 20;
  const hours = Math.floor(monthly / 60);
  const remainder = monthly % 60;
  const message = '¡Hola, Marco! Tengo una tarea de ' + minutes + ' min que hago ' + times
    + (times === 1 ? ' vez' : ' veces') + ' por día. ¿Podemos ver qué pasos conviene automatizar?';

  return <div className={styles.calc} id="tiempo">
    <h3>¿Cuánto tiempo te lleva?</h3>
    <p>Pensá en una tarea que repetís todos los días.</p>
    <div className={styles.measure}>
      <div>
        <Range id="minutes" label="Minutos por tarea" value={minutes} onChange={setMinutes} />
        <Range id="times" label="Veces por día" value={times} onChange={setTimes} />
      </div>
      <div className={styles.display}>
        <span className={styles.mono}>Tiempo al mes</span>
        <output htmlFor="minutes times" aria-label="Tiempo dedicado por mes">
          {hours > 0 && hours + ' h '}{remainder > 0 && remainder + ' min'}
        </output>
        <span>{minutes} min × {times} × 20 días</span>
      </div>
    </div>
    <small>Es el tiempo que dedicás hoy en 20 días de trabajo. El ahorro depende de qué pasos se puedan automatizar.</small>
    <ContactButton message={message}>Consultar por WhatsApp</ContactButton>
  </div>;
}

const needs = [
  {
    problem: 'Se me pierden consultas por chat',
    title: 'Un seguimiento para cada consulta',
    solution: 'Podemos guardar cada consulta en una bandeja, asignarle un responsable y marcar cuáles siguen sin respuesta.',
    draft: 'Recibo consultas por chat y algunas quedan sin responder. Me gustaría ordenar el seguimiento.',
  },
  {
    problem: 'Coordino todos los turnos a mano',
    title: 'Una agenda con reservas online',
    solution: 'Tus clientes eligen un horario libre. La agenda lo bloquea y les manda la confirmación.',
    draft: 'Coordino los turnos por mensaje. Quiero que mis clientes puedan reservar un horario disponible.',
  },
  {
    problem: 'Quiero empezar a vender online',
    title: 'Una tienda con catálogo y pagos',
    solution: 'Podés publicar productos, cobrar online y recibir cada pedido con los datos del envío.',
    draft: 'Quiero empezar a vender por internet. Necesito mostrar el catálogo, cobrar y organizar los envíos.',
  },
  {
    problem: 'Actualizo el stock en dos lugares',
    title: 'Un solo inventario',
    solution: 'Podemos conectar tu tienda con el sistema del local para que cada venta actualice las existencias en ambos.',
    draft: 'Vendo en el local y online. Hoy actualizo el stock dos veces y quiero conectar los dos sistemas.',
  },
];

export function GuidedConsultation() {
  const [choice, setChoice] = useState(0);
  const [drafts, setDrafts] = useState(() => needs.map(need => '¡Hola, Marco! ' + need.draft));
  const selected = needs[choice];

  return <section className={'wrap ' + styles.feature} id="consulta" aria-labelledby="question" data-reveal="">
    <div>
      <h2 id="question">¿Qué querés resolver?</h2>
      <p className={styles.lead}>Elegí lo que más se parece a tu día a día.</p>
      <div role="radiogroup" aria-labelledby="question" className={styles.choices}>
        {needs.map(({ problem }, i) => <label key={problem}>
          <input type="radio" name="need" checked={choice === i} onChange={() => setChoice(i)} />
          {problem}
        </label>)}
      </div>
    </div>
    <div className={styles.answer}>
      <div aria-live="polite" aria-atomic="true">
        <h3>{selected.title}</h3>
        <p>{selected.solution}</p>
      </div>
      <label htmlFor="message">Tu mensaje para Marco</label>
      <textarea id="message" rows={4} value={drafts[choice]}
        onChange={event => setDrafts(drafts.map((text, i) => choice === i ? event.target.value : text))} />
      <ContactButton message={drafts[choice]}>Abrir WhatsApp</ContactButton>
      <small>Podés editar el mensaje. Vos decidís cuándo enviarlo.</small>
    </div>
  </section>;
}
