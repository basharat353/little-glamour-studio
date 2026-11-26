# Little Glamour Studio — Beginner Guide (Roman Urdu)

Girls fashion inspiration website. Sirf HTML + CSS + JavaScript. Koi backend, koi shopping cart nahi.

---

## 📁 Files ka structure

```
little-glamour-studio/
├── index.html            ← Homepage
├── gallery.html          ← Poori gallery (filter, search, load more)
├── dress.html            ← Har dress ka detail page (dress.html?id=...)
├── about.html            ← About Us
├── contact.html          ← Contact Us (form)
├── privacy-policy.html   ← Privacy Policy (AdSense ke liye zaroori)
├── disclaimer.html       ← Disclaimer
├── admin.html + admin.js ← Aapka local upload/edit/delete panel
├── 404.html              ← Galat link par yeh page dikhega
├── style.css             ← Saara design / colours
├── script.js             ← Gallery, lightbox, search, share waghera
├── dresses.js            ← ⭐ SAARI DRESSES + CATEGORIES YAHAN HAIN
├── favicon.svg           ← Logo / tab icon
├── sitemap.xml           ← Google ke liye pages ki list
├── robots.txt            ← Google ko batata hai kya crawl kare
├── netlify.toml          ← Netlify speed settings (optional)
└── images/
    ├── brand/            ← og-cover.png (social share image), apple-touch-icon.png
    └── dresses/          ← ⭐ AAPKI DRESS PHOTOS YAHAN
```

> Demo ki 16 images "PLACEHOLDER" likhi hui SVG files hain. Yeh asli collection nahi hain — inhein apni photos se replace karein.

---

## 1️⃣ Website computer par kaise dekhein

`index.html` par double-click karein — browser mein khul jayegi.
(Contact form local par email app kholta hai; asli form Netlify par chalega.)

---

## 2️⃣ Apni dress photos kaise add karein (PERMANENT — sab visitors dekhenge)

### Tareeqa A — Admin panel se (sab se aasaan) ✅
1. Browser mein `admin.html` kholein.
2. Photo choose karein, title, category, colour, description likhein → **Save Dress**.
3. `gallery.html` khol kar dekhein kaisa lag raha hai. (Yeh sirf AAPKE browser mein hai.)
4. Admin page par **"Download All Photos"** dabayein → photos SEO-friendly naam se download hongi (jaise `red-velvet-birthday-frock.jpg`).
5. Yeh photos `images/dresses/` folder mein daal dein.
6. **"Copy Code"** dabayein → `dresses.js` kholein → `const DRESSES = [` wali line ke **foran neeche** paste karein → Save.
7. **"Copy Sitemap Lines"** dabayein → `sitemap.xml` mein `</urlset>` se **pehle** paste karein → Save.
8. Website dobara upload karein (neeche step 4 dekhein). Ho gaya! 🎉

> ⚠️ **Local storage sirf testing ke liye hai.** Admin panel mein save ki hui dresses sirf usi browser/computer par nazar aati hain. Visitors ko tab tak nahi dikhengi jab tak aap code `dresses.js` mein paste karke site upload nahi karte. Browser clear karne par yeh test data mit sakta hai — "Download Backup" button se backup rakhein.

### Tareeqa B — Seedha dresses.js edit karke
1. Photo ko `images/dresses/` mein daalein. Naam chhota, lowercase, dashes ke saath: `white-embroidered-eid-dress.jpg`
2. `dresses.js` kholein (Notepad ya VS Code). `DRESSES` list mein ek block copy karke sab se upar paste karein:

```js
  {
    id: "white-embroidered-eid-dress",
    title: "White Embroidered Eid Dress",
    category: "eid-collection",
    color: "White",
    image: "images/dresses/white-embroidered-eid-dress.jpg",
    width: 1000, height: 1333,
    alt: "White embroidered Eid dress for girls with pink threadwork",
    description: "Apne alfaaz mein 2-3 lines: fabric, design, kaise style karein.",
    featured: true,
    date: "2026-11-15"
  },
```

- `id` → unique, lowercase, dashes. Yahi page ka URL banega.
- `category` → `CATEGORIES` wale `slug` mein se koi ek.
- `width/height` → photo ka asli size (photo par Right-click → Properties → Details).
- Asli photo ke liye `placeholder: true` **mat likhein**.
- Har block ke aakhir mein comma `,` zaroor ho.

### Placeholder (demo) images hatana
Jab apni 8–10 photos add kar lein: `dresses.js` mein jin blocks mein `placeholder: true` hai woh delete karein, `images/dresses/` se `-placeholder.svg` files delete karein, aur `sitemap.xml` se unki `<url>` entries hata dein.

### Photo tips (Google Images + speed)
- 1000–1200px width kaafi hai. Har photo 300 KB se kam: **squoosh.app** ya **tinypng.com** (free).
- `.jpg` ya `.webp` use karein.
- Alt text mein dress ka asli bayan likhein: colour + type + "for girls".
- Sirf apni khud ki photos. Internet se copy ki hui images mat lagayein (AdSense aur copyright dono ke liye zaroori).

---

## 3️⃣ Nayi category kaise add karein
`dresses.js` mein `CATEGORIES` list mein ek line copy karke edit karein:

