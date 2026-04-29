export interface Bouquet {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  occasion: string[]
  flowers: string[]
  colors: string[]
  sizes: { name: string; priceMultiplier: number }[]
  popular?: boolean
  new?: boolean
}

export interface AddOn {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export interface Category {
  id: string
  name: string
  image: string
  description: string
}

export const categories: Category[] = [
  {
    id: "roses",
    name: "Сарнай",
    image: "https://images.unsplash.com/photo-1518882605630-8eb6fde39a7a?w=400&h=400&fit=crop",
    description: "Сонгодог дэгжин байдал"
  },
  {
    id: "birthday",
    name: "Төрсөн өдөр",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400&h=400&fit=crop",
    description: "Баяр хөөрийг тэмдэглэ"
  },
  {
    id: "anniversary",
    name: "Ойн баяр",
    image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=400&h=400&fit=crop",
    description: "Хайрыг эрхэмлэ"
  },
  {
    id: "luxury",
    name: "Дээд зэрэглэлийн",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=400&fit=crop",
    description: "Дээд зэрэглэлийн цэцэглэлт"
  },
  {
    id: "sympathy",
    name: "Эмгэнэл",
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=400&h=400&fit=crop",
    description: "Хүндэтгэсэн сэтгэлийн илэрхийлэл"
  },
  {
    id: "seasonal",
    name: "Улирлын чанартай",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop",
    description: "Шинэ улирлын сонголт"
  }
]

export const bouquets: Bouquet[] = [
  {
    id: "1",
    name: "Романтик ягаан",
    description:
      "Зөөлөн ягаан сарнай, зөөлөн пион цэцгүүдийг уялдуулсан гайхалтай зохиомж. Хайр сэтгэлээ хамгийн гүнээр илэрхийлэхэд төгс. Цэцэг бүрийг гоо үзэсгэлэн, шинэлэг байдлаар нь гар аргаар сонгосон.",
    price: 65,
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&h=800&fit=crop",
    category: "roses",
    occasion: ["anniversary", "valentines", "romance"],
    flowers: ["Ягаан сарнай", "Пион", "Эвкалипт"],
    colors: ["pink", "white"],
    sizes: [
      { name: "Жижиг", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 }
    ],
    popular: true
  },
  {
    id: "2",
    name: "Нар мандах цэцэрлэг",
    description:
      "Зуны өглөөний дулаан, баяр хөөрийг шингээсэн гэрэлт өнгөтэй холимог цэцгүүд. Төрсөн өдөр, баяр ёслолд хамгийн тохиромжтой.",
    price: 55,
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&h=800&fit=crop",
    category: "birthday",
    occasion: ["birthday", "celebration", "thank-you"],
    flowers: ["Наранцэцэг", "Гербера маргаритка", "Гвоздика"],
    colors: ["yellow", "orange", "pink"],
    sizes: [
      { name: "Жижиг", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 }
    ],
    new: true
  },
  {
    id: "3",
    name: "Цэвэр дэгжин",
    description:
      "Цагаан сарнай, калла сараана цэцгийг хамгийн их анхааралтайгаар зохиосон. Хурим болон албан ёсны арга хэмжээнд зориулсан цаглашгүй сонголт.",
    price: 85,
    image: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=800&h=800&fit=crop",
    category: "luxury",
    occasion: ["wedding", "anniversary", "sympathy"],
    flowers: ["Цагаан сарнай", "Калла сараана", "Нялх амьсгал"],
    colors: ["white", "cream"],
    sizes: [
      { name: "Жижиг", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 }
    ],
    popular: true
  },
  {
    id: "4",
    name: "Лаванда мөрөөдөл",
    description:
      "Лаванда өнгийн сарнай, нил ягаан лизиантус, анхилуун сток цэцгүүдийн тайван өнгө төрхийг хослуулсан. Аливаа орон зайд тайван, гоо сайхныг нэмдэг.",
    price: 70,
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&h=800&fit=crop",
    category: "luxury",
    occasion: ["relaxation", "birthday", "thank-you"],
    flowers: ["Лаванда сарнай", "Лизиантус", "Сток цэцэг"],
    colors: ["purple", "lavender"],
    sizes: [
      { name: "Жижиг", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 }
    ]
  },
  {
    id: "5",
    name: "Сонгодог улаан роман",
    description:
      "Арван хоёр ширхэг дээд зэрэглэлийн урт иштэй улаан сарнай - хайр ба хүсэл тэмүүллийн хамгийн тод илэрхийлэл. Гоёмсог ногоон навчаар чимэглэсэн.",
    price: 95,
    image: "https://images.unsplash.com/photo-1518882605630-8eb6fde39a7a?w=800&h=800&fit=crop",
    category: "roses",
    occasion: ["valentines", "anniversary", "romance"],
    flowers: ["Улаан сарнай", "Рускус", "Эвкалипт"],
    colors: ["red"],
    sizes: [
      { name: "12 ширхэг", priceMultiplier: 1 },
      { name: "24 ширхэг", priceMultiplier: 1.8 },
      { name: "36 ширхэг", priceMultiplier: 2.5 }
    ],
    popular: true
  },
  {
    id: "6",
    name: "Хаврын нуга",
    description:
      "Алтанзул, нарцисс, гиацинтын таатай холимог - хаврын шинэлэг мэдрэмжийг гэр дотор тань авчирна.",
    price: 50,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=800&fit=crop",
    category: "seasonal",
    occasion: ["spring", "easter", "birthday"],
    flowers: ["Алтанзул", "Нарцисс", "Гиацинт"],
    colors: ["pink", "yellow", "white"],
    sizes: [
      { name: "Жижиг", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 }
    ],
    new: true
  },
  {
    id: "7",
    name: "Амгалан хүндэтгэл",
    description:
      "Цагаан хризантем, ногоон навчисын тайван зохиомж. Хүндэтгэлтэйгээр эмгэнэл, харамсаа илэрхийлэхэд зориулсан.",
    price: 75,
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=400&h=400&fit=crop",
    category: "sympathy",
    occasion: ["sympathy", "memorial"],
    flowers: ["Цагаан хризантем", "Гладиолус", "Оймын навч"],
    colors: ["white", "green"],
    sizes: [
      { name: "Босоо чимэглэл", priceMultiplier: 1 },
      { name: "Дугуй хэлбэрийн", priceMultiplier: 1.3 },
      { name: "Шарилын баглаа", priceMultiplier: 2 }
    ]
  },
  {
    id: "8",
    name: "Халуун орны диваажин",
    description:
      "Жар шувууны цэцэг, антуриум, цахирмаа зэрэг сонин содон цэцгүүдээр халуун орны өнгө төрхийг мэдрүүлнэ.",
    price: 110,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&h=800&fit=crop",
    category: "luxury",
    occasion: ["birthday", "celebration", "corporate"],
    flowers: ["Жар шувууны цэцэг", "Антуриум", "Цахирмаа"],
    colors: ["orange", "red", "pink"],
    sizes: [
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 },
      { name: "Онцгой", priceMultiplier: 2 }
    ]
  },
  {
    id: "9",
    name: "Эхийн хайр",
    description:
      "Ягаан гвоздика, сарнай, Амтат Уильямс цэцгүүдийн сэтгэллэг зохиомж. Талархлаа илэрхийлэхэд хамгийн тохиромжтой.",
    price: 60,
    image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=800&h=800&fit=crop",
    category: "birthday",
    occasion: ["mothers-day", "birthday", "thank-you"],
    flowers: ["Ягаан гвоздика", "Сарнай", "Амтат Уильямс"],
    colors: ["pink", "white"],
    sizes: [
      { name: "Жижиг", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 }
    ],
    popular: true
  },
  {
    id: "10",
    name: "Рустик увидас",
    description:
      "Зэрлэг цэцэг, өвслөг ургамлыг байгалийн мэдрэмжтэй урласан зохиомж. Хөдөөгийн хэв маягийн баяр ёслолд онцгой тохирно.",
    price: 45,
    image: "https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=800&h=800&fit=crop",
    category: "seasonal",
    occasion: ["wedding", "birthday", "home-decor"],
    flowers: ["Зэрлэг цэцэг", "Лаванда", "Улаан буудай"],
    colors: ["mixed"],
    sizes: [
      { name: "Савтай", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Ширээний төв чимэглэл", priceMultiplier: 1.4 }
    ]
  },
  {
    id: "11",
    name: "Шөнө дундын цэцэрлэг",
    description:
      "Харанхуй бургунди сарнай, бараан калла сараана цэцгүүдээр тансаг, сүрлэг мэдрэмж төрүүлсэн зохиомж.",
    price: 90,
    image: "https://images.unsplash.com/photo-1495231916356-a86217efff12?w=800&h=800&fit=crop",
    category: "luxury",
    occasion: ["anniversary", "romance", "corporate"],
    flowers: ["Бургунди сарнай", "Харанхуй калла сараана", "Хар навчис"],
    colors: ["burgundy", "purple"],
    sizes: [
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 },
      { name: "Тансаг", priceMultiplier: 2 }
    ]
  },
  {
    id: "12",
    name: "Тоорын зөөлөн өнгө",
    description:
      "Тоорын өнгийн сарнай, ранункулюсыг зөөлөн ногоон навчаар хослуулсан дулаахан, татам зохиомж.",
    price: 58,
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=800&h=800&fit=crop",
    category: "roses",
    occasion: ["birthday", "thank-you", "celebration"],
    flowers: ["Тоорын өнгөт сарнай", "Ранункулюс", "Эвкалипт"],
    colors: ["peach", "cream"],
    sizes: [
      { name: "Жижиг", priceMultiplier: 0.8 },
      { name: "Стандарт", priceMultiplier: 1 },
      { name: "Том", priceMultiplier: 1.5 }
    ],
    new: true
  }
]

