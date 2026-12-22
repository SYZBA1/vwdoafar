# VWDO Far Monorepo

## Structure

- `apps/web`: independently runnable and buildable static website
- `packages/site-config`: shared site configuration
- `tools/site-scripts`: website generation and verification scripts

## Commands

Run the website:

```sh
npm run dev
```

Build the deployable static output:

```sh
npm run build
```

Verify local HTML, images, and links:

```sh
npm run verify:site
```

The default development port is `3000`. Set `PORT` to use another port.

The web build output is generated in `apps/web/dist/`.
