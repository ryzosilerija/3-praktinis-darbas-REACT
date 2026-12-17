# Praktinė užduotis Nr. 3 — naudotojų paieška

```bash
npm install
npm run dev
```

- `public/users.json` — 100 naudotojų (10 iš JSONPlaceholder + 90 išgalvotų), sugeneruota `node scripts/generate-users.mjs`.
- `App` — `useEffect` įkėlimas, `useMemo` filtravimas, `useCallback` `onSearchChange`.
- `SearchBar` — valdomas laukas + „Valyti paiešką“ (`onSearchChange('')`).
- `UserCard` — apgaubta `React.memo`, gauna originalų `user` objektą.
