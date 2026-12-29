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
  benefitsLabel?: string;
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
  whatItIsTitle?: string;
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
  researchReferences?: string[];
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
  manufacturingPartner: "Shree Herbal, Coonoor, Tamil Nadu, India.",
  manufacturingLocation: "Coonoor, Tamil Nadu, India",
  hours: "Monday - Saturday : 9am - 5pm (Sunday: Holiday)",
  paymentMode: "Cash on Delivery (COD) only — confirmed after pre-order product explanation call.",
} as const;

export const PRODUCTS: ProductSpec[] = [
  {
    slug: "naturalslimcare",
    name: "Natural Slim Care",
    subtitle: "Traditional Ayurvedic Herbal Formulation",
    category: "Weight & Digestion",
    price: 825,
    mrp: 999,
    offerBadge: "17.5% OFF · Free Delivery",
    form: "Herbal Powder",
    netQuantity: "100 g",
    origin: "Manufactured & packed in Tamil Nadu",
    shortDescription:
      "Rooted in India's rich Ayurvedic heritage, Natural Slim Care is a thoughtfully formulated herbal powder featuring eight traditionally valued ingredients. Inspired by traditional approaches to digestive wellness, the formulation is designed to support healthy digestion, gut wellness and regular bowel movements as part of a balanced lifestyle.",
    whatItIsTitle: "What makes it distinctive",
    whatItIs: [
      "Eight Traditional Ingredients: A carefully selected blend inspired by traditional Ayurvedic knowledge.",
      "Digestive Wellness: Formulated with a focus on supporting healthy digestion and gut wellness.",
      "Everyday Herbal Routine: Designed to complement a balanced diet and healthy lifestyle.",
      "Simple Preparation: Conveniently prepared by mixing the recommended serving with lukewarm water.",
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
        role: "The Timeless Ayurvedic Herb for Digestive Wellness",
        benefitsLabel: "Traditional Herbal Benefits",
        image: "/assets/ingredients/kadukkai.jpg",
        benefits: [
          { label: "Traditionally valued for supporting healthy digestion.", icon: "leaf" },
          { label: "Known in Ayurveda for supporting regular bowel movements.", icon: "sprout" },
          { label: "Traditionally used to support gut health and digestive balance", icon: "shield" },
        ],
      },
      {
        name: "Mudakathan",
        dualName: "முடக்கத்தான் · Mudakathan",
        botanicalName: "Cardiospermum halicacabum",
        quantity: "15 g",
        role: "Nature's Traditional Herb for Joint & Mobility Wellness",
        benefitsLabel: "Traditional Herbal Benefits",
        image: "/assets/ingredients/mudakathan.jpg",
        benefits: [
          { label: "Traditionally valued for supporting joint and mobility wellness.", icon: "activity" },
          { label: "Recognised in traditional herbal practices for its anti-inflammatory properties.", icon: "leaf" },
          { label: "Traditionally used to promote joint comfort and physical well-being.", icon: "sprout" },
        ],
      },
      {
        name: "Kuppaimeni",
        dualName: "குப்பைமேனி · Kuppaimeni",
        botanicalName: "Acalypha indica",
        quantity: "10 g",
        role: "A Timeless Herb for Natural Cleansing",
        benefitsLabel: "Traditional Herbal Benefits",
        image: "/assets/ingredients/kuppaimeni.jpg",
        benefits: [
          { label: "Traditionally valued for supporting skin health.", icon: "sprout" },
          { label: "Known in Indian herbal practices for its cleansing properties.", icon: "leaf" },
          { label: "Traditionally used in herbal preparations for maintaining skin wellness.", icon: "shield" },
        ],
      },
      {
        name: "Athimadhuram",
        dualName: "அதிமதுரம் · Athimadhuram",
        botanicalName: "Glycyrrhiza glabra",
        quantity: "10 g",
        role: "Nature's Soothing Herb for Digestive Wellness",
        benefitsLabel: "Traditional Herbal Benefits",
        image: "/assets/ingredients/athimadhuram.jpg",
        benefits: [
          { label: "Traditionally valued for soothing digestive discomfort.", icon: "droplets" },
          { label: "Used in Ayurveda to support digestive health.", icon: "leaf" },
          { label: "Traditionally recognised for its soothing and balancing properties.", icon: "shield" },
        ],
      },
      {
        name: "Milagu",
        dualName: "மிளகு · Milagu",
        botanicalName: "Piper nigrum",
        quantity: "10 g",
        role: "Nature's Warming Spice for Digestive Wellness",
        benefitsLabel: "Traditional Herbal Benefits",
        image: "/assets/ingredients/milagu.jpg",
        benefits: [
          { label: "Traditionally valued for supporting healthy digestion.", icon: "flame" },
          { label: "Known in Ayurveda for stimulating digestive fire (Agni).", icon: "activity" },
          { label: "Traditionally used to support digestive function and nutrient absorption.", icon: "sprout" },
        ],
      },
      {
        name: "Thippili",
        dualName: "திப்பிலி · Thippili",
        botanicalName: "Piper longum",
        quantity: "10 g",
        role: "The Ancient Ayurvedic Spice for Digestive Harmony",
        benefitsLabel: "Traditional Herbal Benefits",
        image: "/assets/ingredients/thippili.jpg",
        benefits: [
          { label: "Traditionally valued for maintaining digestive balance.", icon: "flame" },
          { label: "Known in Ayurveda for supporting healthy digestive function.", icon: "leaf" },
          { label: "Traditionally used in herbal formulations to support gut wellness.", icon: "sprout" },
        ],
      },
      {
        name: "Inji",
        dualName: "இஞ்சி · Inji",
        botanicalName: "Zingiber officinale",
        quantity: "10 g",
        role: "Nature's Warming Herb for Digestive Wellness",
        benefitsLabel: "Traditional Herbal Benefits",
        image: "/assets/ingredients/inji.jpg",
        benefits: [
          { label: "Traditionally valued for supporting healthy digestion.", icon: "flame" },
          { label: "Known in Ayurveda for its warming digestive properties.", icon: "activity" },
          { label: "Traditionally used to help ease occasional bloating and digestive discomfort.", icon: "droplets" },
        ],
      },
      {
        name: "Indhuppu",
        dualName: "இந்துப்பு · Indhuppu",
        botanicalName: "Rock Salt",
        quantity: "10 g",
        role: "Nature's Mineral Salt for Digestive Balance",
        benefitsLabel: "Traditional Benefits",
        image: "/assets/ingredients/indhuppu.jpg",
        benefits: [
          { label: "Traditionally used in Ayurveda to support healthy digestion.", icon: "shield" },
          { label: "Valued for its role in traditional digestive preparations.", icon: "droplets" },
          { label: "Traditionally used to complement herbal formulations for digestive wellness.", icon: "leaf" },
        ],
      },
    ],
    ingredientsNote:
      "Total formulation: 100 g. Ingredient quantities are presented as declared on the product label.\n\nIf you have known allergies, ingredient sensitivities or specific health concerns, please consult a qualified healthcare professional before use.",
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
    researchReferences: [
      "https://www.oajr.org/journals/phcogres/14/1/5",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5527236/",
      "https://pubmed.ncbi.nlm.nih.gov/38261398/",
      "https://pubmed.ncbi.nlm.nih.gov/28647509/",
      "https://pubmed.ncbi.nlm.nih.gov/41317577/",
      "https://www.mdpi.com/2076-3417/9/20/4270",
    ],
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
    title: "01 – Understand Before You Decide",
    description:
      "We make our product ingredients, formulation details, usage instructions and important information accessible so you know exactly what you are considering.",
  },
  {
    number: "02",
    title: "02 – A Conversation That Matters",
    description:
      "Speak with our product expert before placing an order. Ask questions, understand the formulation and learn about its intended benefits and limitations.",
  },
  {
    number: "03",
    title: "03 – Confirmation with Clarity",
    description:
      "Before dispatch, we verify your selected product, quantity, price and delivery address to ensure everything is correct. No order moves forward without your confirmation.",
  },
  {
    number: "04",
    title: "04 – Understand First. Pay Later.",
    description:
      "We don't ask you to make an online payment before you understand the product. First, speak with our product expert and get your questions answered. Once you are comfortable proceeding, you can request an online payment link from our team.\n\nYour understanding comes first. Your payment comes later.",
  },
  {
    number: "05",
    title: "05 – Honest Expectations",
    description:
      "We don't promise overnight transformations or miracle results. Natural Slim Care is an Ayurvedic herbal formulation, not a magic remedy. We believe in traditional wellness, realistic expectations and individual experiences.",
  },
] as const;

