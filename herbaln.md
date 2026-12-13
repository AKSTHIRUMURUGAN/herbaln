# Herbal N --- Website Audit, Asset Inventory & Redesign Blueprint

> **Research target:** https://herbaln.com/\
> **Research date:** 13 December 2026\
> **Purpose:** Reverse-engineering reference for a complete website
> redesign and implementation agent.\
> **Research method:** Public-page crawl, internal navigation traversal,
> product-page inspection, policy-page inspection and direct inspection
> of selected public CDN images.

------------------------------------------------------------------------

## 1. Executive summary

Herbal N is an Indian herbal/Ayurvedic wellness e-commerce brand
operated under **Optimus Leap**, based in Chennai, Tamil Nadu. The
current storefront is Shopify-based and presents a small catalogue,
brand information, contact details, lab-report messaging,
customer-service policies and standard commerce actions.

The visible product catalogue currently exposes two products:

1.  **Natural Slim Care** --- ₹1,650 INR; 100 g; traditional herbal
    wellness powder.
2.  **Ortho Pain Relief Oil** --- ₹249 INR; 50 ml; topical herbal oil.

The site communicates traditional herbal ingredients, everyday wellness,
quality practices and customer trust. Its strongest source content is
the detailed Natural Slim Care product description and ingredient
declaration, the Ortho Pain Relief Oil ingredient/usage content, the
About page, shipping/refund policies, and the branded Lab Reports
poster.

### Key redesign opportunity

Build a more coherent, premium and trustworthy herbal-wellness
storefront that makes product discovery, ingredient transparency,
proof/quality information, purchase decisions and customer support
easier. Preserve verified product facts and brand claims accurately. Do
not convert marketing statements into medical promises or invent
certifications, reviews, test results, clinical evidence, product
variants or imagery.

### Research coverage and limitations

-   Homepage, Products collection, About Us, Contact Us, Lab Reports,
    two product pages, three named collections, search/cart and core
    policy pages were inspected.
-   Some pages are Shopify-rendered and dynamic. The browser text
    extraction exposes page structure and content but not every
    interactive state, exact CSS value, image `srcset`, alt text, image
    dimensions, or mobile breakpoint.
-   `robots.txt` and `sitemap.xml` could not be retrieved through the
    research browser. This means this is a strong public-site inventory,
    not a guarantee that every unpublished, blocked, account-only,
    checkout-only or unlinked URL has been discovered.
-   Product media and video links are identified where exposed by the
    product page. Some exact CDN URLs were recoverable; others need a
    second pass through browser DevTools or Shopify theme/API access.
-   The website's navigation links to a third-party Shiprocket tracking
    page. Account, wishlist, checkout, cart, search and form submission
    flows were not completed with test personal data or purchases.

------------------------------------------------------------------------

## 2. Brand and business facts captured from the website

  -----------------------------------------------------------------------
  Field                               Observed information
  ----------------------------------- -----------------------------------
  Brand                               Herbal N

  Legal/trade identity shown in       OPTIMUS LEAP (HERBAL N)
  policies                            

  Brand relationship                  Herbal N is described as a brand of
                                      Optimus Leap

  Business location                   Chennai, Tamil Nadu, India

  Manufacturing statement             About page says products are
                                      manufactured at a facility in
                                      Coonoor, Tamil Nadu

  Core positioning                    Herbal and wellness products for
                                      everyday use

  Brand tagline                       "Traditional Ingredients.
                                      Thoughtful Formulations. Everyday
                                      Wellness."

  Secondary messaging                 "Rooted in traditional herbal
                                      wisdom"; "Ancient Wisdom, Modern
                                      Formulations"; "Crafted by
                                      Certified Ayurvedic Experts"

  Customer trust claim                "Trusted by 30,000+ Happy
                                      Customers"

  Customer support email              herbalnproducts@gmail.com

  Contact phone                       +91 9940422897

  Contact page address                Optimus Leap, 38/47, Perumal Koil
                                      Street, Kallikuppam, Ambattur,
                                      Chennai -- 600063, Tamil Nadu,
                                      India

  Contact page hours                  Monday--Saturday, 9 AM--5 PM;
                                      Sunday holiday

  Store platform indicators           Shopify storefront and Shopify CDN
                                      assets

  Main currency                       INR
  -----------------------------------------------------------------------

**Data-quality note:** The Contact page shows Chennai PIN **600063**,
while the Shopify contact-information policy search result shows
**600053**. The shipping policy also displays a different direct-call
number (+91 9610786869) in one section. These must be confirmed with the
business before migration. Do not silently choose one value.

------------------------------------------------------------------------

## 3. Current site map and route inventory

### 3.1 Primary navigation

  -------------------------------------------------------------------------------
  Navigation label  URL                    Page type            Crawl status
  ----------------- ---------------------- -------------------- -----------------
  Home              `/`                    Homepage             Inspected

  Products          `/collections/all`     All-products         Inspected
                                           collection           

  About Us          `/pages/about-us`      Brand story          Inspected

  Contact Us        `/pages/contact`       Contact page         Inspected

  Lab Reports       `/pages/lab-reports`   Quality/lab-report   Inspected
                                           page                 

  Track order       External Shiprocket    Order tracking       Link observed;
                    link                                        external workflow
                                                                not tested

  Login             Shopify account route  Customer account     Link observed;
                                                                login not tested

  Register Now      Shopify account route  Customer             Link observed;
                                           registration         registration not
                                                                tested

  Wishlist          Wishlist app/page      Wishlist             Link observed;
                                                                not tested

  Cart              `/cart`                Cart                 Inspected in
                                                                empty state

  Search            `/search`              Search               Inspected in
                                                                empty-query state
  -------------------------------------------------------------------------------

### 3.2 Collection routes

  ------------------------------------------------------------------------------------
  Collection              URL                                  Products shown
  ----------------------- ------------------------------------ -----------------------
  All Products            `/collections/all`                   Natural Slim Care;
                                                               Ortho Pain Relief Oil

  Shop Weight & Power     `/collections/shop-weight-power`     Natural Slim Care

  Shop Daily Wellness     `/collections/shop-daily-wellness`   Natural Slim Care;
                                                               Ortho Pain Relief Oil

  Shop Chronic Care       `/collections/shop-chronic-care`     Collection route
                                                               discovered; text
                                                               extraction was
                                                               incomplete
  ------------------------------------------------------------------------------------

**Important:** "Shop Weight & Power", "Shop Daily Wellness" and "Shop
Chronic Care" were discovered through homepage collection/feature links.
Their presence and product assignment should be preserved only after
business confirmation. The collection naming "Chronic Care" may imply
health-condition treatment; redesign copy should be reviewed for
regulatory and claims compliance.

