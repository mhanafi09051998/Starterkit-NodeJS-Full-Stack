# Starterkit Node.js Full-Stack

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Auth](https://img.shields.io/badge/Auth-NextAuth%20JWT-0f172a)
![UI](https://img.shields.io/badge/UI-Tailwind%20%2B%20Lucide-334155)
![Deploy](https://img.shields.io/badge/Deploy-PM2%20Self--Host-16a34a)

Starterkit full-stack berbasis **Next.js App Router** untuk kebutuhan project production-ready awal: auth credentials tanpa database, protected route, API route, testing baseline, serta deployment self-host via PM2 + Nginx.

## Fitur Utama

- Next.js App Router + TypeScript
- Turbopack untuk development (`next dev --turbopack`)
- NextAuth Credentials + JWT session (tanpa DB)
- UI kit ringan (`Button`, `Card`, `Input`) + `lucide-react`
- Endpoint API siap pakai: `/api/health`, `/api/profile`
- Quality tooling: ESLint, Prettier, Husky, lint-staged
- Testing: Vitest (unit) + Playwright (basic integration)
- Baseline deployment self-host: PM2 + sample Nginx config

## Quickstart (3 Langkah)

1. Install dependency

```bash
npm install
```

2. Setup environment

```bash
cp .env.example .env
```

3. Jalankan aplikasi

```bash
npm run dev
```

Buka `http://localhost:3000`.

## Environment Variables

| Variable | Wajib | Deskripsi |
| --- | --- | --- |
| `AUTH_SECRET` | Ya | Secret minimal 32 karakter untuk NextAuth/JWT |
| `NEXTAUTH_URL` | Ya | URL aplikasi (contoh: `http://localhost:3000`) |
| `APP_USER_EMAIL` | Ya | Email akun default login credentials |
| `APP_USER_NAME` | Ya | Nama akun default |
| `APP_USER_ROLE` | Ya | Role akun default |
| `APP_USER_PASSWORD_HASH` | Ya | Hash bcrypt password akun default |

## Auth Flow

1. User login di `/login` dengan email + password.
2. NextAuth `CredentialsProvider` melakukan validasi input + verifikasi bcrypt hash.
3. Jika valid, session disimpan sebagai JWT.
4. Route `/dashboard`, `/profile`, dan `/api/profile` diproteksi middleware.

## Struktur Proyek

```txt
src/
  app/
    api/
      auth/[...nextauth]/route.ts
      health/route.ts
      profile/route.ts
    dashboard/page.tsx
    login/page.tsx
    profile/page.tsx
    page.tsx
  auth.ts
  middleware.ts
  components/
    auth/
    layout/
    ui/
  lib/
    auth/credentials.ts
    env.ts
  types/
    next-auth.d.ts
tests/
  unit/
  integration/
deploy/
  nginx/starterkit.conf
ecosystem.config.cjs
```

## Scripts NPM

- `npm run dev`: jalankan development server (Turbopack)
- `npm run build`: build production
- `npm run start`: run production server di port `3000`
- `npm run lint`: lint seluruh project
- `npm run typecheck`: validasi TypeScript
- `npm run format`: auto format
- `npm run format:check`: cek format
- `npm run test:unit`: unit test (Vitest)
- `npm run test:integration`: integration test (Playwright)
- `npm run test`: unit + integration

## Deploy Self-Host (PM2)

### 1) Build aplikasi

```bash
npm install
npm run build
```

### 2) Jalankan dengan PM2

```bash
pm2 start ecosystem.config.cjs
pm2 status
pm2 logs starterkit-fullstack
pm2 save
```

### 3) Reverse proxy Nginx

- Gunakan template: `deploy/nginx/starterkit.conf`
- Ubah `server_name` sesuai domain
- Aktifkan SSL (Let's Encrypt direkomendasikan)

## Testing & Quality Check

```bash
npm run lint
npm run typecheck
npm run test:unit
```

Jika ingin jalankan integration test:

```bash
npx playwright install --with-deps
npm run test:integration
```

## Troubleshooting

- Login selalu gagal: pastikan `APP_USER_PASSWORD_HASH` adalah hash bcrypt dari password yang dipakai.
- Redirect auth loop: periksa `NEXTAUTH_URL` sesuai domain/port aktual.
- Middleware unauthorized terus: cek `AUTH_SECRET` konsisten antar proses.
- Playwright gagal start: pastikan browser Playwright sudah di-install.

## Kontribusi

Pull request dan issue terbuka untuk perbaikan fitur, kualitas test, atau hardening security.

## License

MIT
