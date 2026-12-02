# Página Personal — Kevin Yahir Cortez Morales

Sitio web estático de presentación profesional diseñado para **GitHub Pages**, con estética institucional, minimalista y natural sobre fondo blanco (tonos negro/gris, azul y verde), completamente independiente de carpetas externas de referencia.

## Estructura del proyecto

```text
yahircortez/
├── index.html          # Estructura principal con comentarios guía en cada sección
├── README.md           # Esta guía de personalización
├── imagenes/           # Carpeta para tus fotografías e imágenes (.jpg)
│   ├── foto-perfil.jpg
│   ├── constancia-academica.jpg
│   ├── distincion-nota-laudatoria.jpg
│   ├── distincion-certificado.jpg
│   └── LEEME.txt
├── documentos/         # Carpeta para tus archivos adjuntos (.pdf y .docx)
│   └── LEEME.txt
└── assets/
    ├── css/
    │   └── styles.css  # Estilos institucionales y responsivos
    └── js/
        └── main.js     # Filtros, navegación paginada (◁ / ▷), modales y FormSubmit
```

## Secciones del sitio

1. **Portada minimalista:** nombre, carrera, universidad, breve presentación y accesos rápidos.
2. **Sobre mí:** fotografía personal (`.jpg`), constancia de avance crediticio (`.jpg` con visor ampliable justo debajo de la foto), información personal, mención de formación educativa (Universidad Veracruzana · LTIO) y habilidades.
3. **Experiencia:** filtros **Todas**, **Prácticas**, **Internacional** y **Proyectos** con documentos `.pdf` / `.docx`. Muestra **2 tarjetas por página** con flechas `◁ / ▷` (se ocultan automáticamente cuando una categoría tiene 2 o menos elementos).
4. **Distinciones:** filtros independientes **Todas**, **Notas laudatorias**, **Certificados** y **Constancias** (compatible con `.jpg` y `.pdf`). Muestra **3 tarjetas en una sola fila** con flechas `◁ / ▷` a partir de la 4.ª tarjeta.
5. **Contacto y pie de página:** medios directos, formulario vía FormSubmit hacia Gmail y pie de página con redes enlistadas verticalmente.

## Guía rápida de personalización

En `index.html` y `assets/js/main.js` cada punto editable está señalizado con comentarios como `[PERSONALIZAR - ...]`, `[IMAGEN - ...]`, `[DOCUMENTO - ...]` y `[HIPERVÍNCULO - ...]`.

### 1. Reemplazar imágenes (carpeta `imagenes/`)
Puedes sustituir directamente los archivos de ejemplo manteniendo el mismo nombre (o cambiar el nombre y actualizar su ruta `src="imagenes/..."` en `index.html`):
- `imagenes/foto-perfil.jpg` → Tu fotografía personal en **Sobre mí**.
- `imagenes/constancia-academica.jpg` → Constancia de avance crediticio / trámite de título debajo de tu fotografía en **Sobre mí**.
- `imagenes/distincion-nota-laudatoria.jpg` y `imagenes/distincion-certificado.jpg` → Reconocimientos en **Distinciones**.

### 2. Adjuntar documentos `.pdf` y `.docx` (carpeta `documentos/`)
Guarda tus archivos dentro de `documentos/` (procura usar nombres sin espacios ni acentos) y verifica su nombre en `index.html` y en el bloque `DETALLES_EXPERIENCIA` de `assets/js/main.js`:
- **Portada (opcional):** `documentos/cv-kevin-cortez.pdf`
- **Experiencia (`Prácticas`, `Internacional`, `Proyectos`):** enlaces `href="documentos/tu-archivo.pdf"` o `href="documentos/tu-archivo.docx"`
- **Distinciones (`laudatoria`, `certificado`, `constancia`):** puedes añadir más tarjetas `<article class="distinction-card" data-distinction-type="...">` con `.jpg` o `.pdf`; la paginación se ajusta de forma automática.

### 3. Actualizar enlaces de redes y contacto
Busca los comentarios `[HIPERVÍNCULO - ...]` y `[PIE DE PÁGINA - ...]` en `index.html` (aparecen en la sección **Contacto** y en la lista vertical del **pie de página**):
- **GitHub:** ya apunta a `https://github.com/YahirCzMs26`.
- **LinkedIn:** reemplaza `https://www.linkedin.com/in/tu-usuario` y el texto visible.
- **WhatsApp:** reemplaza `522280000000` en `https://wa.me/522280000000?...` por tu número con código de país (sin signos ni espacios) y actualiza el número visible.
- **Gmail directo:** reemplaza `tu-correo@gmail.com` dentro de `https://mail.google.com/mail/?view=cm&fs=1&to=tu-correo@gmail.com` y en el texto visible. Al dar clic se abrirá Gmail directamente con tu dirección en el campo de destinatario.

### 4. Activar el formulario de correo en GitHub Pages (FormSubmit → Gmail)
1. En `index.html`, localiza `<form id="contact-form" action="https://formsubmit.co/tu-correo@gmail.com" method="POST">` y sustituye `tu-correo@gmail.com` por tu correo real de Gmail.
2. Haz el mismo cambio en `CONFIG_CONTACTO.correoGmail` al inicio de `assets/js/main.js`.
3. Sube los cambios a tu repositorio y abre tu página publicada en GitHub Pages.
4. Envíate un primer mensaje de prueba desde el formulario.
5. Abre tu cuenta de **Gmail** (revisa también la carpeta de *Spam*) y haz clic en el botón de confirmación que te enviará **FormSubmit**. Este paso se hace una sola vez; a partir de ahí todos los mensajes llegarán directo a tu bandeja.
