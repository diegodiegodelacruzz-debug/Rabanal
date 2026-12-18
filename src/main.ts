import "./style.css";
import { catalogProducts } from "./catalogo-data";

const whatsapp = "5491162747838";
const whatsappMessage =
  "Hola Dietética Rabanal, quería consultar por sus productos.";
const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
  whatsappMessage
)}`;


const galleryImages = [
  "/images/foto1.jpg",
  "/images/foto2.jpg",
  "/images/foto3.jpg",
  "/images/foto4.jpg",
  "/images/foto5.jpg",
  "/images/foto6.jpg",
  "/images/foto7.jpg",
  "/images/foto8.jpg",
  "/images/foto9.jpg",
  "/images/foto10.jpg",
  "/images/foto11.jpg",
  "/images/foto12.jpg",
  "/images/foto13.jpg",
  "/images/foto14.jpg",
  "/images/foto15.jpg",
  "/images/foto16.jpg",
  "/images/foto17.jpg",
  "/images/foto18.jpg",
  "/images/foto19.jpg",
  "/images/foto20.jpg",
  "/images/foto21.jpg",
  "/images/foto22.jpg",
  "/images/foto23.jpg",
  "/images/foto24.jpg",
  "/images/foto25.jpg",
  "/images/foto26.jpg",
  "/images/foto27.jpg",
  "/images/foto28.jpg",
  "/images/foto29.jpg",
  "/images/foto30.jpg",
  "/images/foto31.jpg",
  "/images/foto32.jpg",
  "/images/foto33.jpg",
  "/images/IMG-20261008-WA0041.jpg",
  "/images/IMG-20261008-WA0042.jpg",
  "/images/IMG-20261008-WA0043.jpg",
  "/images/IMG-20261008-WA0044.jpg",
  "/images/IMG-20261008-WA0045.jpg",
  "/images/IMG-20261008-WA0046.jpg",
  "/images/IMG-20261008-WA0047.jpg",
  "/images/IMG-20261008-WA0048.jpg",
  "/images/IMG-20261008-WA0049.jpg",
  "/images/IMG-20261008-WA0050.jpg",
  "/images/IMG-20261008-WA0051.jpg",
  "/images/IMG-20261008-WA0052.jpg",
  "/images/IMG-20261008-WA0053.jpg",
  "/images/IMG-20261008-WA0054.jpg",
  "/images/IMG-20261008-WA0055.jpg",
  "/images/IMG-20261008-WA0056.jpg",
  "/images/IMG-20261008-WA0057.jpg",
  "/images/IMG-20261008-WA0058.jpg",
  "/images/IMG-20261008-WA0059.jpg",
  "/images/IMG-20261008-WA0060.jpg",
  "/images/IMG-20261008-WA0061.jpg",
  "/images/IMG-20261008-WA0062.jpg",
  "/images/IMG-20261008-WA0063.jpg",
  "/images/IMG-20261008-WA0064.jpg",
  "/images/IMG-20261008-WA0065.jpg",
  "/images/IMG-20261008-WA0066.jpg",
  "/images/IMG-20261008-WA0067.jpg",
  "/images/IMG-20261008-WA0068.jpg",
  "/images/IMG-20261008-WA0069.jpg",
  "/images/IMG-20261008-WA0070.jpg",
  "/images/IMG-20261008-WA0071.jpg",
  "/images/IMG-20261008-WA0072.jpg",
  "/images/IMG-20261008-WA0073.jpg",
  "/images/IMG-20261008-WA0074.jpg",
  "/images/IMG-20261008-WA0075.jpg",
  "/images/IMG-20261008-WA0076.jpg",
  "/images/IMG-20261008-WA0077.jpg",
  "/images/IMG-20261008-WA0078.jpg",
  "/images/IMG-20261008-WA0079.jpg",
  "/images/IMG-20261008-WA0080.jpg",
  "/images/IMG-20261008-WA0081.jpg",
  "/images/IMG-20261008-WA0082.jpg",
  "/images/IMG-20261008-WA0083.jpg",
  "/images/IMG-20261008-WA0084.jpg",
  "/images/IMG-20261008-WA0085.jpg",
  "/images/IMG-20261008-WA0086.jpg",
  "/images/IMG-20261008-WA0087.jpg",
  "/images/IMG-20261008-WA0088.jpg",
  "/images/IMG-20261008-WA0089.jpg",
  "/images/IMG-20261008-WA0090.jpg",
  "/images/IMG-20261008-WA0091.jpg",
  "/images/IMG-20261008-WA0092.jpg",
  "/images/IMG-20261008-WA0093.jpg",
  "/images/IMG-20261008-WA0094.jpg",
  "/images/IMG-20261008-WA0095.jpg",
  "/images/IMG-20261008-WA0096.jpg",
  "/images/IMG-20261008-WA0097.jpg",
  "/images/IMG-20261008-WA0098.jpg",
  "/images/IMG-20261008-WA0099.jpg",
  "/images/IMG-20261008-WA0100.jpg",
  "/images/IMG-20261008-WA0101.jpg",
  "/images/IMG-20261008-WA0102.jpg",
  "/images/IMG-20261008-WA0103.jpg",
  "/images/IMG-20261008-WA0104.jpg",
  "/images/IMG-20261008-WA0105.jpg",
  "/images/IMG-20261008-WA0106.jpg",
  "/images/IMG-20261008-WA0107.jpg",
  "/images/IMG-20261008-WA0108.jpg",
  "/images/IMG-20261008-WA0109.jpg",
  "/images/IMG-20261008-WA0110.jpg",
  "/images/IMG-20261008-WA0111.jpg",
  "/images/IMG-20261009-WA0039.jpg",
  "/images/IMG-20261009-WA0040.jpg",
  "/images/IMG-20261009-WA0041.jpg",
  "/images/IMG-20261009-WA0042.jpg",
  "/images/IMG-20261009-WA0043.jpg",
  "/images/IMG-20261009-WA0044.jpg",
  "/images/IMG-20261009-WA0045.jpg",
  "/images/IMG-20261009-WA0046.jpg",
  "/images/IMG-20261009-WA0047.jpg",
  "/images/IMG-20261009-WA0048.jpg",
  "/images/IMG-20261009-WA0049.jpg",
  "/images/IMG-20261009-WA0050.jpg",
  "/images/IMG-20261009-WA0051.jpg",
  "/images/IMG-20261009-WA0052.jpg",
  "/images/IMG-20261009-WA0053.jpg",
  "/images/IMG-20261009-WA0054.jpg",
  "/images/IMG-20261009-WA0055.jpg",
  "/images/IMG-20261009-WA0056.jpg",
  "/images/IMG-20261009-WA0057.jpg",
  "/images/IMG-20261009-WA0058.jpg",
  "/images/IMG-20261009-WA0059.jpg",
  "/images/IMG-20261009-WA0060.jpg",
  "/images/IMG-20261009-WA0061.jpg",
  "/images/IMG-20261009-WA0062.jpg",
  "/images/IMG-20261009-WA0063.jpg",
  "/images/IMG-20261009-WA0064.jpg",
  "/images/IMG-20261009-WA0065.jpg",
  "/images/IMG-20261009-WA0066.jpg",
  "/images/IMG-20261009-WA0067.jpg",
  "/images/IMG-20261009-WA0068.jpg",
  "/images/IMG-20261009-WA0069.jpg",
  "/images/IMG-20261009-WA0070.jpg",
  "/images/IMG-20261009-WA0071.jpg",
  "/images/IMG-20261009-WA0072.jpg",
  "/images/IMG-20261009-WA0073.jpg",
  "/images/IMG-20261009-WA0074.jpg",
  "/images/IMG-20261009-WA0075.jpg",
  "/images/IMG-20261009-WA0076.jpg",
  "/images/IMG-20261009-WA0077.jpg",
  "/images/IMG-20261010-WA0011.jpg",
  "/images/IMG-20261010-WA0012.jpg",
  "/images/IMG-20261010-WA0013.jpg",
  "/images/IMG-20261010-WA0014.jpg",
  "/images/IMG-20261010-WA0015.jpg",
  "/images/IMG-20261010-WA0016.jpg",
  "/images/IMG-20261010-WA0017.jpg",
  "/images/IMG-20261010-WA0018.jpg",
  "/images/IMG-20261010-WA0019.jpg",
  "/images/IMG-20261010-WA0020.jpg",
  "/images/IMG-20261010-WA0021.jpg",
  "/images/IMG-20261010-WA0022.jpg",
  "/images/IMG-20261010-WA0023.jpg",
  "/images/IMG-20261010-WA0024.jpg",
  "/images/IMG-20261010-WA0025.jpg",
  "/images/IMG-20261010-WA0026.jpg",
  "/images/IMG-20261010-WA0027.jpg",
  "/images/IMG-20261010-WA0028.jpg",
  "/images/IMG-20261010-WA0029.jpg",
  "/images/IMG-20261010-WA0030.jpg",
  "/images/IMG-20261010-WA0031.jpg",
  "/images/IMG-20261010-WA0032.jpg",
  "/images/IMG-20261010-WA0033.jpg",
  "/images/IMG-20261010-WA0034.jpg",
  "/images/IMG-20261010-WA0035.jpg",
  "/images/IMG-20261010-WA0036.jpg",
  "/images/IMG-20261010-WA0037.jpg",
  "/images/IMG-20261010-WA0038.jpg",
  "/images/IMG-20261010-WA0039.jpg",
  "/images/IMG-20261010-WA0040.jpg",
  "/images/IMG-20261010-WA0041.jpg",
  "/images/IMG-20261010-WA0042.jpg",
  "/images/IMG-20261010-WA0043.jpg",
  "/images/IMG-20261010-WA0044.jpg",
  "/images/IMG-20261010-WA0045.jpg",
  "/images/IMG-20261010-WA0046.jpg",
  "/images/IMG-20261010-WA0047.jpg",
  "/images/IMG-20261010-WA0048.jpg",
  "/images/IMG-20261010-WA0049.jpg",
  "/images/IMG-20261016-WA0018.jpg",
  "/images/IMG-20261016-WA0019.jpg",
  "/images/IMG-20261016-WA0020.jpg",
  "/images/IMG-20261016-WA0021.jpg",
  "/images/IMG-20261016-WA0022.jpg",
  "/images/IMG-20261016-WA0023.jpg",
  "/images/IMG-20261016-WA0024.jpg",
  "/images/IMG-20261016-WA0025.jpg",
  "/images/IMG-20261016-WA0026.jpg",
  "/images/IMG-20261016-WA0027.jpg",
  "/images/IMG-20261016-WA0028.jpg",
  "/images/IMG-20261016-WA0029.jpg",
  "/images/IMG-20261016-WA0030.jpg",
  "/images/IMG-20261016-WA0031.jpg",
  "/images/IMG-20261016-WA0032.jpg",
  "/images/IMG-20261016-WA0033.jpg",
  "/images/IMG-20261016-WA0034.jpg",
  "/images/IMG-20261016-WA0035.jpg",
  "/images/IMG-20261016-WA0036.jpg",
  "/images/IMG-20261016-WA0037.jpg",
  "/images/IMG-20261016-WA0038.jpg",
  "/images/IMG-20261016-WA0039.jpg",
  "/images/IMG-20261016-WA0040.jpg",
  "/images/IMG-20261016-WA0041.jpg",
  "/images/IMG-20261016-WA0042.jpg",
  "/images/IMG-20261016-WA0043.jpg",
  "/images/IMG-20261016-WA0044.jpg",
  "/images/IMG-20261016-WA0045.jpg",
  "/images/IMG-20261016-WA0046.jpg",
  "/images/IMG-20261016-WA0047.jpg",
  "/images/IMG-20261016-WA0048.jpg",
  "/images/IMG-20261016-WA0049.jpg",
  "/images/IMG-20261016-WA0050.jpg",
  "/images/IMG-20261016-WA0051.jpg",
  "/images/IMG-20261016-WA0052.jpg",
  "/images/IMG-20261016-WA0053.jpg",
  "/images/IMG-20261016-WA0054.jpg",
  "/images/IMG-20261016-WA0055.jpg",
  "/images/IMG-20261016-WA0056.jpg",
  "/images/IMG-20261016-WA0057.jpg",
  "/images/IMG-20261016-WA0058.jpg",
  "/images/IMG-20261016-WA0059.jpg",
  "/images/IMG-20261016-WA0060.jpg",
  "/images/IMG-20261016-WA0061.jpg",
  "/images/IMG-20261016-WA0062.jpg",
  "/images/IMG-20261016-WA0063.jpg",
  "/images/IMG-20261016-WA0064.jpg",
  "/images/IMG-20261016-WA0065.jpg",
  "/images/IMG-20261016-WA0066.jpg",
  "/images/IMG-20261016-WA0067.jpg",
  "/images/IMG-20261016-WA0068.jpg",
  "/images/IMG-20261016-WA0069.jpg",
  "/images/IMG-20261016-WA0070.jpg",
  "/images/IMG-20261016-WA0071.jpg",
  "/images/IMG-20261016-WA0072.jpg",
  "/images/IMG-20261016-WA0073.jpg",
  "/images/IMG-20261016-WA0074.jpg",
  "/images/IMG-20261016-WA0075.jpg",
  "/images/IMG-20261016-WA0076.jpg",
  "/images/IMG-20261016-WA0077.jpg",
  "/images/IMG-20261016-WA0078.jpg",
  "/images/IMG-20261016-WA0079.jpg",
  "/images/IMG-20261016-WA0080.jpg",
  "/images/IMG-20261016-WA0081.jpg",
  "/images/IMG-20261016-WA0090.jpg",
  "/images/IMG-20261016-WA0091.jpg",
  "/images/IMG-20261016-WA0092.jpg",
  "/images/IMG-20261016-WA0093.jpg",
  "/images/IMG-20261016-WA0094.jpg",
  "/images/IMG-20261016-WA0095.jpg",
  "/images/IMG-20261016-WA0096.jpg",
  "/images/IMG-20261016-WA0097.jpg",
  "/images/IMG-20261016-WA0098.jpg",
  "/images/IMG-20261016-WA0099.jpg",
  "/images/IMG-20261016-WA0100.jpg",
  "/images/IMG-20261016-WA0101.jpg",
  "/images/IMG-20261016-WA0102.jpg",
  "/images/IMG-20261016-WA0103.jpg",
  "/images/IMG-20261016-WA0104.jpg",
  "/images/IMG-20261016-WA0105.jpg",
  "/images/IMG-20261112-WA0006.jpg",
  "/images/IMG-20261112-WA0007.jpg",
  "/images/IMG-20261112-WA0008.jpg",
  "/images/IMG-20261112-WA0009.jpg",
  "/images/IMG-20261112-WA0010.jpg",
  "/images/IMG-20261112-WA0011.jpg",
  "/images/IMG-20261112-WA0012.jpg",
  "/images/IMG-20261112-WA0013.jpg",
  "/images/IMG-20261112-WA0014.jpg",
  "/images/IMG-20261112-WA0015.jpg",
  "/images/IMG-20261112-WA0016.jpg",
  "/images/IMG-20261112-WA0017.jpg",
  "/images/IMG-20261112-WA0018.jpg",
  "/images/IMG-20261112-WA0019.jpg",
  "/images/IMG-20261112-WA0020.jpg",
  "/images/IMG-20261112-WA0021.jpg",
  "/images/IMG-20261112-WA0022.jpg",
  "/images/IMG-20261112-WA0023.jpg",
  "/images/IMG-20261112-WA0024.jpg",
  "/images/IMG-20261112-WA0025.jpg",
  "/images/IMG-20261112-WA0026.jpg",
  "/images/IMG-20261112-WA0027.jpg",
  "/images/IMG-20261112-WA0028.jpg",
  "/images/IMG-20261112-WA0029.jpg",
  "/images/IMG-20261112-WA0030.jpg",
  "/images/IMG-20261112-WA0031.jpg",
  "/images/IMG-20261112-WA0032.jpg",
  "/images/IMG-20261112-WA0033.jpg",
  "/images/IMG-20261112-WA0034.jpg",
  "/images/IMG-20261112-WA0035.jpg",
  "/images/IMG-20261112-WA0036.jpg",
  "/images/IMG-20261112-WA0037.jpg",
  "/images/IMG-20261112-WA0038.jpg",
  "/images/IMG-20261112-WA0039.jpg",
  "/images/IMG-20261112-WA0040.jpg",
  "/images/IMG-20261112-WA0041.jpg",
  "/images/IMG-20261112-WA0042.jpg",
  "/images/IMG-20261112-WA0043.jpg",
  "/images/IMG-20261112-WA0044.jpg",
  "/images/IMG-20261112-WA0045.jpg",
  "/images/IMG-20261112-WA0046.jpg",
  "/images/IMG-20261112-WA0047.jpg",
  "/images/IMG-20261112-WA0048.jpg",
  "/images/IMG-20261120-WA0018.jpg",
  "/images/IMG-20261120-WA0019.jpg",
  "/images/IMG-20261120-WA0020.jpg",
  "/images/IMG-20261120-WA0021.jpg",
  "/images/IMG-20261120-WA0023.jpg",
  "/images/IMG-20261120-WA0024.jpg",
  "/images/IMG-20261120-WA0026.jpg",
  "/images/IMG-20261120-WA0027.jpg",
  "/images/IMG-20261120-WA0028.jpg",
  "/images/IMG-20261120-WA0029.jpg",
  "/images/IMG-20261120-WA0030.jpg",
  "/images/IMG-20261120-WA0031.jpg",
  "/images/IMG-20261120-WA0032.jpg",
  "/images/IMG-20261120-WA0033.jpg",
  "/images/IMG-20261120-WA0034.jpg",
  "/images/IMG-20261120-WA0035.jpg",
  "/images/IMG-20261120-WA0036.jpg",
  "/images/IMG-20261120-WA0037.jpg",
  "/images/IMG-20261120-WA0038.jpg",
  "/images/IMG-20261120-WA0039.jpg",
  "/images/IMG-20261120-WA0040.jpg",
  "/images/IMG-20261120-WA0041.jpg",
  "/images/IMG-20261120-WA0042.jpg",
  "/images/IMG-20261120-WA0043.jpg",
  "/images/IMG-20261120-WA0044.jpg",
  "/images/IMG-20261120-WA0045.jpg",
  "/images/IMG-20261120-WA0046.jpg",
  "/images/IMG-20261120-WA0047.jpg",
  "/images/IMG-20261120-WA0048.jpg",
  "/images/IMG-20261120-WA0049.jpg",
  "/images/IMG-20261120-WA0050.jpg",
  "/images/IMG-20261120-WA0051.jpg",
  "/images/IMG-20261120-WA0052.jpg",
  "/images/IMG-20261120-WA0053.jpg",
  "/images/IMG-20261120-WA0054.jpg",
  "/images/IMG-20261120-WA0055.jpg",
  "/images/IMG-20261120-WA0056.jpg",
  "/images/IMG-20261120-WA0057.jpg",
  "/images/IMG-20261120-WA0058.jpg",
  "/images/IMG-20261120-WA0059.jpg",
  "/images/IMG-20261120-WA0060.jpg",
  "/images/IMG-20261120-WA0061.jpg",
  "/images/IMG-20261120-WA0062.jpg",
  "/images/IMG-20261120-WA0063.jpg",
  "/images/IMG-20261120-WA0064.jpg",
  "/images/IMG-20261120-WA0065.jpg",
  "/images/IMG-20261120-WA0066.jpg",
  "/images/IMG-20261120-WA0067.jpg",
  "/images/IMG-20261120-WA0068.jpg",
  "/images/IMG-20261120-WA0069.jpg",
  "/images/IMG-20261120-WA0070.jpg",
  "/images/IMG-20261120-WA0071.jpg",
  "/images/IMG-20261120-WA0072.jpg",
  "/images/IMG-20261120-WA0073.jpg",
  "/images/IMG-20261120-WA0074.jpg",
  "/images/IMG-20261120-WA0075.jpg",
  "/images/IMG-20261120-WA0076.jpg",
  "/images/IMG-20261120-WA0077.jpg",
  "/images/IMG-20261120-WA0078.jpg",
  "/images/IMG-20261120-WA0079.jpg",
  "/images/IMG-20261120-WA0080.jpg",
  "/images/IMG-20261120-WA0081.jpg",
  "/images/IMG-20261120-WA0082.jpg",
  "/images/logo.jpg"
];
const gallery = galleryImages.map((imagePath) => `
    <button class="gallery-item" type="button" data-image="${imagePath}">
      <img src="${imagePath}" alt="Productos de Dietética Rabanal" loading="lazy" />
    </button>
  `).join("");


// Marcas presentes en el material revisado. Los catálogos se habilitan a medida que
// se identifica cada fotografía; no se inventan productos para las marcas pendientes.
const brands = [
  { name: "Vitamin Way", status: "82 productos identificados", href: "#catalogo-vitamin-way", active: true },
  { name: "Natier", status: "39 productos identificados", href: "#catalogo-natier", active: true },
  { name: "Geonat", status: "38 productos identificados", href: "#catalogo-geonat", active: true },
  { name: "Andino", status: "30 productos identificados", href: "#catalogo-andino", active: true },
  { name: "ModeLife", status: "27 productos identificados", href: "#catalogo-modelife", active: true },
  { name: "ENA", status: "12 productos identificados", href: "#catalogo-ena", active: true },
  { name: "Smams", status: "25 productos identificados", href: "#catalogo-smams", active: true },
  { name: "Zentra", status: "3 productos identificados", href: "#catalogo-zentra", active: true },
  { name: "Cartiflex", status: "1 producto identificado", href: "#catalogo-cartiflex", active: true },
  { name: "Lo Naturale", status: "7 productos identificados", href: "#catalogo-lo-naturale", active: true },
  { name: "SuDanta", status: "Línea identificada", href: "#catalogo-sudanta", active: true },
  { name: "Oasis", status: "22 productos identificados", href: "#catalogo-oasis", active: true },
  { name: "Biofit", status: "14 productos identificados", href: "#catalogo-biofit", active: true },
  { name: "Rapace", status: "3 productos identificados", href: "#catalogo-rapace", active: true },
  { name: "Smookies", status: "Productos en galería", href: "#catalogo-smookies", active: true },
  { name: "Bread Net", status: "Producto en galería", href: "#catalogo-bread-net", active: true },
  { name: "Beepure", status: "Producto en galería", href: "#catalogo-beepure", active: true },
  { name: "Pampa Miel", status: "Producto en galería", href: "#catalogo-pampa-miel", active: true },
  { name: "Yunga", status: "Producto en galería", href: "#catalogo-yunga", active: true },
  { name: "Pulver", status: "3 productos identificados", href: "#catalogo-pulver", active: true },
  { name: "Natural Life", status: "16 productos identificados", href: "#catalogo-natural-life", active: true },
  { name: "VegOne", status: "1 producto identificado", href: "#catalogo-vegone", active: true },
  { name: "PGN", status: "5 productos identificados", href: "#catalogo-pgn", active: true },
  { name: "Novo Pharma", status: "Producto identificado", href: "#catalogo-novo-pharma", active: true },
  { name: "Lisinc", status: "Producto identificado", href: "#catalogo-lisinc", active: true },
  { name: "Krapac", status: "Producto identificado", href: "#catalogo-krapac", active: true },
  { name: "TrueMade", status: "8 productos identificados", href: "#catalogo-truemade", active: true },
];


const brandsHtml = brands.map((brand) => `
  <a class="brand-card brand-card-active" href="#catalogo-completo" data-brand="${brand.name}">
    <span class="brand-wordmark">${brand.name}</span>
    <span class="brand-status">${brand.status}</span>
  </a>
