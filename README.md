<div align="center">
  <img src="public/favicon.svg" width="88" alt="KageDork logo" />
  <h1>KageDork</h1>
  <p><strong>Yetkili güvenlik araştırmaları için gizlilik odaklı Google Dork oluşturucu.</strong></p>
  <p><strong>A privacy-first Google Dork generator for authorized security research.</strong></p>

[Canlı Uygulama / Live App](https://basriakkaya.github.io/kagedork/) ·
[English UI](https://basriakkaya.github.io/kagedork/en/) ·
[Македонски UI](https://basriakkaya.github.io/kagedork/mk/)
</div>

![KageDork social preview](public/og/home.svg)

---

## Türkçe

KageDork; bug bounty, VDP ve kurum içi güvenlik çalışmalarında kullanılmak üzere geliştirilmiş, tamamen statik ve açık kaynaklı bir Google Dork oluşturucudur. Hedef sistemleri taramaz, arama sonuçlarını toplamaz ve girilen domaini KageDork sunucusuna göndermez.

Domain veya tam URL tarayıcıda normalize edilir. Kullanıcı her sorguyu bilinçli olarak tek tek çalıştırır ve sorgu yalnızca **Aramada Aç** düğmesine basıldığında seçilen üçüncü taraf arama motoruna gönderilir.

### Öne çıkan özellikler

- 19 kategoride 103 benzersiz ve tip güvenli dork
- PHP panel keşfi ve Execution After Redirect (EAR) adayları için ayrı kategoriler
- Public Suffix List tabanlı exact-host ve root-domain normalizasyonu
- Türkçe, İngilizce ve Makedonca statik ve indekslenebilir rotalar
- Google, Bing ve DuckDuckGo adaptörleri
- Kategori, risk seviyesi ve metin tabanlı filtreleme
- Cihazda saklanan favoriler, kullanım onayı ve son beş domain
- Responsive, klavye erişilebilir ve reduced-motion uyumlu arayüz
- Canonical, hreflang, sitemap, Open Graph ve JSON-LD desteği
- Analytics, reklam, tracker, backend veya harici font bulunmayan mimari

### Sistem nasıl çalışır?

```text
Domain / URL
    ↓
Tarayıcı içinde güvenli normalizasyon
    ↓
Exact host veya root domain seçimi
    ↓
Tip güvenli dork template'i
    ↓
Kullanıcının tekil ve bilinçli arama işlemi
    ↓
Seçilen üçüncü taraf arama motoru
```

Örneğin aşağıdaki giriş:

```text
https://sub.example.co.uk:8443/admin/login.php?redirect=/dashboard#top
```

şu değerlere ayrılır:

```text
Exact host: sub.example.co.uk
Root domain: example.co.uk
```

Scheme, port, path, query string ve fragment çalıştırılabilir dork sorgusuna eklenmez.

### Etik ve güvenli kullanım

KageDork yalnızca kendi sistemlerinizde, eğitim laboratuvarlarında, CTF ortamlarında veya açıkça kapsam içinde olduğu belirtilen bug bounty/VDP hedeflerinde kullanılmalıdır. Bir arama sonucunun görünür olması güvenlik açığı kanıtı veya test izni değildir.

- Yetkisiz erişim veya kimlik doğrulama denemesi yapmayın.
- Brute force, toplu indirme veya otomatik çoklu arama çalıştırmayın.
- Kişisel veya hassas verileri toplamayın ve paylaşmayın.
- Minimum kanıt ilkesini ve responsible disclosure sürecini izleyin.

## English

KageDork is a fully static, open-source Google Dork generator for authorized bug-bounty, VDP, and internal security research. It does not scan targets, scrape search results, or send domain input to a KageDork server.

Domains and full URLs are normalized inside the browser. Every query requires an explicit user action and is sent to the selected third-party search engine only after the user presses **Open Search**.

### Highlights

- 103 unique, typed dorks across 19 categories
- Dedicated PHP-panel discovery and Execution After Redirect candidate categories
- Public Suffix List based exact-host and registrable-domain normalization
- Static, indexable Turkish, English, and Macedonian routes
- Google, Bing, and DuckDuckGo search adapters
- Category, risk-level, and full-text filtering
- Local favorites, consent preference, and five-entry domain history
- Responsive, keyboard-accessible, reduced-motion friendly interface
- Canonical, hreflang, sitemap, Open Graph, and JSON-LD support
- No analytics, ads, trackers, backend, remote scripts, or external fonts

### Architecture and privacy

Astro generates the main content as static HTML. A small TypeScript client handles domain normalization, filtering, clipboard operations, favorites, history, and user-initiated search. `tldts` provides maintained Public Suffix List semantics. Local preferences are versioned and malformed storage data falls back safely.

KageDork never fetches search results. Once a user opens a search, the selected search engine's own privacy policy applies.

## Development / Geliştirme

Node.js 22.12 or later is required.

```bash
npm install
npm run dev
npm run check
npm run lint
npm run format:check
npm run test
npm run test:e2e
npm run build
npm run preview
```

### Project structure / Proje yapısı

```text
src/config/          Central project identity / Merkezi proje bilgileri
src/data/dorks/      Typed dork catalog / Tip güvenli dork kataloğu
src/i18n/            TR, EN and MK messages / Dil mesajları
src/lib/             Domain, query, route and search-engine logic
src/pages/           Static locale routes / Statik dil rotaları
src/components/      Shared interface components / Ortak arayüz bileşenleri
tests/unit/          Vitest unit tests
tests/e2e/           Playwright browser tests
docs/                Architecture and contributor documentation
```

New queries must use only the supported `{domain}`, `{rootDomain}`, `{host}`, `{keyword}`, and `{year}` tokens. They must be unique, non-exploitative, documented in all supported languages, and tested. See [Adding dorks](docs/ADDING_DORKS.md) and [i18n documentation](docs/I18N.md).

## Testing and deployment / Test ve yayınlama

Vitest covers domain normalization, unsafe input rejection, template validation, URL encoding, catalog uniqueness, and translation integrity. Playwright covers locale routes and the full-URL normalization flow without opening a real search engine.

The `main` branch is built and published to GitHub Pages through official GitHub Actions. Production uses the `/kagedork/` base path. See [deployment documentation](docs/DEPLOYMENT.md).

## Contributing and security / Katkı ve güvenlik

Contributions are welcome under [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Report KageDork vulnerabilities privately to **real0kage@protonmail.com**; do not disclose them in public issues. See [SECURITY.md](SECURITY.md).

## License and contact / Lisans ve iletişim

MIT © Basri Akkaya

- Website: [basriakkaya.com](https://www.basriakkaya.com/)
- GitHub: [@basriakkaya](https://github.com/basriakkaya)
- LinkedIn: [Basri Akkaya](https://www.linkedin.com/in/basriakkaya/)
- Email: [real0kage@protonmail.com](mailto:real0kage@protonmail.com)