export const addOns: AddOn[] = [
  {
    id: "card",
    name: "Хувийн мэндчилгээний карт",
    description: "Таны хувийн мессежтэй үзэсгэлэнтэй гараар бичсэн карт",
    price: 5,
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=400&h=400&fit=crop"
  },
  {
    id: "chocolates",
    name: "Бельги шоколаднууд",
    description: "Төрөл бүрийн дээд зэрэглэлийн бельги шоколадны хайрцаг",
    price: 25,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop"
  },
  {
    id: "teddy",
    name: "Баавгай тоглоом",
    description: "Зөөлөн, дулаахан баавгай тоглоом (ойролцоогоор 12 инч)",
    price: 20,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
  },
  {
    id: "vase",
    name: "Болор ваар",
    description: "Цэцгээ үзэсгэлэнтэйгээр дэлгэн харуулах гоёмсог болор ваар",
    price: 35,
    image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=400&h=400&fit=crop"
  },
  {
    id: "balloon",
    name: "Бөмбөлөгтэй баглаа",
    description: "Өнгөлөг гелий бөмбөлөгтэй зохиомж",
    price: 15,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=400&fit=crop"
  },
  {
    id: "candle",
    name: "Үнэрт лаа",
    description: "Сарнайн анхилуун үнэртэй тансаг шар буурцгийн лаа",
    price: 22,
    image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop"
  }
]