export const HOMEPAGE_FAQS = [
  {
    question: "Why does Herbal N call before confirming an order?",
    answer:
      "We believe every customer should understand a product before deciding to purchase it. Our product expert calls to explain the ingredients, usage, intended benefits and important considerations, while answering any questions you may have.\n\nThis conversation helps you make an informed decision. We never want you to feel pressured into placing an order.",
  },
  {
    question: "Am I obligated to order after submitting a callback request?",
    answer:
      "Not at all. A callback request is simply an enquiry, not an order or purchase commitment. You are free to ask questions, understand the product and take your time before deciding. If you don't wish to proceed, there is absolutely no obligation to purchase.",
  },
  {
    question: "Are results instant or guaranteed?",
    answer:
      "No. Natural Slim Care is not a magic remedy, and we do not promise instant or guaranteed results. Many customers have shared positive experiences with the product as part of their wellness routines, particularly regarding digestive wellness. However, individual experiences vary, and results are not guaranteed.\n\nWe encourage a balanced diet, healthy lifestyle and realistic expectations.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We offer Cash on Delivery (COD) and online payment through a secure payment link shared by our team.\n\nBefore making any payment, you can speak with our product expert, understand the product and get your questions answered. Online payment is requested only when you are comfortable proceeding with your order.",
  },
  {
    question: "What will the Herbal N team explain on the call?",
    answer:
      "Our product expert will walk you through Natural Slim Care, including its ingredients, traditional Ayurvedic approach, intended benefits, usage instructions and important considerations.\n\nWe'll also answer your questions, understand your wellness goals and explain what you can realistically expect from the product.\n\nOur aim is to help you make an informed decision, not pressure you into an order.",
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
  {
    src: "/assets/testimonial/t1.png",
    alt: "Customer testimonial shared with Herbal N (1)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t2.png",
    alt: "Customer testimonial shared with Herbal N (2)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t3.png",
    alt: "Customer testimonial shared with Herbal N (3)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t4.png",
    alt: "Customer testimonial shared with Herbal N (4)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t5.png",
    alt: "Customer testimonial shared with Herbal N (5)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t6.png",
    alt: "Customer testimonial shared with Herbal N (6)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t7.png",
    alt: "Customer testimonial shared with Herbal N (7)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t8.png",
    alt: "Customer testimonial shared with Herbal N (8)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t9.png",
    alt: "Customer testimonial shared with Herbal N (9)",
    caption: "Customer-shared Herbal N testimonial",
  },
  {
    src: "/assets/testimonial/t10.png",
    alt: "Customer testimonial shared with Herbal N (10)",
    caption: "Customer-shared Herbal N testimonial",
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
    title: "We Connect With You",
    description:
      "Our product expert will personally call you to introduce Natural Slim Care and understand what you'd like to know.",
  },
  {
    step: "02",
    title: "We Understand Your Needs",
    description:
      "We'll listen to your digestive concerns, daily routine and wellness goals to better understand your expectations.",
  },
  {
    step: "03",
    title: "We Explain & Guide You",
    description:
      "We'll walk you through the ingredients, product usage, recommended directions and realistic expectations, giving you the clarity to make an informed decision.",
  },
  {
    step: "04",
    title: "We Stay Connected",
    description:
      "Your wellness journey doesn't end with a purchase. Our team is available to help with product-related questions and guidance as you incorporate it into your routine.",
  },
] as const;

export const WHY_CHOOSE_SLIM_CARE = [
  {
    title: "Natural Herbal Ingredients",
    description: "A carefully selected blend of eight traditional herbal ingredients.",
  },
  {
    title: "Rooted in Ayurveda",
    description: "Inspired by India's rich Ayurvedic heritage and traditional herbal knowledge.",
  },
  {
    title: "Digestive Wellness Focus",
    description:
      "Formulated with a focus on supporting digestion, gut wellness and regular bowel movements.",
  },
  {
    title: "For Men & Women",
    description:
      "Designed for adult men and women seeking to include traditional herbal wellness in their everyday routine.",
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