### 3.3 Product routes

  ---------------------------------------------------------------------------------------------------------------
  Product                 Canonical observed URL                                          Collection click
                                                                                          redirect / issue
  ----------------------- --------------------------------------------------------------- -----------------------
  Natural Slim Care       `/products/naturalslimcare`                                     Collection link
                                                                                          redirected to this
                                                                                          product

  Ortho Pain Relief Oil   `/products/aloevera-shampoo-cleans-gently-and-nourishes-hair`   URL slug is unrelated
                                                                                          to the displayed
                                                                                          product title. This is
                                                                                          a major SEO/URL hygiene
                                                                                          issue; implement a
                                                                                          correct canonical slug
                                                                                          and 301 redirect if
                                                                                          changing it.
  ---------------------------------------------------------------------------------------------------------------

### 3.4 Policy routes

  ---------------------------------------------------------------------------------
  Page                    URL                               Crawl status
  ----------------------- --------------------------------- -----------------------
  Terms of Service        `/policies/terms-of-service`      Inspected

  Privacy Policy          `/policies/privacy-policy`        Inspected

  Shipping Policy         `/policies/shipping-policy`       Inspected

  Refund Policy           `/policies/refund-policy`         Inspected

  Contact Information     `/policies/contact-information`   Search-index content
                                                            inspected
  ---------------------------------------------------------------------------------

Other standard Shopify routes such as checkout, account, order status
and app-generated wishlist routes may exist but were not fully
inspected.

------------------------------------------------------------------------

## 4. Global layout and shared interface

### 4.1 Announcement and promotional strips

The top of the site contains repeated promotional messaging:

-   "As Trusted by 30,000+ Happy Customers 🌿 Use Code HERBALN for extra
    5% off"
-   "Rooted in traditional herbal wisdom 🌿 Use Code HERBALN5 for
    additional 5% off"
-   "Trusted Ayurvedic Wellness Brand"
-   "Inspired by nature, made thoughtfully"
-   "Thoughtfully formulations for everyday wellness"

**Observed issue:** Multiple promotional statements repeat in the
extracted page header and may create visual clutter. The discount code
is inconsistent (`HERBALN` versus `HERBALN5`) and should be consolidated
into one controlled announcement. Verify which coupon is valid and
whether the offers stack.

### 4.2 Header

Observed elements:

-   Home, Products, About Us, Contact Us, Lab Reports
-   Track order
-   Login / Register
-   Wishlist
-   Language selector (English displayed)
-   Search inputs/icons
-   Cart count (initially 0)

**Redesign requirements:**

-   Create one clear desktop header with brand logo, primary navigation,
    search, account, wishlist and cart.
-   Use a compact announcement bar with one offer.
-   Add a mobile navigation drawer with visible search and cart access.
-   Ensure keyboard access, clear focus states, accessible labels and
    touch-friendly hit areas.
-   Avoid rendering multiple duplicated icon/input controls.
-   Make active navigation state clear.

### 4.3 Persistent cart/search UI

The page extraction exposes a cart drawer/section with:

-   "YOUR CART (0)"
-   Empty-cart message
-   Continue shopping
-   Suggested product: Natural Slim Care, ₹1,650
-   Subtotal
-   Taxes and shipping calculated at checkout
-   Proceed to Checkout / View Cart
-   Special instructions for seller
-   Coupon code entry

A search overlay/section includes a search field with placeholder
"Search for products, brands and more" and submit action.

**Observed defect:** Cart update button text appears as a missing
translation string: `Translation missing: en.sections.cart.update`.
Quantity control on product pages also reports a missing Shopify snippet
asset (`snippets/icon-loading.liquid`). These are implementation defects
to resolve in the redesign.

### 4.4 Trust/service strip

The homepage exposes four service promises:

-   EASY RETURNS --- "Read our return policy"
-   SUPPORT --- "Real-time chat & email support"
-   FREE SHIPPING --- "On all prepaid orders above ₹299"
-   SECURE PAYMENTS --- "All major cards & UPI accepted"

**Important conflict:** The Shipping Policy states a flat ₹70 shipping
fee for Pan-India orders below ₹649 and free shipping at ₹1,500 and
above. This conflicts with the homepage claim of free shipping on
prepaid orders above ₹299 and with the Natural Slim Care product page
statement "Free shipping is provided on all orders." Confirm the actual
current shipping rules and use one consistent rule across product, cart,
checkout, footer and policy content.

------------------------------------------------------------------------

## 5. Homepage audit

**URL:** `/`

### 5.1 Page structure observed

1.  Announcement/promotion strips.
2.  Main navigation/header.
3.  Hero/rotating messaging area:
    -   "Made to Support Your Wellness Journey"
    -   "Crafted by Certified Ayurvedic Experts"
    -   "Ancient Wisdom, Modern Formulations"
4.  Several hero/slider image links were exposed without descriptive
    text.
5.  "The Best For You" featured product section.
6.  Product cards:
    -   Natural Slim Care --- ₹1,650
    -   Ortho Pain Relief Oil --- ₹249
    -   Add to Wishlist
    -   Add to cart
    -   Quick View
7.  Customer trust section:
    -   "Trusted by Thousands"
    -   "Happy Customers"
    -   "Loved by customers across India who trust Herbal for safe and
        natural care."
8.  Benefit/trust blocks:
    -   "100% Herbal" / Pure Herbal Ingredients
    -   Herbal Formulations
    -   Pure & Natural / Safe & Effective
    -   Quality Tested / Strict Quality Control
    -   Herbal Wellness / Complete Herbal Care
9.  Instagram Shop section:
    -   Repeated Natural Slim Care content
    -   Price ₹1,650
    -   "View on Instagram" links
10. Service/benefit strip:
    -   Easy returns
    -   Support
    -   Free shipping
    -   Secure payments
11. Cart/search overlays and footer navigation.

### 5.2 Homepage content and design observations

-   The site uses plant/herbal language, green cues and
    wellness-oriented claims.
-   Featured product section is small and product-led.
-   Instagram Shop repeats the same product three times in extracted
    content.
-   The hero messaging is generic; it does not clearly explain the
    actual product range or give a strong next action.
-   Customer trust claims are present but not accompanied in the
    extracted page by review excerpts, named reviewers, review platform
    attribution or supporting proof.
-   "100% Herbal", "No harmful chemicals", "Safe & Effective", "Quality
    Tested" and "Certified Ayurvedic Experts" are claims that should
    have evidence and precise definitions before being made prominent.
-   The homepage extraction does not expose reliable hero image URLs or
    exact carousel dimensions. Capture the actual desktop and mobile
    hero media before implementation.

### 5.3 Recommended homepage structure

1.  **Announcement bar:** one verified offer and shipping threshold.
2.  **Header:** logo, Shop, Our Story, Quality & Lab Reports, Contact,
    search, account, wishlist, cart.
3.  **Hero:** real product photography, concise brand proposition, "Shop
    all products" and "Explore our ingredients".
4.  **Shop by need/category:** only business-approved categories; avoid
    disease-treatment promises.
5.  **Bestsellers:** clean product cards with real product pack images,
    size, price and verified badges.
6.  **Why Herbal N:** transparent ingredient sourcing/formulation and
    manufacturing information, with evidence.
7.  **Ingredient transparency:** ingredient names and quantities linked
    to product details.
8.  **Quality and testing:** actual reports/certifications only;
    downloadable documents with date, product/batch and lab identity.
9.  **How to use:** product-specific instructions with clear safety
    notes.
