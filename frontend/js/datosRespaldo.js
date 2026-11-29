// DATOS DE EJEMPLO (se usan mientras no exista el backend).
// Cuando conectes MongoDB, esta carta vendrá de la API y este archivo solo servirá de respaldo.
//
// IMÁGENES: guarda las fotos en  img/platos/  y pon aquí solo el NOMBRE del archivo
// (o una URL completa https://... si vienen de un CDN / Mongo GridFS / Cloudinary, etc.)
const CARTA_LOCAL = [
  { id: 1, categoria: "Platos", nombre: "1/4 Pollo a la brasa", precio: 18.0, emoji: "🍗", imagen: "pollo-cuarto.jpg",
    etiqueta: "El favorito", descripcion: "Con papas fritas y ensalada fresca.",
    ingredientes: ["Pollo", "Papa amarilla", "Lechuga", "Tomate", "Aceite", "Sal", "Comino"] },
  { id: 2, categoria: "Platos", nombre: "1/2 Pollo a la brasa", precio: 34.0, emoji: "🍗", imagen: "pollo-medio.jpg",
    etiqueta: "Para compartir", descripcion: "Media porción con papas, ensalada y cremas.",
    ingredientes: ["Pollo", "Papa amarilla", "Lechuga", "Tomate", "Ají amarillo", "Mayonesa"] },
  { id: 3, categoria: "Platos", nombre: "Pollo entero", precio: 62.0, emoji: "🍗", imagen: "pollo-entero.jpg",
    etiqueta: "Familiar", descripcion: "Pollo entero con papas grandes y ensalada.",
    ingredientes: ["Pollo", "Papa amarilla", "Lechuga", "Tomate", "Cremas"] },
  { id: 4, categoria: "Platos", nombre: "Chaufa de pollo", precio: 16.0, emoji: "🍚", imagen: "chaufa.jpg",
    etiqueta: "", descripcion: "Arroz salteado con pollo, huevo y cebolla china.",
    ingredientes: ["Arroz", "Pollo", "Huevo", "Cebolla china", "Sillao"] },
  { id: 5, categoria: "Entradas", nombre: "Anticuchos de corazón", precio: 14.0, emoji: "🍢", imagen: "anticuchos.jpg",
    etiqueta: "Parrilla", descripcion: "Brochetas con papa y ají panca.",
    ingredientes: ["Corazón de res", "Ají panca", "Vinagre", "Papa", "Choclo"] },
  { id: 6, categoria: "Entradas", nombre: "Papas a la huancaína", precio: 10.0, emoji: "🥔", imagen: "huancaina.jpg",
    etiqueta: "Vegetariano", descripcion: "Papa sancochada con crema de ají amarillo.",
    ingredientes: ["Papa", "Queso fresco", "Ají amarillo", "Galleta", "Huevo"] },
  { id: 7, categoria: "Bebidas", nombre: "Chicha morada (jarra)", precio: 12.0, emoji: "🥤", imagen: "chicha.jpg",
    etiqueta: "", descripcion: "Jarra de 1 litro, bien fría.",
    ingredientes: ["Maíz morado", "Piña", "Canela", "Clavo", "Limón"] },
  { id: 8, categoria: "Bebidas", nombre: "Gaseosa personal", precio: 4.5, emoji: "🥤", imagen: "gaseosa.jpg",
    etiqueta: "", descripcion: "Botella de 500 ml.", ingredientes: ["Gaseosa"] },
  { id: 9, categoria: "Postres", nombre: "Suspiro a la limeña", precio: 9.0, emoji: "🍮", imagen: "suspiro.jpg",
    etiqueta: "Dulce", descripcion: "Manjar blanco con merengue al oporto.",
    ingredientes: ["Leche", "Yema de huevo", "Azúcar", "Oporto", "Canela"] }
];

const soles = n => "S/ " + Number(n).toFixed(2);
