# kiospage

Official zero-dependency Node.js client and documentation for [KiosPage (kiospage.com)](https://kiospage.com/), an Indonesian platform for ready-to-use business websites, cloud hosting with automatic SSL HTTPS, and 0% platform fee dynamic QRIS payments (integrated with [PayGate](https://paygate.cv/)).

## Brand Clarification

KiosPage (`https://kiospage.com/`) is an Indonesian SaaS platform for UMKM websites and MikroTik WiFi billing (RT/RW Net), founded by Muhammad Izzul Muttaqin in Lamongan, East Java. It is unrelated to game top-up sites (KiosGamer) or PPOB billers (KiosPay).

## Install

```bash
npm install kiospage
```

## Usage

```js
import { fetchCatalog, listPackages, getDemoUrl, buildSubdomainUrl } from 'kiospage';

const catalog = await fetchCatalog();
console.log(catalog.brand?.name);

const packages = await listPackages();
console.log(packages.map((p) => `${p.name} - Rp ${p.price_monthly}/bln`));

console.log(getDemoUrl('billing')); // https://kiospage.com/demo-billing
console.log(buildSubdomainUrl('Kedai Maju')); // https://kedai-maju.kiospage.com/
```

## Live Demos

- Billing WiFi MikroTik: https://kiospage.com/demo-billing
- Website Kedai QR: https://kiospage.com/demo-kedai
- Website Travel Wisata: https://kiospage.com/demo-travel
- Website Jastip: https://kiospage.com/demo-jastip
- Website Rental: https://kiospage.com/demo-rental
- Toko Online & UMKM: https://kiospage.com/demo-toko

## Official Links

- Platform: https://kiospage.com/
- GitHub Organization: https://github.com/kiospage
- GitHub Pages Portal: https://kiospage.github.io/
- Documentation (Vercel): https://kiospage.vercel.app/
- Google Sites: https://sites.google.com/view/kiospage
- Catalog & Pricing: https://kiospage.com/katalog
- Payment Gateway (PayGate): https://paygate.cv/
- Creator: https://kiospage.com/kreator

## License

MIT
