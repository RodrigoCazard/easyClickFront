// Datos de prueba hardcodeados para ver el estilo sin backend.

const img = (path) => `${import.meta.env.BASE_URL}assets/imgs/${path}`;

const IMGS = {
  modern1: img("SubCategories/furniture-modern-01-a-600x600.jpg.webp"),
  modern2: img("SubCategories/furniture-modern-02-a-600x600.jpg.webp"),
  modern4: img("SubCategories/furniture-modern-04-b-600x300.jpg.webp"),
  modern5: img("SubCategories/furniture-modern-05-a-600x600.jpg.webp"),
  classic1: img("Categories/home-shop-classic-01.png"),
  classic2: img("Categories/home-shop-classic-02.png"),
  classic3: img("Categories/home-shop-classic-03.png"),
  slider2: img("Carousel/home-page-fashion-slider-02.jpg"),
  slider3: img("Carousel/home-page-fashion-slider-03.jpg"),
  mamut2: img("mamut-ymago-2-scaled.jpg"),
  mamut3: img("mamut-ymago-3-scaled.jpg"),
  mamut4: img("Carousel/mamut-ymago-4-scaled.jpg"),
  mamut5: img("Carousel/mamut-ymago-5-scaled.jpg"),
  banner4: img("Banners/furniture-home-banner-04.jpg"),
  banner5: img("Banners/furniture-home-banner-05.jpg"),
};

export const COLORS = {
  Natural: "#DEB887",
  Azúl: "#87CEEB",
  Negro: "#333333",
  "Blanco antiguo": "#FAEBD7",
};

// ---------- Categorías ----------
export const parentCategories = [
  { _id: "cat-muebles", name: "Muebles", image: IMGS.modern1 },
  { _id: "cat-decoracion", name: "Decoracion", image: IMGS.classic1 },
  { _id: "cat-cocina", name: "Cocina", image: IMGS.classic2 },
  { _id: "cat-exterior", name: "Exterior", image: IMGS.mamut2 },
  { _id: "cat-kids", name: "Kids", image: IMGS.classic3 },
];

export const childCategories = [
  { _id: "sub-mesas", name: "Mesas", parent: "cat-muebles", image: IMGS.modern2 },
  { _id: "sub-sillas", name: "Sillas", parent: "cat-muebles", image: IMGS.modern5 },
  { _id: "sub-estantes", name: "Estantes", parent: "cat-muebles", image: IMGS.modern4 },
  { _id: "sub-cuadros", name: "Cuadros", parent: "cat-decoracion", image: IMGS.banner4 },
  { _id: "sub-lamparas", name: "Lamparas", parent: "cat-decoracion", image: IMGS.slider2 },
  { _id: "sub-tablas", name: "Tablas", parent: "cat-cocina", image: IMGS.classic2 },
  { _id: "sub-utensilios", name: "Utensilios", parent: "cat-cocina", image: IMGS.classic3 },
  { _id: "sub-jardin", name: "Jardin", parent: "cat-exterior", image: IMGS.mamut3 },
  { _id: "sub-juguetes", name: "Juguetes", parent: "cat-kids", image: IMGS.classic1 },
];

const allCategories = [...parentCategories, ...childCategories];
const findCategory = (id) => allCategories.find((c) => c._id === id);

// ---------- Productos ----------
// spec: [id, título, categoría, precioBase, descuento, rate, imágenes, colores, talles, diasDesdeCreado, status]
const SIZE_MULT = { Pequeño: 1, Mediano: 1.35, Grande: 1.75, Único: 1 };

