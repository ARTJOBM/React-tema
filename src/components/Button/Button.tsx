
import { useState } from 'react';
import './Button.css';
import Modal from '../Modal/Modal';

export default function Button() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="button-wrapper">
        <button onClick={() => setOpen(true)}>
          Связаться со мной
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
