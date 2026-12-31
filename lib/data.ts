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

export interface ProductReviewItem {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
  images?: string[];
}

export interface ProductReviewsSummary {
  averageRating: number;
  totalReviews: number;
  breakdown: { stars: number; count: number; percentage: number }[];
  items: ProductReviewItem[];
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
  reviewsSummary?: ProductReviewsSummary;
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
    price: 1650,
    mrp: 1999,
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
    reviewsSummary: {
      averageRating: 4.7,
      totalReviews: 48,
      breakdown: [
        { stars: 5, count: 38, percentage: 79.2 },
        { stars: 4, count: 8, percentage: 16.7 },
        { stars: 3, count: 1, percentage: 2.1 },
        { stars: 2, count: 0, percentage: 0 },
        { stars: 1, count: 1, percentage: 2.1 },
      ],
      items: [
        {
          id: "26014449",
          author: "Kirthi",
          initials: "K",
          rating: 5,
          date: "1 month ago",
          text: "Honest review,I lost 3kg in 28 day and I really really like the  product and consistently use the product,go for it",
          images: [
            "https://img.trustoo.io/pro/71463305286/2026/11/9/PwSc5eWXKX.jpg?x-oss-process=style/trustoo_small",
          ],
        },
        {
          id: "25995905",
          author: "Geetha",
          initials: "G",
          rating: 5,
          date: "2 months ago",
          text: "Super result...",
          images: [
            "https://img.trustoo.io/pro/71463305286/2026/10/15/Ptpiny5rQW.jpg?x-oss-process=style/trustoo_small",
          ],
        },
        {
          id: "25993463",
          author: "Ranjani S.",
          initials: "RS",
          rating: 5,
          date: "2 months ago",
          text: "Before and after 2 months using herbal N product.... It's very very satisfied to me.... I loss 10 kg just two months..... Thanks herbal N team... Tq so much... It's not add only my pure certificate..... 😍",
          images: [
            "https://img.trustoo.io/pro/71463305286/2026/10/5/QB5f482e2x.jpg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/10/5/PT4fxrYJNm.jpg?x-oss-process=style/trustoo_small",
          ],
        },
        {
          id: "25978329",
          author: "Meena F. T.",
          initials: "MF",
          rating: 5,
          date: "4 months ago",
          text: "Ive lost close to 5kg in 28 days\nOrdered 2nd pack\nI am happy with Natural slim Care\n\nThis review is posted by Herbal N team as directed by Customer",
          images: [
            "https://img.trustoo.io/pro/71463305286/2026/8/17/34rnKaBNfy.jpeg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/8/17/Q3sM4KzyTh.jpeg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/8/17/XdHAAy5JDc.jpeg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/8/17/MWwWNxcM6a.jpeg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/8/17/tiHY6QJS43.jpeg?x-oss-process=style/trustoo_small",
          ],
        },
        {
          id: "25989530",
          author: "Sivananthini M.",
          initials: "SM",
          rating: 5,
          date: "3 months ago",
          text: "Honestly super product...I lost 6 kg within one month...I love it ...no side effects...I have pcod and hormone imbalance last 12yrs I was used so many products and diet for my weight loss no one work for me but this product gave me amazing results... Thank you Herbal N u doing great....I lost nearly 10 kg within 3 month without heavy diet and exercise... take Herbal N regularly and eat home food u can see the changes...I will use this my life time... customer care also very good... thank you",
          images: [
            "https://img.trustoo.io/pro/71463305286/2026/9/29/tsJ2yjsFZx.jpg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/9/29/afhEdeDdDD.jpg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/9/29/xCyQCN4GQx.jpg?x-oss-process=style/trustoo_small",
            "https://img.trustoo.io/pro/71463305286/2026/9/29/4AHEJHtP2T.jpg?x-oss-process=style/trustoo_small",
          ],
        },
        {
          id: "26056792",
          author: "Bhasker",
          initials: "B",
          rating: 5,
          date: "1 month ago",
          text: "My name is Bhasker i lost 4 kg for 4 month i really like and satisfied this product thankyou so much",
        },
        {
          id: "26056679",
          author: "Ranjani",
          initials: "R",
          rating: 5,
          date: "1 month ago",
          text: "I was using this natural slim care products for 1 month . For me I lost 6kgs in a month .. really this product did magic . So I oder for next month . Thanks for this product",
        },
        {
          id: "26024084",
          author: "N.sangeetha",
          initials: "N",
          rating: 5,
          date: "1 month ago",
          text: "Good product one month 4 kg weight loss achi so happy",
        },
        {
          id: "26022611",
          author: "Kavitha B.",
          initials: "KB",
          rating: 5,
          date: "1 month ago",
          text: "I weighed 62 kg initially. After using this product, my weight came down to 58 kg. Thank u natural slim care",
        },
        {
          id: "26003470",
          author: "AnithaMugesh",
          initials: "A",
          rating: 5,
          date: "2 months ago",
          text: "Best product for weight loss🥰within 15 days  I loss my weight upto 3kgs🤩",
        },
        {
          id: "25996746",
          author: "S V.",
          initials: "SV",
          rating: 5,
          date: "2 months ago",
          text: "One month use panna 4 kg loss aguchi really work aguthu💯",
        },
        {
          id: "25995850",
          author: "Rajalakshmi B.",
          initials: "RB",
          rating: 5,
          date: "2 months ago",
          text: "Very nice product\nIt is really worth and it is very helpful to reduce my weight\nI really like it",
        },
        {
          id: "25995607",
          author: "Sabitha",
          initials: "S",
          rating: 5,
          date: "2 months ago",
          text: "I use this product 45 days and iam not take in regular days but I reduced 2kg it's worth product",
        },
        {
          id: "25995706",
          author: "Nithya,srinivazan",
          initials: "N",
          rating: 5,
          date: "2 months ago",
          text: "My son used to herbal N past 3 months he lost 10 kgs weight thanks to Herbal N happy my son and no side effects",
        },
        {
          id: "26022560",
          author: "Anitha S.",
          initials: "AS",
          rating: 5,
          date: "1 month ago",
          text: "Am happy to share my experience with herbal N slim care product. Every weight loss product makes me uncomfortable and caused gastritis... But Herbal natural slim care product gives my better digestion. Improved in ulcer complaint. Apart from weightloss this is the best medication for my all stomach related issues...\n\nNow came to weightloss .. it does magical on my body. Weight loss and inch loss too i consumed 2bottles so far, I reduced 8kgs. Am seriously very happy ... No other product did this magic... Really works well. I came down to L from XL. Very active, no headaches mainly gastritis. Thanks to the team who guide me and too patience to attend me while ordering till receiving product. Thanq soo much guys .. I'll continue this product untill I achieve my goal. Next tym post with my photos.",
        },
        {
          id: "25994522",
          author: "Indhu",
          initials: "I",
          rating: 5,
          date: "2 months ago",
          text: "Natural slim care super product I lost 5kg in one month",
        },
        {
          id: "25994528",
          author: "Amutha",
          initials: "A",
          rating: 5,
          date: "2 months ago",
          text: "good results for natural slim care\none month before I use the natural slim care I lost 4 kg thanks for natural slim care 🙏🙏🙏",
        },
        {
          id: "25992747",
          author: "Bakkiyalakshmi",
          initials: "B",
          rating: 5,
          date: "2 months ago",
          text: "Hi ,Iam Bakkiyalakshmi na product 2month use panna 3kg loss pannirka  body nalla lite weight ha Iruku , gastric issues normal airuku , personal ha natural slim care ennaku nalla result kidichiruku",
        },
        {
          id: "25992750",
          author: "Vasuki",
          initials: "V",
          rating: 5,
          date: "2 months ago",
          text: "63 kg ipo 57 kg aairuuku  weights panniirukenn periods enku irregular ahh irukum natural slim care use pannaathuku aprm regular ah delay aagama varuthuu",
        },
        {
          id: "25992755",
          author: "Suganya",
          initials: "S",
          rating: 5,
          date: "2 months ago",
          text: "Very good product i like very much good result in short period",
        },
        {
          id: "26013718",
          author: "Esakkipriya",
          initials: "E",
          rating: 5,
          date: "1 month ago",
          text: "Hii mam na herbal N 20 days tha use panne 103 kgs la irundhu ippo 97 irukke innu enta powder irukku konja nala na oorukku poitte so kudikka mudila irundhalum Enakku weight 97 la a maintain aaguthu weight gain aagala baby porandhu 10 months la romba weight potte ippo rombave happy ah irukke thank u so much 🙂😍 again kandippa order poduve and solliye aaganu unga customer service la endha time doubt kettalu alaga response panringa",
        },
        {
          id: "25990011",
          author: "Mathi",
          initials: "M",
          rating: 5,
          date: "3 months ago",
          text: "I used this product few months... Lost 3 kg... Very useful product... No side effects in this product",
        },
        {
          id: "25994530",
          author: "Vennila",
          initials: "V",
          rating: 5,
          date: "2 months ago",
          text: "Na natural silam care powder r 3 years use pannern. Na first 46 kg iruthan ipom 42 irukan Nala result iruku ..na oliya alag irukan ipom na first kunda iruthan.. ipom Nala irukan . Enku intha product Nala result iruku.. thanks u .. natural slim care powder..🤝",
        },
        {
          id: "25994394",
          author: "ROOPPASRI",
          initials: "R",
          rating: 5,
          date: "2 months ago",
          text: "Since I started taking the Natural Slim Care, my constipation problem has disappeared, and I feel much lighter. My body weight is currently moderate; I could lose more weight if I followed a diet. It is also affordably priced, making it a product that everyone can benefit from.",
        },
        {
          id: "25993640",
          author: "Abi",
          initials: "A",
          rating: 5,
          date: "2 months ago",
          text: "3 month Lost 5 kg... Very useful product...",
        },
        {
          id: "25992746",
          author: "Jaya M. J. S.",
          initials: "JM",
          rating: 5,
          date: "2 months ago",
          text: "It's help me to reduce 3 kg within a month",
        },
        {
          id: "25992575",
          author: "M. P.",
          initials: "MP",
          rating: 5,
          date: "2 months ago",
          text: "I would like share my own experience about the product natural slim care. I wantedbto loose 6 kg and i have achieved that in 4 months in healthy way. This product helps me to be regular periods and i thank very much. No side effects from this product because it is full of ayurvedic items used. So i will continue",
        },
        {
          id: "25990007",
          author: "J.Nilofer",
          initials: "J",
          rating: 5,
          date: "3 months ago",
          text: "Hii my self Nilofer. I am using this powder for last Month. Now I am using this powder Natural smile care. This is one of the best choice for me. In previously my weight is 92kg . Now my weight is 78kg. I loss my weight is totally 14kg. No said effort. 100% safe. Thank you Natural smile care.\nI need one request for Natural smile care team nd Manager price konjm reduce panuga plss",
        },
        {
          id: "25978062",
          author: "Varsha G.",
          initials: "VG",
          rating: 5,
          date: "4 months ago",
          text: "Naa endha product use pannitu irruken. Ennoda bloating issues kammi aaidhuchu. Weight loss um ayi irruku. Product romba nalla irruku.",
        },
        {
          id: "25978091",
          author: "Revathi.S",
          initials: "R",
          rating: 5,
          date: "4 months ago",
          text: "Customer care support super\nNariya guide pannunga enaku rombo use achi\nAaarthi ma’am thank you",
        },
        {
          id: "25996068",
          author: "Pooja N.",
          initials: "PN",
          rating: 4,
          date: "2 months ago",
          text: "Good product and nice service. Overall, I had a good experience with natural slim care. Recommended !",
        },
        {
          id: "25995736",
          author: "Hariprasad",
          initials: "H",
          rating: 4,
          date: "2 months ago",
          text: "I used only 25 days...I loss 4 or 5 kgs ..but i can't continue around my situation..But it's a best product..\nLove u natural❤️‍🩹",
        },
        {
          id: "25990015",
          author: "Nilofer N.",
          initials: "NN",
          rating: 5,
          date: "3 months ago",
          text: "Hi\nI wanted to reduce my postpartum weight. I didn't have time to go to gym or doing any exercises because of my small baby. Oneday when I was seeing instagram this natural slim care reels came. So i thought will go for try it. I was 73 kg when I started this journey. First month i didn't reduce not even 1 kg. Initially I had a 3 to 4 times of loose stools i faced it. Then i thought will continue atleast 3 months then drop off if weight won't reduce. But next month I reduced only one kg, then I started taking it regularly. I started taking this powder on April.\nNow my current weight is 59kg.\nIt's really good.\nNo diets food nothing .\nIt's really a worth one.\nIt acts slowly initially, but surely we will reduce the weight if taken this properly and continuously.\nMy special thanks to raji mam.\nShe responds very nicely.",
        },
        {
          id: "25992667",
          author: "Subitha",
          initials: "S",
          rating: 4,
          date: "2 months ago",
          text: "One month use panna 3kg weight loss Agirku so use panalam good💯 product",
        },
        {
          id: "25978063",
          author: "Priya",
          initials: "P",
          rating: 5,
          date: "4 months ago",
          text: "Using Natural Slim Care helped me lose 6 kg safely and effectively. It is rare to find a genuine herbal product that delivers such great results.\nThank you so much for helping me achieve my weight loss goals naturally",
        },
        {
          id: "25978089",
          author: "Raj",
          initials: "R",
          rating: 5,
          date: "4 months ago",
          text: "Nice Product",
        },
        {
          id: "25978090",
          author: "Somasundaram A.",
          initials: "SA",
          rating: 5,
          date: "4 months ago",
          text: "I am using from last 1 year and I can see the difference. I recommed this product to my cousin, they are using now. Before we tried other products  it was not good. Very quick delivery. Thank you Natural Slim Care.",
        },
        {
          id: "25978092",
          author: "Ketan S. S.",
          initials: "KS",
          rating: 5,
          date: "4 months ago",
          text: "Genuine product. very fast delivery.",
        },
        {
          id: "25978094",
          author: "Satish R.",
          initials: "SR",
          rating: 5,
          date: "4 months ago",
          text: "Highly recommend for this product. By using this product I can see the real time changes in me . This is the best product so far as compare to other chemical products available in the market . This is harmless and very useful to us .",
        },
        {
          id: "25978113",
          author: "Sandhiya C.",
          initials: "SC",
          rating: 5,
          date: "4 months ago",
          text: "Excellent product must try",
        },
        {
          id: "25982963",
          author: "Sujitha",
          initials: "S",
          rating: 5,
          date: "3 months ago",
          text: "Nice . Good",
        },
        {
          id: "25978093",
          author: "Shubiksha",
          initials: "S",
          rating: 4,
          date: "4 months ago",
          text: "on insta I am see n order tanq sudha mam 4 explain the product.",
        },
        {
          id: "25978109",
          author: "Vishnu P.",
          initials: "VP",
          rating: 4,
          date: "4 months ago",
          text: "My gut health got improved after using natural slim care. It's a very good product  people can go for this product.",
        },
        {
          id: "25978358",
          author: "Abi",
          initials: "A",
          rating: 4,
          date: "4 months ago",
          text: "Noticed a significant improvement in digestion and bloating after starting this product.\nNice Product Thank You Herbal N",
        },
        {
          id: "25978204",
          author: "Rani.M",
          initials: "R",
          rating: 4,
          date: "4 months ago",
          text: "Honest review\nSuper product 👌👌",
        },
        {
          id: "25978360",
          author: "HEMALATHA",
          initials: "H",
          rating: 4,
          date: "4 months ago",
          text: "முதல் 10 நாட்களில் பெரிய மாற்றம் எதுவும் தெரியவில்லை, ஆனால் மாத இறுதியில் சுமார் 1.5 கிலோ எடை குறைந்தேன்.",
        },
        {
          id: "25978112",
          author: "Sindhu",
          initials: "S",
          rating: 3,
          date: "4 months ago",
          text: "It worked for me . Bt my friend did not benefit by using it",
        },
        {
          id: "25978399",
          author: "Stella",
          initials: "S",
          rating: 1,
          date: "4 months ago",
          text: "Enaku wait eh koraila\n20 days use panita\nIno 8 days iruku",
        },
      ],
    },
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


