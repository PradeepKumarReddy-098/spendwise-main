import { FiX } from "react-icons/fi";
import "./Modal.css";

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} title="Close">
            <FiX />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
