export type BenefitIconKey = "leaf" | "sprout" | "flame" | "droplets" | "activity" | "shield";

export interface IngredientBenefit {
  label: string;
  icon: BenefitIconKey;
}

export interface IngredientItem {
  name: string;
  dualName?: string;
  botanicalName: string;
  quantity: string;
  role: string;
  image: string;
  benefits: IngredientBenefit[];
}

export interface ProductSpec {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  mrp: number;
  offerBadge?: string;
  form: string;
  netQuantity: string;
  origin: string;
  shortDescription: string;
  whatItIs: string[];
  whatItIsNot: string[];
  ingredients: IngredientItem[];
  ingredientsNote: string;
  directionsTitle: string;
  directions: { step: string; title: string; detail: string }[];
  storageAndPrecautions: string[];
  posterImage?: string;
  secondaryImage?: string;
  galleryImages?: string[];
  transparentImage: string;
  routineVideo?: string;
  heroVideoDesktop?: string;
  heroVideoMobile?: string;
  heroVideoFirstFrameDesktop?: string;
  heroVideoLastFrameDesktop?: string;
  heroVideoFirstFrameMobile?: string;
  heroVideoLastFrameMobile?: string;
  whyChoose?: { title: string; description: string }[];
  productInfo?: { label: string; value: string }[];
  dailyRoutineNote?: string[];
  shippingHighlights?: string[];
  returnsNote?: string;
  accentTone: "eucalyptus" | "ochre";
}

export const BRAND = {
  name: "Herbal N",
  logo: "/assets/herbaln-logo.png",
  legalEntity: "Optimus Leap (Herbal N)",
  tagline: "Traditional Ingredients. Thoughtful Formulations. Everyday Wellness.",
  positioning: "Understand what goes into it. Understand how to use it. Talk to us before you decide.",
  phone: "+91 9940422897",
  whatsappNumber: "919940422897",
  whatsappUrl: "https://api.whatsapp.com/send?phone=919940422897",
  youtubeUrl: "https://www.youtube.com/@HERBALNOFFICIAL",
  instagramUrl: "https://www.instagram.com/herbal_n_official/",
  facebookUrl: "https://www.facebook.com/herbalnofficial",
  email: "Herbalnproducts@gmail.com",
  address: "Optimus Leap, 38/47, Perumal Koil Street, Kallikuppam, Ambattur, Chennai – 600063, Tamil Nadu, India",
  manufacturingLocation: "Coonoor, Tamil Nadu, India",
  hours: "Monday - Saturday : 9am - 5pm (Sunday: Holiday)",
  paymentMode: "Cash on Delivery (COD) only — confirmed after pre-order product explanation call.",
} as const;