10. **Customer stories/reviews:** authentic, permissioned and
    attributable reviews.
11. **Instagram/social proof:** non-duplicated posts with meaningful
    captions and links.
12. **Delivery and support:** accurate delivery estimate, COD and
    shipping information.
13. **Newsletter/WhatsApp support CTA:** consent-based.
14. **Footer:** shop, about, contact, FAQs, shipping, returns, privacy,
    terms, social links and contact details.

------------------------------------------------------------------------

## 6. Product catalogue --- detailed content inventory

### 6.1 Natural Slim Care

**URL:** `https://herbaln.com/products/naturalslimcare`\
**Collection listing price:** ₹1,650.00 INR\
**Variant shown:** 100 gm \| Pack of 1\
**Product type shown:** Traditional Herbal Wellness Product\
**Product form:** Powder\
**Net quantity:** 100 g\
**Manufacture statement:** Made/manufactured and packed in Tamil Nadu\
**Availability:** Product page exposes add-to-cart and notify-me UI;
exact live inventory state was not reliably confirmed.

#### Product-page structure

-   Product media/gallery.
-   Product title.
-   Short introductory description.
-   Price.
-   Shipping-calculation link.
-   Wishlist.
-   Enquiry action.
-   Variant selector: "1 pack: 100gm \| Pack of 1".
-   Quantity selector.
-   Add to cart.
-   Notify me when available form.
-   Order on WhatsApp.
-   Long-form description and benefits.
-   Ingredients table/list.
-   How to use.
-   Product information/storage.
-   Shipping & delivery section.
-   Returns/refund policy link.
-   Additional product image/media.
-   Enquiry form with name, email and phone.
-   Video/gallery content labelled Day 1, Day 2, Day 3, Day 5, Day 6,
    Day 7, Day 9, Day 10, Day 11 and Day 28.
-   Related/repeated product cards.

#### Current description content

Natural Slim Care is described as a traditionally formulated herbal
wellness powder made with a selected blend of herbal ingredients. It is
presented for people who prefer a traditional approach to everyday
wellness and want to incorporate it into a regular wellness routine and
balanced lifestyle.

#### "Why Choose Natural Slim Care?" claims on current page

-   Traditional herbal formulation using selected ingredients
    traditionally used in wellness practices.
-   Simple and convenient preparation with lukewarm water.
-   Clearly declared ingredients and quantities.
-   No added preservatives.
-   Routine-friendly and intended to complement a balanced diet and
    active lifestyle.
-   Made in Tamil Nadu.

#### Ingredient declaration (per 100 g)

  Ingredient     Botanical name                 Quantity
  -------------- --------------------------- -----------
  Kadukkai       Terminalia chebula                 25 g
  Mudakathan     Cardiospermum halicacabum          15 g
  Kuppaimeni     Acalypha indica                    10 g
  Athimadhuram   Glycyrrhiza glabra                 10 g
  Milagu         Piper nigrum                       10 g
  Thippili       Piper longum                       10 g
  Inji           Zingiber officinale                10 g
  Rock Salt      Rock Salt / Indhuppu               10 g
  **Total**                                    **100 g**

**Content integrity note:** Keep ingredient names and quantities exactly
as declared unless the product owner supplies an updated approved label.
Verify botanical nomenclature and label compliance before republishing.

#### Directions currently shown

"Mix 2 level teaspoons of Natural Slim Care powder in a glass of
lukewarm water. Consume as directed on the product label and follow the
recommended serving instructions."

#### Product information currently shown

-   Net quantity: 100 g.
-   Product type: Traditional Herbal Wellness Product.
-   Storage: Store in a cool, dry place away from direct sunlight. Keep
    the container tightly closed after use.

#### Shipping/returns text currently shown on this product page

-   Orders processed promptly after confirmation.
-   Delivery typically 2--3 working days depending on location.
-   Free shipping is provided on all orders.
-   Customers are advised to review Refund and Return Policy.

**Conflict:** These delivery and shipping statements do not align with
the dedicated Shipping Policy. Reconcile before redesign.

#### Product-media observations

-   Main product media link resolves to a Shopify preview-video
    thumbnail.
-   A large product poster is directly inspectable (asset inventory
    below).
-   A sequence of video assets is labelled Day 1, 2, 3, 5, 6, 7, 9, 10,
    11 and 28.
-   The page also repeats a Natural Slim Care image/card in an "Explore
    more" style area.
-   Exact gallery ordering and all image variants should be recorded
    from the live Shopify product media list before migration.

#### Redesign content layout

1.  Breadcrumbs: Home / Products / Natural Slim Care.
2.  Left: high-resolution product gallery, thumbnails, zoom, poster and
    video.
3.  Right: title, concise factual description, price, pack size,
    availability, quantity, Add to Cart, Buy Now and WhatsApp enquiry.
4.  Shipping estimate by PIN code and accurate COD availability.
5.  Key facts row: 100 g, powder, made/packed in Tamil Nadu (confirm
    exact wording).
6.  Overview.
7.  Full ingredient table with common name, botanical name and quantity.
8.  Directions and storage.
9.  Label and quality documents.
10. FAQs and safety information approved by product owner.
11. Related products.
12. Reviews, only if genuine and verifiable.

**Claims guardrail:** "Natural Slim Care" is a product name. Do not
invent or add weight-loss, fat-burning, detoxification,
disease-treatment or guaranteed-result claims. Do not fabricate
before/after imagery or customer outcomes.

------------------------------------------------------------------------

### 6.2 Ortho Pain Relief Oil

**Displayed product title:** Ortho Pain Relief Oil\
**Observed canonical URL:**
`https://herbaln.com/products/aloevera-shampoo-cleans-gently-and-nourishes-hair`\
**URL warning:** The slug says "aloevera shampoo..." despite the page
title being Ortho Pain Relief Oil. Create a clean slug such as
`/products/ortho-pain-relief-oil` only with an SEO redirect plan and
owner approval.\
**Price:** ₹249.00 INR\
**Variant shown:** 50 ml \| Pack of 1\
**Product form:** Oil\
**Size chart link:** Present\
**Page actions:** Wishlist, Enquiry, quantity, Add to Cart, notify-me
form, Order on WhatsApp.

#### Ingredients and benefits text currently shown

1.  **Pungam Oil** --- page says it reduces inflammation and muscle
    pain.
2.  **Iluppai Oil** --- page says it nourishes tissues and supports
    healing.
3.  **Castor Oil** --- page says it penetrates deeply to reduce
    inflammation, enhance circulation and relax stiff muscles.
4.  **Veppalai Oil** --- page says it relieves tension and supports
    detoxification.
5.  **Veliparuthi** --- page says it promotes flexibility and joint
    comfort.
6.  **Mudakathan** --- page says it supports mobility and long-term
    joint health.

#### Usage instructions currently shown

1.  Shake the bottle well before use.
2.  Take a small amount on the palm.
3.  Gently massage onto the affected joint or muscle.
4.  Use circular motions with steady, even pressure.
5.  Massage until absorbed and the skin feels comfortably warm.

