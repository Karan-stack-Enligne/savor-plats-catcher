# Savor — Recipe finder

Find your next favourite dish. Savor lets you search recipes by dish name, browse meal categories, read ingredients and cooking instructions, and save favourites.

## Features

- Dish-name search, with search text kept in the URL.
- Browse chicken, vegetarian, pasta, seafood, and dessert recipes.
- Recipe details with ingredient measurements and cooking instructions.
- Favourites saved on this device with localStorage, without an account.
- Light, dark, and system appearance settings.
- Loading, error, retry, and empty states.
- Phone-friendly navigation and home-screen app metadata.

## Recipe data

Recipe information and photos come from [TheMealDB](https://www.themealdb.com/). The app uses the public search, category filter, and recipe lookup endpoints. Requests use `fetch` with async/await inside `useEffect` through `src/hooks/useFetch.ts`.

## Run locally

```sh
bun install
bun run dev
```

## Tests

```sh
bun run test --maxWorkers=2
```

The app uses React, Material UI, and TanStack Start. The existing generated service worker stays disabled in development and previews. Recipe favourites use a separate storage key from the original weather app, so existing weather data is not deleted.
