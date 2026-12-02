// Backend simulado: responde a los mismos endpoints que la API real,
// con la misma forma de respuesta ({ statusCode, message, payload, errors }).
// El estado (login, carrito, favoritos, direcciones) se guarda en localStorage
// para que sobreviva a un refresh.

import {
  products,
  parentCategories,
  childCategories,
  newProductIds,
  defaultUser,
  defaultCartItems,
} from "./mockData";

const LATENCY_MS = 250;
const STORE_KEY = "easyclick-mock-store";

// ---------- estado persistido ----------
const initialStore = () => ({
  loggedIn: false,
  user: defaultUser,
  favorites: ["p02", "p06", "p09"],
  cart: defaultCartItems,
});

const loadStore = () => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return { ...initialStore(), ...JSON.parse(raw) };
  } catch {
    /* sin storage: usamos el estado inicial */
  }
  return initialStore();
};

let store = loadStore();

const saveStore = () => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    /* ignorar */
  }
};

// ---------- helpers ----------
const ok = (payload, message = "OK", statusCode = 200) => ({
  statusCode,
  message,
  payload,
});
const fail = (errors, statusCode = 400, message = "Error") => ({
  statusCode,
  message,
  errors: Array.isArray(errors) ? errors : [errors],
});

const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/_/g, " ")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

const findProduct = (id) => products.find((p) => p._id === id);
const finalPrice = (price, discount) => price - (price * (discount || 0)) / 100;

const paginate = (list, limit, page) => {
  const lim = Number(limit) > 0 ? Number(limit) : 10;
  const totalDocs = list.length;
  const totalPages = Math.max(1, Math.ceil(totalDocs / lim));
  const pg = Math.min(Math.max(1, Number(page) || 1), totalPages);
  return {
    docs: list.slice((pg - 1) * lim, pg * lim),
    totalDocs,
    limit: lim,
    page: pg,
    totalPages,
    hasPrevPage: pg > 1,
    hasNextPage: pg < totalPages,
    prevPage: pg > 1 ? pg - 1 : null,
    nextPage: pg < totalPages ? pg + 1 : null,
  };
};

// ---------- productos ----------
const filterProducts = (q) => {
  let list = [...products];

  const catName = norm(q.get("categoryName"));
  if (catName) {
    const parent = parentCategories.find((c) => norm(c.name) === catName);
    const child = childCategories.find((c) => norm(c.name) === catName);
    if (parent) {
      const childIds = childCategories
        .filter((c) => c.parent === parent._id)
        .map((c) => c._id);
      list = list.filter((p) => childIds.includes(p.category._id));
    } else if (child) {
      list = list.filter((p) => p.category._id === child._id);
    }
  }

  const search = norm(q.get("search"));
  if (search) list = list.filter((p) => norm(p.title).includes(search));

  const colors = (q.get("color") || "").split(",").filter(Boolean);
  if (colors.length)
    list = list.filter((p) =>
      p.sizes.some((s) => s.variants.some((v) => colors.includes(v.color)))
    );

  const sizes = (q.get("size") || "").split(",").filter(Boolean);
  if (sizes.length)
    list = list.filter((p) => p.sizes.some((s) => sizes.includes(s.size)));

  if (q.get("news")) list = list.filter((p) => newProductIds.includes(p._id));
  if (q.get("sales")) list = list.filter((p) => p.discount > 0);

  const [min, max] = (q.get("price") || "-").split("-").map(Number);
  if (min) list = list.filter((p) => finalPrice(p.min_price, p.discount) >= min);
  if (max) list = list.filter((p) => finalPrice(p.min_price, p.discount) <= max);

  const sort = q.get("sort");
  const sorters = {
    "sale_price:desc": (a, b) =>
      finalPrice(b.min_price, b.discount) - finalPrice(a.min_price, a.discount),
    "sale_price:asc": (a, b) =>
      finalPrice(a.min_price, a.discount) - finalPrice(b.min_price, b.discount),
    "reviews.rate:desc": (a, b) => b.reviews.rate - a.reviews.rate,
    "discount:desc": (a, b) => b.discount - a.discount,
    "date_created:desc": (a, b) =>
      new Date(b.date_created) - new Date(a.date_created),
  };
  if (sorters[sort]) list.sort(sorters[sort]);

  return list;
};