#### Further explanatory claims currently shown

The page contains claims about gentle soothing relaxation,
microcirculation, muscle discomfort, muscle tension/spasms, joint
stiffness, lubrication and circulation. These are existing website
claims, not independently verified efficacy findings.

**Redesign/legal content guardrail:** Have all therapeutic,
anti-inflammatory, analgesic, detoxification, healing and joint-health
claims reviewed by the responsible regulatory/legal expert. Do not make
the claims stronger or present them as clinically proven without
evidence. Add warnings, external-use instructions, patch-test advice,
contraindications and label directions only after the product owner
provides approved wording.

#### Product page structure

-   Product title and short summary.
-   Price and shipping-calculation link.
-   Wishlist and enquiry.
-   Variant selector / size chart.
-   Quantity selector.
-   Add to cart.
-   Notify-me form.
-   WhatsApp order CTA.
-   Ingredients & Benefits.
-   Usage steps.
-   Explanatory benefit paragraphs.
-   Product image.
-   Variant summary: 50 ml \| Pack of 1 -- ₹249.
-   Enquiry form.
-   Related product and cart content.

#### Media

-   Product image link is present.
-   Directly observed image URL:
    `https://herbaln.com/cdn/shop/files/orthopainoilherbaln1_50x.png?v=1782109982`
-   The URL is a 50px thumbnail rendition, not a suitable production
    image. Retrieve the original/high-resolution Shopify CDN rendition
    using the product media source.
-   Do not use the thumbnail URL as the new product hero image.

#### Redesign content layout

1.  Product gallery with full-resolution bottle, packaging, texture and
    usage photography (only assets supplied/approved by brand).
2.  Title, 50 ml, ₹249, stock and purchase actions.
3.  Short factual overview.
4.  Ingredient table and approved descriptions.
5.  Directions for external use and approved warnings.
6.  Product label / quality information.
7.  Shipping, returns and FAQ.
8.  Related products.

------------------------------------------------------------------------

## 7. Collections and catalogue behavior

### All Products --- `/collections/all`

-   Page title: Products.
-   Filter button.
-   Result count: 1--2 of 2 Results.
-   Sort selector.
-   Clear all.
-   Product cards with wishlist, add-to-cart and quick-view controls.
-   Availability filter: In stock / Out of stock.
-   Price filter with observed range ₹0--₹1,650.
-   About Our Brand block.
-   Shared footer/cart/search content.

### Shop Weight & Power --- `/collections/shop-weight-power`

-   One product: Natural Slim Care.
-   Filter/sort UI.
-   Availability and price controls.
-   About Our Brand block.

### Shop Daily Wellness --- `/collections/shop-daily-wellness`

-   Two products: Natural Slim Care and Ortho Pain Relief Oil.
-   Filter/sort UI.
-   Availability and price controls.
-   About Our Brand block.

### Shop Chronic Care --- `/collections/shop-chronic-care`

-   Route discovered from homepage.
-   Crawl output incomplete; product assignment and copy need
    visual/browser verification.
-   Preserve route only if this is an active approved category.

### Recommended collection template

-   Breadcrumb and clear title.
-   Short category intro (approved copy).
-   Product count.
-   Sort and filter controls.
-   Responsive product grid.
-   Product cards with consistent image ratios.
-   Empty-results state and clear filters.
-   Pagination or load-more behavior.
-   SEO title/description and collection image.
-   No duplicated "About Our Brand" block on every collection if it
    creates unnecessary repetition.

------------------------------------------------------------------------

## 8. About Us page

**URL:** `/pages/about-us`

### Current content inventory

**Heading:** About Herbal N

Herbal N is described as a brand of Optimus Leap, a herbal and wellness
brand based in Chennai, Tamil Nadu. It focuses on herbal, personal-care
and wellness products for customers who value simplicity, quality and
traditional ingredients.

The page says the brand combines traditional knowledge with modern
quality practices and aims to make products convenient for everyday
routines. It describes consistency and customer-focused service across
product selection, formulation, packaging and delivery.

#### Our Mission

Make herbal and wellness products accessible, practical and convenient
for everyday use.

The page lists these objectives:

-   Develop products using carefully selected ingredients.
-   Follow appropriate quality and food-safety practices.
-   Present product information clearly and transparently.
-   Make traditional herbal formulations more convenient for modern
    lifestyles.
-   Build long-term customer relationships through reliable products and
    service.

#### Our Vision

Build a trusted Indian herbal and wellness brand combining traditional
knowledge with responsible product development and modern customer
service.

#### Why Choose Herbal N?

-   Thoughtfully Selected Ingredients.
-   Transparency.
-   Quality-Focused Manufacturing --- products are stated to be
    manufactured at a facility in Coonoor, Tamil Nadu.
-   Convenient Delivery --- direct-to-customer delivery across Tamil
    Nadu and courier partners where available.
-   Customer Support.
-   Customer First.

#### Our Commitment

The page emphasizes simple, transparent wellness products that are easy
to incorporate into everyday life and continuous improvement while
staying connected to traditional herbal ingredients.

**Closing line:** "Herbal N --- Traditional Ingredients. Thoughtful
Formulations. Everyday Wellness."

### Redesign opportunity

-   Add a clear brand story and founder/company context only if
    supplied.
-   Show real manufacturing/facility imagery only with permission.
-   Explain quality processes with evidence.
-   Link each product to its ingredients and documentation.
-   Use a simple timeline or "how we work" section if factual milestones
    are supplied.
-   Keep the existing mission and vision meaning intact.

------------------------------------------------------------------------

## 9. Contact Us page

**URL:** `/pages/contact`

### Content and form

Intro copy: "Get in touch and let us know how we can help. Have a
question but aren't sure who to contact? Get in touch and a member of
our team will reach out to you."

Form fields exposed:

-   Name
-   Email
-   Phone Number
-   Subject
-   Message / additional input (the page extraction shows an additional
    input without a reliable label; verify in browser)

### Contact details

-   Address: Optimus Leap, 38/47, Perumal Koil Street, Kallikuppam,
    Ambattur, Chennai -- 600063, Tamil Nadu, India.
-   Phone: +91 9940422897.
-   Email: Herbalnproducts@gmail.com.
-   Opening hours: Monday--Saturday, 9 AM--5 PM; Sunday holiday.
-   "Stay Connected" section.

### Redesign requirements

-   Use a two-column desktop layout: contact form and contact
    information.
-   On mobile, stack the information before/after the form logically.
-   Add accessible field labels, validation, success/error states and
    spam protection.
-   Use click-to-call, mailto and WhatsApp links.
-   Embed a map only after address/PIN confirmation.
-   Include expected response time only if the company confirms it.

------------------------------------------------------------------------

## 10. Lab Reports page

**URL:** `/pages/lab-reports`

### Current content

The page is very minimal: heading "Lab Reports" and one branded
image/poster. The poster communicates that lab reports "will be
displayed in this space" and "Soon!", while stating a commitment to
transparency and quality standards.

The poster visually lists:

-   FSSAI License
-   AYUSH Manufacturing License
-   GMP Certified Facility
-   Lab Tested
-   Natural & Safe