export const PRODUCTS: ProductSpec[] = [
  {
    slug: "naturalslimcare",
    name: "Natural Slim Care",
    subtitle: "Traditional Herbal Wellness Powder",
    category: "Weight & Digestion",
    price: 825,
    mrp: 999,
    offerBadge: "17.5% OFF · Free Delivery",
    form: "Herbal Powder",
    netQuantity: "100 g",
    origin: "Manufactured & packed in Tamil Nadu",
    shortDescription:
      "Natural Slim Care is a traditionally formulated herbal wellness powder made with a carefully selected blend of herbal ingredients. Created for those who prefer a simple, traditional approach to everyday wellness, it can be conveniently incorporated into your regular wellness routine and balanced lifestyle.",
    whatItIs: [
      "A traditional 100 g herbal wellness powder with eight declared ingredients.",
      "Intended for adults who prefer a traditional herbal routine alongside a balanced diet and active lifestyle.",
      "Prepared by mixing 2 level teaspoons in lukewarm water.",
    ],
    whatItIsNot: [
      "Not an instant or overnight weight-loss solution or magic cure.",
      "Not a substitute for medical care, balanced nutrition, or physical activity.",
      "Results and personal experience vary from person to person.",
    ],
    ingredients: [
      {
        name: "Kadukkai",
        dualName: "கடுக்காய் · Kadukkai",
        botanicalName: "Terminalia chebula",
        quantity: "25 g",
        role: "Traditional botanical fruit widely referenced in classical South Indian wellness formulations.",
        image: "/assets/ingredients/kadukkai.jpg",
        benefits: [
          { label: "Supports natural digestion and gut regularity", icon: "leaf" },
          { label: "Traditionally used for gentle internal cleansing", icon: "sprout" },
          { label: "Helps maintain everyday digestive balance", icon: "shield" },
        ],
      },
      {
        name: "Mudakathan",
        dualName: "முடக்கத்தான் · Mudakathan",
        botanicalName: "Cardiospermum halicacabum",
        quantity: "15 g",
        role: "Climbing herbal leaf traditionally included in everyday South Indian preparations.",
        image: "/assets/ingredients/mudakathan.jpg",
        benefits: [
          { label: "Supports joint comfort and everyday mobility", icon: "activity" },
          { label: "Traditionally valued for soothing stiffness", icon: "leaf" },
          { label: "Complements an active daily routine", icon: "sprout" },
        ],
      },
      {
        name: "Kuppaimeni",
        dualName: "குப்பைமேனி · Kuppaimeni",
        botanicalName: "Acalypha indica",
        quantity: "10 g",
        role: "Traditional herbaceous plant used in regional herbal blends.",
        image: "/assets/ingredients/kuppaimeni.jpg",
        benefits: [
          { label: "Supports natural cleansing traditions", icon: "sprout" },
          { label: "Helps maintain balanced gut function", icon: "leaf" },
          { label: "Part of traditional South Indian herbal care", icon: "shield" },
        ],
      },
      {
        name: "Athimadhuram",
        dualName: "அதிமதுரம் · Athimadhuram",
        botanicalName: "Glycyrrhiza glabra",
        quantity: "10 g",
        role: "Licorice root traditionally used to balance herbal blends with natural smoothness.",
        image: "/assets/ingredients/athimadhuram.jpg",
        benefits: [
          { label: "Helps soothe the digestive tract naturally", icon: "droplets" },
          { label: "Balances sharper botanicals in the blend", icon: "leaf" },
          { label: "Supports calm digestive comfort", icon: "shield" },
        ],
      },
      {
        name: "Milagu",
        dualName: "மிளகு · Milagu",
        botanicalName: "Piper nigrum",
        quantity: "10 g",
        role: "Black peppercorn included as part of the traditional warming spice triad.",
        image: "/assets/ingredients/milagu.jpg",
        benefits: [
          { label: "Supports digestive enzyme activity", icon: "flame" },
          { label: "Helps reduce post-meal heaviness", icon: "activity" },
          { label: "Enhances absorption of botanical blends", icon: "sprout" },
        ],
      },
      {
        name: "Thippili",
        dualName: "திப்பிலி · Thippili",
        botanicalName: "Piper longum",
        quantity: "10 g",
        role: "Long pepper fruit traditionally paired with black pepper and dry ginger.",
        image: "/assets/ingredients/thippili.jpg",
        benefits: [
          { label: "Warming spice supporting natural metabolism", icon: "flame" },
          { label: "Supports comfortable digestion", icon: "leaf" },
          { label: "Pairs traditionally with Milagu and Inji", icon: "sprout" },
        ],
      },
      {
        name: "Inji",
        dualName: "இஞ்சி · Inji",
        botanicalName: "Zingiber officinale",
        quantity: "10 g",
        role: "Dried ginger rhizome commonly used in traditional warm-water herbal routines.",
        image: "/assets/ingredients/inji.jpg",
        benefits: [
          { label: "Helps ease bloating and digestive discomfort", icon: "flame" },
          { label: "Supports smooth breakdown of food", icon: "activity" },
          { label: "Ideal for lukewarm morning & night routines", icon: "droplets" },
        ],
      },
      {
        name: "Indhuppu",
        dualName: "இந்துப்பு · Indhuppu",
        botanicalName: "Rock Salt",
        quantity: "10 g",
        role: "Natural mineral rock salt measured into the 100 g formulation.",
        image: "/assets/ingredients/indhuppu.jpg",
        benefits: [
          { label: "Provides natural trace minerals in the blend", icon: "shield" },
          { label: "Supports hydration and digestive readiness", icon: "droplets" },
          { label: "Traditional seasoning for herbal preparations", icon: "leaf" },
        ],
      },
    ],
    ingredientsNote:
      "Total declared formulation: 100 g. Quantities match the reviewed product label. Please confirm any personal sensitivities with our team or a qualified healthcare professional.",
    directionsTitle: "How to prepare",
    directions: [
      {
        step: "01",
        title: "Measure 2 level teaspoons",
        detail: "Use a clean, dry spoon to measure 2 level teaspoons of Natural Slim Care powder.",
      },
      {
        step: "02",
        title: "Mix in lukewarm water",
        detail: "Mix 2 level teaspoons of Natural Slim Care powder in a glass of lukewarm water.",
      },
      {
        step: "03",
        title: "Follow label instructions",
        detail: "Consume as directed on the product label and follow the recommended serving instructions.",
      },
    ],
    whyChoose: [
      {
        title: "Traditional Herbal Formulation",
        description:
          "Prepared using a carefully selected combination of herbal ingredients traditionally used in wellness practices.",
      },
      {
        title: "Simple & Convenient",
        description:
          "Easy to prepare with lukewarm water and convenient to include in your daily routine.",
      },
      {
        title: "Clearly Declared Ingredients",
        description:
          "The formulation provides transparency about the ingredients used and their respective quantities.",
      },
      {
        title: "No Added Preservatives",
        description: "Formulated without added preservatives.",
      },
      {
        title: "Routine-Friendly",
        description: "Designed to complement a balanced diet and active lifestyle.",
      },
      {
        title: "Made in Tamil Nadu",
        description: "Manufactured and packed in Tamil Nadu.",
      },
    ],
    productInfo: [
      { label: "Net Quantity", value: "100 g" },
      { label: "Product Type", value: "Traditional Herbal Wellness Product" },
      {
        label: "Storage",
        value:
          "Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after use.",
      },
    ],
    dailyRoutineNote: [
      "Natural Slim Care brings together selected herbal ingredients in a convenient powder format, making it easy to incorporate into your everyday wellness routine.",
      "It is intended to be used as part of a balanced diet and healthy lifestyle and should always be consumed according to the directions provided on the product label.",
    ],
    shippingHighlights: [
      "Orders are processed promptly after confirmation",
      "Delivery typically takes 2–3 working days depending on location",
      "Free shipping is provided on all orders",
    ],
    returnsNote:
      "Customers are advised to review our Refund and Return Policy before placing an order to understand eligibility, timelines, and conditions.",
    storageAndPrecautions: [
      "Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.",
      "Follow only the recommended serving instructions on the product label.",
      "Natural does not automatically mean suitable for everyone—if you are pregnant, nursing, or under medical supervision, consult a qualified healthcare professional first.",
      "Our team will walk through usage, ingredients, and precautions with you on a call before confirming any COD order.",
    ],
    posterImage: "/assets/nsc/nsc-1.jpg",
    secondaryImage: "/assets/nsc/nsc-2.jpg",
    galleryImages: [
      "/assets/nsc/nsc-1.jpg",
      "/assets/nsc/nsc-2.jpg",
      "/assets/nsc/nsc-3.jpg",
      "/assets/nsc/nsc-4.jpg",
      "/assets/nsc/nsc-5.jpg",
      "/assets/nsc/nsc-6.jpg",
      "/assets/nsc/nsc-7.jpg",
    ],
    transparentImage: "/assets/nsc.png",
    routineVideo: "/wd.webm",
    heroVideoDesktop: "/video_open.webm",
    heroVideoMobile: "/video_open.webm",
    heroVideoFirstFrameDesktop: "/assets/opening-first-frame.jpg",
    heroVideoLastFrameDesktop: "/assets/opening-last-frame.jpg",
    heroVideoFirstFrameMobile: "/assets/opening-first-frame.jpg",
    heroVideoLastFrameMobile: "/assets/opening-last-frame.jpg",
    accentTone: "eucalyptus",
  },
  {
    slug: "ortho-pain-relief-oil",
    name: "Ortho Pain Relief Oil",
    subtitle: "Topical Traditional Herbal Oil",
    category: "Joint & Muscle Care",
    price: 349,
    mrp: 425,
    offerBadge: "18% OFF · Free Delivery",
    form: "Topical Oil",
    netQuantity: "50 ml",
    origin: "Manufactured & packed in Tamil Nadu",
    shortDescription:
      "A traditional topical herbal oil blend crafted with six botanical oils and herbs for external massage on joints and muscles.",
    whatItIs: [
      "A 50 ml topical herbal oil intended strictly for external application and gentle massage.",
      "Formulated with six traditional botanical oils and plant extracts.",
      "Designed to support soothing external massage routines for stiff muscles and joints.",
    ],
    whatItIsNot: [
      "Not an oral medicine or an instant permanent cure for chronic medical conditions.",
      "Not meant for broken skin, open wounds, or internal consumption.",
      "Individual comfort and experience vary; persistent pain should be evaluated by a physician.",
    ],
    ingredients: [
      {
        name: "Pungam Oil",
        dualName: "புங்கம் எண்ணெய் · Pungam Oil",
        botanicalName: "Pongamia pinnata",
        quantity: "Botanical Oil",
        role: "Reduces inflammation and muscle pain.",
        image: "/assets/ingredients/pungam.jpg",
        benefits: [
          { label: "Reduces inflammation and muscle pain", icon: "leaf" },
          { label: "Traditionally used in external joint massage", icon: "activity" },
          { label: "Supports gentle, soothing relaxation", icon: "droplets" },
        ],
      },
      {
        name: "Iluppai Oil",
        dualName: "இலுப்பை எண்ணெய் · Iluppai Oil",
        botanicalName: "Madhuca longifolia",
        quantity: "Botanical Oil",
        role: "Nourishes tissues and supports healing.",
        image: "/assets/ingredients/iluppai.jpg",
        benefits: [
          { label: "Nourishes tissues and supports healing", icon: "droplets" },
          { label: "Contains bioactive compounds for comfort", icon: "leaf" },
          { label: "Helps ease discomfort in joints and muscles", icon: "activity" },
        ],
      },
      {
        name: "Castor Oil",
        dualName: "ஆமணக்கு எண்ணெய் · Castor Oil",
        botanicalName: "Ricinus communis",
        quantity: "Botanical Oil",
        role: "Penetrates deeply to reduce inflammation, enhance circulation, and relax stiff muscles.",
        image: "/assets/ingredients/castor.jpg",
        benefits: [
          { label: "Penetrates deeply to relax stiff muscles", icon: "droplets" },
          { label: "Rich in ricinoleic acid for microcirculation", icon: "flame" },
          { label: "Enhances absorption of herbal components", icon: "shield" },
        ],
      },
      {
        name: "Veppalai Oil",
        dualName: "வெப்பாலை எண்ணெய் · Veppalai Oil",
        botanicalName: "Wrightia tinctoria",
        quantity: "Botanical Oil",
        role: "Relieves tension and supports detoxification.",
        image: "/assets/ingredients/veppalai.jpg",
        benefits: [
          { label: "Relieves tension and supports detoxification", icon: "sprout" },
          { label: "Natural warming property calms Vata imbalance", icon: "flame" },
          { label: "Helps reduce muscle tension and spasms", icon: "leaf" },
        ],
      },
      {
        name: "Veliparuthi",
        dualName: "வேலிப்பருத்தி · Veliparuthi",
        botanicalName: "Pergularia daemia",
        quantity: "Botanical Extract",
        role: "Promotes flexibility and joint comfort.",
        image: "/assets/ingredients/veliparuthi.jpg",
        benefits: [
          { label: "Promotes flexibility and joint comfort", icon: "activity" },
          { label: "Supports relaxation alongside Veppalai", icon: "leaf" },
          { label: "Complements warm circular massage", icon: "flame" },
        ],
      },
      {
        name: "Mudakathan",
        dualName: "முடக்கத்தான் · Mudakathan",
        botanicalName: "Cardiospermum halicacabum",
        quantity: "Botanical Extract",
        role: "Supports mobility and long-term joint health.",
        image: "/assets/ingredients/mudakathan.jpg",
        benefits: [
          { label: "Supports mobility and long-term joint health", icon: "activity" },
          { label: "Improves lubrication and circulation with Castor & Pungam", icon: "sprout" },
          { label: "Helps reduce stiffness for smoother movement", icon: "leaf" },
        ],
      },
    ],
    ingredientsNote:
      "For external use only. Exact label percentages are verified on the pack; our team can answer questions about the formulation during your pre-order call.",
    directionsTitle: "Usage — 5-Step External Massage",
    directions: [
      {
        step: "STEP I",
        title: "Shake well",
        detail: "Shake the bottle well before use.",
      },
      {
        step: "STEP II",
        title: "Pour onto palm",
        detail: "Take a small amount of Ortho Pain Relief Oil on your palm.",
      },
      {
        step: "STEP III",
        title: "Apply gently",
        detail: "Gently massage the oil onto the affected joint or muscle.",
      },
      {
        step: "STEP IV",
        title: "Circular motions",
        detail: "Use circular motions with steady, even pressure.",
      },
      {
        step: "STEP V",
        title: "Warm absorption",
        detail: "Massage until absorbed and the skin feels comfortably warm.",
      },
    ],
    whyChoose: [
      {
        title: "Gives gentle, soothing relaxation",
        description:
          "Pungam and Iluppai Oils contain bioactive compounds that exhibit strong anti-inflammatory and analgesic effects, helping to ease discomfort in joints and muscles.",
      },
      {
        title: "Supports natural skin microcirculation",
        description:
          "Castor Oil, rich in ricinoleic acid, improves local blood flow and helps transport the active herbal components deep into tissues. This enhances absorption and sustains long-lasting relief.",
      },
      {
        title: "Helps ease muscle discomfort",
        description:
          "Veppalai (Neem) and Veliparuthi help reduce muscle tension and spasms. Their natural warming and detoxifying properties calm Vata imbalance, supporting flexibility and relaxation.",
      },
      {
        title: "Helps to reduce joint stiffness",
        description:
          "The synergistic blend of Castor, Pungam, and Mudakathan Oils improves lubrication and circulation in affected areas, helping reduce stiffness and promote smoother movement.",
      },
    ],
    productInfo: [
      { label: "Net Quantity", value: "50 ml" },
      { label: "Product Type", value: "Topical Traditional Herbal Oil (External Use Only)" },
      {
        label: "Storage",
        value: "Store in a cool, dry place away from direct sunlight. Keep the cap tightly closed.",
      },
    ],
    storageAndPrecautions: [
      "For external use only. Do not ingest and avoid contact with eyes or broken skin.",
      "Perform a small patch test on the forearm before first full application if you have sensitive skin.",
      "Store in a cool, dry place away from direct sunlight.",
      "Speak with our team before ordering if you have questions about suitability or external use.",
    ],
    posterImage: "/assets/ortho-pain-relief-oil-1.jpg",
    secondaryImage: "/assets/ortho-pain-relief-oil-2.jpg",
    transparentImage: "/assets/oil.png",
    routineVideo: "/clean_oil_use.webm",
    heroVideoDesktop: "/clean_oil_landscape.webm",
    heroVideoMobile: "/clean_oil_potrait.webm",
    heroVideoFirstFrameDesktop: "/assets/oil-landscape-first-frame.jpg",
    heroVideoLastFrameDesktop: "/assets/oil-landscape-last-frame.jpg",
    heroVideoFirstFrameMobile: "/assets/oil-portrait-first-frame.jpg",
    heroVideoLastFrameMobile: "/assets/oil-portrait-last-frame.jpg",
    accentTone: "ochre",
  },
];

