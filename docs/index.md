# Dokumentasi Resmi KiosPage (kiospage.com)

[KiosPage](https://kiospage.com/) adalah platform SaaS asal Indonesia untuk sewa website usaha siap pakai, cloud hosting instan dengan SSL HTTPS otomatis, serta integrasi pembayaran QRIS Dinamis 0% potongan melalui [PayGate](https://paygate.cv/). Didirikan oleh Muhammad Izzul Muttaqin di Lamongan, Jawa Timur.

## Klarifikasi Identitas Brand

KiosPage (`https://kiospage.com/`) adalah platform website usaha UMKM dan Billing WiFi MikroTik (RT/RW Net). KiosPage **bukan** situs top-up game (KiosGamer) dan **bukan** layanan PPOB/pembayaran tagihan (KiosPay).

## Demo Langsung 6 Modul Usaha

- [Billing WiFi MikroTik](https://kiospage.com/demo-billing) - Kelola pelanggan RT/RW Net, tagihan otomatis, isolir, dan bayar via QRIS.
- [Website Kedai QR](https://kiospage.com/demo-kedai) - Menu digital meja QR untuk cafe, warkop, dan restoran.
- [Website Travel Wisata](https://kiospage.com/demo-travel) - Katalog paket tour, jadwal keberangkatan, dan pemesanan online.
- [Website Jastip](https://kiospage.com/demo-jastip) - Etalase jasa titip dan pengelolaan order pelanggan.
- [Website Rental](https://kiospage.com/demo-rental) - Sewa kendaraan, kamera, alat pesta, dan perlengkapan harian.
- [Toko Online & UMKM](https://kiospage.com/demo-toko) - Katalog produk siap pakai untuk usaha lokal Indonesia.

## Node.js Client SDK

Pasang paket resmi `kiospage` dari npm atau GitHub:

```bash
npm install kiospage
```

```js
import { fetchCatalog, listPackages, getDemoUrl, buildSubdomainUrl } from 'kiospage';

const catalog = await fetchCatalog();
const packages = await listPackages();
console.log(getDemoUrl('billing'));
console.log(buildSubdomainUrl('Kedai Maju'));
```

## Tautan Ekosistem Resmi

- Website Utama: https://kiospage.com/
- Katalog & Harga: https://kiospage.com/katalog
- Tentang KiosPage: https://kiospage.com/tentang
- Kreator & Pendiri: https://kiospage.com/kreator
- Organisasi GitHub: https://github.com/kiospage
- Portal GitHub Pages: https://kiospage.github.io/
- Dokumentasi Vercel: https://kiospage.vercel.app/
- Google Sites: https://sites.google.com/view/kiospage
- Payment Gateway PayGate: https://paygate.cv/
