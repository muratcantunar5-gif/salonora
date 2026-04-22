# Salonora — Online Kuaför Randevu Platformu

Production-ready Turkish hair salon appointment marketplace built with Next.js 14 App Router.

---

## Quick Start

```bash
npm install
cp .env.example .env.local   # add your DATABASE_URL
npm run dev                  # → http://localhost:3000
```

---

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@salonora.com | Admin123! |
| Salon Owner | salon@salonora.com | Salon123! |
| Customer | musteri@salonora.com | Musteri123! |

---

## Page Map

| URL | Page |
|-----|------|
| `/` | Home — hero, search, featured salons |
| `/salonlar` | Salon listing with filters |
| `/salon/[slug]` | Salon detail — services, staff, reviews |
| `/salon/[slug]/randevu` | 5-step booking flow |
| `/giris` | Login |
| `/kayit` | Register |
| `/hesabim` | Customer dashboard |
| `/hesabim/randevularim` | My appointments |
| `/hesabim/favoriler` | Favourites |
| `/hesabim/ayarlar` | Account settings |
| `/panel` | Salon owner dashboard |
| `/panel/randevular` | Appointment management |
| `/panel/hizmetler` | Services CRUD |
| `/panel/personel` | Staff management |
| `/panel/calisma-saatleri` | Working hours |
| `/panel/yorumlar` | Review responses |
| `/panel/profil` | Salon profile & SEO |
| `/admin` | Admin overview |
| `/admin/salonlar` | Salon management |
| `/admin/kullanicilar` | User management |
| `/admin/randevular` | All appointments |
| `/admin/yorumlar` | Review moderation |
| `/hakkimizda` | About |
| `/iletisim` | Contact |
| `/gizlilik-politikasi` | Privacy policy |
| `/kvkk` | KVKK |
| `/kullanim-kosullari` | Terms |

---

## Rebranding

Edit `config/app.ts` — change name, logo, colors, contact, social links, locale.

---

## Tech Stack

- **Next.js 14** App Router + TypeScript
- **Tailwind CSS v4**
- **Prisma ORM** — full 18-table PostgreSQL schema in `prisma/schema.prisma`
- **NextAuth.js** — JWT auth with role-based access
- **Lucide React** icons
- **Zod** validation

---

## Business Model

1. Offline agreements with salons
2. Admin adds salon to platform
3. Customers browse and book online
4. Salon owner manages via dashboard
5. Admin controls publishing and verification

## Booking Rules

- Slot interval: 15 minutes
- Guest booking supported (no account required)
- Respects working hours, staff availability, prep/cleanup buffers
- Statuses: PENDING → CONFIRMED → COMPLETED / CANCELLED / NO_SHOW

---

## Production Checklist

- [ ] Set real `DATABASE_URL` and run `npx prisma migrate deploy`
- [ ] Generate strong `NEXTAUTH_SECRET`
- [ ] Replace Unsplash placeholder images with CDN
- [ ] Configure SMS / email gateway for notifications
- [ ] Integrate payment (Iyzico / PayTR — placeholder ready)