export const ORDERING_JOURNEY = [
  {
    step: "01",
    title: "Explore & Understand",
    description:
      "Read every declared ingredient, preparation step, and limitation upfront—before you ever speak with us.",
  },
  {
    step: "02",
    title: "Request a Call",
    description:
      "Leave your name and phone number. Submitting a callback request is an enquiry, never an order.",
  },
  {
    step: "03",
    title: "Honest Conversation",
    description:
      "Our team calls you to explain ingredients, usage, realistic expectations, and answer your questions.",
  },
  {
    step: "04",
    title: "Decide Freely",
    description:
      "Confirm only if the product feels right for you. There is zero pressure and no obligation to buy.",
  },
  {
    step: "05",
    title: "COD Dispatch",
    description:
      "Only after your explicit confirmation do we verify delivery details and approve Cash on Delivery dispatch.",
  },
] as const;

export const WHY_HERBALN = [
  {
    number: "01",
    title: "Understand before deciding",
    description:
      "Ingredients, directions, and realistic limitations are visible upfront—never buried behind sales copy.",
  },
  {
    number: "02",
    title: "A real conversation first",
    description:
      "We speak with every customer before approving an order so your questions are answered directly.",
  },
  {
    number: "03",
    title: "Clear order confirmation",
    description:
      "Product, quantity, pricing, and delivery address are verbally verified with you before dispatch.",
  },
  {
    number: "04",
    title: "Cash on Delivery only",
    description:
      "No online payment pressure. You pay on delivery only for orders you explicitly confirmed on our call.",
  },
  {
    number: "05",
    title: "Honest expectations",
    description:
      "No overnight promises or magic claims. Natural routines take patience and vary from person to person.",
  },
] as const;