**Critical observation:** The page currently appears to announce future
availability of lab reports rather than providing downloadable
product-specific reports. The graphic's claims should not be treated as
proof documents.

### Redesign opportunity

Create a genuine Quality & Transparency hub:

-   Product selector.
-   Report/document title.
-   Product name and batch/lot number.
-   Testing laboratory name and accreditation (where applicable).
-   Report issue date and validity/expiry where applicable.
-   Downloadable PDF.
-   Certificate/license document and number.
-   Clear distinction between facility certifications, manufacturing
    licenses, product test reports and ingredient information.
-   "Report not yet available" state if a document is not published.
-   Never create fake certificates, report numbers, lab names,
    signatures or test results.

------------------------------------------------------------------------

## 11. Search, cart, account, wishlist and checkout

### Search --- `/search`

-   Search heading/prompt: "What are you looking for?"
-   Empty query currently returns no results.
-   Shared search input placeholder: "Search for products, brands and
    more".
-   Search submit control.
-   Search overlay includes irrelevant "Popular Searches" for apparel
    products in extracted footer content. This is a major
    relevance/content-cleanup issue.

**Redesign:** Product-only suggestions, relevant product names, spelling
tolerance, recent searches, no-results guidance and clear search button.

### Cart --- `/cart`

Observed empty state:

-   Cart title.
-   Loading placeholder.
-   Special instructions for seller.
-   Coupon code.
-   Shipping estimates: country, province, postal/ZIP.
-   Subtotal ₹0.
-   Taxes and shipping calculated at checkout.
-   Proceed to Checkout.
-   Continue shopping.

**Redesign:** Clear line items, thumbnail, variant, quantity control,
remove action, subtotal, shipping/tax disclosure, coupon validation,
delivery estimate, COD eligibility and secure checkout. Preserve cart
between sessions only with appropriate privacy/security design.

### Account / registration

-   Login and Register Now links are visible.
-   Actual account flows were not completed.
-   Confirm whether Shopify customer accounts are classic or new
    customer accounts before migration.

### Wishlist

-   Wishlist entry point and product-card wishlist actions are visible.
-   Exact app/provider and persistence behavior not identified.
-   Reimplement only after determining whether guest and logged-in
    wishlist behavior is expected.

### Checkout and payment

The terms page says payments may include credit cards, debit cards, net
banking, wallets, UPI, QR codes and COD. Checkout was not completed.
Confirm active payment gateway, COD rules, tax handling, order
confirmation and webhook behavior before rebuilding.

------------------------------------------------------------------------

## 12. Policy and operational content inventory

### 12.1 Shipping Policy --- `/policies/shipping-policy`

Effective date shown: June 19, 2025.

Current policy content states:

-   Same-day delivery in many Tamil Nadu locations, typically 3--5 hours
    after order confirmation.
-   Local delivery via authorized commission-based delivery partners
    with local stock.
-   COD available for all same-day deliveries.
-   Standard courier delivery:
    -   Tamil Nadu: 3--5 business days.
    -   Other states: 3--7 business days.
-   COD available for most courier shipments, subject to serviceable PIN
    codes.
-   Products packed in sealed plastic containers and tamper-proof
    courier packaging.
-   Same-day delivery updates via WhatsApp/phone.
-   Courier tracking via SMS/WhatsApp after dispatch.
-   Same-day shipping charges may vary and are shown at checkout.
-   Pan-India orders below ₹649: flat ₹70 shipping.
-   Pan-India orders ₹1,500 and above: free shipping.
-   Failed delivery attempts may be rescheduled.
-   Contact email herbalnproducts@gmail.com.
-   The policy lists direct call +91 9610786869 and WhatsApp +91
    9940422897.
-   Support hours Monday--Friday 10 AM--5 PM; Saturday 9 AM--4 PM.

### 12.2 Refund Policy --- `/policies/refund-policy`

Current content states:

-   Cancellation permitted before dispatch.
-   Contact support via email, phone or WhatsApp.
-   Approved pre-dispatch refunds processed within 24--72 business hours
    to original payment method.
-   Once shipped, cancellation is not permitted and refunds are not
    applicable after dispatch.
-   Post-delivery returns/refunds are not accepted except damaged or
    wrong products.
-   Report damaged/wrong product within 2 days of delivery.
-   Customer should share order ID, issue details, product photos and
    invoice.
-   Eligible cases may be picked up and replaced; refund considered if
    replacement is not possible.
-   No return/replacement for used/opened/tampered items, missing
    packaging/labels/barcodes/free gifts, requests after 2 days, COD
    orders or free gifts.
-   Refund may take an additional 2--3 business days to appear after
    processing.
-   No cash refunds for COD.
-   Support hours Monday--Friday 10 AM--5 PM; Saturday 9 AM--4 PM.

### 12.3 Privacy Policy --- `/policies/privacy-policy`

Effective date shown: June 19, 2025.

Current policy says data may be collected through orders, support
calls/emails/WhatsApp, contact/inquiry forms and newsletter/marketing
subscriptions.

Data categories listed:

-   Name, email, mobile number.
-   Billing/shipping address.
-   Payment transaction records (not card details).
-   Communication records.
-   Feedback/reviews.
-   IP address, browser/device information, cookies and usage data.

Purposes include order fulfilment, support, payment records, order
updates/offers where consented, website improvement and fraud
prevention. Policy says the company does not sell/rent personal
information and may share limited information with logistics partners,
payment gateways and authorities where legally required. It describes
access/correction/withdrawal/deletion rights, subject to legal and
transactional requirements. It references the DPDP Act, 2023.

### 12.4 Terms of Service --- `/policies/terms-of-service`

Effective date shown: June 19, 2025.

Topics include:

-   Eligibility and minors using the website under guardian supervision.
-   Updates to terms.
-   Personal-use products and no resale without written consent.
-   Customer communications and marketing opt-out.
-   Intellectual property ownership of content, trademarks, designs,
    logos and packaging.
-   Payment methods and prices.
-   Delivery/shipping.
-   Account management.
-   Lawful website use and security.
-   Product availability.
-   Tracking updates.
-   Warranty disclaimer and limitation of liability.
-   Indemnification.
-   Privacy.
-   Force majeure.
-   Indian law and Chennai jurisdiction.
-   Termination.

### Policy redesign requirements

-   Keep policy pages easy to read and accessible from every footer.
-   Use a consistent policy layout with contents/anchors and effective
    date.
-   Make policy copy consistent with checkout behavior.
-   Confirm all phone numbers, addresses, shipping thresholds, refund
    rules and delivery claims with the business.
-   Have policy/legal copy reviewed before launch; this document is an
    inventory, not legal advice.

------------------------------------------------------------------------

## 13. Image, poster and video asset inventory

The site uses Shopify CDN media. The following assets were explicitly
exposed or visually inspected during the crawl.

