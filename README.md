# HR Canteen Backend — Panduan Setup Railway

## Step 1 — Buat Akaun & Project Railway

1. Pergi ke https://railway.app → Sign up guna GitHub account awak
2. Klik **New Project** → **Empty Project**

## Step 2 — Tambah MySQL Database

1. Dalam project tu, klik **+ New** → **Database** → **Add MySQL**
2. Railway auto-provision database MySQL — tunggu sekejap sampai siap

## Step 3 — Import Schema

1. Klik service **MySQL** yang baru dibuat → tab **Data**
2. Guna **Query** tab (atau connect guna MySQL client macam TablePlus/DBeaver dengan connection string dari tab **Connect**)
3. Copy kandungan `database/schema.sql` → run/execute

## Step 4 — Push Code Backend Ni Ke GitHub

Dalam VSCode, buka folder `hr-canteen-backend` ni:

```bash
git init
git add .
git commit -m "Initial backend setup"
```

Buat repo baru di GitHub (contoh nama `hr-canteen-backend`), lepas tu:

```bash
git remote add origin https://github.com/USERNAME/hr-canteen-backend.git
git branch -M main
git push -u origin main
```

## Step 5 — Deploy Backend Ke Railway

1. Balik ke Railway project → klik **+ New** → **GitHub Repo**
2. Pilih repo `hr-canteen-backend` yang awak push tadi
3. Railway auto-detect Node.js dan mula build

## Step 6 — Connect Database Ke Backend Service

1. Klik service **backend** (bukan MySQL) → tab **Variables**
2. Klik **+ New Variable** → **Add Reference** → pilih service MySQL → ini akan auto-tambah `MYSQLHOST`, `MYSQLUSER`, `MYSQLPASSWORD`, `MYSQLDATABASE`, `MYSQLPORT`
3. Tambah 1 variable manual lagi: `JWT_SECRET` = (apa-apa random string panjang, contoh guna https://randomkeygen.com)

## Step 7 — Generate Public URL

1. Dalam service backend → tab **Settings** → bahagian **Networking**
2. Klik **Generate Domain** → Railway bagi URL macam `hr-canteen-backend-production.up.railway.app`
3. **Copy URL ni** — akan diperlukan untuk setup frontend (Bahagian seterusnya)

## Step 8 — Test

Buka URL Railway tu di browser → sepatutnya keluar JSON:
```json
{"ok":true,"service":"hr-canteen-backend"}
```

Test endpoint search pula: `https://[url-railway-awak]/api/employees/search?q=ahmad`
