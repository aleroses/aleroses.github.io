# 10. `LabLink`: props, opcionales, y un componente recibido

Archivo: `src/portfolio/components/LabLink.jsx`. Al terminar se llama `LabLink.tsx`.

Dos archivos lo piden sin extensión. No los toques en esta nota:

- `src/portfolio/components/SocialMedia.jsx` importa `./LabLink`.
- `src/portfolio/components/LabCard.jsx` importa `./LabLink`.

Vite encuentra el `.tsx`. La nota 11 es la que pasa esos dos a TypeScript.

## La forma de las props

Archivo: `src/portfolio/components/LabLink.tsx`.

Las props son el objeto que quien usa el componente le pasa. Se nombran con `type`, igual que un dato de la fase 1.

```tsx
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";

type LabLinkProps = {
  url: string;
  name?: string;
  icon?: IconType;
  baseColor?: string;
  hoverColor?: string;
  shadowColor?: string;
  className?: string;
};

export const LabLink = ({
  url,
  name,
  icon: Icon,
  baseColor,
  hoverColor,
  shadowColor,
  className = "",
}: LabLinkProps) => {
```

`url` no lleva `?`. Siempre llega. Es el `href`.

El `?` se lee “puede no venir”. `LabCard` llama a este componente con `url`, `name` y `className`, y no manda icono ni colores. Si esos campos fueran obligatorios, el typecheck se quejaría en `LabCard`, no aquí.

`className = ""` sigue en la desestructuración. Por fuera la prop puede faltar. Por dentro, si falta, vale `""`.

## El icono es un componente

Archivo: `src/portfolio/components/LabLink.tsx`.

`icon` no es un texto. Es un componente de `react-icons`, el mismo `IconType` de `src/data/skills.ts`. `import type` porque ese nombre no existe cuando la página corre.

En la desestructuración, `icon: Icon` le cambia el nombre. La prop se llama `icon`. Dentro de la función se llama `Icon`, con mayúscula, porque React solo dibuja un componente si el nombre empieza en mayúscula.

Hoy, si no hay `name`, el archivo dibuja `<Icon />` siempre. Con `icon?`, ese valor puede no estar. En esa rama dibújalo solo si llegó:

```tsx
) : Icon ? (
  <Icon
    className="h-6.5 w-6.5 text-(--icon-base) transition-all duration-300 group-hover:scale-110 group-hover:text-(--icon-hover) group-hover:drop-shadow-[0_0_12px_var(--icon-shadow)] md:h-7 md:w-7"
    size={22}
  />
) : null}
```

Las clases se quedan igual. Lo que cambia es la condición.

## Las variables de color en `style`

Archivo: `src/portfolio/components/LabLink.tsx`.

`--icon-base` no es una propiedad CSS que TypeScript conozca por nombre. Ponerla directo en `style={{}}` hace fallar el typecheck, aunque el navegador la entienda.

Declara un tipo que es el `style` de React y, además, esas tres variables:

```tsx
type IconVars = CSSProperties & {
  "--icon-base"?: string;
  "--icon-hover"?: string;
  "--icon-shadow"?: string;
};
```

El `&` se lee “y también”. `CSSProperties` es el `style` normal. Las tres claves con `--` son las que este enlace usa.

```tsx
const iconStyle: IconVars = {
  "--icon-base": baseColor,
  "--icon-hover": hoverColor,
  "--icon-shadow": shadowColor,
};
```

En el `<a>`, `style={iconStyle}`. El resto del enlace se queda como está.

## Cómo saber que está listo

```bash
npm run typecheck
```

El typecheck acaba sin errores. `SocialMedia.jsx` y `LabCard.jsx` siguen en `.jsx`. La página de labs y los iconos de redes se ven igual.

## En simple

En `LabLink.tsx`, `url` siempre llega. `name`, `icon`, los tres colores y `className` pueden no llegar. `icon` es un `IconType`: un componente que te pasan, no un texto. Las variables `--icon-*` van en un tipo aparte porque `style` no las trae de serie.