### 13.1 Confirmed direct image assets

  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Asset             Observed URL                                                                                                                       Page/use          Notes
  ----------------- ---------------------------------------------------------------------------------------------------------------------------------- ----------------- -------------------------------
  Natural Slim Care `https://cdn.shopify.com/s/files/1/0714/6330/5286/files/Wesbsite_poster_of_Natural_Slim_care.png?v=1788444070`                     Natural Slim Care Directly inspected. Square
  poster                                                                                                                                               product page      1000×1000 image in browser
                                                                                                                                                                         preview. Poster has product tub
                                                                                                                                                                         centered, ingredient callouts
                                                                                                                                                                         around it, herbal ingredients
                                                                                                                                                                         at bottom and light green
                                                                                                                                                                         botanical background.

  Lab Reports       `https://cdn.shopify.com/s/files/1/0714/6330/5286/files/Lab_Reports.png?v=1786985027`                                              Lab Reports page  Directly inspected. 1000×667
  poster                                                                                                                                                                 preview. Green/orange branding;
                                                                                                                                                                         says reports coming soon; lists
                                                                                                                                                                         license/certification/testing
                                                                                                                                                                         claims.

  Ortho Pain Relief `https://herbaln.com/cdn/shop/files/orthopainoilherbaln1_50x.png?v=1782109982`                                                     Ortho product     Directly exposed 50px thumbnail
  Oil thumbnail                                                                                                                                        page              rendition; fetch original
                                                                                                                                                                         high-resolution media before
                                                                                                                                                                         use.

  Natural Slim Care `https://herbaln.com/cdn/shop/files/preview_images/f0c4d41354d04e21a0b5ac8110a38587.thumbnail.0000000000_small.jpg?v=1787840485`   Natural Slim Care Browser reported URL; exact
  video thumbnail                                                                                                                                      product media     image was not visually
                                                                                                                                                                         inspected. Thumbnail only.

  Natural Slim Care `https://herbaln.com/cdn/shop/files/preview_images/f0c4d41354d04e21a0b5ac8110a38587.thumbnail.0000000000_50x.jpg?v=1787840485`     Natural Slim Care Tiny thumbnail; not for
  tiny thumbnail                                                                                                                                       product media     production.
  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

### 13.2 Natural Slim Care video/gallery labels

Product page exposes the following video links:

-   Day 1.mp4
-   Day 2.mp4
-   Day 3.mp4
-   Day 5.mp4
-   Day 6.mp4
-   Day 7.mp4
-   Day 9.mp4
-   Day 10.mp4
-   Day 11.mp4
-   Day 28.mp4

The extracted page also shows repeated Natural Slim Care image cards and
"Shop Now" links. Retrieve original video URLs, duration, dimensions,
poster frames and associated captions from Shopify product media before
migration. Confirm permission/rights and whether these videos are
customer testimonials, progress updates, demonstrations or another
content type. Do not infer results or publish health-outcome
implications from the filenames alone.

### 13.3 Homepage media inventory still to capture

Homepage exposes several image/slider links with no useful alt text in
the text extraction. Capture all of the following from a full
browser/Shopify asset crawl:

-   Brand logo (header and footer versions).
-   Desktop hero slides.
-   Mobile hero slides.
-   Any category/collection banners.
-   Product card image for Natural Slim Care.
-   Product card image for Ortho Pain Relief Oil.
-   Instagram Shop images and linked post URLs.
-   Trust/feature icons.
-   Footer/social icons.
-   Favicon and social sharing/OG image.

### 13.4 Asset extraction specification for the implementation agent

For every asset, store:

  -----------------------------------------------------------------------
  Field                               Description
  ----------------------------------- -----------------------------------
  `asset_id`                          Stable internal identifier

  `filename`                          Original filename

  `source_url`                        Original Shopify CDN URL

  `source_page`                       Page where asset is used

  `asset_type`                        Logo, hero, poster, product,
                                      lifestyle, ingredient, video, icon,
                                      etc.

  `width` / `height`                  Actual pixel dimensions

  `aspect_ratio`                      Width divided by height

  `format`                            AVIF/WebP/JPG/PNG/MP4 etc.

  `alt_text`                          Accurate descriptive alt text

  `role`                              Hero, gallery primary, thumbnail,
                                      card, background, social

  `product_id`                        Related product if applicable

  `variant`                           Shopify CDN size/crop variant

  `rights_status`                     Approved / unknown / requires
                                      permission

  `notes`                             Quality, crop, duplicate,
                                      replacement needed
  -----------------------------------------------------------------------

**Asset rules:**

-   Prefer original high-resolution files, not `50x`, `_small`,
    thumbnail or preview renditions.
-   Preserve the source URL and filename for traceability.
-   Download and archive only assets the business owns or has permission
    to reuse.
-   Avoid hotlinking old Shopify assets as a long-term strategy unless
    intentionally retaining Shopify CDN.
-   Generate responsive optimized derivatives only after originals are
    archived.
-   Use meaningful filenames and alt text.
-   Keep poster text readable; do not crop ingredient labels or product
    names.
-   Do not fabricate testimonials, before/after photos, certifications
    or product pack variants.

------------------------------------------------------------------------

## 14. Current UI and functional issues to address

  ------------------------------------------------------------------------------------------------
  Issue                   Evidence observed                                Priority
  ----------------------- ------------------------------------------------ -----------------------
  Inconsistent shipping   Homepage says prepaid orders above ₹299; policy  Critical
  promises                says ₹70 below ₹649 and free at ₹1,500; product  
                          page says free shipping on all orders            

  Product URL mismatch    Ortho Pain Relief Oil page uses an aloe-vera     High
                          shampoo slug                                     

  Missing translation     Cart update button shows                         Medium
  string                  `Translation missing: en.sections.cart.update`   

  Missing Liquid snippet  Quantity UI reports missing                      High
                          `snippets/icon-loading.liquid`                   

  Lab report page is a    No actual reports visible in page extraction     High for trust
  "Soon" poster                                                            

  Repeated announcement   Multiple similar promotional strips              Medium
  copy                                                                     

  Discount-code           HERBALN and HERBALN5 both shown                  High
  inconsistency                                                            

  Search popular searches Apparel products shown in Herbal N search        High
  unrelated               overlay/footer                                   

  Instagram product       Same Natural Slim Care content repeats           Medium
  repetition                                                               

  Contact address         Contact page 600063 vs policy contact            Critical
  mismatch                information 600053                               

  Phone number mismatch   Contact page +91 9940422897 vs shipping policy   Critical
                          direct call +91 9610786869                       

  Product claims need     Health-related benefit language and broad        Critical
  substantiation          quality claims                                   

  Trust statements need   30,000+ customers, 100% herbal, quality tested,  High
  evidence                expert-crafted                                   

  Collection taxonomy     "Chronic Care" and "Weight & Power" labels need  Medium
  needs confirmation      business/claims review                           

  Incomplete crawl of     Login, wishlist, checkout, external tracking and Medium
  dynamic flows           interactive forms not completed                  
  ------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

## 15. Recommended redesign direction

### 15.1 Visual identity direction

**Creative direction:** Modern botanical science with an approachable
Indian herbal identity.

Desired feel:

-   Premium, calm, natural and trustworthy.
-   Modern e-commerce clarity rather than a generic "green wellness"
    template.
