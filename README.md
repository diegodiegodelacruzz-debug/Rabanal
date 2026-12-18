# Dietética Rabanal

Sitio web responsive desarrollado con Vite, TypeScript y Capacitor.

## Qué incluye

- Rediseño visual completo con la paleta del logo de Rabanal: bordó, dorado, naranja, verde oliva y crema.
- Identidad principal, fotografías originales, galería con ampliación, ubicación, horarios y contacto.
- Ícono de la aplicación y pantallas de inicio nativas actualizados con el logo de Rabanal.
- Navegación adaptada a celular con menú desplegable.
- Catálogos agrupados por marca y producto, con la categoría indicada en cada ficha.
- Búsqueda por nombre y filtros por categoría en Vitamin Way.
- Consultas directas por WhatsApp en cada producto.
- Inventario de las 369 imágenes en `docs/inventario-imagenes.csv`.

## Marcas con catálogo

Vitamin Way, Natier, Geonat, VegOne, Andino, ModeLife, PGN, Natural Life, Novo Pharma, Lisinc, Oasis, Biofit, Lo Naturale, Smams, Rapace, Zentra, Cartiflex, ENA, TrueMade, Pulver, Krapac, SuDanta, Smookies, Bread Net, Beepure, Pampa Miel y Yunga.

## Inventario de imágenes

- 369 archivos de imagen originales en `public/images`.
- No se eliminaron ni se duplicaron fotografías originales.
- 335 fotografías de productos clasificadas por marca y categoría.
- 33 fotografías de galería del comercio y 1 logo principal.
- Algunas imágenes de galería también se aprovechan en catálogos cuando muestran un producto identificable.
- En el inventario, una foto de Geonat queda señalada porque el nombre del producto no se alcanza a leer; no se inventó una denominación.

## Abrir y compilar en AndroidIDE

1. Importar la carpeta del proyecto completa en AndroidIDE.
2. Abrir una terminal en la carpeta raíz del proyecto.
3. Ejecutar `npm install` para instalar las dependencias declaradas.
4. Ejecutar `npm run build`.
5. Ejecutar `npx cap sync android` para copiar la web compilada al proyecto Android.
6. Cuando termine sin errores, usar el flujo de compilación de AndroidIDE para generar la APK.

No se incluyó `node_modules`; AndroidIDE lo reconstruye con `npm install`.

## Datos del comercio conservados

- Dirección: Av. Int. Francisco Rabanal 1317, Pompeya, CABA.
- WhatsApp: +54 9 11 6274-7838.
- Lunes a viernes: 07:00 a 20:00.
- Sábados: 08:00 a 20:00.
- Domingos: cerrado.