const productsByType = (type) => {
  const list = [...products];
  if (type === "new")
    return list.sort((a, b) => new Date(b.date_created) - new Date(a.date_created));
  if (type === "rate") return list.sort((a, b) => b.reviews.rate - a.reviews.rate);
  if (type === "sale") return list.filter((p) => p.discount > 0);
  return list;
};

// ---------- carrito ----------
const buildCart = () => {
  const items = store.cart
    .map((it, idx) => {
      const product = findProduct(it.productId);
      if (!product) return null;
      const size = product.sizes.find((s) => s.size === it.size) || product.sizes[0];
      const variant =
        size.variants.find((v) => v.color === it.color) || size.variants[0];
      const price = it.price ?? finalPrice(size.price, product.discount);
      return {
        _id: `item-${idx}-${it.productId}-${size.size}-${variant.color}`,
        product,
        size: size.size,
        color: variant.color,
        colorHex: variant.colorHex,
        quantity: it.quantity,
        price,
      };
    })
    .filter(Boolean);

  const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const total_quantity = items.reduce((acc, i) => acc + i.quantity, 0);
  const shipping = items.length === 0 || subtotal >= 10000 ? 0 : 250;

  return {
    _id: "mock-cart",
    items,
    totals: {
      subtotal,
      total_quantity,
      shipping,
      total_price: subtotal + shipping,
    },
  };
};

const sameLine = (a, b) =>
  a.productId === b.productId && a.size === b.size && a.color === b.color;