-   Warm neutral surfaces with deep botanical green and restrained
    orange accents drawn from the existing Herbal N identity.
-   Strong, legible typography.
-   High-quality product photography and ingredient imagery.
-   Clear distinction between brand storytelling, product facts and
    verified quality evidence.

Suggested starting palette (design proposal, not measured from current
CSS):

  -----------------------------------------------------------------------
  Token                   Suggested value         Usage
  ----------------------- ----------------------- -----------------------
  Deep botanical green    `#123F2A`               Primary brand,
                                                  headings, navigation

  Leaf green              `#477A45`               Secondary actions,
                                                  ingredient highlights

  Soft sage               `#E7EFE3`               Soft backgrounds

  Warm ivory              `#FAF8F1`               Main page background

  Herbal orange           `#E99A27`               Small accent/brand
                                                  highlight

  Charcoal                `#252B26`               Body text

  Muted gray              `#6F776F`               Secondary text

  Border                  `#E1E6DE`               Dividers/cards
  -----------------------------------------------------------------------

Do not assume these are the existing brand hex codes; sample the
official logo and current CSS before finalizing tokens.

### 15.2 Typography proposal

-   Display/headline: refined contemporary serif or humanist display
    face for selected editorial headings.
-   UI/body: highly readable sans-serif.
-   Use a restrained type scale and avoid all-caps paragraphs.
-   Verify Tamil script support if Tamil-language pages are planned.
-   Maintain WCAG-compliant contrast and scalable text.

### 15.3 Photography direction

-   Product pack shots on clean warm-neutral backgrounds.
-   Ingredient photography that corresponds exactly to declared
    ingredients.
-   Lifestyle imagery showing real, permissioned product use without
    implying guaranteed medical outcomes.
-   Manufacturing/quality imagery only from the actual facility and with
    permission.
-   Consistent light direction, crop, shadows and scale across product
    cards.
-   Use actual packaging as the source of truth; never generate altered
    labels or fictitious certification marks.

### 15.4 Component system

-   AnnouncementBar
-   SiteHeader
-   DesktopNavigation
-   MobileNavigationDrawer
-   SearchOverlay
-   ProductCard
-   ProductGallery
-   ProductPrice
-   VariantSelector
-   QuantitySelector
-   AddToCartButton
-   BuyNowButton
-   WishlistButton
-   CartDrawer
-   CartLineItem
-   CartSummary
-   FilterSidebar / FilterDrawer
-   SortSelect
-   TrustStrip
-   IngredientTable
-   QualityDocumentCard
-   ReviewCard
-   FAQAccordion
-   ContactForm
-   NewsletterForm
-   Footer
-   Breadcrumbs
-   Toast / inline feedback
-   Loading / empty / error states

------------------------------------------------------------------------

## 16. Proposed information architecture

### Main navigation

-   Home
-   Shop
    -   All Products
    -   Shop Daily Wellness (subject to category confirmation)
    -   Shop Weight & Power (subject to claims/category confirmation)
    -   Shop Chronic Care (do not publish until category and claims
        approved)
-   Our Story
-   Quality & Lab Reports
-   Contact

### Utility navigation

-   Search
-   Account
-   Wishlist
-   Cart
-   Track Order

### Footer

-   Shop all
-   About Herbal N
-   Contact us
-   Quality & Lab Reports
-   FAQs
-   Shipping & Delivery
-   Return & Refund Policy
-   Privacy Policy
-   Terms of Service
-   Instagram/social
-   Email, phone and verified business address
-   Newsletter consent and privacy notice

------------------------------------------------------------------------

## 17. Page-by-page implementation requirements

### Homepage

-   Hero with real brand/product photography.
-   Clear CTA.
-   Category/product discovery.
-   Featured products.
-   Brand differentiators with evidence.
-   Ingredient transparency.
-   Quality documentation.
-   Reviews/social proof.
-   Delivery and support.
-   Newsletter/social section.
-   Full footer.

### Collection page

-   Title, intro and banner.
-   Breadcrumbs.
-   Filter and sort.
-   Product grid.
-   Product card quick actions.
-   Empty state.
-   Responsive layout.
-   SEO metadata.

### Product detail page

-   Gallery with original assets and video.
-   Product title, price, variant, availability.
-   Purchase actions.
-   Shipping estimate.
-   Short summary.
-   Ingredients, quantity and usage.
-   Storage and warnings approved by owner.
-   Quality documents.
-   Delivery and returns.
-   FAQs.
-   Related products.
-   Structured product metadata and SEO.

### About page

-   Brand story, mission, vision.
-   Verified company/facility details.
-   Quality approach.
-   Product philosophy.
-   Link to products and quality documents.

### Contact page

-   Validated contact form.
-   Correct contact details.
-   Business hours.
-   Phone/email/WhatsApp.
-   Map after address verification.
-   Success/error states.

### Quality / Lab Reports page

-   Product-specific report listing.
-   Actual PDF downloads.
-   Certificate and report metadata.
-   Document version/date.
-   No placeholder "Soon" as the only content if documents are
    available.

### Search

-   Product autocomplete.
-   Relevant suggestions.
-   No-results state.
-   Search results page with sort/filter.

### Cart and checkout

-   Quantity updates and remove.
-   Coupon validation.
-   Correct shipping calculation.
-   COD eligibility.
-   PIN code serviceability.
-   Payment methods.
-   Order summary and clear error states.

### Account / wishlist / order tracking

-   Decide whether Shopify customer accounts are retained or replaced.
-   Secure authentication and customer data handling.
-   Persistent wishlist behavior.
-   Order tracking with verified carrier integration.

### Policy pages

-   Keep approved content and dates.
-   Correct contact information.
-   Ensure policy behavior matches checkout.

------------------------------------------------------------------------

## 18. SEO, accessibility, performance and analytics

### SEO

-   Fix Ortho Pain Relief Oil URL slug and create 301 redirect from the
    old route.
-   Unique title and meta description for every product, collection and
    static page.
-   Canonical URLs.
-   Product, Organization, Breadcrumb and Article/FAQ structured data
    only where valid.
-   Product image alt text.
-   Open Graph/social images.
-   XML sitemap and robots rules.
-   Avoid indexing empty search results and duplicate filter URLs.
-   Preserve current URLs where practical to protect existing rankings.

### Accessibility

-   Semantic landmarks and heading order.
-   Keyboard-operable navigation, dialogs, gallery and filters.
-   Visible focus states.
-   Accessible form labels and errors.
-   Appropriate image alt text.
-   Sufficient color contrast.
-   Reduced-motion support.
-   Screen-reader announcements for cart updates.

### Performance

-   Responsive images using AVIF/WebP where supported.
-   Correct `srcset` and `sizes`.
-   Lazy-load below-the-fold images.
-   Prioritize hero/LCP image.
-   Avoid excessive carousel autoplay and third-party scripts.
-   Reserve image dimensions to reduce layout shift.
-   Optimize video posters and defer video playback.
-   Measure Core Web Vitals on mobile and desktop.

### Analytics/events

Define events for:

