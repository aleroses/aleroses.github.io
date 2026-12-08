# Revisión de la fase 3

Léela antes de pasar a la fase 4. El código lo corriges tú. `npm run typecheck` tiene que volver a quedar sin errores.

## El archivo del contexto

Archivo: `src/portfolio/context/LanguageContext.ts`.

“Escribe esto en el archivo del contexto” iba a este archivo, no al provider. El `type Language = "en" | "es"` era solo mientras no existiera la nota 09.

Importar `Language` desde `src/translations/messages.ts` está bien. El comentario `// type Language = "en" | "es"` que quedó al lado sobra. Son dos definiciones del mismo nombre, aunque una esté comentada. Bórrala. No dejes las dos.

## Lo que hay guardado en el navegador

Archivo: `src/portfolio/context/LanguageProvider.tsx`.

Esta sección de la nota 08 es este archivo. Aquí está `localStorage.getItem("language")`.

En la línea 5 vuelves a escribir `type Language = "en" | "es"`. Ese nombre ya sale de `messages.ts`. Impórtalo desde ahí, igual que en `LanguageContext.ts`, y borra esta segunda definición.

Más abajo, `if (saved) return saved as Language` acepta cualquier texto que no esté vacío. `"fr"` entra. `as` le dice a TypeScript que no mire.

La nota 08, en este mismo archivo, pide otra condición: `saved === "en" || saved === "es"`. El fragmento está en [08-contexto-idioma.md](08-contexto-idioma.md), en “Lo que hay guardado en el navegador”. No lo copies de memoria desde otro archivo.

Si en el navegador alguien guardó `"fr"`, ¿qué devuelve tu `if (saved)` de ahora, y qué debería devolver el filtro de la nota 08?

## El error de la línea 6

Archivo: `src/translations/messages.ts`, línea `es: esJson.es satisfies typeof enJson.en`.

Esa línea está escrita como pide la nota 09. El aviso no es un fallo de `satisfies`. La comparación encontró una clave con otra forma.

El mensaje nombra `["content"]["skillsContent"]["closure"]`. En `src/translations/es.json` esa clave es una lista de dos textos (`string[]`). En `src/translations/en.json` es un texto (`string`). `string[]` no cabe donde se espera `string`.

Quien lo pinta es `src/portfolio/pages/SkillsPage.jsx`, en un solo `<p>{closure}</p>`. La forma que vale es la del inglés: un texto.

En `es.json`, junta las dos frases que ya están en esa lista. Quedan un solo string, con un espacio entre el punto de la primera y “No solo” de la segunda. No cambies el inglés. No cambies `SkillsPage.jsx`.

¿Por qué el error sale en `messages.ts` y no dentro de `es.json`?

## Cuándo sigue la fase 4

Las notas 10, 11 y 12 ya están escritas. Se leen cuando `npm run typecheck` termine sin errores y el botón de idioma siga funcionando. Hasta entonces la fase actual es esta.

```bash
npm run typecheck
npm run dev
```