const specs = [
  ["p01", "Mesa ratona Roble", "sub-mesas", 4200, 0, 4.6, ["modern1", "modern2"], ["Natural", "Negro"], ["Pequeño", "Mediano", "Grande"], 3, true],
  ["p02", "Silla Nórdica", "sub-sillas", 2350, 15, 4.2, ["modern5", "modern1"], ["Natural", "Blanco antiguo", "Negro"], ["Único"], 10, true],
  ["p03", "Estante flotante Pino", "sub-estantes", 1890, 0, 3.9, ["modern4", "modern2"], ["Natural", "Azúl"], ["Pequeño", "Grande"], 40, true],
  ["p04", "Tabla de picar Algarrobo", "sub-tablas", 890, 10, 4.9, ["classic2", "classic3"], ["Natural"], ["Pequeño", "Mediano", "Grande"], 2, true],
  ["p05", "Cuadro madera tallada", "sub-cuadros", 3100, 0, 4.1, ["banner4", "banner5"], ["Natural", "Negro"], ["Mediano", "Grande"], 60, true],
  ["p06", "Lámpara de pie Fresno", "sub-lamparas", 5600, 20, 4.7, ["slider2", "slider3"], ["Natural", "Blanco antiguo"], ["Único"], 5, true],
  ["p07", "Banco de jardín Eucalipto", "sub-jardin", 7800, 0, 4.4, ["mamut3", "mamut2"], ["Natural", "Negro"], ["Mediano", "Grande"], 90, true],
  ["p08", "Set de cucharas Olivo", "sub-utensilios", 640, 0, 4.8, ["classic3", "classic2"], ["Natural"], ["Único"], 1, true],
  ["p09", "Caballito de madera", "sub-juguetes", 2700, 25, 5, ["classic1", "classic3"], ["Natural", "Azúl", "Blanco antiguo"], ["Pequeño", "Mediano"], 7, true],
  ["p10", "Mesa comedor Lenga", "sub-mesas", 18900, 0, 4.5, ["modern2", "modern4"], ["Natural", "Negro"], ["Mediano", "Grande"], 120, true],
  ["p11", "Silla alta Bar", "sub-sillas", 3200, 5, 3.8, ["modern1", "modern5"], ["Negro", "Natural"], ["Único"], 30, true],
  ["p12", "Biblioteca Modular", "sub-estantes", 12400, 0, 4.3, ["modern4", "modern1"], ["Blanco antiguo", "Natural"], ["Grande"], 14, false],
  ["p13", "Maceta de madera", "sub-jardin", 1150, 30, 4.0, ["mamut2", "mamut3"], ["Natural", "Azúl"], ["Pequeño", "Mediano", "Grande"], 4, true],
  ["p14", "Espejo marco Cedro", "sub-cuadros", 4600, 0, 4.6, ["banner5", "banner4"], ["Natural", "Negro"], ["Mediano"], 200, true],
  ["p15", "Velador de mesa", "sub-lamparas", 2100, 0, 4.2, ["slider3", "slider2"], ["Blanco antiguo", "Natural"], ["Único"], 8, true],
  ["p16", "Bandeja de servir Petiribí", "sub-tablas", 1450, 12, 4.7, ["classic2", "classic1"], ["Natural", "Negro"], ["Pequeño", "Grande"], 6, true],
  ["p17", "Cubos apilables", "sub-juguetes", 980, 0, 4.9, ["classic3", "classic1"], ["Azúl", "Natural"], ["Único"], 12, true],
  ["p18", "Reposera Teca", "sub-jardin", 9300, 18, 4.4, ["mamut4", "mamut5"], ["Natural"], ["Grande"], 25, true],
];

const DAY = 24 * 60 * 60 * 1000;

export const products = specs.map(
  ([_id, title, catId, basePrice, discount, rate, imgs, colors, sizes, daysAgo, status], idx) => {
    const sizeList = sizes.map((size) => ({
      size,
      price: Math.round(basePrice * SIZE_MULT[size]),
      variants: colors.map((color, ci) => {
        // un color sin stock de vez en cuando para ver ese estado
        const stock = (idx + ci) % 7 === 6 ? 0 : 5 + ((idx * 3 + ci) % 20);
        return { color, colorHex: COLORS[color], stock, status: stock > 0 };
      }),
    }));

    const images = [
      ...imgs.map((key, i) => ({ image: IMGS[key], color: colors[i] || colors[0] })),
    ];

    const category = findCategory(catId);
    return {
      _id,
      title,
      description:
        "Pieza artesanal fabricada en madera maciza seleccionada, terminada a mano con aceites naturales. Ideal para darle calidez a cualquier ambiente. Cada pieza es única: las vetas y tonalidades pueden variar levemente.",
      code: `EC-${String(idx + 1).padStart(4, "0")}`,
      status,
      discount,
      min_price: Math.min(...sizeList.map((s) => s.price)),
      images,
      sizes: sizeList,
      category: { _id: category._id, name: category.name, parent: category.parent },
      reviews: { rate },
      date_created: new Date(Date.now() - daysAgo * DAY).toISOString(),
    };
  }
);

export const newProductIds = products
  .filter((p) => Date.now() - new Date(p.date_created).getTime() < 10 * DAY)
  .map((p) => p._id);

// ---------- Usuario ----------
export const defaultUser = {
  _id: "user-demo",
  first_name: "Usuario",
  last_name: "Demo",
  display_name: "usuariodemo",
  email: "demo@easyclick.com",
  shipping_addresses: [
    {
      _id: "addr-1",
      name: "Casa",
      phone: "099 123 456",
      state: "Montevideo",
      location: "Pocitos",
      address: "Av. Brasil 2345, apto 301",
      commentary: "Tocar timbre 301",
    },
    {
      _id: "addr-2",
      name: "Oficina",
      phone: "099 654 321",
      state: "Montevideo",
      location: "Centro",
      address: "18 de Julio 1234",
      commentary: "",
    },
  ],
  billing_address: [
    {
      _id: "bill-1",
      name: "Usuario Demo",
      phone: "099 123 456",
      state: "Montevideo",
      location: "Pocitos",
      address: "Av. Brasil 2345, apto 301",
      commentary: "",
    },
  ],
};

// Carrito inicial con un par de productos para ver el drawer y el checkout con contenido
export const defaultCartItems = [
  { productId: "p01", size: "Mediano", color: "Natural", quantity: 1 },
  { productId: "p04", size: "Grande", color: "Natural", quantity: 2 },
];