export const HOMEPAGE_FAQS = [
  {
    question: "Why does Herbal N call before confirming an order?",
    answer:
      "We believe you should understand what is inside a product, how to use it, and what to realistically expect before committing. Our call is an honest conversation to answer your questions—not a sales script.",
  },
  {
    question: "Am I obligated to order after submitting a callback request?",
    answer:
      "No. A callback request is strictly an enquiry, not an order. After our team explains the product and answers your questions, you are completely free to confirm or decline.",
  },
  {
    question: "Are results instant or guaranteed?",
    answer:
      "No. Traditional herbal products are not instant fixes, and every person's body and routine are different. We never promise overnight transformations or guaranteed outcomes.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Herbal N currently operates on Cash on Delivery (COD) only, and orders are dispatched only after you explicitly confirm your order during our pre-order call.",
  },
  {
    question: "What will the Herbal N team explain on the call?",
    answer:
      "We walk through the declared ingredients, exact preparation or external-use directions, storage and precautions, delivery timelines for your PIN code, and pricing—so there are zero surprises.",
  },
] as const;

export const CUSTOMER_STORIES = [
  {
    src: "/assets/story-1.jpg",
    alt: "Customer holding Natural Slim Care pack in a before-and-after comparison",
    caption: "Customer-shared Natural Slim Care routine update",
  },
  {
    src: "/assets/story-2.jpg",
    alt: "Customer sharing a before-and-after update with Natural Slim Care",
    caption: "Customer-shared Natural Slim Care journey",
  },
  {
    src: "/assets/story-3.jpg",
    alt: "Customer before-and-after photo shared with Herbal N",
    caption: "Customer-shared wellness routine photo",
  },
  {
    src: "/assets/story-4.jpg",
    alt: "Customer sharing before-and-after progress with Herbal N",
    caption: "Customer-shared experience",
  },
  {
    src: "/assets/story-5.jpg",
    alt: "Customer before-and-after photo shared on Herbal N social",
    caption: "Customer-shared routine update",
  },
] as const;