-   `view_item_list`
-   `select_item`
-   `view_item`
-   `search`
-   `add_to_wishlist`
-   `remove_from_wishlist`
-   `add_to_cart`
-   `remove_from_cart`
-   `view_cart`
-   `begin_checkout`
-   `add_shipping_info`
-   `add_payment_info`
-   `purchase`
-   `contact_form_submit`
-   `whatsapp_click`
-   `track_order_click`
-   `download_lab_report`

Implement consent and privacy controls appropriate to the site's actual
tracking stack and applicable law.

------------------------------------------------------------------------

## 19. Recommended crawl and asset-capture checklist for the next pass

This list is intentionally explicit so an implementation agent can
complete the remaining work without guessing.

### Browser capture

-   [ ] Full-page desktop screenshot for every route.
-   [ ] Full-page mobile screenshot for every route.
-   [ ] Tablet layout capture.
-   [ ] Header open/closed states.
-   [ ] Search overlay and actual search results.
-   [ ] Cart drawer with an item.
-   [ ] Product quick-view modal.
-   [ ] Wishlist state.
-   [ ] Product gallery thumbnails and zoom.
-   [ ] Variant selection.
-   [ ] Quantity validation.
-   [ ] Notify-me form.
-   [ ] Enquiry form.
-   [ ] Contact form validation/success.
-   [ ] Filter and sort interactions.
-   [ ] Login/register screens.
-   [ ] Checkout up to (but not including) a real payment.
-   [ ] Order tracking external destination.
-   [ ] Footer and all footer links.

### Asset extraction

-   [ ] Logo SVG/PNG, all variants.
-   [ ] Favicon.
-   [ ] OG/social image.
-   [ ] Homepage desktop/mobile banners.
-   [ ] All homepage section images.
-   [ ] Both product image galleries at original resolution.
-   [ ] All product posters and ingredient graphics.
-   [ ] All product videos and poster frames.
-   [ ] Lab report poster and any actual PDF documents.
-   [ ] Instagram Shop source posts.
-   [ ] Trust icons and payment icons.
-   [ ] Fonts and licenses.
-   [ ] Image dimensions, format, alt text and source page.

### Business verification

-   [ ] Confirm exact address and PIN code.
-   [ ] Confirm primary phone and alternate phone.
-   [ ] Confirm customer support hours.
-   [ ] Confirm shipping threshold and charges.
-   [ ] Confirm COD rules and PIN-code serviceability.
-   [ ] Confirm delivery ETA by region.
-   [ ] Confirm discount code and stacking rules.
-   [ ] Confirm product prices and inventory.
-   [ ] Confirm Natural Slim Care ingredient label and directions.
-   [ ] Confirm Ortho Pain Relief Oil ingredients, directions and
    claims.
-   [ ] Obtain real lab reports/certificates and permission to publish.
-   [ ] Confirm customer-count and review claims.
-   [ ] Confirm category names and category/product assignment.

------------------------------------------------------------------------

## 20. Suggested implementation phases

### Phase 1 --- Source-of-truth and content freeze

-   Verify company/contact/shipping information.
-   Verify product labels, prices, variants and inventory.
-   Collect original assets.
-   Approve claims and policy content.
-   Confirm Shopify integrations and data migration scope.

### Phase 2 --- Design system and responsive shell

-   Finalize logo use, colors, type and spacing.
-   Build responsive header, footer and navigation.
-   Implement buttons, cards, forms, drawers, modals and feedback
    states.

### Phase 3 --- Commerce experience

-   Homepage.
-   Collection pages.
-   Product detail pages.
-   Search.
-   Wishlist.
-   Cart and checkout.
-   Account and order tracking integration.

### Phase 4 --- Brand and trust pages

-   About.
-   Contact.
-   Quality & Lab Reports.
-   Policies and FAQs.

### Phase 5 --- SEO, accessibility and performance

-   Redirects and metadata.
-   Structured data.
-   Accessibility audit.
-   Core Web Vitals.
-   Analytics and consent.

### Phase 6 --- QA and launch

-   Desktop/mobile/browser QA.
-   Cart/checkout test cases.
-   Payment/COD test cases.
-   Forms and email delivery.
-   Order confirmation and tracking.
-   Inventory sync.
-   Redirect validation.
-   Backup and rollback plan.

------------------------------------------------------------------------

## 21. Acceptance criteria for the redesigned website

-   Every approved current page has a mapped destination.
-   Every current product and approved product variant is preserved.
-   Product prices, ingredients, sizes and usage instructions match
    approved source data.
-   No invented medical claims, lab results, reviews or certifications.
-   All images use approved high-resolution source assets.
-   No unrelated apparel search suggestions remain.
-   Shipping and contact details are consistent site-wide.
-   Ortho Pain Relief Oil has a correct canonical URL and legacy
    redirect.
-   Header, search, filters, wishlist, cart and forms work on desktop
    and mobile.
-   Checkout totals and shipping rules match the approved policy.
-   All policy pages are linked in the footer.
-   All pages have appropriate metadata, semantic structure and
    accessible controls.
-   Analytics events are tested.
-   No broken image, missing translation or missing Liquid asset errors
    remain.

------------------------------------------------------------------------

## 22. Source URL register

Primary pages:

-   Homepage: https://herbaln.com/
-   Products: https://herbaln.com/collections/all
-   About: https://herbaln.com/pages/about-us
-   Contact: https://herbaln.com/pages/contact
-   Lab Reports: https://herbaln.com/pages/lab-reports
-   Natural Slim Care: https://herbaln.com/products/naturalslimcare
-   Ortho Pain Relief Oil (current mismatched slug):
    https://herbaln.com/products/aloevera-shampoo-cleans-gently-and-nourishes-hair
-   Shop Weight & Power:
    https://herbaln.com/collections/shop-weight-power
-   Shop Daily Wellness:
    https://herbaln.com/collections/shop-daily-wellness
-   Shop Chronic Care: https://herbaln.com/collections/shop-chronic-care
-   Search: https://herbaln.com/search
-   Cart: https://herbaln.com/cart

Policies:

-   Terms: https://herbaln.com/policies/terms-of-service
-   Privacy: https://herbaln.com/policies/privacy-policy
-   Shipping: https://herbaln.com/policies/shipping-policy
-   Refund: https://herbaln.com/policies/refund-policy
-   Contact information:
    https://herbaln.com/policies/contact-information

### Research evidence references

The crawl was performed against the live public site. Key extracted
content came from the routes above. Product and policy text should be
rechecked against the live pages immediately before implementation
because prices, stock, policies and promotional offers can change.

------------------------------------------------------------------------

## 23. Final handoff instruction to the redesign agent

Treat this document as the **content and route inventory**, not as
permission to copy unsupported claims or use low-resolution thumbnails.
Before building, complete the remaining asset capture checklist and
verify every conflict called out in this report with the Herbal N
business owner.

The redesign should preserve Herbal N's actual identity, product
information and customer operations while materially improving clarity,
trust, navigation, visual consistency, mobile usability and conversion
flow. When source information is missing, mark it as "needs
confirmation" rather than inventing a value.
