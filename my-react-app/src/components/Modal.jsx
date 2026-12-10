import { useEffect } from 'react';
import { createPortal } from 'react-dom';

const backdropStyle = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 20, 46, 0.75)',
  backdropFilter: 'blur(3px)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '1rem',
  zIndex: 1000,
};

const dialogStyle = {
  backgroundColor: '#ffffff',
  color: '#142238',
  width: '100%',
  maxWidth: '460px',
  borderRadius: '12px',
  borderTop: '5px solid #f2a900',
  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
  overflow: 'hidden',
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1rem 1.25rem',
  backgroundColor: '#003366',
  color: '#ffffff',
};

const bodyStyle = {
  padding: '1.25rem',
  lineHeight: 1.5,
};

const closeButtonStyle = {
  background: 'transparent',
  border: 'none',
  color: '#f2a900',
  fontSize: '1.5rem',
  lineHeight: 1,
  cursor: 'pointer',
};

const Modal = ({ isOpen, onClose, projectTitle, children }) => {
  // Close on Escape key while the modal is open
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Render outside the normal component tree using a Portal
  const modalRoot = document.getElementById('modal-root') || document.body;

  return createPortal(
    <div style={backdropStyle} onClick={onClose} role="presentation">
      <div
        style={dialogStyle}
        role="dialog"
        aria-modal="true"
        aria-label={projectTitle}
        onClick={(event) => event.stopPropagation()}
      >
        <header style={headerStyle}>
          <h2 style={{ margin: 0, fontSize: '1.1rem' }}>{projectTitle}</h2>
          <button type="button" style={closeButtonStyle} onClick={onClose} aria-label="Close">
            &times;
          </button>
        </header>
        <div style={bodyStyle}>{children}</div>
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;
