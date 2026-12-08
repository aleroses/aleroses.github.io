# Qué estudiar en cada fase

Lee esta página para saber en qué fase estás. El detalle de “por qué” está en las notas. Lo que se repasa antes de seguir está en el resumen de esa fase.

## Fase 0 — preparación

Cerrada. Se estudia: [resumen-fase-0.md](resumen-fase-0.md).

El TypeScript de esta carpeta es el que vale, el typecheck y la página son dos revisiones distintas, y un archivo se migra cambiando la extensión.

## Fase 1 — los datos

Cerrada. Se estudia: [resumen-fase-1.md](resumen-fase-1.md).

`labLinks.ts`, `skills.ts` y `socialLinks.ts` tienen una forma con nombre y una lista que no se reordena. `"stroke"` o `"fill"` es un valor que solo puede ser una de dos palabras.

## Fase 2 — el reloj de los iconos

Cerrada. Se estudia: [resumen-fase-2.md](resumen-fase-2.md).

El hook recibe `readonly Skill[]` y guarda un `number`. El reloj se apaga cuando la sección deja de mostrarse.

## Fase 3 — el idioma

Es la fase actual. Lee [08-contexto-idioma.md](08-contexto-idioma.md), [09-claves-de-traduccion.md](09-claves-de-traduccion.md) y [revision-fase-3.md](revision-fase-3.md). Al terminar, estudia [resumen-fase-3.md](resumen-fase-3.md).

El contexto empieza en `null` y el idioma solo puede ser `"en"` o `"es"`. Un archivo compara el español con la forma del inglés. Si falta una clave, el aviso sale en ese archivo, no dentro del JSON.

## Fase 4 — los componentes, de la hoja a la raíz

Se lee cuando la fase 3 pase `npm run typecheck`. Las notas son [10-lab-link.md](10-lab-link.md), [11-social-media-y-lab-card.md](11-social-media-y-lab-card.md) y [12-clic-y-children.md](12-clic-y-children.md). Al terminar, estudia [resumen-fase-4.md](resumen-fase-4.md).

`LabLink` aprende props obligatorias, opcionales y un componente recibido como prop. `SocialMedia` no tiene props. `LabCard` recibe tres textos. El clic está en `LanguageButton`. `Navbar` lee el idioma. `Header` dibuja otro componente importándolo. `children` del fondo es `BackgroundGalaxy`.

## Más adelante

Estas fases todavía no se estudian. Cada una tendrá su nota y su resumen cuando llegue.

- El botón de tema, en `src/portfolio/components/DarkMode.jsx`. El estado solo puede ser `"light"` o `"dark"`.
- Las páginas (`AboutPage`, `SkillsPage`, `LabsPage`) y `App.jsx`. En `src/main.jsx` el import de `App` sigue llevando `.jsx`.
- `src/portfolio/components/DesignCredit.jsx` no entra en la fase 4. No está montado, y usa `app` con el import comentado.
