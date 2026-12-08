# 12. El clic, la barra, la cabecera y `children`

Haz esta nota después de la 11.

El clic de esta fase no está en `LabLink` ni en `Navbar`. Está en el botón de idioma.

## El clic

Archivo: `src/portfolio/components/LanguageButton.jsx`. Al terminar se llama `LanguageButton.tsx`.

`src/App.jsx` lo usa así, y esa línea no se toca:

```jsx
<LanguageButton handleClick={handleLanguage} language={language} />
```

`App.jsx` sigue en `.jsx`. La función `handleLanguage` vive ahí. No la muevas.

El botón recibe dos cosas: el idioma que va a escribir dentro, y la función que corre al hacer clic.

```tsx
import type { MouseEventHandler } from "react";
import type { Language } from "../../translations/messages";

type LanguageButtonProps = {
  language: Language;
  handleClick: MouseEventHandler<HTMLButtonElement>;
};

export const LanguageButton = ({
  language,
  handleClick,
}: LanguageButtonProps) => {
```

`Language` sale de `src/translations/messages.ts`. Es `"en"` o `"es"`, el mismo tipo del contexto.

`MouseEventHandler<HTMLButtonElement>` es la función de un clic en un `<button>`. También se escribe `React.MouseEventHandler<HTMLButtonElement>`. En este proyecto el tipo se importa con `import type`, igual que `ReactNode` en el provider.

El botón sigue con `onClick={handleClick}`. React le pasa el evento del ratón. `handleLanguage`, en `App.jsx`, no usa ese evento. Una función que ignora el argumento cabe en este tipo.

`<HTMLButtonElement>` es el elemento del clic: un botón, no un enlace ni un div.

## La barra

Archivo: `src/portfolio/components/Navbar.jsx`. Al terminar se llama `Navbar.tsx`.

`src/App.jsx` importa `Navbar` sin extensión. Esa línea no se toca.

Este componente no recibe props. El idioma lo lee del contexto. Ahora que el archivo es `.tsx`, usa el hook de la fase 3:

```tsx
import { useLanguage } from "../context/LanguageContext";
import { dictionaries } from "../../translations/messages";

export const Navbar = () => {
  const { language } = useLanguage();
  const t = dictionaries[language].navbar;
```

`useLanguage` está en `src/portfolio/context/LanguageContext.ts`. Si no hay provider, lanza el error que ya escribiste.

Hoy el archivo hace `en[language] || es[language]`. En TypeScript el JSON de inglés solo tiene la clave `"en"`. Indexarlo con `"es"` es un error, aunque en el navegador el `||` saltara al otro archivo. `dictionaries` ya junta los dos. `dictionaries[language]` es el diccionario del idioma actual.

`newLang` se calcula y no se dibuja. Bórralo, y borra los imports de `en.json` y `es.json` si ya no se usan.

`NAV_ITEMS` guarda tres palabras exactas: `"aboutMe"`, `"skills"` y `"labs"`. Sin más, TypeScript las abre a “un texto” y `t[key]` deja de saber si esa clave existe. `as const` las deja como esas tres:

```tsx
const NAV_ITEMS = [
  { to: "/", key: "aboutMe" },
  { to: "/skills", key: "skills" },
  { to: "/labs", key: "labs" },
] as const;
```

`className` de `NavLink` puede ser un texto o una función. La función recibe un objeto. El archivo de tipos de React Router lo llama con tres booleanos: `isActive`, `isPending` e `isTransitioning`. Este archivo solo usa `isActive`. No anotes el parámetro: `NavLink` ya dice qué llega.

```tsx
className={({ isActive }) =>
  `relative px-2 py-1 ...`
}
```

El texto de las clases se queda.

## La cabecera

Archivo: `src/portfolio/components/Header.jsx`. Al terminar se llama `Header.tsx`.

`src/App.jsx` importa `Header` sin extensión. Esa línea no se toca.

`Header` no recibe props. Dibuja otro componente importándolo:

```tsx
import { ProfilePicture } from "./ProfilePicture";

export const Header = () => {
  return (
    <header className="flex justify-center">
      <ProfilePicture />
    </header>
  );
};
```

Eso es composición: un componente escrito dentro de otro. `ProfilePicture` no llega como prop. El que sí llega como prop es el `icon` de `LabLink`, en la nota 10.

Hoy `Header` lee `language` y arma `newLang`, y no usa ninguno de los dos en el JSX. Al pasar a `.tsx`, borra esa lectura y los imports que solo servían para ella: `useContext`, `LanguageContext`, `en.json` y `es.json`. La cabecera se ve igual.

## `children` del fondo

Archivo: `src/portfolio/components/background/BackgroundGalaxy.jsx`. Al terminar se llama `BackgroundGalaxy.tsx`.

`src/App.jsx` lo importa sin extensión y pone dentro el layout. Esa llamada no se toca.

`children` es lo que escribes entre la etiqueta de apertura y la de cierre. El tipo es el mismo que en `LanguageProvider`: `ReactNode`.

```tsx
import type { ReactNode } from "react";

type BackgroundGalaxyProps = {
  children: ReactNode;
};

export const BackgroundGalaxy = ({ children }: BackgroundGalaxyProps) => {
```

El JSX del fondo se queda. `{children}` sigue dentro del `<main>`.

## Qué no entra

Archivo: `src/portfolio/components/DesignCredit.jsx`. No lo renombres. Ningún archivo lo monta. Además, `className={app.footer}` usa `app`, y el import de ese módulo está comentado. En `.tsx` el typecheck se detiene en `app`, antes de llegar a las props.

Archivo: `src/portfolio/components/DarkMode.jsx`. Tampoco. El tema claro u oscuro es la fase siguiente. El clic de esta fase es `LanguageButton`.

Las páginas (`AboutPage`, `SkillsPage`, `LabsPage`) y `App.jsx` siguen en `.jsx`.

## Cómo saber que está listo

```bash
npm run typecheck
npm run dev
```

El typecheck acaba sin errores. El botón de idioma cambia entre en y es, y al recargar se recuerda. La barra marca la ruta activa. La cabecera sigue mostrando la foto. El fondo sigue envolviendo la página.

## En simple

`LanguageButton.tsx` recibe `language` y un `MouseEventHandler` para el clic del botón. `Navbar.tsx` no tiene props: lee el idioma con `useLanguage` y los textos con `dictionaries[language]`. `Header.tsx` no tiene props: dibuja `ProfilePicture` porque lo importa. `BackgroundGalaxy.tsx` recibe `children`, que es `ReactNode`.
