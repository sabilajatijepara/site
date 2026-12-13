export interface CategoryItem {
  name: string
  desc: string
  link: string
  image: string
  color: string
}

export function useCategories() {
  const categories: CategoryItem[] = [
    {
      name: 'Home Living',
      desc: 'Stylish furniture for your home.',
      link: '/categories/home-living',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759314965/Sofa_Scandinavian_1_mjadll.webp',
      color: 'bg-green-100',
    },
    {
      name: 'Cafe & Resto',
      link: '/categories/cafe-resto',
      desc: 'Premium furniture for cafés and restaurants.',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759311774/Hiroshima_Busa_1_juwlne.webp',
      color: 'bg-amber-100',
    },
    {
      name: 'Structure',
      desc: 'Quality structures for indoor and outdoor spaces.',
      link: '/categories/structures',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759374536/sabilagardener-20251002-0001_1_ceoiz0.webp',
      color: 'bg-orange-100',
    },
    {
      name: 'Institutions',
      desc: 'Durable furniture designed for schools and institutions.',
      link: '/categories/institutions',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759376346/IMG_8433.HEIC_1_rwfjxa.webp',
      color: 'bg-blue-100',
    },
  ]

  return { categories }
}