`).join("");

const catalogBrands = [...new Set(catalogProducts.map((product) => product.brand))].sort((a, b) => a.localeCompare(b, "es"));
const catalogCategories = [...new Set(catalogProducts.map((product) => product.category))].sort((a, b) => a.localeCompare(b, "es"));

const escapeCatalogHtml = (value: string) =>
  String(value).replace(/[&<>"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;"
  })[character] ?? character);

const catalogProductsHtml = catalogProducts.map((product) => {
  const imagePath = "/images/" + encodeURIComponent(product.image);
  const message = "Hola Dietética Rabanal, quisiera consultar por " + product.name + " de la marca " + product.brand + ".";
  const contactUrl = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message);
  const statusHtml = product.status && product.status !== "Identificado"
    ? "<p class=\"catalog-product-status\">" + escapeCatalogHtml(product.status) + "</p>"
    : "";
  return "<article class=\"catalog-product-card\" data-name=\"" + escapeCatalogHtml(product.name.toLocaleLowerCase("es")) + "\" data-brand=\"" + escapeCatalogHtml(product.brand) + "\" data-category=\"" + escapeCatalogHtml(product.category) + "\">" +
    "<button class=\"catalog-product-image\" type=\"button\" data-image=\"" + imagePath + "\" aria-label=\"Ampliar imagen de " + escapeCatalogHtml(product.name) + "\">" +
    "<img src=\"" + imagePath + "\" alt=\"" + escapeCatalogHtml(product.name) + " - " + escapeCatalogHtml(product.brand) + "\" loading=\"lazy\"></button>" +
    "<div class=\"catalog-product-info\"><span class=\"catalog-product-brand\">" + escapeCatalogHtml(product.brand) + "</span>" +
    "<h3>" + escapeCatalogHtml(product.name) + "</h3><p>" + escapeCatalogHtml(product.category) + "</p>" + statusHtml +
    "<a href=\"" + contactUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Consultar por WhatsApp →</a></div></article>";
}).join("");


document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="#inicio" aria-label="Dietética Rabanal">
        <img src="/images/logo.jpg" alt="Dietética Rabanal" />
      </a>

      <button class="mobile-menu-toggle" id="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="main-navigation">
        <span></span><span></span><span></span><b>Menú</b>
      </button>
      <nav class="desktop-nav" id="main-navigation" aria-label="Navegación principal">
        <a href="#inicio">Inicio</a>
        <a href="#nosotros">Nosotros</a>
        <a href="#productos">Productos</a>
        <a href="#marcas">Marcas</a>
        <a href="#marcas">Catálogos</a>
        <a href="#galeria">Galería</a>
        <a href="#visitanos">Visitanos</a>
      </nav>

      <a
        class="header-whatsapp"
        href="${whatsappUrl}"
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
    </div>
  </header>

  <main>
    <section class="hero" id="inicio">
      <div class="hero-logo"><img src="/images/logo.jpg" alt="Dietética Rabanal" /></div>
      <div class="hero-overlay">
        <div class="hero-copy">
          <p class="eyebrow">Dietética · Pompeya · CABA</p>

          <h1>
            Elegí natural.<br />
            Elegí <em>Rabanal.</em>
          </h1>

          <p>
            Todo lo que buscás para una alimentación más natural,
            consciente y equilibrada, en un solo lugar.
          </p>
          <div class="hero-contact">
            <p>
              <span>Dirección</span>
              <a href="https://www.google.com/maps/search/?api=1&query=Av.+Int.+Francisco+Rabanal+1317%2C+Pompeya%2C+CABA" target="_blank" rel="noopener noreferrer">Av. Int. Francisco Rabanal 1317, Pompeya, CABA</a>
            </p>
            <p>
              <span>Teléfono</span>
              <span class="contact-actions">
                <a href="tel:+5491162747838">Llamar</a>
                <a href="https://wa.me/5491162747838" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </span>
            </p>
          </div>


          <div class="hero-actions">
            <a class="button button-primary" href="#productos">
              Ver productos
            </a>

            <a
              class="button button-secondary"
              href="${whatsappUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>
          </div>

          <a class="hero-scroll" href="#nosotros">
            Descubrí Rabanal ↓
          </a>
        </div>
      </div>
    </section>

    <section class="section intro-section" id="nosotros">
      <div class="intro-grid">
        <div class="intro-copy">
          <p class="section-label">Nuestra esencia</p>

          <div class="section-header">
            <h2>
              Natural no es una moda.
              <em>Es una elección.</em>
            </h2>
          </div>

          <p>
            En Dietética Rabanal buscamos acercarte productos que acompañen
            una forma de alimentarte mejor, con variedad y opciones para
            diferentes necesidades.
          </p>

          <p>
            Desde alimentos naturales y productos saludables hasta
            suplementos, opciones para celíacos, cuidado personal y mucho más.
          </p>

          <p>
            <strong>Te ayudamos a encontrar lo que necesitás.</strong>
          </p>
        </div>

        <div class="quote-box">
          <p>
            Elegir mejor también puede ser disfrutar de cada pequeño cambio.
          </p>
        </div>
      </div>
    </section>


    <section class="section products-section" id="productos">
      <div class="section-header">
        <p class="section-label">Nuestro universo</p>

        <h2>
          Mucho más que una dietética.
          <em>Todo en un lugar.</em>
        </h2>

        <p>
          Una selección amplia para que encuentres productos naturales,
          saludables y opciones pensadas para vos.
        </p>
      </div>

      <div class="category-picker" aria-label="Filtrar por categoría">
        <button class="category-chip is-active" type="button" data-category="" aria-pressed="true">Todas</button>
        ${catalogCategories.map((category) => `<button class="category-chip" type="button" data-category="${escapeCatalogHtml(category)}" aria-pressed="false">${escapeCatalogHtml(category)}</button>`).join("")}
      </div>

      <div class="catalog-explorer" id="catalogo-completo">
        <div class="catalog-explorer-heading">
          <p class="section-label">Catálogo completo</p>
          <h2>Encontrá tus productos favoritos</h2>
          <p>Explorá productos de todas nuestras marcas y categorías.</p>
        </div>
        <div class="catalog-tools-unified">
            <div class="catalog-search-wrap">
              <span class="catalog-search-icon">⌕</span>
              <input id="catalog-search" class="catalog-search-input" type="search" placeholder="¿Qué producto estás buscando?" aria-label="Buscar productos, marcas o categorías" />
            </div>
          <div class="catalog-selects">
            <select id="catalog-brand-filter" aria-label="Filtrar por marca">
              <option value="">Todas las marcas</option>
              ${catalogBrands.map((brand) => `<option value="${brand}">${brand}</option>`).join("")}
            </select>
            <select id="catalog-category-filter" aria-label="Filtrar por categoría">
              <option value="">Todas las categorías</option>
              ${catalogCategories.map((category) => `<option value="${category}">${category}</option>`).join("")}
            </select>
          </div>
            <button id="catalog-reset" class="catalog-reset" type="button">Ver todos los productos</button>
          <p id="catalog-results" class="catalog-results">Mostrando ${catalogProducts.length} productos</p>
        </div>
        <div class="catalog-product-grid" id="catalog-product-grid">
          ${catalogProductsHtml}
        </div>
      </div>
    </section>

    <section class="section olive-section">
      <div class="image-text">
        <div class="text-content">
          <p class="section-label">Lo natural primero</p>

          <h2>
            Elegí ingredientes.
            <em>Elegí calidad.</em>
          </h2>

          <p>
            Descubrí opciones para incorporar a tus comidas y transformar
            pequeños hábitos en grandes cambios.
          </p>

          <ul>
            <li>Productos naturales</li>
            <li>Alternativas saludables</li>
            <li>Ingredientes para cocinar en casa</li>
            <li>Variedad para todos los días</li>
          </ul>
        </div>

        <div class="image-frame">
          <img
            src="/images/foto10.jpg" class="zoomable-image"
            alt="Productos de Dietética Rabanal"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <section class="section feature-section">
      <div class="image-text">
        <div class="image-frame">
          <img
            src="/images/foto20.jpg" class="zoomable-image"
            alt="Productos y alimentos saludables"
            loading="lazy"
          />
        </div>

        <div class="text-content">
          <p class="section-label">Energía y bienestar</p>

          <h2>
            Opciones para acompañar
            <em>tu ritmo.</em>
          </h2>

          <p>
            También contamos con proteínas, suplementos y alternativas para
            quienes buscan complementar su alimentación y entrenamiento.
          </p>

          <ul>
            <li>Proteínas</li>
            <li>Suplementos</li>
            <li>Opciones prácticas</li>
            <li>Productos para diferentes objetivos</li>
          </ul>
        </div>
      </div>
    </section>



    <section class="section brands-section" id="marcas">
      <div class="section-header">
        <p class="section-label">Comprá por marca</p>
        <h2>Encontrá tus productos <em>favoritos.</em></h2>
        <p>Elegí una marca para ver todos sus productos disponibles.</p>
      </div>

      <div class="brands-grid">
        ${brandsHtml}
      </div>
    </section>

    <section class="section gallery-section" id="galeria">
      <div class="section-header">
        <p class="section-label">Conocé Rabanal</p>

        <h2>
          Una mirada a nuestros
          <em>productos.</em>
        </h2>

        <p>
          Tocá cualquier imagen para verla en tamaño completo.
        </p>
      </div>

      <div class="gallery-grid">
        ${gallery}
      </div>
    </section>

    <section class="section visit-section" id="visitanos">
      <div class="section-header">
        <p class="section-label">Encontranos</p>

        <h2>
          Vení a conocer
          <em>Dietética Rabanal.</em>
        </h2>

        <p>
          Estamos en Pompeya, CABA. Te esperamos.
        </p>
      </div>

      <div class="visit-grid">
        <div class="visit-card">
          <h2>Visitanos</h2>

          <p>
            <strong>Dirección</strong>
          </p>

          <p>
            Av. Int. Francisco Rabanal 1317<br />
            Pompeya, CABA
          </p>

          <p style="margin-top: 22px;">
            <strong>WhatsApp</strong>
          </p>

          <p>+54 9 11 6274-7838</p>

          <div class="visit-hours">
            <p>
              <span>Lunes a viernes</span>
              <strong>07:00 – 20:00</strong>
            </p>

            <p>
              <span>Sábados</span>
              <strong>08:00 – 20:00</strong>
            </p>

            <p>
              <span>Domingos</span>
              <strong>Cerrado</strong>
            </p>
          </div>

          <a
            class="button button-primary"
            href="https://www.google.com/maps/search/?api=1&query=Av.+Int.+Francisco+Rabanal+1317,+Pompeya,+CABA"
            target="_blank"
            rel="noopener noreferrer"
            style="margin-top: 25px;"
          >
            Cómo llegar
          </a>
        </div>

        <div class="visit-map">
          <iframe
            src="https://www.google.com/maps?q=Av.%20Int.%20Francisco%20Rabanal%201317%2C%20Pompeya%2C%20CABA&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Ubicación de Dietética Rabanal"
          ></iframe>
        </div>
      </div>
    </section>

    <section class="final-cta">
      <div class="final-cta-inner">
        <img
          src="/images/logo.jpg"
          alt="Dietética Rabanal"
          loading="lazy"
        />

        <h2>Elegí natural.<br />Elegí Rabanal.</h2>

        <p>
          Consultanos por WhatsApp y descubrí todo lo que tenemos para vos.
        </p>

        <a
          class="button button-primary"
          href="${whatsappUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Hablar por WhatsApp
        </a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <strong>Dietética Rabanal</strong> · Pompeya, CABA
  </footer>

  <a
    class="floating-whatsapp"
    href="${whatsappUrl}"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Contactar a Dietética Rabanal por WhatsApp"
  >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <path d="M11 9c-.5 0-1 .2-1.4.7-.5.5-1.5 1.6-1.5 3.8s1.6 4.5 1.9 4.8c.3.4 3.2 5.1 8 6.9 4 1.5 4.8 1.2 5.7 1.1.9-.1 2.9-1.2 3.3-2.4.4-1.1.4-2.1.3-2.3-.2-.2-.5-.3-.9-.5l-3.2-1.5c-.4-.2-.7-.2-1 .3-.3.5-1.2 1.6-1.5 1.8-.3.3-.5.3-1 .1-.5-.2-1.9-.7-3.6-2.2-1.3-1.2-2.2-2.6-2.5-3.1-.3-.5 0-.7.2-.9.2-.2.5-.5.7-.8.2-.3.3-.5.5-.8.1-.3 0-.6 0-.8L12 9.8c-.2-.4-.5-.6-1-.6Z" fill="currentColor"/>
      </svg>
  </a>

  <div class="lightbox" id="lightbox" aria-hidden="true">
    <button
      class="lightbox-close"
      id="lightbox-close"
      type="button"
      aria-label="Cerrar imagen"
    >
      ×
    </button>

    <img
      class="lightbox-image"
      id="lightbox-image"
      src=""
      alt="Imagen ampliada"
    />
  </div>
`;

