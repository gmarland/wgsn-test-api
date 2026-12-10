# Image API (Express)

Minimal backend service that serves images, written in TypeScript.

```bash
npm install
npm run dev
```

The API runs on http://localhost:4000.

| Route              | Description                |
| ------------------ | -------------------------- |
| `GET /images`      | List all images            |
| `GET /images/:id`  | Get a single image         |
| `GET /files/:name` | Get the image file itself  |

```bash
npm run typecheck   # tsc --noEmit
npm run build       # compile to dist/
npm start           # run the compiled build
```
