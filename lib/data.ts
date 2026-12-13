export type BenefitIconKey = "leaf" | "sprout" | "flame" | "droplets" | "activity" | "shield";

export interface IngredientBenefit {
  label: string;
  icon: BenefitIconKey;
}

export interface IngredientItem {
  name: string;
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
  transparentImage: string;
  routineVideo?: string;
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
  email: "herbalnproducts@gmail.com",
  address: "Optimus Leap, 38/47, Perumal Koil Street, Kallikuppam, Ambattur, Chennai – 600063, Tamil Nadu, India",
  manufacturingLocation: "Coonoor, Tamil Nadu, India",
  hours: "Monday – Saturday, 9:00 AM – 5:00 PM (Sunday closed)",
  paymentMode: "Cash on Delivery (COD) only — confirmed after pre-order product explanation call.",
} as const;

export const PRODUCTS: ProductSpec[] = [
  {
    slug: "naturalslimcare",
    name: "Natural Slim Care",
    subtitle: "Traditional Herbal Wellness Powder",
    form: "Herbal Powder",
    netQuantity: "100 g",
    origin: "Manufactured & packed in Tamil Nadu",
    shortDescription:
      "A traditionally formulated herbal wellness powder made with eight clearly declared botanical and mineral ingredients, prepared simply with lukewarm water as part of a balanced daily routine.",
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
        detail: "Stir thoroughly into a glass of lukewarm water until evenly dispersed.",
      },
      {
        step: "03",
        title: "Follow label instructions",
        detail: "Consume as directed on the product label alongside a balanced diet and regular routine.",
      },
    ],
    storageAndPrecautions: [
      "Store in a cool, dry place away from direct sunlight. Keep the container tightly closed after every use.",
      "Follow only the recommended serving instructions on the product label.",
      "Natural does not automatically mean suitable for everyone—if you are pregnant, nursing, or under medical supervision, consult a qualified healthcare professional first.",
      "Our team will walk through usage, ingredients, and precautions with you on a call before confirming any COD order.",
    ],
    posterImage: "/assets/natural-slim-care-call-first.jpg",
    secondaryImage: "/assets/natural-slim-care-benefits.jpg",
    transparentImage: "/assets/nsc.png",
    routineVideo: "/wd.webm",
    accentTone: "eucalyptus",
  },
  {
    slug: "ortho-pain-relief-oil",
    name: "Ortho Pain Relief Oil",
    subtitle: "Topical Traditional Herbal Oil",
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
        botanicalName: "Pongamia pinnata",
        quantity: "Base Blend",
        role: "Traditional botanical seed oil used in external massage formulations.",
        image: "/assets/ingredients/pungam.jpg",
        benefits: [
          { label: "Supports soothing relief for tired muscles", icon: "droplets" },
          { label: "Traditionally used in external joint massage", icon: "activity" },
          { label: "Calms surface tension on application", icon: "leaf" },
        ],
      },
      {
        name: "Iluppai Oil",
        botanicalName: "Madhuca longifolia",
        quantity: "Base Blend",
        role: "Traditional emollient oil valued for skin nourishment during massage.",
        image: "/assets/ingredients/iluppai.jpg",
        benefits: [
          { label: "Nourishes skin during circular massage", icon: "droplets" },
          { label: "Supports comfort around stiff joints", icon: "activity" },
          { label: "Traditional botanical emollient base", icon: "leaf" },
        ],
      },
      {
        name: "Castor Oil",
        botanicalName: "Ricinus communis",
        quantity: "Base Blend",
        role: "Rich carrier oil that allows slow, steady massage absorption.",
        image: "/assets/ingredients/castor.jpg",
        benefits: [
          { label: "Allows deep, steady massage glide", icon: "droplets" },
          { label: "Helps relax tight muscle areas", icon: "flame" },
          { label: "Supports warming skin absorption", icon: "shield" },
        ],
      },
      {
        name: "Veppalai Oil",
        botanicalName: "Wrightia tinctoria",
        quantity: "Botanical Infusion",
        role: "Traditional South Indian leaf oil used in topical herbal preparations.",
        image: "/assets/ingredients/veppalai.jpg",
        benefits: [
          { label: "Supports calm skin comfort during massage", icon: "leaf" },
          { label: "Traditionally infused for topical wellness", icon: "sprout" },
          { label: "Helps ease everyday surface tension", icon: "shield" },
        ],
      },
      {
        name: "Veliparuthi",
        botanicalName: "Pergularia daemia",
        quantity: "Botanical Infusion",
        role: "Traditional herb included to support joint comfort in external applications.",
        image: "/assets/ingredients/veliparuthi.jpg",
        benefits: [
          { label: "Supports joint flexibility and ease of movement", icon: "activity" },
          { label: "Traditional botanical leaf for topical care", icon: "leaf" },
          { label: "Complements warm circular massage", icon: "flame" },
        ],
      },
      {
        name: "Mudakathan",
        botanicalName: "Cardiospermum halicacabum",
        quantity: "Botanical Infusion",
        role: "Traditional botanical leaf paired with warm massage oils.",
        image: "/assets/ingredients/mudakathan.jpg",
        benefits: [
          { label: "Supports long-term joint mobility routines", icon: "activity" },
          { label: "Traditionally paired with warm herbal oils", icon: "sprout" },
          { label: "Botanical care for external use", icon: "leaf" },
        ],
      },
    ],
    ingredientsNote:
      "For external use only. Exact label percentages are verified on the pack; our team can answer questions about the formulation during your pre-order call.",
    directionsTitle: "External massage directions",
    directions: [
      {
        step: "01",
        title: "Shake well & pour",
        detail: "Shake the 50 ml bottle gently before use and take a small amount of oil on your palm.",
      },
      {
        step: "02",
        title: "Massage in circular motions",
        detail: "Apply onto the target joint or muscle using steady, even circular motions.",
      },
      {
        step: "03",
        title: "Allow warm absorption",
        detail: "Continue gentle massage until the oil absorbs and the skin feels comfortably warm.",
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


