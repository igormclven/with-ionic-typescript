# Despliegue de Ionic UI Lab

Ejemplo interactivo de **Next.js 16.5.3 + React 19.3.1 + Ionic 9.1.2 + TypeScript 7.1.2**. Todas las rutas son estáticas (SSG) y el proyecto usa `output: "standalone"`: no requiere base de datos, backend, secretos ni variables obligatorias.

La única variable es `NEXT_PUBLIC_SITE_URL` (canonical, sitemap, robots, Open Graph y JSON-LD). Si no se define, se usa `https://with-ionic-typescript.vercel.app` como placeholder hasta confirmar el dominio oficial.

> **Importante:** las páginas y metadatos son estáticos, así que `NEXT_PUBLIC_SITE_URL` se evalúa **en tiempo de build**. En Vercel debe existir antes de compilar; en Docker se pasa con `--build-arg`. Cambiarla solo en runtime no modifica el HTML ya generado.

## Variables de entorno

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.example
```

Es una variable pública (`NEXT_PUBLIC_*`), visible en el navegador. No hay otras variables ni secretos.

## Vercel

1. Importa el repositorio `igormclven/with-ionic-typescript` en Vercel.
2. Framework Preset: **Next.js** (se detecta automáticamente).
3. Build Command: `npm run build`; Output: automático de Next.js.
4. Añade `NEXT_PUBLIC_SITE_URL` en Production y Preview antes del build.
5. `vercel.json` y `next.config.ts` aplican cabeceras de seguridad; no hay redirecciones.

## Docker (standalone)

`Dockerfile` es multi-stage sobre `node:26-bookworm-slim`:

1. `deps`: `npm ci --no-audit --no-fund`.
2. `builder`: copia dependencias, ejecuta `npm run build` y recibe `NEXT_PUBLIC_SITE_URL` como `build-arg`.
3. `runner`: imagen mínima con usuario no root `nextjs`, `public/`, `.next/standalone` y `.next/static`; expone el puerto `3000` y arranca `node server.js`.

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://tu-dominio.example \
  -t ionic-ui-lab:latest .
docker run --rm -p 3000:3000 ionic-ui-lab:latest
```

### Probar el standalone localmente

```bash
npm run build
rm -rf .next/standalone/public .next/standalone/.next/static
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
PORT=3000 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

> `next start` funciona para pruebas locales pero Next muestra un aviso con `output: "standalone"`; en producción usa el servidor standalone (como el Dockerfile) o Vercel.

## Azure Container Apps

1. Construye y publica la imagen en Azure Container Registry (o el registro que uses), pasando el dominio como `build-arg`:

   ```bash
   docker build \
     --build-arg NEXT_PUBLIC_SITE_URL=https://tu-dominio.example \
     -t <registro>.azurecr.io/ionic-ui-lab:latest .
   docker push <registro>.azurecr.io/ionic-ui-lab:latest
   ```

2. Crea o actualiza la Container App con ingress externo, puerto de destino `3000` y la imagen anterior.
3. Configura probes HTTP en `/` (readiness/liveness esperando `200`).
4. No hay secretos que inyectar.

## Integración continua

`.github/workflows/ci.yml` se ejecuta en `push` a `main` y en pull requests:

- Instala Node según `.nvmrc` (`26.15.1`) y ejecuta `npm ci`.
- Ejecuta `npm run check` (formato Oxfmt, Oxlint, TypeScript, 45 pruebas Vitest y build).
- Instala Chromium con dependencias y ejecuta Playwright (`--project=chromium`).

En local, para validar los tres navegadores:

```bash
npm run check
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 npm run test:e2e
npm run audit
```

> El `playwright.config.ts` usa `http://127.0.0.1:3105` y el puerto `3105` para evitar conflictos con otros servidores locales. En esta máquina WebKit requiere `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` porque las librerías del bundle están instaladas fuera del repo.

## Comprobación posterior al despliegue

- `/`, `/componentes`, `/recetas`, `/laboratorio` y `/como-funciona` responden `200`.
- `/no-existe` responde `404` con la página de marca.
- `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/og-image.png`, `/favicon.ico`, `/icon.svg`, `/apple-icon.png` y `/icons/icon-192.png` responden `200`.
- El canonical, sitemap y Open Graph usan el dominio configurado en `NEXT_PUBLIC_SITE_URL`.
- Están presentes `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy`; `X-Powered-By` no aparece.
- La home móvil pesa ≤ 650 KB y no realiza peticiones externas.
- Las demos Ionic cargan con estilos (verifica que un `ion-button` tenga sombra y colores propios) y el cambio de tema persiste tras recargar.
