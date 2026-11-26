/* =========================================================================
   LITTLE GLAMOUR STUDIO — DRESS DATA FILE
   -------------------------------------------------------------------------
   This is the ONLY file you need to edit to add permanent dresses.

   HOW TO ADD A NEW DRESS (permanent, visible to every visitor):
   1. Put your photo inside:  images/dresses/
      Use a descriptive filename, e.g. red-velvet-birthday-frock.jpg
   2. Copy one { ... } block in the DRESSES list below, paste it at the TOP
      of the list, and change the values.
   3. "id" must be unique, lowercase, words joined by dashes (it becomes the URL).
   4. "category" must match one of the "slug" values in CATEGORIES.
   5. Remove the line  placeholder: true  for your real photos.
   6. Save the file and upload the website again.
   7. Add the new page to sitemap.xml (see README.md).

   TIP: admin.html can generate this code for you automatically.
   ========================================================================= */

const SITE = {
  name: "Little Glamour Studio",
  tagline: "Girls Fashion Inspiration & Dress Ideas",
  // CHANGE THIS after you publish (no slash at the end)
  url: "https://littleglamourstudio.netlify.app",
  email: "hello@littleglamourstudio.com",
  instagram: "https://www.instagram.com/",
  pinterest: "https://www.pinterest.com/",
  facebook: "https://www.facebook.com/"
};

/* ---------- CATEGORIES ----------
   To add a new category, copy one line, give it a new unique slug,
   then use that slug in your dresses.                                   */
const CATEGORIES = [
  {
    slug: "party-wear",
    name: "Party Wear Dresses",
    icon: "✨",
    description: "Sparkly tulle, satin bows and twirl-ready skirts for parties, get-togethers and special evenings."
  },
  {
    slug: "birthday",
    name: "Birthday Dresses",
    icon: "🎂",
    description: "Dreamy layered frocks in soft pastels and bright happy colours made for cake-cutting moments and photos."
  },
  {
    slug: "fancy-frocks",
    name: "Fancy Frocks",
    icon: "🎀",
    description: "Ruffles, puff sleeves and princess silhouettes — fancy frocks that make every little girl feel special."
  },
  {
    slug: "wedding-wear",
    name: "Wedding Wear",
    icon: "💐",
    description: "Elegant outfits for mehndi, baraat and walima — rich fabrics, sequins and graceful flowing shapes."
  },
  {
    slug: "maxi-dresses",
    name: "Maxi Dresses",
    icon: "🌸",
    description: "Full-length maxis with soft flares, perfect for formal dinners, family events and elegant photo shoots."
  },
  {
    slug: "embroidered",
    name: "Embroidered Dresses",
    icon: "🧵",
    description: "Hand-finished threadwork, floral motifs and delicate borders that celebrate traditional craftsmanship."
  },
  {
    slug: "eid-collection",
    name: "Eid Collection",
    icon: "🌙",
    description: "Festive Eid outfits in fresh colours, from light lawn frocks to shimmering festive styles."
  },
  {
    slug: "formal",
    name: "Formal Dresses",
    icon: "👑",
    description: "Clean, classy and graceful formal dresses for school functions, prize days and formal family occasions."
  }
];

/* ---------- DRESSES ----------
   Fields:
   id          unique, lowercase-with-dashes (used in the page URL)
   title       dress name shown on the website
   category    one of the category slugs above
   color       main colour(s)
   image       path to the photo inside images/dresses/
   width/height  real pixel size of the photo (helps fast loading)
   alt         short description of the photo for Google Images & blind users
   description 2–3 sentence fashion description (write your own words)
   featured    true = shows in "Featured" on the homepage
   date        YYYY-MM-DD (newest show in "Latest")
   placeholder true ONLY for demo images — delete for your real photos     */
