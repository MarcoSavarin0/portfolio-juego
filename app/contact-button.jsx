import { Arrow } from './icons';
import { whatsapp } from './profile';

export default function ContactButton({ children, message = '', className = 'primary' }) {
  const href = message.trim() ? whatsapp + '?text=' + encodeURIComponent(message.trim()) : whatsapp;
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    <span>{children}</span><Arrow /><span className="sr-only"> (nueva pestaña)</span>
  </a>;
}
