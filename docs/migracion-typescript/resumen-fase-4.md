# Resumen para estudiar: fase 4

Léelo cuando `LabLink`, `SocialMedia`, `LabCard`, `LanguageButton`, `Navbar`, `Header` y `BackgroundGalaxy` estén en `.tsx`, y `npm run typecheck` pase. Si todavía no lo hiciste, lee antes las notas 10, 11 y 12.

## Lo que hay que recordar

Las props son el objeto que le pasas a un componente. Se nombran con `type`. Un campo sin `?` tiene que llegar. Un campo con `?` puede no venir.

En `src/portfolio/components/LabLink.tsx`, `url` es obligatorio. `name`, `icon`, los tres colores y `className` son opcionales, porque `LabCard` no manda icono ni colores.

`icon` es un `IconType`: un componente recibido como prop. En la desestructuración se renombra a `Icon` para que React lo dibuje. Si no llegó, no se llama.

Las variables `--icon-base`, `--icon-hover` e `--icon-shadow` no caben solas en `style`. Van en un tipo que es `CSSProperties` y también esas tres claves.

`SocialMedia` no recibe props. Copia cada objeto de `socialLinks` dentro de `LabLink`. `id` viaja en esa copia y `LabLink` no lo declara.

`LabCard` recibe tres textos: `title`, `description` y `url`.

El clic está en `src/portfolio/components/LanguageButton.tsx`. `handleClick` es `MouseEventHandler<HTMLButtonElement>`. `App.jsx` sigue pasando `handleLanguage`, que no usa el evento. Eso cabe.

`Navbar` no recibe props. `useLanguage()` trae el idioma. `dictionaries[language]` trae los textos. `en[language]` no sirve: el JSON de inglés no tiene la clave `"es"`. `as const` en `NAV_ITEMS` deja las claves como `"aboutMe"`, `"skills"` y `"labs"`.

`className` de `NavLink` puede ser una función. Recibe `isActive`, `isPending` e `isTransitioning`, los tres booleanos. Este archivo solo lee `isActive`.

`Header` no recibe props. Dibuja `ProfilePicture` porque lo importa. Eso es composición. El `icon` de `LabLink` es el caso distinto: el componente llega por una prop.

`children` en `BackgroundGalaxy` es `ReactNode`, lo mismo que en el provider.

## Qué no entra en esta fase

`DesignCredit.jsx` no se migra. No está montado, y usa `app` con el import comentado.

`DarkMode.jsx` es el botón de tema. Va en la fase siguiente.

Las páginas y `App.jsx` siguen en `.jsx`.

## La comprobación

```bash
npm run typecheck
npm run dev
```

En verde: no hay errores, el idioma cambia y se recuerda, las redes y las tarjetas abren, la barra marca la ruta, y el fondo sigue envolviendo la página.
