# 11. Quien usa `LabLink`

Haz esta nota después de la 10. `LabLink` ya es `.tsx`.

## `SocialMedia` no recibe props

Archivo: `src/portfolio/components/SocialMedia.jsx`. Al terminar se llama `SocialMedia.tsx`.

`src/App.jsx` lo importa así:

```js
import { SocialMedia } from "./portfolio/components/SocialMedia";
```

No lleva extensión. Esa línea de `App.jsx` no se toca.

El componente no declara parámetros. Nadie le pasa props. Se queda así:

```tsx
export const SocialMedia = () => {
```

Por dentro reparte `socialLinks`. Cada objeto de `src/data/socialLinks.ts` tiene `id`, `url`, `icon` y los tres colores. El archivo lo escribe así:

```tsx
<LabLink key={item.id} {...item} />
```

`key` es de React, para la lista. No es una prop de `LabLink`.

`{...item}` copia el objeto entero. `id` viaja también. `LabLink` no lo dibuja y no hace falta añadirlo a `LabLinkProps`. TypeScript acepta esa copia. Los campos que `LabLink` sí usa (`url`, `icon`, los colores) ya están en el objeto.

## `LabCard`: tres textos

Archivo: `src/portfolio/components/LabCard.jsx`. Al terminar se llama `LabCard.tsx`.

`src/portfolio/pages/LabsPage.jsx` lo importa sin extensión:

```js
import { LabCard } from "../components/LabCard";
```

Esa línea no se toca. `LabsPage.jsx` sigue en `.jsx`.

Cada tarjeta recibe tres textos. Los tres llegan siempre. `LabsPage` los saca del JSON: `title`, `description` y `url`.

```tsx
type LabCardProps = {
  title: string;
  description: string;
  url: string;
};

export const LabCard = ({ title, description, url }: LabCardProps) => {
```

El cuerpo se queda. `LabLink` recibe `url`, `name={title}` y `className`. No recibe icono. Por eso en la nota 10 `icon` es opcional.

## Cómo saber que está listo

```bash
npm run typecheck
npm run dev
```

El typecheck acaba sin errores. En la página, las redes siguen abriendo y las tarjetas de labs siguen mostrando título, texto y enlace.

## En simple

`SocialMedia.tsx` no tiene props: lee la lista y se la pasa a `LabLink`. `LabCard.tsx` tiene tres textos obligatorios. `LabsPage.jsx` y `App.jsx` no cambian de extensión en esta nota.