```js
  {
    slug: "winter-collection",
    name: "Winter Collection",
    icon: "❄️",
    description: "Warm velvet and wool dresses for winter functions."
  },
```
Bas! Homepage, gallery filters, admin dropdown aur footer mein khud aa jayegi.
Phir dress mein `category: "winter-collection"` likhein. `sitemap.xml` mein bhi
`gallery.html?category=winter-collection` wali `<url>` add kar dein.

---

## 4️⃣ Website FREE publish karna

### Option A — Netlify (recommended, contact form bhi chalega)
1. **app.netlify.com** par jaa kar free account banayein (Google/GitHub se sign up).
2. **Add new site → Deploy manually**.
3. Poora `little-glamour-studio` folder drag & drop karein.
4. 30 second mein link milega, jaise `random-name-123.netlify.app`.
5. **Site configuration → Change site name** → `littleglamourstudio` (agar available ho).
6. Contact form messages: **Netlify → Forms** tab mein milenge (pehle Forms "Enable" karna par sakta hai).
7. Update karna ho to: **Deploys** tab → naya folder dobara drag & drop.

### Option B — GitHub Pages
1. **github.com** par account banayein → **New repository** → naam `little-glamour-studio` → **Public** → Create.
2. **uploading an existing file** link par click → saari files aur `images` folder drag karein → **Commit changes**.
3. **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. 1–2 minute baad link: `https://USERNAME.github.io/little-glamour-studio/`
5. Note: GitHub Pages par contact form visitor ka email app khol dega (Netlify Forms sirf Netlify par chalte hain).

### ⚠️ Publish ke baad ZAROORI: apna asli address lagayein
Website mein abhi `https://littleglamourstudio.netlify.app` likha hai. Agar aapka address alag hai:
1. VS Code mein folder kholein → **Ctrl + Shift + H** (Replace in Files).
2. Find: `https://littleglamourstudio.netlify.app`
3. Replace: apna address (aakhir mein `/` NAHI), jaise `https://www.littleglamourstudio.com`
4. **Replace All** → site dobara upload karein.
5. `dresses.js` mein `email:` bhi apna asli email kar dein, aur footer/contact ke Instagram/Pinterest/Facebook links apne profiles se badal dein.

---

## 5️⃣ Custom domain (jaise littleglamourstudio.com) lagana
1. Domain khareedein: Namecheap, GoDaddy, Hostinger ya Cloudflare (~$10/saal).

**Netlify par:**
2. **Domain management → Add a domain** → apna domain likhein → Verify.
3. Netlify jo DNS batayega woh domain company ki DNS settings mein daalein:
   - `A` record: Host `@` → `75.2.60.5`
   - `CNAME` record: Host `www` → `aapki-site.netlify.app`
   (Ya Netlify DNS use karein — woh 4 nameservers dega jo domain company mein paste karne hain.)
4. HTTPS khud aa jayega (Let's Encrypt, free). 1–24 ghante lag sakte hain.

**GitHub Pages par:**
2. **Settings → Pages → Custom domain** → `www.aapkadomain.com` → Save → **Enforce HTTPS** tick.
3. Domain DNS mein:
   - `CNAME` Host `www` → `USERNAME.github.io`
   - `A` records Host `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

Phir step 4 wala "asli address" replace zaroor karein.

---

## 6️⃣ Google Search Console mein submit karna
1. **search.google.com/search-console** → Google account se login.
2. **Add property → URL prefix** → apna poora address likhein (jaise `https://www.littleglamourstudio.com/`).
3. Verify method: **HTML tag** chunein. Ek line milegi jaise:
   `<meta name="google-site-verification" content="abc123..." />`
4. `index.html` kholein → `<!-- Google Search Console: paste ... -->` wali line ke **neeche** paste karein → site dobara upload → **Verify** dabayein.
5. Left menu **Sitemaps** → `sitemap.xml` likhein → **Submit**.
6. **URL Inspection** → homepage ka link → **Request Indexing**. Nayi dress pages ke liye bhi yahi karein.
7. Google mein aane mein kuch din se kuch hafte lag sakte hain — yeh normal hai.

> Tip: Sitemap submit karne se pehle placeholder dresses hata kar apni asli photos daal dein, taake Google asli images index kare.

---

## 7️⃣ Google AdSense ki tayyari
Website mein About, Contact, Privacy Policy, Disclaimer pages, clean navigation aur original content pehle se hain. Apply karne se pehle:
- Kam az kam 25–30 asli dress photos aur unki apni likhi descriptions add karein.
- Custom domain lagayein (zyada professional lagta hai).
- Kuch hafte Search Console mein traffic aane dein.
- Koi copied image ya text na ho.

AdSense approval ki koi guarantee nahi — faisla Google karta hai.

---

## ❓ Common masle
| Masla | Hal |
|---|---|
| Nayi dress nazar nahi aa rahi | `dresses.js` mein comma `,` ya quote `"` miss to nahi? Browser mein F12 → Console mein error dekhein. |
| Photo nahi dikh rahi | `image:` ka path aur file ka naam bilkul same ho (capital/small letters bhi). |
| Admin: "storage is full" | Dresses ko permanent publish karein, phir admin se delete karein. |
| Share par photo nahi aati | Site live honi chahiye aur asli address replace hona chahiye. |