export const BRAND_BANNERS = [
  { src: "/assets/banner-1.png", alt: "Purely Herbal" },
  { src: "/assets/banner-2.png", alt: "Naturally Balanced" },
  { src: "/assets/banner-3.png", alt: "Everyday Herbal Care" },
  { src: "/assets/banner-4.png", alt: "Nature First Wellness" },
] as const;

export const PRE_ORDER_CALL_STEPS = [
  {
    step: "01",
    title: "We Will Call You",
    description: "Our product expert will call you to understand you better.",
  },
  {
    step: "02",
    title: "We Understand You",
    description: "We'll understand your concerns, your routine and your wellness goals.",
  },
  {
    step: "03",
    title: "We Guide You",
    description: "We'll guide you on how to use the product correctly and what to expect.",
  },
  {
    step: "04",
    title: "We Support Your Journey",
    description: "We'll help you understand how the product fits into your wellness routine.",
  },
] as const;

export const WHY_CHOOSE_SLIM_CARE = [
  {
    title: "Natural Ingredients",
    description: "Made with selected herbal ingredients.",
  },
  {
    title: "Ayurvedic Approach",
    description: "An Ayurvedic proprietary preparation.",
  },
  {
    title: "Wellness Focused",
    description: "Designed to complement a healthy lifestyle.",
  },
  {
    title: "For Men & Women",
    description: "Suitable for wellness routines for both men and women.",
  },
] as const;