export const occasions = [
  "Төрсөн өдөр",
  "Ойн баяр",
  "Валентины өдөр",
  "Ээжийн баяр",
  "Хурим",
  "Эмгэнэл",
  "Баярлалаа",
  "Сэргээн эдгэрээрэй",
  "Амжилт хүсье",
  "Зүгээр л хайрлан"
]

export const flowerTypes = [
  "Сарнай",
  "Алтанзул",
  "Сараана",
  "Пион",
  "Наранцэцэг",
  "Цахирмаа",
  "Гвоздика",
  "Гортензия",
  "Маргаритка"
]

export const colorOptions = [
  { name: "Ягаан", value: "pink", hex: "#E8A0B5" },
  { name: "Улаан", value: "red", hex: "#DC2626" },
  { name: "Цагаан", value: "white", hex: "#F5F5F5" },
  { name: "Шар", value: "yellow", hex: "#FBBF24" },
  { name: "Нил ягаан", value: "purple", hex: "#8B5CF6" },
  { name: "Жүрж", value: "orange", hex: "#F97316" },
  { name: "Холимог", value: "mixed", hex: "#E8A0B5" }
]

export function getBouquetById(id: string): Bouquet | undefined {
  return bouquets.find(b => b.id === id)
}

export function getBouquetsByCategory(category: string): Bouquet[] {
  return bouquets.filter(b => b.category === category)
}

