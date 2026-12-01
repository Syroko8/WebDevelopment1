# ATELIER 911 // Porsche 911 Serie G (1973–1989)

Misión M5 · Pixel Perfect — Web Development I.

## Cómo probarlo

Se debe instalar las dependencias y lanzar el servidor de desarrollo con `npm run dev`.

Una vez abierto en el navegador, se puede:
- Alternar entre el modo oscuro (`Obsidian Asphalt`) y el modo claro (`Fuchs Chalk`) desde el botón `LIGHT` / `DARK` de la barra superior.
- Explorar la **Sección 01 · Archivo** y la **Sección 03 · Anatomía**, haciendo clic en cualquiera de las fotografías para abrir el visor ampliado (*Lightbox*) y cerrarlo con `CERRAR X`, clic fuera del modal o la tecla `Escape`.
- Cambiar entre las tres generaciones de la **Sección 02 · Evolución** (`1973 · 911 2.7`, `1978 · 911 SC 3.0`, `1984 · Carrera 3.2`) para actualizar la fotografía, los datos técnicos y las barras de telemetría.

## Uso de IA

Se ha empleado gemini para hacer un desarrollar un mockup inicial de la web y establecer las paletas de colores.
Además de corregir errores puntuales en el estilado y disposición de los elementos en la web.

## Autopsia

1. Para la animación de entrada del Hero (`heroFocus` y `heroContent`), se decidió definir los `@keyframes` y registrarlos como utilidades (`--animate-hero-focus` y `--animate-hero-content`) directamente dentro del bloque `@theme` en `src/index.css`, combinándolos con clases `[animation-delay:...]` y soporte `@media (prefers-reduced-motion: reduce)`.
Se planteó controlar la secuencia escalonada mediante estado en React (`useState` + `useEffect` con `setTimeout`), pero esto habría provocado re-renderizados innecesarios en el montaje inicial, acoplado los tiempos visuales a JavaScript y desaprovechado la arquitectura CSS-first de Tailwind CSS v4.

2. Para el sistema de diseño y el cambio entre modo oscuro y claro, se optó por vincular los tokens semánticos de `@theme` (`--color-bg-primary`, `--color-bg-surface`, `--color-text-primary`, `--color-guards-red`, etc.) a variables CSS controladas por el atributo `data-theme` en `<html>` desde `App.tsx`.
Se planteó duplicar utilidades condicionales `dark:` en cada componente (`bg-zinc-50 dark:bg-zinc-950`), pero centralizar las paletas en variables CSS permite mantener las clases JSX limpias, garantizar el contraste en ambos temas desde un único punto y evitar inconsistencias entre secciones.

## Authors
[Nicolás Puebla](https://github.com/Syroko8)
