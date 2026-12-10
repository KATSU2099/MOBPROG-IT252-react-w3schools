const makeImage = (id, category, title) => ({
  id,
  category,
  title,
  alt: `${title} (${category} photo)`,
  src: `https://picsum.photos/seed/profile${id}/600/400`,
  full: `https://picsum.photos/seed/profile${id}/1200/800`,
})

export const categories = ['All', 'Tech', 'Nature', 'City']

export const galleryImages = [
  makeImage(1, 'Tech', 'Workspace setup'),
  makeImage(2, 'Tech', 'Code on screen'),
  makeImage(3, 'Tech', 'Gadgets'),
  makeImage(4, 'Nature', 'Forest trail'),
  makeImage(5, 'Nature', 'Sunrise hills'),
  makeImage(6, 'Nature', 'Lake view'),
  makeImage(7, 'City', 'City lights'),
  makeImage(8, 'City', 'Street at night'),
  makeImage(9, 'City', 'Skyline'),
]
