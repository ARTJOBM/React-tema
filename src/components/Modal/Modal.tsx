
import './Modal.css';

type ModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function Modal({ open, onClose }: ModalProps) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Связаться со мной</h2>

        <input type="email" placeholder="Почта" />
        <input type="tel" placeholder="Телефон" />
        <textarea placeholder="Сообщение" />

        <button onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}