const DRESSES = [
  {
    id: "bottle-green-sequin-frock-tassel-hem",
    title: "Bottle Green Sequin Frock",
    category: "party-wear",
    color: "Bottle Green, Gold",
    image: "images/dresses/bottle-green-sequin-frock-tassel-hem.jpg",
    width: 750, height: 1000,
    alt: "Bottle green sequin party frock for girls with golden tassel hem",
    description: "A deep bottle green frock covered in tiny sequins that sparkle under party lights. The scalloped hem is finished with golden tassels that swing beautifully when she twirls.",
    featured: true,
    date: "2026-11-15"
  },
  {
    id: "teal-blue-organza-sharara-suit",
    title: "Teal Blue Organza Sharara Suit",
    category: "eid-collection",
    color: "Teal Blue, Gold",
    image: "images/dresses/teal-blue-organza-sharara-suit.jpg",
    width: 750, height: 1000,
    alt: "Teal blue organza kurta and sharara for girls with golden embroidery",
    description: "A rich teal blue shirt with golden embroidery around the neckline, sleeves and hem, paired with a matching flared sharara. A festive, elegant choice for Eid day and family dinners.",
    featured: true,
    date: "2026-11-14"
  },
  {
    id: "white-gold-organza-sharara-suit",
    title: "White & Gold Organza Sharara Suit",
    category: "formal",
    color: "White, Gold",
    image: "images/dresses/white-gold-organza-sharara-suit.jpg",
    width: 750, height: 1000,
    alt: "White organza sharara suit for girls with golden embroidery",
    description: "Soft white organza decorated with delicate golden motifs on the shirt and a scattered border on the sharara. Clean, graceful and perfect for formal functions and nikah ceremonies.",
    featured: true,
    date: "2026-11-13"
  },
  {
    id: "plum-sequin-frock-tassel-hem",
    title: "Plum Sequin Frock with Tassel Hem",
    category: "party-wear",
    color: "Plum, Gold",
    image: "images/dresses/plum-sequin-frock-tassel-hem.jpg",
    width: 750, height: 1000,
    alt: "Plum sequin party frock for girls with golden tassels",
    description: "A jewel-toned plum frock with all-over sequin work and a centre golden lace panel. The tassel hem adds movement and a playful finishing touch for evening parties.",
    featured: false,
    date: "2026-11-12"
  },
  {
    id: "cherry-red-sequin-frock",
    title: "Cherry Red Sequin Frock",
    category: "party-wear",
    color: "Cherry Red, Gold",
    image: "images/dresses/cherry-red-sequin-frock.jpg",
    width: 750, height: 1000,
    alt: "Cherry red sequin party frock for girls with tassel hem",
    description: "Bright cherry red with shimmering sequins and golden trim — a cheerful statement frock for weddings and birthday parties. Pair with golden khussas and a simple hair clip.",
    featured: true,
    date: "2026-11-11"
  },
  {
    id: "teal-sequin-frock-tassel-hem",
    title: "Teal Sequin Frock with Tassel Hem",
    category: "party-wear",
    color: "Teal, Gold",
    image: "images/dresses/teal-sequin-frock-tassel-hem.jpg",
    width: 750, height: 1000,
    alt: "Teal sequin frock for girls with golden lace and tassels",
    description: "A teal frock with sequin embroidery that becomes richer towards the hem. The golden lace placket and tassel edging give it a polished festive look.",
    featured: false,
    date: "2026-11-10"
  },
  {
    id: "mustard-sequin-mehndi-suit",
    title: "Mustard Sequin Mehndi Suit",
    category: "wedding-wear",
    color: "Mustard, Gold",
    image: "images/dresses/mustard-sequin-mehndi-suit.jpg",
    width: 750, height: 1000,
    alt: "Mustard yellow sequin kurta and sharara for girls for mehndi",
    description: "Warm mustard fabric with golden sequin work on the shirt and sharara — made for mehndi and dholki nights. Add colourful bangles and a paranda for the full festive look.",
    featured: false,
    date: "2026-11-09"
  },
  {
    id: "white-gold-eid-sharara-suit",
    title: "White & Gold Eid Sharara Suit",
    category: "eid-collection",
    color: "White, Gold",
    image: "images/dresses/white-gold-eid-sharara-suit.jpg",
    width: 750, height: 1000,
    alt: "White and gold embroidered sharara suit for girls for Eid",
    description: "A fresh white shirt with a golden embroidered neckline and border, worn with a flowing sharara edged in golden motifs. Light, bright and lovely for Eid mornings.",
    featured: false,
    date: "2026-11-08"
  },
  {
    id: "white-organza-gharara-set",
    title: "White Organza Gharara Set",
    category: "wedding-wear",
    color: "White, Gold",
    image: "images/dresses/white-organza-gharara-set.jpg",
    width: 750, height: 1000,
    alt: "White organza gharara set for girls with gold sequin embroidery",
    description: "Sheer white organza with golden sequin embroidery on the yoke and a matching gharara border. An elegant pick for walima, nikah and formal family weddings.",
    featured: false,
    date: "2026-11-07"
  },
  {
    id: "lime-green-sequin-frock",
    title: "Lime Green Sequin Frock",
    category: "party-wear",
    color: "Lime Green",
    image: "images/dresses/lime-green-sequin-frock.jpg",
    width: 750, height: 1000,
    alt: "Lime green sequin frock for girls with lace sleeve detail",
    description: "A fresh lime green frock with tone-on-tone sequin work across the whole dress. The bright colour looks wonderful in daytime photos and summer parties.",
    featured: false,
    date: "2026-11-06"
  },
  {
    id: "black-organza-kurta-sharara",
    title: "Black Organza Kurta Sharara",
    category: "formal",
    color: "Black, Gold",
    image: "images/dresses/black-organza-kurta-sharara.jpg",
    width: 750, height: 1000,
    alt: "Black organza kurta and sharara for girls with golden embroidery",
    description: "Classic black organza with golden embroidered borders and small floral motifs on the sharara. A graceful evening look that suits formal dinners and winter functions.",
    featured: false,
    date: "2026-11-05"
  },
  {
    id: "ivory-organza-kurta-pleated-sharara",
    title: "Ivory Organza Kurta with Pleated Sharara",
    category: "wedding-wear",
    color: "Ivory, Gold",
    image: "images/dresses/ivory-organza-kurta-pleated-sharara.jpg",
    width: 562, height: 1000,
    alt: "Ivory organza kurta with golden embroidery and pleated sharara for girls",
    description: "An ivory kurta with rich golden embroidery on the neckline, sleeves and hem, worn with a softly pleated sharara. Royal yet comfortable for long wedding days.",
    featured: false,
    date: "2026-11-04"
  },
  {
    id: "white-gold-sequin-frock",
    title: "White & Gold Sequin Frock",
    category: "wedding-wear",
    color: "White, Gold, Red",
    image: "images/dresses/white-gold-sequin-frock.jpg",
    width: 563, height: 1000,
    alt: "White frock for girls with gold and red sequin embroidery",
    description: "A long white frock with a grid of golden sequin work and tiny red accents across the flared skirt. A beautiful bridal-inspired outfit for weddings and special celebrations.",
    featured: true,
    date: "2026-11-03"
  },
  {
    id: "white-gold-kurta-sharara",
    title: "White & Gold Kurta Sharara",
    category: "wedding-wear",
    color: "White, Gold",
    image: "images/dresses/white-gold-kurta-sharara.jpg",
    width: 562, height: 1000,
    alt: "White kurta sharara for girls with golden zari embroidery",
    description: "A crisp white kurta with intricate golden embroidery on the neckline and hem, matched with an embroidered sharara. Ideal for nikah ceremonies and family weddings.",
    featured: false,
    date: "2026-11-02"
  },
  {
    id: "maroon-white-embroidered-lehenga",
    title: "Maroon & White Embroidered Lehenga",
    category: "wedding-wear",
    color: "Maroon, White",
    image: "images/dresses/maroon-white-embroidered-lehenga.jpg",
    width: 750, height: 1000,
    alt: "Maroon and white embroidered lehenga choli for girls",
    description: "A maroon embroidered top with a full white lehenga decorated in maroon floral embroidery. The contrast colours make this a striking choice for baraat and wedding events.",
    featured: true,
    date: "2026-11-01"
  },
  {
    id: "navy-velvet-angrakha-frock",
    title: "Navy Velvet Angrakha Frock",
    category: "formal",
    color: "Navy Blue, Cream",
    image: "images/dresses/navy-velvet-angrakha-frock.jpg",
    width: 750, height: 1000,
    alt: "Navy blue velvet angrakha frock for girls with cream embroidery",
    description: "Deep navy velvet in an angrakha wrap style with cream embroidery and tiered lace borders on the skirt. Warm and elegant for winter weddings and formal occasions.",
    featured: true,
    date: "2026-10-31"
  },
  {
    id: "mauve-organza-frock-silver-embroidery",
    title: "Mauve Organza Frock with Silver Embroidery",
    category: "fancy-frocks",
    color: "Mauve, Silver",
    image: "images/dresses/mauve-organza-frock-silver-embroidery.jpg",
    width: 750, height: 1000,
    alt: "Mauve organza frock for girls with silver embroidery",
    description: "A soft mauve frock with silver embroidered motifs scattered across a full, layered skirt. Romantic and graceful for parties and family functions.",
    featured: false,
    date: "2026-10-30"
  },
  {
    id: "ivory-organza-gown-multicolour-threadwork",
    title: "Ivory Organza Gown with Multicolour Threadwork",
    category: "maxi-dresses",
    color: "Ivory, Multicolour",
    image: "images/dresses/ivory-organza-gown-multicolour-threadwork.jpg",
    width: 750, height: 1000,
    alt: "Ivory organza long gown for girls with multicolour threadwork borders",
    description: "A long ivory gown with front-open panels outlined in colourful traditional threadwork. The layered skirt underneath gives it a dreamy, floor-length flow.",
    featured: false,
    date: "2026-10-29"
  },
  {
    id: "black-organza-frock-embroidered-koti",
    title: "Black Organza Frock with Embroidered Koti",
    category: "party-wear",
    color: "Black, Multicolour",
    image: "images/dresses/black-organza-frock-embroidered-koti.jpg",
    width: 750, height: 1000,
    alt: "Black organza frock for girls with colourful embroidered koti jacket",
    description: "A black organza frock with a full ruffled skirt, layered under a colourful embroidered koti. The jacket adds a cultural touch that stands out at parties.",
    featured: false,
    date: "2026-10-28"
  },
  {
    id: "black-silver-heavy-embroidered-frock",
    title: "Black & Silver Heavy Embroidered Frock",
    category: "wedding-wear",
    color: "Black, Silver",
    image: "images/dresses/black-silver-heavy-embroidered-frock.jpg",
    width: 750, height: 1000,
    alt: "Black frock for girls with heavy silver embroidery and tiered skirt",
    description: "Dramatic black fabric covered in silver embroidery from neckline to hem, with tiered bands on the skirt. A show-stopping choice for evening weddings.",
    featured: false,
    date: "2026-10-27"
  },
  {
    id: "pistachio-green-organza-gown",
    title: "Pistachio Green Organza Gown",
    category: "eid-collection",
    color: "Pistachio Green",
    image: "images/dresses/pistachio-green-organza-gown.jpg",
    width: 750, height: 1000,
    alt: "Pistachio green organza gown for girls with embroidered borders",
    description: "A fresh pistachio green gown with front panels edged in colourful embroidery and a soft layered skirt. Light, pretty and perfect for Eid celebrations.",
    featured: false,
    date: "2026-10-26"
  },
  {
    id: "dusty-lilac-organza-gown",
    title: "Dusty Lilac Organza Gown",
    category: "maxi-dresses",
    color: "Dusty Lilac",
    image: "images/dresses/dusty-lilac-organza-gown.jpg",
    width: 750, height: 1000,
    alt: "Dusty lilac organza long gown for girls with embroidered panels",
    description: "The same graceful gown design in a gentle dusty lilac shade, with embroidered front panels and a long, flowing skirt. Elegant for formal family events.",
    featured: false,
    date: "2026-10-25"
  },
  {
    id: "orange-kurta-embroidered-white-shalwar",
    title: "Orange Kurta with Embroidered White Shalwar",
    category: "eid-collection",
    color: "Orange, White",
    image: "images/dresses/orange-kurta-embroidered-white-shalwar.jpg",
    width: 750, height: 1000,
    alt: "Orange kurta with embroidered neckline and white embroidered shalwar for girls",
    description: "A bright orange kurta with traditional embroidery on the neckline and cuffs, paired with a white shalwar featuring orange threadwork. Cheerful and comfortable for Eid.",
    featured: false,
    date: "2026-10-24"
  },
  {
    id: "mustard-net-frock-golden-pearl-work",
    title: "Mustard Net Frock with Golden Pearl Work",
    category: "wedding-wear",
    color: "Mustard, Gold",
    image: "images/dresses/mustard-net-frock-golden-pearl-work.jpg",
    width: 750, height: 1000,
    alt: "Mustard net frock for girls with golden embroidery and pearl work",
    description: "A mustard net frock decorated with golden embroidery and fine pearl detailing across the bodice and skirt. A rich, festive option for mehndi and wedding functions.",
    featured: false,
    date: "2026-10-23"
  },
  {
    id: "yellow-mehndi-frock-embroidered-bodice",
    title: "Yellow Mehndi Frock with Embroidered Bodice",
    category: "wedding-wear",
    color: "Yellow",
    image: "images/dresses/yellow-mehndi-frock-embroidered-bodice.jpg",
    width: 750, height: 1000,
    alt: "Bright yellow mehndi frock for girls with embroidered bodice",
    description: "A sunny yellow frock with a heavily embroidered bodice and a full, layered skirt with golden motifs. The classic colour for mehndi and haldi celebrations.",
    featured: false,
    date: "2026-10-22"
  },
  {
    id: "orange-net-frock-embroidered-shrug",
    title: "Orange Net Frock with Embroidered Shrug",
    category: "party-wear",
    color: "Orange",
    image: "images/dresses/orange-net-frock-embroidered-shrug.jpg",
    width: 750, height: 1000,
    alt: "Orange net frock for girls with embroidered shrug",
    description: "A tangerine net frock with a matching embroidered shrug and lace-trimmed tiers. Bold, bright and full of festive energy.",
    featured: false,
    date: "2026-10-21"
  },
  {
    id: "embroidered-kurta-sets-pink-yellow-black",
    title: "Embroidered Kurta Sets in Pink, Yellow & Black",
    category: "embroidered",
    color: "Pink, Yellow, Black",
    image: "images/dresses/embroidered-kurta-sets-pink-yellow-black.jpg",
    width: 1000, height: 750,
    alt: "Three embroidered kurta and trouser sets for girls in pink, yellow and black",
    description: "One embroidered design shown in three colours — soft pink, bright yellow and classic black. Each set has silver neckline embroidery and matching embroidered trousers.",
    featured: false,
    date: "2026-10-20"
  },
  {
    id: "royal-purple-frock-silver-embroidery",
    title: "Royal Purple Frock with Silver Embroidery",
    category: "wedding-wear",
    color: "Purple, Silver",
    image: "images/dresses/royal-purple-frock-silver-embroidery.jpg",
    width: 750, height: 1000,
    alt: "Royal purple frock for girls with heavy silver embroidery",
    description: "A royal purple frock with silver embroidery on the bodice and a tiered skirt with paisley motifs. Regal and eye-catching for weddings.",
    featured: false,
    date: "2026-10-19"
  },
  {
    id: "pink-ruffled-organza-birthday-frock",
    title: "Pink Ruffled Organza Birthday Frock",
    category: "birthday",
    color: "Pink",
    image: "images/dresses/pink-ruffled-organza-birthday-frock.jpg",
    width: 750, height: 1000,
    alt: "Pink ruffled organza birthday frock for girls with embroidered bodice",
    description: "A dreamy pink frock with a soft ruffled organza skirt and an embroidered bodice. Made for cake-cutting moments and birthday photos.",
    featured: false,
    date: "2026-10-18"
  },
  {
    id: "plum-embroidered-long-gown",
    title: "Plum Embroidered Long Gown",
    category: "maxi-dresses",
    color: "Plum, Silver",
    image: "images/dresses/plum-embroidered-long-gown.jpg",
    width: 879, height: 1000,
    alt: "Plum long gown for girls with silver embroidery and open front",
    description: "A floor-length plum gown with an open-front jacket covered in silver embroidery. Grand and graceful for weddings and formal evenings.",
    featured: false,
    date: "2026-10-17"
  },
  {
    id: "white-layered-frock-ribbon-borders",
    title: "White Layered Frock with Colourful Ribbon Borders",
    category: "birthday",
    color: "White, Turquoise, Red",
    image: "images/dresses/white-layered-frock-ribbon-borders.jpg",
    width: 750, height: 1000,
    alt: "White layered frock for girls with turquoise and red ribbon borders",
    description: "A white frock with layered net tiers trimmed in bright turquoise and red patterned ribbon. Playful and colourful for birthdays and summer parties.",
    featured: false,
    date: "2026-10-16"
  },
  {
    id: "white-organza-princess-frock",
    title: "White Organza Princess Frock",
    category: "fancy-frocks",
    color: "White, Silver",
    image: "images/dresses/white-organza-princess-frock.jpg",
    width: 750, height: 1000,
    alt: "White organza princess frock for girls with silver embroidery",
    description: "A pure white princess frock with silver floral embroidery and soft organza layers. Simple, elegant and timeless for special occasions.",
    featured: false,
    date: "2026-10-15"
  },
  {
    id: "peach-net-frock-golden-tiers",
    title: "Peach Net Frock with Golden Tiers",
    category: "party-wear",
    color: "Peach, Gold",
    image: "images/dresses/peach-net-frock-golden-tiers.jpg",
    width: 449, height: 1000,
    alt: "Peach net frock for girls with golden embroidered tiers",
    description: "A peach net frock with a golden embroidered jacket and tiered borders on the skirt. Soft colour with festive shine for parties and functions.",
    featured: false,
    date: "2026-10-14"
  },
  {
    id: "ice-white-frock-golden-floral-embroidery",
    title: "Ice White Frock with Golden Floral Embroidery",
    category: "birthday",
    color: "Ice White, Gold",
    image: "images/dresses/ice-white-frock-golden-floral-embroidery.jpg",
    width: 750, height: 1000,
    alt: "Ice white frock for girls with golden floral embroidery",
    description: "A pale ice-white frock with golden floral motifs across the skirt and a beaded neckline. Light and pretty for birthdays and daytime events.",
    featured: false,
    date: "2026-10-13"
  },
  {
    id: "purple-net-embellished-frock",
    title: "Purple Net Embellished Frock",
    category: "party-wear",
    color: "Purple",
    image: "images/dresses/purple-net-embellished-frock.jpg",
    width: 750, height: 1000,
    alt: "Purple net frock for girls with tone-on-tone embroidery",
    description: "A deep purple net frock with tone-on-tone embroidery and sparkly embellishments. Sheer sleeves keep it light and comfortable.",
    featured: false,
    date: "2026-10-12"
  },
  {
    id: "bottle-green-velvet-choli-printed-skirt",
    title: "Bottle Green Velvet Choli with Printed Skirt",
    category: "eid-collection",
    color: "Bottle Green, Silver",
    image: "images/dresses/bottle-green-velvet-choli-printed-skirt.jpg",
    width: 915, height: 1000,
    alt: "Bottle green velvet top with floral embroidery and printed skirt for girls",
    description: "A bottle green velvet top with embroidered pink flowers, paired with a flared printed skirt. A cosy, festive outfit for winter Eid celebrations.",
    featured: false,
    date: "2026-10-11"
  },
  {
    id: "white-embroidered-kurta-pajama-set",
    title: "White Embroidered Kurta Pajama Set",
    category: "eid-collection",
    color: "White",
    image: "images/dresses/white-embroidered-kurta-pajama-set.jpg",
    width: 960, height: 960,
    alt: "White embroidered kurta pajama set for girls",
    description: "An all-white kurta with fine embroidery and sequins, worn with a matching pajama. Fresh and simple for Eid prayers and family visits.",
    featured: false,
    date: "2026-10-10"
  },
  {
    id: "lilac-sequin-kurta-set",
    title: "Lilac Sequin Kurta Set",
    category: "eid-collection",
    color: "Lilac",
    image: "images/dresses/lilac-sequin-kurta-set.jpg",
    width: 750, height: 1000,
    alt: "Lilac sequin kurta and trouser set for girls",
    description: "A lilac kurta with sequin embroidery down the front and on the trousers. Soft pastel colour with subtle sparkle for Eid.",
    featured: false,
    date: "2026-10-09"
  },
  {
    id: "black-white-embroidered-frock",
    title: "Black & White Embroidered Frock",
    category: "embroidered",
    color: "Black, White",
    image: "images/dresses/black-white-embroidered-frock.jpg",
    width: 750, height: 1000,
    alt: "Black frock for girls with white embroidery and printed skirt",
    description: "A black bodice with white embroidered paisleys and a bold black-and-white printed skirt. Striking contrast for parties and functions.",
    featured: false,
    date: "2026-10-08"
  },
  {
    id: "black-velvet-suit-golden-embroidery",
    title: "Black Velvet Suit with Golden Embroidery",
    category: "wedding-wear",
    color: "Black, Gold",
    image: "images/dresses/black-velvet-suit-golden-embroidery.jpg",
    width: 750, height: 1000,
    alt: "Black velvet suit for girls with golden floral embroidery",
    description: "Rich black velvet with golden floral embroidery on the shirt and gharara. Luxurious and warm for winter weddings.",
    featured: false,
    date: "2026-10-07"
  },
  {
    id: "peach-organza-frock-blue-embroidery",
    title: "Peach Organza Frock with Blue Embroidery",
    category: "birthday",
    color: "Peach, Blue",
    image: "images/dresses/peach-organza-frock-blue-embroidery.jpg",
    width: 1000, height: 750,
    alt: "Peach organza frock for girls with blue embroidered bodice",
    description: "A soft peach organza frock with a blue embroidered bodice and a full ruffled skirt. Sweet and delicate for birthday parties.",
    featured: false,
    date: "2026-10-06"
  },
  {
    id: "chocolate-brown-velvet-embroidered-suit",
    title: "Chocolate Brown Velvet Embroidered Suit",
    category: "formal",
    color: "Chocolate Brown, Peach",
    image: "images/dresses/chocolate-brown-velvet-embroidered-suit.jpg",
    width: 750, height: 1000,
    alt: "Chocolate brown velvet suit for girls with peach embroidery",
    description: "Deep chocolate brown velvet with peach embroidered neckline and paisley borders. A warm, elegant outfit for winter functions.",
    featured: false,
    date: "2026-10-05"
  },
  {
    id: "mustard-kurta-pleated-lehenga",
    title: "Mustard Kurta with Pleated Lehenga",
    category: "eid-collection",
    color: "Mustard, Silver",
    image: "images/dresses/mustard-kurta-pleated-lehenga.jpg",
    width: 750, height: 1000,
    alt: "Mustard kurta with silver lace and pleated lehenga for girls",
    description: "A mustard kurta with silver mirror-style lace on the neckline and hem, paired with a pleated lehenga. Bright and festive for Eid and mehndi.",
    featured: false,
    date: "2026-10-04"
  },
  {
    id: "green-floral-printed-kurta-set",
    title: "Green Floral Printed Kurta Set",
    category: "eid-collection",
    color: "Green, Multicolour",
    image: "images/dresses/green-floral-printed-kurta-set.jpg",
    width: 469, height: 1000,
    alt: "Green floral printed kurta and trouser set for girls",
    description: "A colourful kurta with a bold floral print on a green base, finished with lace trim. Light and comfortable for everyday Eid wear.",
    featured: false,
    date: "2026-10-03"
  },
  {
    id: "black-net-frock-white-embroidered-jacket",
    title: "Black Net Frock with White Embroidered Jacket",
    category: "party-wear",
    color: "Black, White",
    image: "images/dresses/black-net-frock-white-embroidered-jacket.jpg",
    width: 750, height: 1000,
    alt: "Black net frock for girls with white embroidered jacket",
    description: "A black net frock with an attached white embroidered jacket and lace borders. Classy contrast for evening parties.",
    featured: false,
    date: "2026-10-02"
  },
  {
    id: "maroon-velvet-embroidered-suit",
    title: "Maroon Velvet Embroidered Suit",
    category: "formal",
    color: "Maroon, Gold",
    image: "images/dresses/maroon-velvet-embroidered-suit.jpg",
    width: 469, height: 1000,
    alt: "Maroon velvet suit for girls with golden embroidery",
    description: "Deep maroon velvet with golden embroidery on the neckline and palm-style motifs on the hem. Warm and graceful for winter events.",
    featured: false,
    date: "2026-10-01"
  },
  {
    id: "mustard-angrakha-frock",
    title: "Mustard Angrakha Frock",
    category: "eid-collection",
    color: "Mustard",
    image: "images/dresses/mustard-angrakha-frock.jpg",
    width: 750, height: 1000,
    alt: "Mustard angrakha style frock for girls with embroidered lace",
    description: "A mustard angrakha frock with a wrap-style neckline and colourful embroidered lace on the borders. Traditional and festive for Eid.",
    featured: false,
    date: "2026-09-30"
  },
  {
    id: "embroidered-cotton-suits-five-colours",
    title: "Embroidered Cotton Suits in Five Colours",
    category: "embroidered",
    color: "Red, Mustard, Teal, Pink, Plum",
    image: "images/dresses/embroidered-cotton-suits-five-colours.jpg",
    width: 750, height: 1000,
    alt: "Embroidered cotton suits for girls in red, mustard, teal, pink and plum",
    description: "One floral embroidered design shown in five colours — red, mustard, teal, pink and plum. Comfortable cotton sets for everyday and festive wear.",
    featured: false,
    date: "2026-09-29"
  },
  {
    id: "golden-embroidered-eid-suits-five-colours",
    title: "Golden Embroidered Eid Suits in Five Colours",
    category: "eid-collection",
    color: "Teal, Red, Black, Pink, Orange",
    image: "images/dresses/golden-embroidered-eid-suits-five-colours.jpg",
    width: 1000, height: 750,
    alt: "Golden embroidered Eid suits for girls in five colours",
    description: "Shirts and trousers with golden embroidery, available in teal, red, black, pink and orange. Choose a favourite colour for each sister!",
    featured: false,
    date: "2026-09-28"
  },
  {
    id: "black-mirror-work-embroidered-suit",
    title: "Black Mirror-Work Embroidered Suit",
    category: "embroidered",
    color: "Black, Silver",
    image: "images/dresses/black-mirror-work-embroidered-suit.jpg",
    width: 563, height: 1000,
    alt: "Black suit for girls with mirror work embroidery",
    description: "A black kurta and trouser set with sparkling mirror-work motifs and borders. Simple, stylish and great for evening functions.",
    featured: false,
    date: "2026-09-27"
  },
  {
    id: "red-lime-embroidered-kurta-sharara",
    title: "Red & Lime Embroidered Kurta Sharara",
    category: "embroidered",
    color: "Red, Lime Green",
    image: "images/dresses/red-lime-embroidered-kurta-sharara.jpg",
    width: 750, height: 1000,
    alt: "Red and lime green embroidered kurta sharara sets for girls",
    description: "Embroidered kurta and sharara sets in rich red and lime green with white floral threadwork. Fun, bright and festive.",
    featured: false,
    date: "2026-09-26"
  },
  {
    id: "coral-pink-suit-golden-floral-work",
    title: "Coral Pink Suit with Golden Floral Work",
    category: "eid-collection",
    color: "Coral Pink, Gold",
    image: "images/dresses/coral-pink-suit-golden-floral-work.jpg",
    width: 750, height: 1000,
    alt: "Coral pink suit for girls with golden floral embroidery",
    description: "A coral pink kurta and trouser set with large golden floral embroidery. Soft colour with a festive shine for Eid.",
    featured: false,
    date: "2026-09-25"
  },
  {
    id: "sequin-floral-suits-five-shades",
    title: "Sequin Floral Suits in Five Shades",
    category: "embroidered",
    color: "Black, Mustard, Teal, Maroon, Pink",
    image: "images/dresses/sequin-floral-suits-five-shades.jpg",
    width: 1000, height: 750,
    alt: "Sequin floral embroidered suits for girls in five colours",
    description: "A floral sequin embroidered design in black, mustard, teal, maroon and pink. Easy to style for parties and family gatherings.",
    featured: false,
    date: "2026-09-24"
  },
  {
    id: "festive-embroidered-suits-bright-colours",
    title: "Festive Embroidered Suits in Bright Colours",
    category: "eid-collection",
    color: "Lime, Black, Yellow, Red, Blue",
    image: "images/dresses/festive-embroidered-suits-bright-colours.jpg",
    width: 1000, height: 750,
    alt: "Festive embroidered suits for girls in lime, black, yellow, red and blue",
    description: "Bright festive suits with golden embroidered borders in five cheerful colours. Perfect for Eid and celebrations.",
    featured: false,
    date: "2026-09-23"
  },
  {
    id: "salmon-pink-embroidered-kurta-trouser",
    title: "Salmon Pink Embroidered Kurta Trouser",
    category: "embroidered",
    color: "Salmon Pink",
    image: "images/dresses/salmon-pink-embroidered-kurta-trouser.jpg",
    width: 750, height: 1000,
    alt: "Salmon pink embroidered kurta and trouser set for girls",
    description: "A salmon pink kurta with dark floral embroidery and matching trousers. Soft, elegant and easy to wear.",
    featured: false,
    date: "2026-09-22"
  },
  {
    id: "golden-floral-embroidered-suits",
    title: "Golden Floral Embroidered Suits",
    category: "embroidered",
    color: "Peach, Red, Teal, Mustard, Black",
    image: "images/dresses/golden-floral-embroidered-suits.jpg",
    width: 750, height: 1000,
    alt: "Golden floral embroidered suits for girls in peach, red, teal, mustard and black",
    description: "Golden floral embroidery on suits in peach, red, teal, mustard and black. A versatile design for every occasion.",
    featured: false,
    date: "2026-09-21"
  },
  {
    id: "rust-brown-embroidered-kurta",
    title: "Rust Brown Embroidered Kurta",
    category: "formal",
    color: "Rust Brown, Silver",
    image: "images/dresses/rust-brown-embroidered-kurta.jpg",
    width: 562, height: 1000,
    alt: "Rust brown kurta for girls with silver and blue embroidery",
    description: "A rust brown kurta with silver and pale blue embroidered motifs. Earthy colour for autumn and winter functions.",
    featured: false,
    date: "2026-09-20"
  },
  {
    id: "red-embroidered-cotton-kurta",
    title: "Red Embroidered Cotton Kurta",
    category: "eid-collection",
    color: "Red",
    image: "images/dresses/red-embroidered-cotton-kurta.jpg",
    width: 562, height: 1000,
    alt: "Red cotton kurta for girls with golden embroidery",
    description: "A bright red cotton kurta with golden embroidered motifs and matching trousers. Simple and festive for Eid.",
    featured: false,
    date: "2026-09-19"
  },
  {
    id: "black-floral-embroidered-suit",
    title: "Black Floral Embroidered Suit",
    category: "formal",
    color: "Black, Gold",
    image: "images/dresses/black-floral-embroidered-suit.jpg",
    width: 750, height: 1000,
    alt: "Black suit for girls with golden floral embroidery and lace borders",
    description: "A black suit with golden floral embroidery and lace borders on the shirt and trousers. Elegant for formal events.",
    featured: false,
    date: "2026-09-18"
  },
  {
    id: "lilac-chikankari-kurta",
    title: "Lilac Chikankari Kurta",
    category: "eid-collection",
    color: "Lilac",
    image: "images/dresses/lilac-chikankari-kurta.jpg",
    width: 562, height: 1000,
    alt: "Lilac chikankari style kurta for girls",
    description: "A lilac kurta with delicate tone-on-tone chikankari-style embroidery. Light, breathable and lovely for summer Eid.",
    featured: false,
    date: "2026-09-17"
  },
  {
    id: "red-embroidered-kurta-shalwar",
    title: "Red Embroidered Kurta with Shalwar",
    category: "eid-collection",
    color: "Red, White",
    image: "images/dresses/red-embroidered-kurta-shalwar.jpg",
    width: 562, height: 1000,
    alt: "Red embroidered kurta with white shalwar for girls",
    description: "Red kurtas with traditional white embroidery on the neckline and hem, worn with a white shalwar. Cheerful and classic for Eid.",
    featured: false,
    date: "2026-09-16"
  },
  {
    id: "maroon-kurta-silver-ruffle-lehenga",
    title: "Maroon Kurta with Silver Ruffle Lehenga",
    category: "wedding-wear",
    color: "Maroon, Silver",
    image: "images/dresses/maroon-kurta-silver-ruffle-lehenga.jpg",
    width: 562, height: 1000,
    alt: "Maroon kurta with silver embroidery and ruffled lehenga for girls",
    description: "A maroon kurta with silver embroidery, paired with a tiered lehenga trimmed in silver ruffles. Grand and festive for weddings.",
    featured: false,
    date: "2026-09-15"
  },
  {
    id: "mustard-lace-kurta-set",
    title: "Mustard Lace Kurta Set",
    category: "eid-collection",
    color: "Mustard",
    image: "images/dresses/mustard-lace-kurta-set.jpg",
    width: 562, height: 1000,
    alt: "Mustard kurta set for girls with tiered lace borders",
    description: "A mustard kurta with layered lace borders and embroidered detailing. Warm and festive for Eid and mehndi.",
    featured: false,
    date: "2026-09-14"
  },
  {
    id: "black-velvet-kurta-palazzo",
    title: "Black Velvet Kurta with Palazzo",
    category: "formal",
    color: "Black, Gold",
    image: "images/dresses/black-velvet-kurta-palazzo.jpg",
    width: 576, height: 875,
    alt: "Black velvet kurta with golden embroidery and palazzo for girls",
    description: "Black velvet with golden embroidery on the neckline and hem, paired with wide palazzo trousers. Luxurious and modern for winter weddings.",
    featured: false,
    date: "2026-09-13"
  },
  {
    id: "magenta-silk-embroidered-suit",
    title: "Magenta Silk Embroidered Suit",
    category: "eid-collection",
    color: "Magenta, Gold",
    image: "images/dresses/magenta-silk-embroidered-suit.jpg",
    width: 1000, height: 750,
    alt: "Magenta silk suit for girls with golden embroidery",
    description: "A shiny magenta kurta and trouser set with golden embroidered borders. Rich colour for Eid celebrations.",
    featured: false,
    date: "2026-09-12"
  }
];
