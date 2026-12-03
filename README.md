# TCU-572 — sitio web (Astro)

Mismo sitio, pero con **layout maestro**: el `<head>`, el navbar, el footer, el modal de
contraseña y los scripts viven en un solo lugar y las páginas solo traen su contenido.

## Estructura

```
src/
  layouts/Layout.astro        ← layout maestro (equivale a _Layout.cshtml; <slot/> = @RenderBody)
  components/
    Navbar.astro              ← menú (se edita aquí una vez)
    Footer.astro              ← pie de página + fecha de "última actualización"
    PasswordModal.astro       ← modal "Ingreso a documentos para estudiantes"
    CalendarWidget.astro      ← botón flotante 📅 (se activa con <Layout calendar>)
  pages/                      ← cada archivo .astro = una página (misma URL que antes)
    _plantilla-pagina.astro   ← copia esto para crear una página nueva
public/                       ← se publica tal cual: assets/ (css, js, img, vendor) y CNAME
_legacy/                      ← archivos viejos sin enlazar (no se publican)
```

Las URLs no cambian (`/about/tcu.html`, `/documents/documents.html`, …) porque
`astro.config.mjs` usa `build.format: 'file'`.

## Primer paso: copiar tus assets

Este zip NO trae las imágenes ni las librerías (pesan ~95 MB). Copia la carpeta `assets/`
de tu repositorio actual a `public/assets/`:

```bash
cp -r ../tcu572/assets public/assets
rm -f public/assets/js/carga_navbar.js     # ya no se usa
rm -rf public/assets/utilities             # el navbar ahora es un componente
cp ../tcu572/CNAME public/CNAME            # conserva el dominio tcu572.com
```

## Comandos

```bash
npm install        # una sola vez
npm run dev        # servidor local en http://localhost:4321
npm run build      # genera la carpeta dist/
```

## Publicar en GitHub Pages

1. Sube este proyecto al repositorio (rama `main`).
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada `git push` a `main` compila y publica solo (`.github/workflows/deploy.yml`).
   El dominio tcu572.com se mantiene porque `public/CNAME` viaja con el sitio.

## Ejemplos de uso del layout

```astro
---
import Layout from '../layouts/Layout.astro';
---
<Layout title="Mi página" calendar>   <!-- "calendar" es opcional -->
  <main id="main"> …contenido… </main>

  <Fragment slot="scripts">           <!-- opcional: JS solo de esta página -->
    <script is:inline src="/assets/js/mi-script.js"></script>
  </Fragment>
</Layout>
```

## Pendiente (seguridad)

La contraseña de "Estudiantes del TCU" sigue siendo **solo visual**: está en
`public/assets/js/main.js` y `/documents/documents.html` se abre escribiendo la URL.
Protegerlo de verdad requiere un servidor (ver siguiente paso: Supabase o Cloudflare).
