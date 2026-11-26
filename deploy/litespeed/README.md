# Deploying Hummingbird on LiteSpeed / OpenLiteSpeed

This project is pre-configured to run behind **LiteSpeed Web Server (LSWS)** or **OpenLiteSpeed (OLS)** in two modes:

---

## Mode 1: High-Speed Static Export (Recommended)

Because all 35+ routes (homepage, `/demo`, `/product/*`, `/platform/*`, `/solution/*`, `/industry/*`, `/resources/*`) are pre-rendered via `generateStaticParams()`, LiteSpeed can serve the entire site directly from disk with **LSCache**, **Brotli/Gzip**, and **HTTP/3 (QUIC)** without needing a Node.js process in production.

### Build Static Bundle
```bash
npm run build:litespeed
```
This outputs the static site—including `out/.htaccess` (with `.wasm` and `.lottie` MIME types, LSCache headers, and clean URL routing)—into `./out/`.

### Serve on LiteSpeed / OpenLiteSpeed
1. Copy `./out/*` (and `./out/.htaccess`) into your Virtual Host's document root (e.g. `/usr/local/lsws/Example/html/`).
2. Apply [vhconf.conf](./vhconf.conf) (enables `autoLoadHtaccess 1`, Gzip/Brotli, and immutable asset caching).
3. Reload LiteSpeed:
   ```bash
   sudo /usr/local/lsws/bin/lswsctrl restart
   ```

---

## Mode 2: Reverse Proxy to Next.js Server

If you want dynamic SSR via `next start`:
1. Build and run the Next.js production server:
   ```bash
   npm run build
   npx next start -p 3000 -H 127.0.0.1
   ```
2. In [vhconf.conf](./vhconf.conf), uncomment the `extprocessor nextjs_app` (`127.0.0.1:3000`) and `context` blocks so LiteSpeed terminates TLS/HTTP3 and serves `/_next/static/` & `/assets/` directly while proxying page requests to Node.js.

---

## Mode 3: Docker (`litespeedtech/openlitespeed`)

```bash
docker compose -f deploy/litespeed/docker-compose.yml up --build
```
The site will be served via OpenLiteSpeed at `http://localhost:8080`.
