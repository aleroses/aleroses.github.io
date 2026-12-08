# 09. Que falte una clave en español

Los textos viven en `src/translations/en.json` y `src/translations/es.json`. El inglés empieza con la clave `"en"`. El español empieza con `"es"`. Por dentro están `header`, `navbar` y `content`.

No cambies esa envoltura. Los `.jsx` siguen haciendo `en[language]`. Si quitas la clave de fuera, la página deja de encontrar los textos.

TypeScript no subraya un hueco dentro del JSON por su cuenta. Hay que pedirle la comparación en un archivo `.ts`.

## Que un JSON tenga forma

En `tsconfig.json`, dentro de `compilerOptions`, añade:

```json
"resolveJsonModule": true
```

Sin eso, importar un `.json` desde un `.ts` no trae las claves. Con eso, TypeScript lee el archivo y arma un tipo con los textos que están escritos.

Vite ya importaba esos JSON en los `.jsx`. Esta opción es solo para el chequeo de tipos.

## El archivo que compara

Crea `src/translations/messages.ts`. No hace falta que nadie lo importe. `include` del `tsconfig` es `src`, así que `npm run typecheck` lo revisa igual.

```ts
import enJson from "./en.json";
import esJson from "./es.json";

export const dictionaries = {
  en: enJson.en,
  es: esJson.es satisfies typeof enJson.en,
};

export type Language = keyof typeof dictionaries;
```

Se lee así:

- `typeof enJson.en` es la forma del inglés: qué claves hay y si cada una es un texto, una lista o un objeto.
- `satisfies` dice “el español tiene que poder usarse con esa forma”. No cambia el valor. Solo lo comprueba.
- `keyof typeof dictionaries` son los nombres de las claves de ese objeto: `"en"` o `"es"`. Ese tipo es `Language`.

`enJson.en` es el interior del inglés, no el archivo entero. Comparar los archivos enteros fallaría por otro motivo: uno tiene la clave `"en"` y el otro `"es"`. La comparación que importa es la de dentro.

Si en la nota 08 escribiste `type Language = "en" | "es"` a mano, bórralo. Importa este:

```ts
import type { Language } from "../../translations/messages";
```

Esa ruta es desde `src/portfolio/context/`. `import type` porque `Language` no existe cuando la página corre.

## Dónde sale el error

No sale dentro de `es.json`. Sale en `messages.ts`, en la línea de `satisfies`. El mensaje nombra la clave que falta.

Para verlo una vez:

1. En `es.json`, borra una clave que sí exista en inglés. Por ejemplo `navbar.labs`.
2. Corre `npm run typecheck`.
3. Lee el error. Tiene que mencionar esa clave.
4. Deshaz el borrado. El typecheck tiene que volver a quedar en verde.

No dejes el JSON roto. La página usa esos textos.

Esta comparación avisa si al español le falta algo que el inglés tiene. Una clave que esté solo en español no avisa. Para esta fase basta esa dirección.

## En simple

`resolveJsonModule` deja que un JSON tenga tipo. `es.es satisfies typeof enJson.en` exige que el español tenga las claves del inglés. El error aparece en `messages.ts`, no en el JSON. `keyof typeof dictionaries` es `"en"` o `"es"`, y ese es el `Language` que usa el contexto.