// ---------- router ----------
const routes = [
  // Productos
  ["GET", /^\/products\/getAll\/(\w+)$/, (m) =>
    ok({ docs: productsByType(m[1]).slice(0, 10) })],
  ["GET", /^\/products\/getAll$/, (m, q) =>
    ok(paginate(filterProducts(q), q.get("limit"), q.get("page")))],
  ["GET", /^\/products\/getOne\/([\w-]+)$/, (m) => {
    const p = findProduct(m[1]) || products[0];
    return ok(p);
  }],
  ["GET", /^\/products\/consultNews$/, () => ok(newProductIds)],

  // Categorías
  ["GET", /^\/categories\/getAll\/parents$/, () => ok(parentCategories)],
  ["GET", /^\/categories\/getAll\/childrens$/, (m, q) => {
    const name = norm(q.get("categoryName"));
    const parent = parentCategories.find(
      (c) => norm(c.name) === name || c._id === q.get("categoryId")
    );
    return ok(parent ? childCategories.filter((c) => c.parent === parent._id) : childCategories);
  }],
  ["GET", /^\/categories\/getOne\/([\w-]+)$/, (m) =>
    ok([...parentCategories, ...childCategories].find((c) => c._id === m[1]))],

  // Sesiones
  ["POST", /^\/sessions\/createSession$/, () => ok({ cart_id: "mock-cart" }, "Sesión creada", 201)],
  ["GET", /^\/sessions\/(consultCookie|getSession)$/, () => ok({ cart_id: "mock-cart" })],
  ["PUT", /^\/sessions\/updateSession$/, () => ok({ cart_id: "mock-cart" })],
  ["DELETE", /^\/sessions\/deleteSession$/, () => ok(null)],

  // Carrito
  ["GET", /^\/carts\/getCart$/, () => ok(buildCart())],
  ["POST", /^\/carts\/addProduct$/, (m, q, body) => {
    const line = {
      productId: body.productId,
      size: body.size,
      color: body.color,
      quantity: Number(body.quantity) || 1,
      price: body.price,
    };
    const existing = store.cart.find((i) => sameLine(i, line));
    if (existing) existing.quantity += line.quantity;
    else store.cart.push(line);
    saveStore();
    return ok(buildCart(), "Producto agregado correctamente");
  }],
  ["POST", /^\/carts\/removeProduct$/, (m, q, body) => {
    store.cart = store.cart.filter((i) => !sameLine(i, body));
    saveStore();
    return ok(buildCart(), "Producto eliminado correctamente");
  }],

  // Usuarios / auth
  ["POST", /^\/users\/register$/, () => ok(null, "Usuario registrado correctamente (demo)", 201)],
  ["POST", /^\/users\/login$/, (m, q, body) => {
    store.loggedIn = true;
    if (body?.email) store.user = { ...store.user, email: body.email };
    saveStore();
    return ok({ user: store.user, token: "mock-token" }, "Sesión iniciada (demo)");
  }],
  ["GET", /^\/users\/checkSession$/, () =>
    store.loggedIn
      ? ok({ user: store.user, token: "mock-token" })
      : fail("No hay sesión activa", 401)],
  ["GET", /^\/users\/logout$/, () => {
    store.loggedIn = false;
    saveStore();
    return ok(null, "Sesión cerrada");
  }],
  ["PUT", /^\/users\/updateOne\/basicInfo$/, (m, q, body) => {
    store.user = { ...store.user, ...body };
    saveStore();
    return ok(store.user, "Datos actualizados (demo)");
  }],
  ["PUT", /^\/users\/updateOne\/add\/shipping_addresses$/, (m, q, body) => {
    store.user = {
      ...store.user,
      shipping_addresses: [...store.user.shipping_addresses, { ...body, _id: `addr-${Date.now()}` }],
    };
    saveStore();
    return ok(store.user);
  }],
  ["PUT", /^\/users\/updateOne\/add\/billing_address$/, (m, q, body) => {
    store.user = { ...store.user, billing_address: [{ ...body, _id: `bill-${Date.now()}` }] };
    saveStore();
    return ok(store.user);
  }],
  ["PUT", /^\/users\/updateOne\/delete\/(\w+)\/([\w-]+)$/, (m) => {
    const [, type, id] = m;
    if (type === "shipping")
      store.user = {
        ...store.user,
        shipping_addresses: store.user.shipping_addresses.filter((a) => a._id !== id),
      };
    if (type === "billing") store.user = { ...store.user, billing_address: [] };
    saveStore();
    return ok(store.user, "Dirección eliminada");
  }],

  // Favoritos
  ["GET", /^\/users\/getFavoritesIds$/, () => ok(store.favorites)],
  ["GET", /^\/users\/getFavorites$/, () =>
    ok({ docs: products.filter((p) => store.favorites.includes(p._id)) })],
  ["PUT", /^\/users\/addOrDeleteFavorite$/, (m, q) => {
    const id = q.get("productId");
    const isFav = store.favorites.includes(id);
    store.favorites = isFav
      ? store.favorites.filter((f) => f !== id)
      : [...store.favorites, id];
    saveStore();
    return ok(store.favorites, isFav ? "Eliminado de favoritos" : "Agregado a favoritos");
  }],

  // Contraseña / email (siempre exitosos en la demo)
  ["POST", /^\/users\/(sendResetPassword|sendResetEmail|sendForgotPassword)$/, () =>
    ok(null, "Te enviamos un correo (demo)")],
  ["POST", /^\/users\/(resetPassword|resetEmail|forgotPassword)$/, () =>
    ok(null, "Cambio realizado (demo)")],
  ["POST", /^\/users\/validateCode$/, () => ok(null, "Código válido (demo)")],

  // Formularios
  ["POST", /^\/users\/newsletter\/suscribe\/noRegisted$/, () =>
    ok(null, "¡Gracias por suscribirte! (demo)")],
  ["POST", /^\/users\/sendWholeSales$/, () =>
    ok(null, "Consulta enviada correctamente (demo)")],
];

// Normaliza el endpoint: algunos llamadores mandan la URL completa ("<host>/api/users/...")
const toPath = (endpoint) => {
  const match = String(endpoint).match(/\/(products|categories|carts|sessions|users)\b.*/);
  return match ? match[0] : String(endpoint);
};

export const mockFetch = async (endpoint, method = "GET", body = null) => {
  await delay(LATENCY_MS);

  const [path, query = ""] = toPath(endpoint).split("?");
  const params = new URLSearchParams(query);
  const verb = String(method).toUpperCase();

  for (const [routeMethod, pattern, handler] of routes) {
    if (routeMethod !== verb) continue;
    const m = path.match(pattern);
    if (m) {
      // clonamos para que los componentes no muten los datos del mock
      return JSON.parse(JSON.stringify(handler(m, params, body || {})));
    }
  }

  console.warn(`[mock] Endpoint sin mock: ${verb} ${endpoint}`);
  return fail(`Endpoint sin mock: ${verb} ${path}`, 404);
};