export const SLIM_CARE_BODY_BENEFITS = [
  {
    number: "01",
    title: "Supports Digestion",
    description:
      "Helps improve digestion by stimulating digestive enzymes and supporting the natural breakdown of food.",
  },
  {
    number: "02",
    title: "Reduces Bloating",
    description:
      "Helps reduce bloating and heaviness by supporting healthy gut function.",
  },
  {
    number: "03",
    title: "Supports Healthy Weight Management",
    description:
      "Supports healthy weight management by complementing a balanced diet and active lifestyle.",
  },
  {
    number: "04",
    title: "Supports Regular Bowel Movement",
    description:
      "Supports regular bowel movement and helps relieve constipation naturally.",
  },
  {
    number: "05",
    title: "Supports Gut Health",
    description:
      "Nourishes good bacteria and promotes a healthy gut environment.",
  },
  {
    number: "06",
    title: "Natural Detox & Cleansing",
    description:
      "Helps eliminate toxins and supports a cleaner, healthier you.",
  },
] as const;

export const SLIM_CARE_RESULT_PILLARS = [
  "Supports Healthy Weight",
  "Feel Light & Active",
  "Better Digestion",
  "Overall Wellness",
] as const;

export const TRUST_BADGES = [
  "Traditional Herbal Ingredients",
  "Natural & Safe",
  "Quality You Can Trust",
] as const;


