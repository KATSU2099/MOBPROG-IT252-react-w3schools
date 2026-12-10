import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

const Lightbox = ({ image, position, total, onClose, onNext, onPrev }) => {
  const closeRef = useRef(null)

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrev()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    closeRef.current?.focus()

    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose, onNext, onPrev])

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.title} onClick={onClose}>
      <figure className="lightbox__content" onClick={(event) => event.stopPropagation()}>
        <img src={image.full} alt={image.alt} />
        <figcaption>
          {image.title} ({position} of {total})
        </figcaption>
        <div className="lightbox__controls">
          <button type="button" className="btn btn--ghost" onClick={onPrev}>
            Previous
          </button>
          <button type="button" className="btn" onClick={onClose} ref={closeRef}>
            Close
          </button>
          <button type="button" className="btn btn--ghost" onClick={onNext}>
            Next
          </button>
        </div>
      </figure>
    </div>,
    document.body,
  )
}

export default Lightbox
