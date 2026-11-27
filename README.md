# Duniverse Colors · Proyecto de Rediseño Integral (UX/UI & Marca)

Este repositorio contiene la **propuesta conceptual, arquitectura de información, sistema de diseño visual y el prototipo interactivo de alta fidelidad** desarrollado para el rediseño integral de **Duniverse Colors** ([duniversecolors.com](https://duniversecolors.com/)).

---

## 🌟 Contenido del Proyecto

1. **Documento Estratégico Maestro:** Ubicado en los artefactos del proyecto con el desglose exhaustivo de Pautas de Marca, Sitemap, Wireframe Textual y Principios UX/UI.
2. **Prototipo Interactivo en Vivo:**
   * [`index.html`](index.html): Maquetación semántica estructurada, accesible y optimizada para SEO.
   * [`index.css`](index.css): Sistema de diseño completo en Vanilla CSS con la regla cromática **60-30-10**, fuentes Google (*Syne* y *Plus Jakarta Sans*) y componentes mobile-first.
   * [`app.js`](app.js): Lógica reactiva que incluye:
     * **Explorador Interactivo de Efectos:** Conmutación entre Ojo de Gato, Térmico, Fotosensible, Reflectivo, Fosforescente y Flakes.
     * **Simulador Magnético Hero:** Pasa el cursor o arrastra el imán interactivo para ver la alineación de partículas metálicas.
     * **Configurador Guiado Promo Kit (3 Pasos):** Selector dinámico de mínimo 6 esmaltes, cálculo de descuento automático ($10,000 COP) y adición opcional de Brillo Finalizador.
     * **Carrito Lateral Desplegable (Slide-Drawer):** Gestión de pedidos en tiempo real con contador y subtotal.
     * **Ruleta D'universe:** Generador aleatorio de recetas de manicura combinando bases, efectos y acabados.
     * **Canal B2B para Mayoristas & Spas:** Formulario express con validación inline.

---

## 🚀 Cómo Ejecutar el Prototipo Localmente

Puedes abrir directamente el archivo `index.html` en cualquier navegador web moderno, o iniciar un servidor local rápido mediante consola:

```bash
# Opción 1: Abrir directamente en Windows
start index.html

# Opción 2: Iniciar servidor local ligero
npx serve .
```

---

## 🎨 Sistema Cromático Estructurado (60-30-10)

* **60% Dominante (Lienzo & Superficie):** `#FFFFFF` (Blanco Puro) / `#FAF9FD` (Lavanda Nebulosa). Proporciona amplitud y descanso visual.
* **30% Secundario (Estructura & Tipografía):** `#4B207A` (Púrpura Profundo Duniverse) / `#16131D` (Obsidian Charcoal). Aporta solidez, contraste y elegancia cosmética.
* **10% Acento Táctico (Conversión & Interactividad):** `#D438FF` (Electric Orchid) para botones de compra y llamados a la acción principales, `#FFE043` (Starlight Gold) para insignias de ahorro y ratings de reseñas verificadas.
