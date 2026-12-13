export interface CategoryItem {
  name: string
  name_id: string
  desc: string
  desc_id: string
  link: string
  image: string
  color: string
}

export function useCategories() {
  const categories: CategoryItem[] = [
    {
      name: 'Home Living',
      name_id: 'Home Living',
      desc: 'Stylish furniture for your home.',
      desc_id: 'Furnitur bergaya untuk hunian Anda.',
      link: '/categories/home-living',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759314965/Sofa_Scandinavian_1_mjadll.webp',
      color: 'bg-green-100',
    },
    {
      name: 'Cafe & Resto',
      name_id: 'Cafe & Resto',
      desc: 'Premium furniture for cafés and restaurants.',
      desc_id: 'Furnitur premium untuk kafe dan restoran.',
      link: '/categories/cafe-resto',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759311774/Hiroshima_Busa_1_juwlne.webp',
      color: 'bg-amber-100',
    },
    {
      name: 'Structure',
      name_id: 'Struktur & Gazebo',
      desc: 'Quality structures for indoor and outdoor spaces.',
      desc_id: 'Gazebo dan struktur kayu berkualitas untuk indoor & outdoor.',
      link: '/categories/structures',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759374536/sabilagardener-20251002-0001_1_ceoiz0.webp',
      color: 'bg-orange-100',
    },
    {
      name: 'Institutions',
      name_id: 'Institusi & Sekolah',
      desc: 'Durable furniture designed for schools and institutions.',
      desc_id: 'Meja dan kursi kokoh untuk sekolah dan instansi.',
      link: '/categories/institutions',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759376346/IMG_8433.HEIC_1_rwfjxa.webp',
      color: 'bg-blue-100',
    },
    {
      name: 'Tables',
      name_id: 'Meja',
      desc: 'Solid teak dining, work, and café tables.',
      desc_id: 'Meja makan, meja kerja, dan meja kafe kayu jati solid.',
      link: '/categories/meja',
      image: 'https://res.cloudinary.com/dj6we26m8/image/upload/f_webp,w_200,h_200,c_fill/v1796997476/nywg1mt09c8l5jlvdwtf.jpg',
      color: 'bg-stone-200',
    },
    {
      name: 'Chairs',
      name_id: 'Kursi',
      desc: 'Ergonomic wooden chairs for dining, café, and office.',
      desc_id: 'Kursi kayu ergonomis untuk ruang makan, kafe, dan kantor.',
      link: '/categories/kursi',
      image: 'https://res.cloudinary.com/dwn4gzaqp/image/upload/v1759311774/Hiroshima_Busa_1_juwlne.webp',
      color: 'bg-yellow-100',
    },
  ]

  return { categories }
}