const menuToggle = document.querySelector<HTMLButtonElement>("#mobile-menu-toggle");
const mainNavigation = document.querySelector<HTMLElement>("#main-navigation");
menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainNavigation?.classList.toggle("is-open", !isOpen);
});
mainNavigation?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    mainNavigation.classList.remove("is-open");
  });
});


const catalogSearch = document.querySelector<HTMLInputElement>("#catalog-search");
const catalogBrandFilter = document.querySelector<HTMLSelectElement>("#catalog-brand-filter");
const catalogCategoryFilter = document.querySelector<HTMLSelectElement>("#catalog-category-filter");
const catalogResults = document.querySelector<HTMLParagraphElement>("#catalog-results");
const catalogCards = Array.from(document.querySelectorAll<HTMLElement>(".catalog-product-card"));

function filterCatalog() {
  const query = catalogSearch?.value.trim().toLocaleLowerCase("es") ?? "";
  const brand = catalogBrandFilter?.value ?? "";
  const category = catalogCategoryFilter?.value ?? "";
  let visible = 0;
  catalogCards.forEach((card) => {
    const name = card.dataset.name ?? "";
    const cardBrand = card.dataset.brand ?? "";
    const cardCategory = card.dataset.category ?? "";
    const matchesQuery = !query || name.includes(query) || cardBrand.toLocaleLowerCase("es").includes(query) || cardCategory.toLocaleLowerCase("es").includes(query);
    const matchesBrand = !brand || cardBrand === brand;
    const matchesCategory = !category || cardCategory === category;
    const show = matchesQuery && matchesBrand && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });
  if (catalogResults) catalogResults.textContent = visible + (visible === 1 ? " producto encontrado" : " productos encontrados");
}
catalogSearch?.addEventListener("input", filterCatalog);
catalogBrandFilter?.addEventListener("change", filterCatalog);
catalogCategoryFilter?.addEventListener("change", filterCatalog);
const categoryChips = Array.from(document.querySelectorAll<HTMLButtonElement>(".category-chip"));
function updateCategoryChips() {
  const selected = catalogCategoryFilter?.value ?? "";
  categoryChips.forEach((chip) => {
    const active = (chip.dataset.category ?? "") === selected;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
}
categoryChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    if (catalogCategoryFilter) catalogCategoryFilter.value = chip.dataset.category ?? "";
    updateCategoryChips();
    filterCatalog();
    document.querySelector("#catalogo-completo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
catalogCategoryFilter?.addEventListener("change", updateCategoryChips);

const catalogReset = document.querySelector<HTMLButtonElement>("#catalog-reset");
catalogReset?.addEventListener("click", () => {
  if (catalogSearch) catalogSearch.value = "";
  if (catalogBrandFilter) catalogBrandFilter.value = "";
  if (catalogCategoryFilter) catalogCategoryFilter.value = "";
  updateCategoryChips();
  filterCatalog();
});

const brandCards = Array.from(document.querySelectorAll<HTMLAnchorElement>(".brand-card[data-brand]"));
brandCards.forEach((card) => {
  card.addEventListener("click", () => {
    const brand = card.dataset.brand ?? "";
    if (catalogBrandFilter) catalogBrandFilter.value = brand;
    filterCatalog();
  });
});


const lightbox = document.querySelector<HTMLDivElement>("#lightbox");
const lightboxImage =
  document.querySelector<HTMLImageElement>("#lightbox-image");
const lightboxClose =
  document.querySelector<HTMLButtonElement>("#lightbox-close");

function closeLightbox() {
  lightbox?.classList.remove("open");
  lightbox?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");

  if (lightboxImage) {
    lightboxImage.src = "";
  }
}

document.querySelectorAll<HTMLButtonElement>(".catalog-product-image").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.dataset.image;
    if (!image || !lightbox || !lightboxImage) return;
    lightboxImage.src = image;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  });
});

document.querySelectorAll<HTMLButtonElement>(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.dataset.image;

    if (!image || !lightbox || !lightboxImage) return;

    lightboxImage.src = image;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  });
});

document.querySelectorAll<HTMLImageElement>(".zoomable-image").forEach((image) => {
  image.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = image.src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  });
});



document
  .querySelectorAll<HTMLButtonElement>(".multivitamin-image")
  .forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.dataset.image;

      if (!image || !lightbox || !lightboxImage) return;

      lightboxImage.src = image;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
    });
  });

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
