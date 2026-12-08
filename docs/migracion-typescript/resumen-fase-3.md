# Resumen para estudiar: fase 3

Léelo cuando el contexto esté en TypeScript, `messages.ts` exista y `npm run typecheck` pase. Si todavía no lo hiciste, lee antes las notas 08 y 09.

## Lo que hay que recordar

El contexto guarda el idioma y la función que lo cambia. Empieza en `null`. Un valor inventado ocultaría el caso “me olvidé del provider”.

`useLanguage` lee ese contexto. Si es `null`, lanza un error. Los `.jsx` actuales no lo usan todavía. Siguen con `useContext`, y `LanguageContext` tiene que seguir exportado.

`children` es `ReactNode`: lo que el provider envuelve, en esta app `<App />`.

`Language` es `"en"` o `"es"`. Sale de `keyof typeof dictionaries` en `src/translations/messages.ts`, no de una unión escrita a mano.

`localStorage.getItem` devuelve un texto cualquiera. Solo se acepta si es exactamente `"en"` o `"es"`. Si no, el idioma es `"en"`.

`resolveJsonModule` hace que importar un JSON traiga sus claves. `satisfies typeof enJson.en` comprueba que el español tenga esas claves. El aviso sale en `messages.ts`, en esa línea. No sale dentro de `es.json`.

Al renombrar el provider, `src/main.jsx` tiene que importar `LanguageProvider.tsx`.

## Qué no entra en esta fase

Los componentes que leen el idioma siguen en `.jsx` al cerrar esta fase. Esos son la fase 4. El botón de tema claro u oscuro va después. No se cambia la envoltura `"en"` / `"es"` de los JSON.

## La comprobación

```bash
npm run typecheck
npm run dev
```

En verde: no hay errores, el botón de idioma sigue funcionando y, al recargar, se recuerda la elección. Si pruebas a borrar una clave de `es.json`, el error aparece en `messages.ts`. Después deshaces ese borrado.
