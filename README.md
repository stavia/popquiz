# PopQuiz

Aplicación web estática (HTML, CSS y JavaScript) para practicar vocabulario español-inglés.

- Modo auditivo para practicar sin leer
- Pronunciación automática en inglés
- Modo automático para repetición continua
- Niveles y listas según el tipo de contenido

## Versión pública

La aplicación está publicada en GitHub Pages: [https://stavia.github.io/popquiz/](https://stavia.github.io/popquiz/)

El código y los vocabularios están en el repositorio público [stavia/popquiz](https://github.com/stavia/popquiz).

## Probar en local

La app carga los `.tsv` con `fetch`, así que hay que servirla por HTTP (no abras `index.html` con `file://`).

En la raíz del repositorio (donde está `index.html`):

**PHP** (servidor integrado):

```bash
php -S localhost:8000
```

**Python 3**:

```bash
python3 -m http.server 8000
```

Abre [http://localhost:8000](http://localhost:8000). Para detener el servidor: `Ctrl+C`.

Si el puerto está ocupado, usa otro (por ejemplo `8080`).

## Formato del archivo TSV

Los vocabularios viven en `data/tsv/`. Cada línea es una ficha:

```
español	inglés
Hola	Hello
Adiós	Goodbye
```

- **Primera columna**: palabra o frase en español
- **Segunda columna**: traducción en inglés
- **Separador**: tabulación (TAB)

Las líneas sin tabulador se ignoran al cargar el quiz (revisa la consola del navegador si sospechas entradas perdidas).

Para añadir fichas, edita el TSV de la sección y añade una línea con ese formato.

| Sección en la app | Archivo |
| --- | --- |
| Principiante, Intermedio, Avanzado | `data/tsv/book/` |
| Linking words | `data/tsv/linking_words.tsv` |
| Conditionals | `data/tsv/conditionals.tsv` |
| Pronunciación | `data/tsv/pronunciation.tsv` |
| Vocabulario y frases cortas | `data/tsv/vocabulary.tsv` |
| Personalizado | `data/tsv/notebook.tsv` |
| Idioms | `data/tsv/idioms.tsv` |
| Small talks | `data/tsv/small_talks.tsv` |
| Financial Phrasal Verbs | `data/tsv/financial_phrasal_verbs.tsv` |

## Funcionalidades

En la pantalla del quiz puedes ajustar **Tiempo para responder**.

- **Mostrar Respuesta**: revela la traducción inmediatamente
- **Siguiente Palabra**: pasa a una palabra aleatoria diferente
- **Modo Automático**: cambia de palabra tras reproducir el audio
- **Modo Auditivo**: practica sin leer (la preferencia se guarda en el navegador)
- **Modo Repaso**: repasa listados de 25 palabras
- **Guardar palabras falladas**: guarda una palabra para repasarla más tarde
- **Vaciar Falladas**: vacía la lista de palabras falladas

En móviles compatibles, la app intenta mantener la pantalla activa con Wake Lock mientras usas el quiz.

## Licencia

Código abierto bajo la licencia MIT. El texto está en [LICENSE](LICENSE).