export function getPopularBouquets(): Bouquet[] {
  return bouquets.filter(b => b.popular)
}

export function getNewArrivals(): Bouquet[] {
  return bouquets.filter(b => b.new)
}

export function searchBouquets(query: string): Bouquet[] {
  const lowercaseQuery = query.toLowerCase()
  return bouquets.filter(b =>
    b.name.toLowerCase().includes(lowercaseQuery) ||
    b.description.toLowerCase().includes(lowercaseQuery) ||
    b.flowers.some(f => f.toLowerCase().includes(lowercaseQuery)) ||
    b.occasion.some(o => o.toLowerCase().includes(lowercaseQuery))
  )
}

// ---------------------------------------------------------------------------
// Restaurant demo data (used by /browse and /restaurant/[id] pages).
// The original repository included these pages, so we provide minimal exports
// here to keep `next build` passing.
// ---------------------------------------------------------------------------

export interface Restaurant {
  id: string
  name: string
  cuisine: string
  rating: number
  deliveryTime: string
  deliveryFee: number
  priceRange: string
  image: string
  featured?: boolean
}

export const restaurantCuisines: string[] = [
  "Итали",
  "Япон",
  "Америк",
  "Солонгос",
]

export const restaurants: Restaurant[] = [
  {
    id: "r1",
    name: "Цэцэгт Хашаа Кафе",
    cuisine: "Итали",
    rating: 4.7,
    deliveryTime: "20-35 минут",
    deliveryFee: 12,
    priceRange: "MNT 25000-45000",
    image: "https://images.unsplash.com/photo-1525389301-8a3f4a4fd5b4?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "r2",
    name: "Сакүра Рамен",
    cuisine: "Япон",
    rating: 4.9,
    deliveryTime: "15-25 минут",
    deliveryFee: 10,
    priceRange: "MNT 20000-38000",
    image: "https://images.unsplash.com/photo-1546546590-217a2f1f1a7f?w=800&h=600&fit=crop",
  },
  {
    id: "r3",
    name: "Сонгодог Бургер Хаус",
    cuisine: "Америк",
    rating: 4.5,
    deliveryTime: "25-40 минут",
    deliveryFee: 9,
    priceRange: "MNT 18000-32000",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=600&fit=crop",
  },
]

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  popular?: boolean
}

export const menuItems: Record<string, MenuItem[]> = {
  r1: [
    {
      id: "m1",
      name: "Томаттай паста",
      description: "Гар аргаар чанасан томат соустай паста.",
      price: 22000,
      image: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&h=600&fit=crop",
      category: "Гол хоол",
      popular: true,
    },
    {
      id: "m2",
      name: "Агчир салат",
      description: "Шинэхэн ногоо, хөнгөн соустай салат.",
      price: 16000,
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop",
      category: "Эхлэл",
    },
  ],
  r2: [
    {
      id: "m3",
      name: "Туна сакүра рамен",
      description: "Баялаг амттай шөл, туна загасаар.",
      price: 24000,
      image: "https://images.unsplash.com/photo-1546173158-67e8f7a45f20?w=800&h=600&fit=crop",
      category: "Гол хоол",
      popular: true,
    },
  ],
  r3: [
    {
      id: "m4",
      name: "Үхрийн махан бургер",
      description: "Шарсан мах, ногоо, өвөрмөц соустай бургер.",
      price: 21000,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
      category: "Гол хоол",
      popular: true,
    },
  ],
}
