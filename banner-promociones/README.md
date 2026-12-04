# Banner de promociones y eventos (HTML, sin React)

Es el banner que va hasta arriba del Home, justo debajo del menú. Es el mismo que el componente `PromoBanner` de la
maqueta, pero hecho en HTML, CSS y JavaScript sin dependencias: no usa React, Babel, jQuery ni ninguna otra
librería.

- **Promoción especial:** titular «¡Últimas 7 unidades!», la línea «Precio especial · Hasta agotar existencias» y un
  listón «¡Se agotan!» en la esquina. Quedan 7 unidades, una por arte: 6 de Zapopan y la
  Cascadia 2020 de Querétaro. Los artes pasan solos cada 2 segundos, con flechas, miniaturas y vista en grande.
- **Botón «Me interesa esta unidad»:** abre Contacto con la sucursal, el motivo y el mensaje de la unidad ya escritos.
- **Navidad:** «SelecTrucks Zapata te desea una feliz Navidad», un texto corto, cuenta regresiva y el botón «Ver unidades
  disponibles» (lleva al Inventario). Trae un video de 7 segundos sin sonido: el tracto llega de frente y luego jala el trineo
  de Santa en una carretera nevada. Se ve completo, sin recortar. Se reproduce una vez y termina en una imagen fija con el tracto y Santa juntos. El video solo se
  descarga cuando alguien abre la pestaña. «Faltan N días» cuenta días de calendario (todo el 24 dice «Falta 1 día»).
  **La pestaña se quita sola el 26 de diciembre de 2026**, aunque la página se haya quedado abierta desde antes.

Funciona en computadora y en celular, y cabe en una pantalla.

## Qué trae

| Archivo | Qué es |
|---|---|
| `index.html` | Página de muestra con el banner. |
| `banner-promociones.css` | Estilos. Todos están bajo la clase `.stz-promo`, así que no afectan al resto del sitio y el sitio no los afecta. |
| `banner-promociones.js` | Arma el banner y lo mueve. Textos, artes y las ligas de Contacto e Inventario están en la sección **CONFIGURACIÓN**, al inicio. |
| `assets/promo-especial/` | Los 7 artes de Promoción especial, en WebP. |
| `assets/navidad/` | El video navideño en MP4 y en WebM (960 px para computadora, 640 px para celular) y su imagen fija. Los archivos van directamente en esta carpeta, sin subcarpetas. |

### Peso

| Qué | Peso | Cuándo se descarga |
|---|---|---|
| `banner-promociones.css` y `.js` | ~65 KB | Al abrir la página |
| Artes de la promoción (7) | ~600 KB | Al abrir la página (primero el que se ve y el siguiente) |
| Imagen fija de Navidad | 24 KB | Al abrir la página |
| Video navideño (MP4) | 987 KB en computadora, 537 KB en celular | Solo si se abre la pestaña Navidad |

El MP4 va primero porque lo reproducen todos los navegadores, también Safari en iPhone (que no siempre reproduce
WebM). El WebM (450 KB y 253 KB) es el respaldo: solo se descarga si el navegador no puede con el MP4. Si ninguno se
reproduce, se ve la imagen fija.

## Cómo verlo

Abre `index.html` con doble clic. Aquí, dentro de la maqueta, los botones abren el Contacto de la maqueta con los
campos ya llenos.

## Cómo ponerlo en el sitio

1. Copien `banner-promociones.css`, `banner-promociones.js` y la carpeta `assets/`.
2. En el `<head>` del Home:

   ```html
   <link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;600;700;800;900&family=Poppins:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
   <link rel="stylesheet" href="banner-promociones.css?v=20261204c">
   ```

3. Donde va el banner, justo debajo del menú:

   ```html
   <section class="stz-promo" id="promociones" aria-label="Promociones y eventos"></section>
   ```

4. Al final del `<body>`:

   ```html
   <script src="banner-promociones.js?v=20261204c"></script>
   ```

   **Importante, por la caché:** cada vez que reemplacen `banner-promociones.js` o `banner-promociones.css`, cambien
   el `?v=` de las dos líneas (por ejemplo, a la fecha del cambio: `?v=20261215`). Si no, los navegadores que ya
   visitaron el sitio pueden seguir usando la versión anterior guardada y mostrar, por ejemplo, «16 unidades» en lugar
   de «¡Últimas 7 unidades!».

5. Si el menú del sitio queda fijo encima del contenido, díganle al banner cuánto mide, para que ocupe la pantalla
   debajo de él (80px es un ejemplo):

   ```html
   <section class="stz-promo" id="promociones" aria-label="Promociones y eventos" style="--stz-header-h: 80px; margin-top: 80px;"></section>
   ```

## Ajustes en `banner-promociones.js` (sección CONFIGURACIÓN)

- **`CONTACTO_URL`**: hoy apunta al Contacto de esta maqueta. Pongan la dirección de su página de Contacto.
- **`INVENTARIO_URL`**: igual, para el botón del banner navideño. Pongan la dirección de su Inventario.
- **`IMAGENES`**: se antepone a la ruta de cada arte y del video. Déjenlo vacío si `assets/` va junto a la página. Si
  los archivos van en otra carpeta, pongan esa carpeta.
- **`PROMO_ESPECIAL` y `PROMOS`**: los textos, los artes y el número de unidades (`count: 7`). El titular
  «¡Últimas 7 unidades!» toma ese número.
- **`hasta`**: desde esa fecha la pestaña ya no aparece. La de Navidad tiene `new Date(2026, 11, 26)`, o sea el 26 de
  diciembre de 2026 (en JavaScript, enero es 0 y diciembre es 11).

## Botones y formulario de Contacto

El botón lleva a Contacto con estos datos en la dirección (ejemplo con la primera unidad):

- **«Me interesa esta unidad»:** `?sucursal=Guadalajara Otero&motivo=Promoción especial&mensaje=Hola, quiero conocer más sobre la unidad Cascadia 2017 de Zapata Guadalajara Zapopan que está en promoción especial.#formulario`

Para que el formulario llegue lleno:

- El campo de sucursal tiene las opciones Guadalajara Otero, Tlalnepantla y Querétaro.
- El campo de motivo tiene la opción «Promoción especial».
- El bloque del formulario lleva `id="formulario"`.
- Este script, en la página de Contacto, llena los campos. Cambien los `id` por los de su formulario:

  ```html
  <script>
    (function () {
      var q = new URLSearchParams(location.search);
      function poner(id, nombre) {
        var el = document.getElementById(id), v = q.get(nombre);
        if (el && v) el.value = v;
      }
      poner('cf-sucursal', 'sucursal');
      poner('cf-motivo', 'motivo');
      poner('cf-mensaje', 'mensaje');
    })();
  </script>
  ```

Las unidades de Zapopan dicen «Zapata Guadalajara Zapopan» en el arte y en el banner, y mandan «Guadalajara Otero»
al formulario: es su opción en el Contacto del sitio. Así el prospecto le llega a un vendedor de Zapopan y no a
Zapata Guadalajara.

## Importante

- **WhatsApp:** el botón de WhatsApp del sitio se queda como está hoy. Este banner no trae ni cambia ningún
  WhatsApp, y deja libre la esquina inferior derecha para el botón flotante: en computadora y en celular, las pestañas
  terminan 76 px antes de la orilla derecha.
- **Cambios en el banner:** esta versión es una copia del componente `PromoBanner`
  (`components-top.jsx` y `sections.css`). Si el banner de la maqueta cambia, hay que cambiar también esta.
