export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isFeatured?: boolean;
  discount?: number;
}

export const newReleases: Book[] = [
  {
    id: "1",
    title: "El Infinito en un Junco",
    author: "Irene Vallejo",
    price: 349,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    category: "Literatura",
    isNew: true,
  },
  {
    id: "2",
    title: "Cien Años de Soledad",
    author: "Gabriel García Márquez",
    price: 299,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    category: "Literatura",
    isNew: true,
  },
  {
    id: "3",
    title: "El Poder del Ahora",
    author: "Eckhart Tolle",
    price: 279,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    category: "Autoayuda",
    isNew: true,
  },
  {
    id: "4",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 399,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
    category: "Ciencia",
    isNew: true,
  },
  {
    id: "5",
    title: "1984",
    author: "George Orwell",
    price: 249,
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=600&fit=crop",
    category: "Ficción",
    isNew: true,
  },
  {
    id: "6",
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 599,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    category: "Informática",
    isNew: true,
  },
];

export const featuredBooks: Book[] = [
  {
    id: "7",
    title: "Don Quijote de la Mancha",
    author: "Miguel de Cervantes",
    price: 359,
    image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop",
    category: "Literatura",
    isFeatured: true,
  },
  {
    id: "8",
    title: "El Alquimista",
    author: "Paulo Coelho",
    price: 289,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
    category: "Ficción",
    isFeatured: true,
  },
  {
    id: "9",
    title: "Hábitos Atómicos",
    author: "James Clear",
    price: 329,
    image: "https://images.unsplash.com/photo-1606643817153-f24bf069a0f7?w=400&h=600&fit=crop",
    category: "Autoayuda",
    isFeatured: true,
  },
  {
    id: "10",
    title: "El Código Da Vinci",
    author: "Dan Brown",
    price: 319,
    image: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=400&h=600&fit=crop",
    category: "Ficción",
    isFeatured: true,
  },
  {
    id: "11",
    title: "Breve Historia del Tiempo",
    author: "Stephen Hawking",
    price: 379,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    category: "Ciencia",
    isFeatured: true,
  },
  {
    id: "12",
    title: "Inglés para Dummies",
    author: "Gail Brenner",
    price: 299,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop",
    category: "Lenguas",
    isFeatured: true,
  },
];

export const offerBooks: Book[] = [
  {
    id: "13",
    title: "Orgullo y Prejuicio",
    author: "Jane Austen",
    price: 179,
    originalPrice: 259,
    discount: 30,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=600&fit=crop",
    category: "Literatura",
  },
  {
    id: "14",
    title: "La Sombra del Viento",
    author: "Carlos Ruiz Zafón",
    price: 229,
    originalPrice: 329,
    discount: 30,
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop",
    category: "Ficción",
  },
  {
    id: "15",
    title: "El Arte de la Guerra",
    author: "Sun Tzu",
    price: 149,
    originalPrice: 199,
    discount: 25,
    image: "https://images.unsplash.com/photo-1629992101753-56d196c8adf7?w=400&h=600&fit=crop",
    category: "Autoayuda",
  },
  {
    id: "16",
    title: "Piense y Hágase Rico",
    author: "Napoleon Hill",
    price: 189,
    originalPrice: 279,
    discount: 32,
    image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop",
    category: "Autoayuda",
  },
  {
    id: "17",
    title: "Frankenstein",
    author: "Mary Shelley",
    price: 159,
    originalPrice: 229,
    discount: 30,
    image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&h=600&fit=crop",
    category: "Literatura",
  },
  {
    id: "18",
    title: "Drácula",
    author: "Bram Stoker",
    price: 169,
    originalPrice: 239,
    discount: 29,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=600&fit=crop",
    category: "Literatura",
  },
];

export const menuCategories = {
  libros: [
    { name: "Literatura", href: "/libros/literatura" },
    { name: "Autoayuda", href: "/libros/autoayuda" },
    { name: "Lenguas", href: "/libros/lenguas" },
    { name: "Ficción", href: "/libros/ficcion" },
    { name: "Ciencia", href: "/libros/ciencia" },
    { name: "Informática", href: "/libros/informatica" },
    { name: "Derecho", href: "/libros/derecho" },
  ],
  ebooks: [
    { name: "Literatura", href: "/ebooks/literatura" },
    { name: "Lenguas", href: "/ebooks/lenguas" },
    { name: "Ficción", href: "/ebooks/ficcion" },
    { name: "Informática", href: "/ebooks/informatica" },
    { name: "Psicología", href: "/ebooks/psicologia" },
  ],
};

export const heroSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1920&h=800&fit=crop",
    title: "Descubre Nuevos Mundos",
    subtitle: "Miles de libros esperándote",
    cta: "Explorar catálogo",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&h=800&fit=crop",
    title: "Ofertas de Temporada",
    subtitle: "Hasta 40% de descuento",
    cta: "Ver ofertas",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1920&h=800&fit=crop",
    title: "Audiolibros Premium",
    subtitle: "Escucha donde quieras",
    cta: "Descubrir",
  },
];

export const promoBanners = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&h=400&fit=crop",
    title: "Recoge en tu sucursal favorita",
    subtitle: "Sin costo de envío",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=400&fit=crop",
    title: "Premio Nobel de Literatura",
    subtitle: "Descubre a Han Kang",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=400&fit=crop",
    title: "Descubre nuestros Audiolibros",
    subtitle: "Más de 5,000 títulos",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&h=400&fit=crop",
    title: "Envío gratis",
    subtitle: "En compras mayores a $500",
  },
];
