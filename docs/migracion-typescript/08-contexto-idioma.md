# 08. El contexto del idioma

Dos archivos:

- `src/portfolio/context/LanguageContext.jsx` pasa a `LanguageContext.ts`. No tiene etiquetas de React, así que no lleva `x`.
- `src/portfolio/context/LanguageProvider.jsx` pasa a `LanguageProvider.tsx`. Sí tiene etiquetas.

`src/main.jsx` pide el provider con la extensión escrita:

```js
import { LanguageProvider } from "./portfolio/context/LanguageProvider.jsx";
```

Al renombrar, esa línea tiene que decir `.tsx`. Si la dejas en `.jsx`, la página busca un archivo que ya no existe. Los demás archivos piden `LanguageContext` sin extensión. Esos no se tocan.

Los componentes que hoy hacen `useContext(LanguageContext)` siguen en `.jsx`. Esta fase no los migra. El hook nuevo queda escrito para cuando esos archivos pasen a `.tsx`.

## El idioma solo es dos palabras

Archivo: `src/portfolio/context/LanguageContext.ts`.

Igual que `"stroke"` o `"fill"`. Aquí las palabras son `"en"` y `"es"`.

Si todavía no hiciste la nota 09, escribe esto en `LanguageContext.ts`:

```ts
type Language = "en" | "es";
```

La nota 09 crea ese mismo nombre a partir de los JSON. Cuando exista, borras esta línea e importas el tipo. No dejes las dos.

## `null` como valor inicial

Hoy `createContext()` no dice qué hay dentro. En TypeScript hay que decirlo.

El contexto guarda el idioma y la función que lo cambia:

```ts
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);
```

`| null` se lee “o nada”. El `null` del final es el valor mientras nadie haya puesto un provider.

No pongas un idioma de mentira, por ejemplo `{ language: "en", setLanguage: () => {} }`. Eso haría que un componente fuera del provider creyera que todo está bien y cambiara un idioma que nadie guarda. Con `null`, la ausencia se nota.

Sigue exportando `LanguageContext`. Los `.jsx` actuales lo importan. Si lo dejas de exportar, la página se rompe.

`setLanguage` que te da `useState` cabe en `(language: Language) => void`. Esa función también acepta `"en"` o `"es"`, que es lo único que la pantalla le pasa.

## El hook que avisa si falta el provider

```ts
import { createContext, useContext } from "react";

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (value === null) {
    throw new Error("useLanguage tiene que usarse dentro de LanguageProvider");
  }
  return value;
}
```

`useContext` devuelve lo que haya en el contexto. Si nadie envolvió el árbol con el provider, eso es `null` y el `throw` corta ahí, con un mensaje que puedes leer en la consola del navegador.

Después del `if`, TypeScript ya sabe que `value` no es `null`. Por eso `return value` trae `language` y `setLanguage`.

Este hook todavía no lo llama ningún archivo. Los `.jsx` siguen con `useContext`. No los cambies en esta fase. El hook no estorba: está exportado para la fase en que esos componentes pasen a TypeScript.

## `children`

El provider dibuja lo que le pongas dentro. En `src/main.jsx` eso es `<App />`. El tipo de “lo que React puede dibujar” es `ReactNode`: un elemento, un texto, un número, `null`, o varios juntos.

En `LanguageProvider.tsx`:

```tsx
import type { ReactNode } from "react";

type LanguageProviderProps = {
  children: ReactNode;
};

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
```

`import type` porque `ReactNode` solo existe para TypeScript. En el JavaScript de la página no está.

## Lo que hay guardado en el navegador

Archivo: `src/portfolio/context/LanguageProvider.tsx`.

Esta parte sí hay que añadirla. Ese archivo hoy hace esto:

```js
localStorage.getItem("language") || "en"
```

`getItem` devuelve un texto cualquiera, o `null` si nadie guardó nada. El `|| "en"` quita el `null`, pero el resultado sigue siendo “un texto”, no “exactamente en o es”. Alguien pudo haber guardado `"fr"` a mano. `useState<Language>` no acepta un texto suelto.

Deja la función inicial que ya tienes, y filtra dentro:

```ts
const [language, setLanguage] = useState<Language>(() => {
  const saved = localStorage.getItem("language");
  if (saved === "en" || saved === "es") return saved;
  return "en";
});
```

`<Language>` es el mismo hueco que `<number>` en el reloj de los iconos: le dice a la caja qué guarda. Aquí guarda `"en"` o `"es"`.

El `useEffect` que vuelve a guardar el idioma se queda igual. `language` ya es uno de esos dos valores, y `setItem` pide un texto. `"en"` es un texto.

El `value` del provider sigue siendo `{ language, setLanguage }`.

## Cómo saber que está listo

```bash
npm run typecheck
npm run dev
```

El typecheck acaba sin errores. La página abre, el botón de idioma sigue cambiando entre en y es, y al recargar se recuerda la elección. `src/main.jsx` importa `LanguageProvider.tsx`.

## En simple

El contexto empieza en `null`. `useLanguage` lanza un error si no hay provider. `children` es `ReactNode`. El idioma solo es `"en"` o `"es"`, y lo que haya en `localStorage` solo se acepta si es una de esas dos palabras. En `main.jsx` cambias la extensión del import a `.tsx`. Los demás componentes no se tocan.
