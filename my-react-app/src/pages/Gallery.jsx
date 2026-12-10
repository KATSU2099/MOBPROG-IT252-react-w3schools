import { useCallback, useMemo, useState, useTransition } from 'react'
import ImageCard from '../components/ImageCard.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { categories, galleryImages } from '../data/gallery.js'
import withLogger from '../hoc/withLogger.jsx'

const Gallery = () => {
  const [filter, setFilter] = useState('All')
  const [appliedFilter, setAppliedFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [isPending, startTransition] = useTransition()

  const visibleImages = useMemo(
    () =>
      appliedFilter === 'All'
        ? galleryImages
        : galleryImages.filter(({ category }) => category === appliedFilter),
    [appliedFilter],
  )
  const total = visibleImages.length

  const handleFilter = useCallback((category) => {
    setFilter(category)
    startTransition(() => setAppliedFilter(category))
  }, [])

  const openImage = useCallback((index) => setSelected(index), [])
  const closeImage = useCallback(() => setSelected(null), [])
  const showNext = useCallback(() => setSelected((current) => (current + 1) % total), [total])
  const showPrev = useCallback(() => setSelected((current) => (current - 1 + total) % total), [total])

  let content
  if (total === 0) {
    content = <p className="muted">No photos in this category yet.</p>
  } else {
    content = (
      <ul className="gallery-grid" style={{ opacity: isPending ? 0.5 : 1, transition: 'opacity 0.2s' }}>
        {visibleImages.map((image, index) => (
          <li key={image.id}>
            <ImageCard image={image} index={index} onOpen={openImage} />
          </li>
        ))}
      </ul>
    )
  }

  const activeImage = selected !== null ? visibleImages[selected] : null

  return (
    <section>
      <h1 className="page-title">Gallery</h1>
      <p className="muted">Tap a photo to enlarge it. Use the arrow keys to browse and Esc to close.</p>
      <div className="filter-bar" role="group" aria-label="Filter photos by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={category === filter ? 'btn is-active' : 'btn btn--ghost'}
            aria-pressed={category === filter}
            onClick={() => handleFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      {content}
      {activeImage && (
        <Lightbox
          image={activeImage}
          position={selected + 1}
          total={total}
          onClose={closeImage}
          onNext={showNext}
          onPrev={showPrev}
        />
      )}
    </section>
  )
}

export default withLogger(Gallery, 'Gallery')
