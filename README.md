# NV-Code: Editores Modales para Termux Android

Página web informativa sobre Neovim, LazyVim y NvChad para desarrollo en Termux Android.

## Visita el Sitio

https://deartdev.github.io/nvim_lazyvim/

## Descripción

Landing page educativa que guía a usuarios de Termux Android en la elección y configuración de editores modales (Neovim y sus distribuciones). Incluye comparaciones, recomendaciones por tipo de desarrollo, guías de instalación y referencia de comandos.

## Estructura del Proyecto

```
nvim_lazyvim/
├── index.html      # Página principal
├── css/
│   └── style.css   # Estilos con tema terminal neon
└── js/
    └── main.js     # Interactividad (menú, comparador, copiar comandos)
```

## Características

- **Comparador visual**: Neovim vs LazyVim vs NvChad
- **Recomendaciones por perfil**: Principiante, Web, Backend, Mobile, Sistemas, Data Science
- **Guía de instalación en Termux**: Paso a paso
- **Referencia de comandos**: Navegación, edición, búsqueda, ventanas
- **Plugins recomendados**: Telescope, LSP, Treesitter, temas
- **Diseño responsive**: Funcional en móvil y escritorio

## Tecnologías

- HTML5 semántico
- CSS3 con variables y diseño responsive
- JavaScript vanilla (sin dependencias)

## Uso

Simplemente abre `index.html` en un navegador web.

```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .
```

## Licencia

MIT
