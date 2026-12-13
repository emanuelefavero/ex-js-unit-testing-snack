# JS Unit Testing Snack

Esercizi di unit testing in JavaScript con Jest, dal mio corso web dev (specializzazione Frontend).

## Avvio

Con Node.js e npm installati, dalla cartella del progetto:

```bash
npm i
npm test
```

Usa `npm run test:watch` per rieseguire i test a ogni modifica. `npm run dev` avvia `main.js` in modalità watch.

I test si trovano in [main.test.js](main.test.js) e le funzioni in [main.js](main.js).

## Snacks

### Snack 1

Creare un test che verifichi la seguente descrizione:

> La funzione `getInitials` restituisce le iniziali di un nome completo.

### Snack 2

Creare un test che verifichi la seguente descrizione:

> La funzione `createSlug` restituisce una stringa in lowercase.

### Snack 3

Creare un test che verifichi la seguente descrizione:

> La funzione `average` calcola la media aritmetica di un array di numeri.

### Snack 4

Creare un test che verifichi la seguente descrizione:

> La funzione `createSlug` sostituisce gli spazi con `-`.

Esempio:

`createSlug("Questo è un test")` → `"questo-e-un-test"`

### Snack 5

Creare un test che verifichi la seguente descrizione:

> La funzione `isPalindrome` verifica se una stringa è un palindromo.

Nota: una stringa palindroma è una sequenza di caratteri che si legge uguale sia da sinistra a destra che da destra a sinistra.

### Snack 6

Creare un test che verifichi la seguente descrizione:

> La funzione `createSlug` lancia un errore se il titolo è vuoto o non valido.

### Snack 7

Crea un array di oggetti `posts`, in cui ogni oggetto ha le proprietà `id`, `title` e `slug`.

Creare un test che verifichi la seguente descrizione:

> La funzione `findPostById` restituisce il post corretto dato l’array di post e l’id.

Creare uno o più test aggiuntivi per verificare che ogni post abbia le proprietà `id`, `title` e `slug` e che venga passato un `id` numerico.

### Challenge - Organizzazione dei test con `describe()`

Organizza i test in `describe()` raggruppandoli per argomento.

### Snack 8 (Bonus)

Creare due test che verifichino le seguenti descrizioni:

> Dopo aver aggiunto un post con la funzione `addPost`, l'array `posts` deve contenere un elemento in più.
>
> Dopo aver rimosso un post con la funzione `removePost`, l'array `posts` deve contenere un elemento in meno.

Nota: si consiglia di resettare l'array di post dopo ogni test. Ti ricordi come si fa?

### Snack 9 (Bonus)

Creare un test che verifichi la seguente descrizione:

> Se si tenta di aggiungere un post con un `id` o uno `slug` già esistente, la funzione `addPost` deve lanciare un errore.

Nota: gli errori devono essere chiari e distinti, ad esempio “Slug già esistente” e “Id già esistente”.

### Snack 10 (Bonus) - Incrementare lo slug se esiste già

Creare un test che verifichi la seguente descrizione:

> Se viene passato un array di post come secondo argomento, la funzione `createSlug` incrementa di 1 se lo slug esiste già.

&nbsp;

---

&nbsp;

[**Go To Top &nbsp; ⬆️**](#js-unit-testing-snack)
