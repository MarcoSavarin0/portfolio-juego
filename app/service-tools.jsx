'use client';

import { useState } from 'react';
import ContactButton from './contact-button';
import styles from './service-tools.module.css';

function Mate() {
  return <svg viewBox="0 0 36 42" aria-hidden="true" shapeRendering="crispEdges">
    <path fill="#1b1a18" d="M6 0h5v2h3v2h2v4h2v5h2v3h9v2h3v6h-3v3h2v3h2v7h-2v2h-4v2H10v-2H6v-2H4v-7h2v-3h2v-3H5v-6h3v-2h8v-3h-2V9h-2V6h-2V4H6z"/>
    <path fill="#c3c0ba" d="M8 1h2v2h3v2h2v4h2v5h2v4h-2v-4h-2V9h-1V6h-2V4H8z"/>
    <path fill="#a9b44d" d="M9 18h6v2h4v-2h9v3H9z"/><path fill="#e6d8bd" d="M7 21h23v2H7z"/>
    <path fill="#ff741e" d="M10 25h17v3h2v3h2v5h-2v1h-4v2H11v-2H8v-2H6v-4h2v-3h2z"/>
    <path fill="#a2411d" d="M23 25h4v3h2v3h2v5h-2v1h-4v2H11v-2h12v-2h3v-4h-1v-3h-2z"/>
    <path fill="#ffdea3" d="M11 28h3v2h-2v4H9v-4h2z"/></svg>;
}

const initialStock = 6;

export function SaleDemo() {
  const [orders, setOrders] = useState(0);
  const stock = initialStock - orders;
  const receipt = !orders ? 'Sin pedidos pendientes' : stock
    ? 'Pedido #' + String(orders).padStart(3, '0') + ' listo para preparar'
    : 'Sin stock · ' + orders + ' pedidos para preparar';

  return <section className={'wrap ' + styles.feature} id="demo" aria-labelledby="sale-title" data-reveal="">
    <div>
      <h2 id="sale-title">Una venta,<br />tres tareas<span className={styles.period}>.</span></h2>
      <p className={styles.lead}>Imaginá que vendés mates. Cuando alguien compra uno, tu tienda registra el pedido,
        descuenta el stock y le avisa a quien prepara el envío.</p>
      <div className={styles.actions}>
        <button type="button" className="primary" aria-disabled={!stock}
          onClick={() => setOrders(n => Math.min(initialStock, n + 1))}>
          {stock ? 'Simular compra' : 'Stock agotado'}{!!stock && <span aria-hidden="true">→</span>}
        </button>
        <button type="button" className={styles.reset} onClick={() => setOrders(0)}>Reiniciar</button>
      </div>
      <div className={styles.followup}>
        {orders > 0
          ? <ContactButton className={styles.link} message="¡Hola, Marco! Probé la demo de Casa Mate. Quiero conectar los pedidos de mi tienda con el stock y los avisos al equipo. ¿Lo vemos?">
              Quiero algo así para mi negocio<span className="sr-only"> por WhatsApp</span>
            </ContactButton>
          : <small>Es una simulación. No se realizan compras ni envíos.</small>}
      </div>
    </div>
    <div className={styles.printer}>
      <div className={styles.ticket}>
        <div className={styles.row}><h3>Casa Mate</h3><span className={styles.mono}>Demo</span></div>
        <div className={styles.product}>
          <Mate />
          <div><strong>Mate de cuero</strong>Con bombilla de acero</div>
        </div>
        <div role="status" aria-atomic="true">
          <dl key={orders} className={styles.counts}>
            <div className={styles.row}><dt>Pedidos recibidos</dt><dd>{orders}</dd></div>
            <div className={styles.row}><dt>Stock disponible</dt><dd>{stock}</dd></div>
            <div className={styles.row}><dt>Avisos al equipo</dt><dd>{orders}</dd></div>
          </dl>
          <div className={styles.barcode} />
          <p className={styles.receipt}>{receipt}</p>
        </div>
      </div>
    </div>
  </section>;
}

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
