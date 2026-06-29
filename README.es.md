# Editor de Formato de Publicaciones de LinkedIn

Una herramienta web gratuita y de código abierto para formatear tus publicaciones de LinkedIn con **Negrita**, *Cursiva*, <u>Subrayado</u>, ~~Tachado~~, listas con viñetas y listas numeradas con una vista previa en vivo estilo LinkedIn.



<p align="center">
  <img src="README-images/lighthome.png" alt="Step1">
</p>

<p align="center">
  <img src="README-images/darkhome.png" alt="Step1">
</p>


## Características

- **Formateo basado en Unicode** — Utiliza caracteres Unicode Mathematical Alphanumeric para crear texto en negrita, cursiva, negrita-cursiva, subrayado y tachado que se renderiza de forma nativa en LinkedIn
- **Vista previa en vivo** — Mira exactamente cómo se verá tu publicación en LinkedIn, con vista alternable de Escritorio y Móvil
- **Listas con viñetas y numeradas** — Formatea listas con un solo clic
- **Copiar al portapapeles** — Copia con un clic y feedback visual
- **Contador de caracteres en tiempo real**
- **Sin registro necesario** — 100% gratuito, funciona completamente en tu navegador
- **Sin dependencias externas** — Construido solo con Next.js, React y Tailwind CSS

## Cómo Funciona

LinkedIn no soporta formato HTML enriquecido en las publicaciones. Esta herramienta convierte el texto seleccionado en caracteres Unicode del bloque Mathematical Alphanumeric Symbols:

| Estilo | Rango Unicode | Ejemplo |
|--------|--------------|---------|
| **Negrita** | U+1D400–U+1D433, U+1D7CE–U+1D7D7 | `𝐍𝐞𝐠𝐫𝐢𝐭𝐚` |
| *Cursiva* | U+1D434–U+1D467 | `𝐶𝑢𝑟𝑠𝑖𝑣𝑎` |
| ***Negrita Cursiva*** | U+1D468–U+1D49B | `𝑵𝒆𝒈𝒓𝒊𝒕𝒂 𝑪𝒖𝒓𝒔𝒊𝒗𝒂` |
| <u>Subrayado</u> | U+0332 (línea baja combinatoria) | `S̲u̲b̲r̲a̲y̲a̲d̲o̲` |
| ~~Tachado~~ | U+0336 (trazo largo combinatorio) | `T̶a̶c̶h̶a̶d̶o̶` |

Simplemente escribe tu texto, selecciona la parte que deseas formatear y haz clic en el botón de estilo correspondiente. El texto formateado está disponible inmediatamente para copiar y pegar en LinkedIn.

## Stack Tecnológico

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**

## Primeros Pasos

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx               # Layout raíz con metadatos SEO
│   ├── page.tsx                 # Página principal (editor + preview + contenido SEO)
│   └── globals.css              # Configuración de Tailwind
├── components/
│   ├── TextEditor.tsx           # Editor de texto con integración de barra de herramientas
│   ├── FormatToolbar.tsx        # Botones de Negrita / Cursiva / Subrayado / etc.
│   ├── LinkedInPreview.tsx      # Panel de previsualización con selector de vista
│   ├── LinkedInPostCard.tsx     # Tarjeta simulada de publicación de LinkedIn
│   └── ViewToggle.tsx           # Selector de vista Escritorio / Móvil
└── lib/
    └── unicodeFormatter.ts      # Motor de conversión Unicode
```

---

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author / Autor

**Diego Ivan Perea Montealegre**

- GitHub: [@diegoperea20](https://github.com/diegoperea20)

---

Created by [Diego Ivan Perea Montealegre](https://github.com/diegoperea20)