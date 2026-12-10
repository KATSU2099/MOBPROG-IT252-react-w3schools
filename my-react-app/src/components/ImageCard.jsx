import { memo } from 'react'

const ImageCard = ({ image, index, onOpen }) => {
  const { src, alt, title, category } = image

  return (
    <button type="button" className="image-card" onClick={() => onOpen(index)} aria-label={`Open ${title}`}>
      <img src={src} alt={alt} width="600" height="400" loading="lazy" />
      <span className="image-card__caption">
        <strong>{title}</strong>
        <small>{category}</small>
      </span>
    </button>
  )
}

export default memo(ImageCard)
