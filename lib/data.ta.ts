import type { Language } from "@/components/LanguageProvider";
import {
  BRAND,
  HOMEPAGE_FAQS,
  ORDERING_JOURNEY,
  PRE_ORDER_CALL_STEPS,
  PRODUCTS,
  SLIM_CARE_BODY_BENEFITS,
  SLIM_CARE_RESULT_PILLARS,
  TRUST_BADGES,
  WHY_CHOOSE_SLIM_CARE,
  WHY_HERBALN,
  type ProductSpec,
} from "./data";

export const PRODUCTS_TA: ProductSpec[] = [
  {
    ...PRODUCTS[0],
    name: "நேச்சுரல் ஸ்லிம் கேர் (Natural Slim Care)",
    subtitle: "Traditional Ayurvedic Herbal Formulation",
    category: "எடை & செரிமான பராமரிப்பு",
    offerBadge: "17.5% தள்ளுபடி · இலவச டெலிவரி",
    form: "மூலிகைப் பொடி",
    netQuantity: "100 கி",
    origin: "தமிழ்நாட்டில் தயாரிக்கப்பட்டு பேக் செய்யப்பட்டது",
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
      "உடனடி அல்லது ஒரே இரவில் எடை குறைக்கும் மாயத் தீர்வு அல்ல.",
      "மருத்துவ சிகிச்சை, சத்தான உணவு அல்லது உடற்பயிற்சிக்கு மாற்றானது அல்ல.",
      "அனுபவமும் பலனும் நபருக்கு நபர் மாறுபடலாம்.",
    ],
    ingredients: [
      { ...PRODUCTS[0].ingredients[0] },
      { ...PRODUCTS[0].ingredients[1] },
      { ...PRODUCTS[0].ingredients[2] },
      { ...PRODUCTS[0].ingredients[3] },
      { ...PRODUCTS[0].ingredients[4] },
      { ...PRODUCTS[0].ingredients[5] },
      { ...PRODUCTS[0].ingredients[6] },
      { ...PRODUCTS[0].ingredients[7] },
    ],
    ingredientsNote:
      "Total formulation: 100 g. Ingredient quantities are presented as declared on the product label.\n\nIf you have known allergies, ingredient sensitivities or specific health concerns, please consult a qualified healthcare professional before use.",
    directionsTitle: "பயன்படுத்தும் முறை",
    directions: [
      {
        step: "01",
        title: "2 சம தேக்கரண்டி அளக்கவும்",
        detail: "சுத்தமான, உலர்ந்த தேக்கரண்டியில் 2 சம தேக்கரண்டி நேச்சுரல் ஸ்லிம் கேர் பொடியை எடுக்கவும்.",
      },
      {
        step: "02",
        title: "வெதுவெதுப்பான நீரில் கலக்கவும்",
        detail: "ஒரு டம்ளர் வெதுவெதுப்பான நீரில் 2 சம தேக்கரண்டி பொடியை நன்கு கலக்கவும்.",
      },
      {
        step: "03",
        title: "லேபிள் வழிகாட்டுதலைப் பின்பற்றவும்",
        detail: "தயாரிப்பு லேபிளில் குறிப்பிடப்பட்டுள்ள பரிந்துரைக்கப்பட்ட அளவின்படி அருந்தவும்.",
      },
    ],
    whyChoose: [
      {
        title: "பாரம்பரிய மூலிகைத் தயாரிப்பு",
        description:
          "பாரம்பரிய ஆரோக்கிய நடைமுறைகளில் பயன்படுத்தப்படும் தேர்ந்தெடுக்கப்பட்ட மூலிகைகளின் கூட்டணியில் தயாரிக்கப்பட்டது.",
      },
      {
        title: "எளிமையான & வசதியான பயன்பாடு",
        description:
          "வெதுவெதுப்பான நீரில் எளிதாகக் கலந்து உங்கள் அன்றாட வழக்கத்தில் இணைத்துக்கொள்ளலாம்.",
      },
      {
        title: "தெளிவாக அறிவிக்கப்பட்ட உட்பொருட்கள்",
        description:
          "பயன்படுத்தப்பட்ட மூலிகைகள் மற்றும் அவற்றின் துல்லியமான அளவுகள் வெளிப்படையாக வழங்கப்பட்டுள்ளன.",
      },
      {
        title: "செயற்கைப் பதப்படுத்திகள் இல்லை",
        description: "எந்தவித செயற்கைப் பதப்படுத்திகளும் சேர்க்காமல் உருவாக்கப்பட்டது.",
      },
      {
        title: "தினசரி வாழ்க்கை முறைக்கு ஏற்றது",
        description: "சமச்சீர் உணவு மற்றும் சுறுசுறுப்பான வாழ்க்கை முறைக்குத் துணைபுரியும் வகையில் வடிவமைக்கப்பட்டது.",
      },
      {
        title: "தமிழ்நாட்டில் தயாரிக்கப்பட்டது",
        description: "தமிழ்நாட்டில் தயாரிக்கப்பட்டு பேக் செய்யப்பட்டது.",
      },
    ],
    productInfo: [
      { label: "நிகர அளவு", value: "100 கி" },
      { label: "தயாரிப்பு வகை", value: "பாரம்பரிய மூலிகை ஆரோக்கியத் தயாரிப்பு" },
      {
        label: "பாதுகாப்பு முறை",
        value: "நேரடி சூரிய ஒளி படாத குளிர்ந்த, உலர்ந்த இடத்தில் வைக்கவும். பயன்படுத்திய பின் டப்பாவை இறுக்கமாக மூடவும்.",
      },
    ],
    dailyRoutineNote: [
      "நேச்சுரல் ஸ்லிம் கேர் தேர்ந்தெடுக்கப்பட்ட மூலிகைப் பொருட்களை எளிதான பொடி வடிவில் வழங்குகிறது; இதனால் உங்கள் அன்றாட ஆரோக்கிய வழக்கத்தில் சேர்த்துக்கொள்வது சுலபமாகிறது.",
      "இது சமச்சீர் உணவு மற்றும் ஆரோக்கியமான வாழ்க்கை முறையின் ஒரு பகுதியாகவும், தயாரிப்பு லேபிளில் உள்ள வழிகாட்டுதலின்படியும் பயன்படுத்தப்பட வேண்டும்.",
    ],
    shippingHighlights: [
      "உறுதிப்படுத்தப்பட்ட பிறகு ஆர்டர்கள் விரைவாகச் செயல்படுத்தப்படும்",
      "இடத்தைப் பொறுத்து டெலிவரி பொதுவாக 2–3 வேலை நாட்களில் கிடைக்கும்",
      "அனைத்து ஆர்டர்களுக்கும் இலவச ஷிப்பிங் வழங்கப்படுகிறது",
    ],
    returnsNote:
      "தகுதி, கால அளவு மற்றும் நிபந்தனைகளைப் புரிந்துகொள்ள ஆர்டர் செய்யும் முன் எங்கள் திருப்பி அனுப்புதல் & பணம் திரும்பப் பெறும் கொள்கையைப் படிக்கவும்.",
    storageAndPrecautions: [
      "நேரடி சூரிய ஒளி படாத குளிர்ந்த, உலர்ந்த இடத்தில் சேமிக்கவும். ஒவ்வொரு பயன்பாட்டிற்குப் பிறகும் மூடியை இறுக்கமாக மூடவும்.",
      "தயாரிப்பு லேபிளில் உள்ள பரிந்துரைக்கப்பட்ட அளவை மட்டுமே பின்பற்றவும்.",
      "இயற்கையானது என்பதால் அனைவருக்கும் தானாகப் பொருந்தும் என்றில்லை—நீங்கள் கர்ப்பிணியாகவோ, பாலூட்டும் தாயாகவோ அல்லது மருத்துவக் கண்காணிப்பில் இருந்தாலோ முதலில் மருத்துவரை அணுகவும்.",
      "COD ஆர்டரை உறுதிசெய்யும் முன் எங்கள் குழு அழைப்பின் மூலம் பயன்பாடு, உட்பொருட்கள் மற்றும் முன்னெச்சரிக்கைகளை விளக்கும்.",
    ],
  },
  {
    ...PRODUCTS[1],
    name: "ஆர்த்தோ வலி நிவாரணி தைலம் (Ortho Pain Relief Oil)",
    subtitle: "வெளிப்புறப் பயன்பாட்டுக்கான பாரம்பரிய மூலிகைத் தைலம்",
    category: "மூட்டு & தசை பராமரிப்பு",
    offerBadge: "18% தள்ளுபடி · இலவச டெலிவரி",
    form: "வெளிப்புறத் தைலம்",
    netQuantity: "50 மி.லி",
    origin: "தமிழ்நாட்டில் தயாரிக்கப்பட்டு பேக் செய்யப்பட்டது",
    shortDescription:
      "மூட்டுகள் மற்றும் தசைகளில் வெளிப்புற மசாஜ் செய்வதற்காக ஆறு தாவர எண்ணெய்கள் மற்றும் மூலிகைகளால் உருவாக்கப்பட்ட பாரம்பரிய மூலிகைத் தைலம்.",
    whatItIs: [
      "வெளிப்புறப் பயன்பாடு மற்றும் மென்மையான மசாஜுக்காக மட்டுமே வடிவமைக்கப்பட்ட 50 மி.லி மூலிகைத் தைலம்.",
      "ஆறு பாரம்பரிய தாவர எண்ணெய்கள் மற்றும் மூலிகைச் சாறுகளால் தயாரிக்கப்பட்டது.",
      "இறுக்கமான தசைகள் மற்றும் மூட்டுகளில் இதமான மசாஜ் செய்ய உதவும் வகையில் உருவாக்கப்பட்டது.",
    ],
    whatItIsNot: [
      "வாய்வழி மருந்தோ அல்லது நாள்பட்ட நோய்களுக்கான உடனடி நிரந்தரக் குணமளிப்பானோ அல்ல.",
      "புண்கள், திறந்த காயங்கள் மீது பூசவோ உட்கொள்ளவோ கூடாது.",
      "அனுபவம் நபருக்கு நபர் மாறுபடலாம்; தொடர் வலிக்கு மருத்துவ ஆலோசனை பெறுவது அவசியம்.",
    ],
    ingredients: [
      {
        ...PRODUCTS[1].ingredients[0],
        name: "புங்கம் எண்ணெய்",
        botanicalName: "Pongamia pinnata",
        quantity: "மூலிகை எண்ணெய்",
        role: "வீக்கம் மற்றும் தசை வலியைக் குறைக்க உதவுகிறது.",
        benefits: [
          { label: "வீக்கம் மற்றும் தசை வலியைக் குறைக்க உதவுகிறது", icon: "leaf" },
          { label: "வெளிப்புற மூட்டு மசாஜில் பாரம்பரியமாகப் பயன்படுகிறது", icon: "activity" },
          { label: "மென்மையான, இதமான தளர்வை ஆதரிக்கிறது", icon: "droplets" },
        ],
      },
      {
        ...PRODUCTS[1].ingredients[1],
        name: "இலுப்பை எண்ணெய்",
        botanicalName: "Madhuca longifolia",
        quantity: "மூலிகை எண்ணெய்",
        role: "திசுக்களுக்கு ஊட்டமளித்து குணமடைதலை ஆதரிக்கிறது.",
        benefits: [
          { label: "திசுக்களுக்கு ஊட்டமளித்து ஆறுதலை ஆதரிக்கிறது", icon: "droplets" },
          { label: "சுகமளிக்கும் உயிரியல் சேர்மங்களைக் கொண்டுள்ளது", icon: "leaf" },
          { label: "மூட்டுகள் மற்றும் தசைகளில் உள்ள அசௌகரியத்தைத் தணிக்க உதவுகிறது", icon: "activity" },
        ],
      },
      {
        ...PRODUCTS[1].ingredients[2],
        name: "ஆமணக்கு எண்ணெய்",
        botanicalName: "Ricinus communis",
        quantity: "மூலிகை எண்ணெய்",
        role: "ஆழமாக ஊடுருவி வீக்கத்தைக் குறைக்கவும், இரத்த ஓட்டத்தை மேம்படுத்தவும், இறுக்கமான தசைகளைத் தளர்த்தவும் உதவுகிறது.",
        benefits: [
          { label: "ஆழமாக ஊடுருவி இறுக்கமான தசைகளைத் தளர்த்துகிறது", icon: "droplets" },
          { label: "நுண் இரத்த ஓட்டத்திற்கான ரிசினோலிக் அமிலம் நிறைந்தது", icon: "flame" },
          { label: "மூலிகைக் கூறுகள் சருமத்தில் உறிஞ்சப்படுவதை மேம்படுத்துகிறது", icon: "shield" },
        ],
      },
      {
        ...PRODUCTS[1].ingredients[3],
        name: "வெப்பாலை எண்ணெய்",
        botanicalName: "Wrightia tinctoria",
        quantity: "மூலிகை எண்ணெய்",
        role: "இறுக்கத்தைத் தணித்து சுத்திகரிப்பை ஆதரிக்கிறது.",
        benefits: [
          { label: "இறுக்கத்தைக் குறைத்து சரும ஆரோக்கியத்தை ஆதரிக்கிறது", icon: "sprout" },
          { label: "இயற்கையான வெப்பத் தன்மை வாத சமநிலையைத் தணிக்கிறது", icon: "flame" },
          { label: "தசை இறுக்கம் மற்றும் பிடிப்புகளைக் குறைக்க உதவுகிறது", icon: "leaf" },
        ],
      },
      {
        ...PRODUCTS[1].ingredients[4],
        name: "வேலிப்பருத்தி",
        botanicalName: "Pergularia daemia",
        quantity: "மூலிகைச் சாறு",
        role: "நெகிழ்வுத்தன்மை மற்றும் மூட்டு சுகத்தை ஊக்குவிக்கிறது.",
        benefits: [
          { label: "நெகிழ்வுத்தன்மை மற்றும் மூட்டு ஆறுதலை ஊக்குவிக்கிறது", icon: "activity" },
          { label: "வெப்பாலை உடன் இணைந்து தளர்வை ஆதரிக்கிறது", icon: "leaf" },
          { label: "மிதமான வட்ட மசாஜுடன் சிறப்பாகச் செயல்படுகிறது", icon: "flame" },
        ],
      },
      {
        ...PRODUCTS[1].ingredients[5],
        name: "முடக்கத்தான்",
        botanicalName: "Cardiospermum halicacabum",
        quantity: "மூலிகைச் சாறு",
        role: "இயக்கத் திறன் மற்றும் நீண்டகால மூட்டு ஆரோக்கியத்தை ஆதரிக்கிறது.",
        benefits: [
          { label: "இயக்கத் திறன் மற்றும் நீண்டகால மூட்டு நலனை ஆதரிக்கிறது", icon: "activity" },
          { label: "ஆமணக்கு & புங்கம் உடன் இணைந்து உயவூட்டலையும் ஓட்டத்தையும் மேம்படுத்துகிறது", icon: "sprout" },
          { label: "இறுக்கத்தைக் குறைத்து சீரான இயக்கத்திற்கு உதவுகிறது", icon: "leaf" },
        ],
      },
    ],
    ingredientsNote:
      "வெளிப்புறப் பயன்பாட்டிற்கு மட்டுமே. துல்லியமான லேபிள் விவரங்கள் பாட்டிலில் உள்ளன; ஆர்டருக்கு முந்தைய அழைப்பில் எங்கள் குழு உங்கள் கேள்விகளுக்கு விளக்கமளிக்கும்.",
    directionsTitle: "பயன்படுத்தும் முறை — 5-படி வெளிப்புற மசாஜ்",
    directions: [
      {
        step: "படி I",
        title: "நன்கு குலுக்கவும்",
        detail: "பயன்படுத்துவதற்கு முன் பாட்டிலை நன்கு குலுக்கவும்.",
      },
      {
        step: "படி II",
        title: "உள்ளங்கையில் எடுக்கவும்",
        detail: "சிறிதளவு ஆர்த்தோ வலி நிவாரணி தைலத்தை உள்ளங்கையில் எடுத்துக்கொள்ளவும்.",
      },
      {
        step: "படி III",
        title: "மென்மையாகத் தடவவும்",
        detail: "பாதிக்கப்பட்ட மூட்டு அல்லது தசைப் பகுதியில் மென்மையாகப் பூசி மசாஜ் செய்யவும்.",
      },
      {
        step: "படி IV",
        title: "வட்ட வடிவில் மசாஜ்",
        detail: "சீரான, மிதமான அழுத்தத்துடன் வட்ட இயக்கங்களில் மசாஜ் செய்யவும்.",
      },
      {
        step: "படி V",
        title: "இதமான வெப்பம் வரை",
        detail: "தைலம் நன்கு உறிஞ்சப்பட்டு சருமம் இதமான வெப்பத்தை உணரும் வரை மசாஜ் செய்யவும்.",
      },
    ],
    whyChoose: [
      {
        title: "மென்மையான, இதமான தளர்வு",
        description:
          "புங்கம் மற்றும் இலுப்பை எண்ணெய்கள் மூட்டுகள் மற்றும் தசைகளில் ஏற்படும் அசௌகரியத்தைத் தணிக்க உதவும் இயற்கை சேர்மங்களைக் கொண்டுள்ளன.",
      },
      {
        title: "இயற்கை சரும நுண் இரத்த ஓட்டத்தை ஆதரிக்கிறது",
        description:
          "ரிசினோலிக் அமிலம் நிறைந்த ஆமணக்கு எண்ணெய், மூலிகைக் கூறுகள் திசுக்களுக்குள் ஆழமாகச் செல்ல உதவுகிறது.",
      },
      {
        title: "தசை அசௌகரியத்தைத் தணிக்க உதவுகிறது",
        description:
          "வெப்பாலை மற்றும் வேலிப்பருத்தி தசை இறுக்கத்தைக் குறைத்து, இயற்கையான வெப்பம் மூலம் நெகிழ்வுத்தன்மையை ஆதரிக்கின்றன.",
      },
      {
        title: "மூட்டு இறுக்கத்தைக் குறைக்க உதவுகிறது",
        description:
          "ஆமணக்கு, புங்கம் மற்றும் முடக்கத்தான் ஆகியவற்றின் கூட்டுச் செயல்பாடு மூட்டுப் பகுதியில் சீரான இயக்கத்தை ஊக்குவிக்கிறது.",
      },
    ],
    productInfo: [
      { label: "நிகர அளவு", value: "50 மி.லி" },
      { label: "தயாரிப்பு வகை", value: "வெளிப்புறப் பயன்பாட்டு பாரம்பரிய மூலிகைத் தைலம்" },
      {
        label: "பாதுகாப்பு முறை",
        value: "நேரடி சூரிய ஒளி படாத குளிர்ந்த, உலர்ந்த இடத்தில் வைக்கவும். மூடியை இறுக்கமாக மூடவும்.",
      },
    ],
    storageAndPrecautions: [
      "வெளிப்புறப் பயன்பாட்டிற்கு மட்டுமே. உட்கொள்ள வேண்டாம்; கண்கள் மற்றும் திறந்த காயங்களில் படாமல் தவிர்க்கவும்.",
      "உணர்திறன் சருமம் உள்ளவர்கள் முதல் முழுப் பயன்பாட்டிற்கு முன் முன்கையில் சிறிய பரிசோதனை செய்யவும்.",
      "நேரடி சூரிய ஒளி படாத குளிர்ந்த, உலர்ந்த இடத்தில் வைக்கவும்.",
      "பயன்பாடு குறித்து சந்தேகங்கள் இருந்தால் ஆர்டர் செய்யும் முன் எங்கள் குழுவுடன் பேசவும்.",
    ],
  },
];

export const ORDERING_JOURNEY_TA = [
  {
    step: "01",
    title: "ஆராய்ந்து புரிந்துகொள்ளுங்கள்",
    description:
      "எங்களிடம் பேசுவதற்கு முன்பே, ஒவ்வொரு உட்பொருள், தயாரிப்பு முறை மற்றும் வரம்புகளையும் வெளிப்படையாகப் படியுங்கள்.",
  },
  {
    step: "02",
    title: "அழைப்பைக் கோருங்கள்",
    description:
      "உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணைப் பதிவு செய்யுங்கள். இது ஒரு விசாரணை மட்டுமே, ஆர்டர் அல்ல.",
  },
  {
    step: "03",
    title: "நேர்மையான உரையாடல்",
    description:
      "எங்கள் குழு உங்களை அழைத்து உட்பொருட்கள், பயன்பாட்டு முறை மற்றும் யதார்த்தமான எதிர்பார்ப்புகளை விளக்கும்.",
  },
  {
    step: "04",
    title: "சுதந்திரமாக முடிவு செய்யுங்கள்",
    description:
      "தயாரிப்பு உங்களுக்குப் பொருத்தமாகத் தோன்றினால் மட்டுமே உறுதிசெய்யுங்கள். எந்த கட்டாயமும் இல்லை.",
  },
  {
    step: "05",
    title: "COD அனுப்புதல்",
    description:
      "உங்கள் தெளிவான சம்மதத்திற்குப் பிறகே முகவரி சரிபார்க்கப்பட்டு Cash on Delivery மூலம் அனுப்பப்படும்.",
  },
] as const;

export const WHY_HERBALN_TA = WHY_HERBALN;

export const HOMEPAGE_FAQS_TA = HOMEPAGE_FAQS;

export const PRE_ORDER_CALL_STEPS_TA = PRE_ORDER_CALL_STEPS;

export const WHY_CHOOSE_SLIM_CARE_TA = WHY_CHOOSE_SLIM_CARE;

export const SLIM_CARE_BODY_BENEFITS_TA = [
  {
    number: "01",
    title: "செரிமானத்தை ஆதரிக்கிறது",
    description:
      "செரிமான நொதிகளைத் தூண்டி உணவு இயற்கையாகச் செரிக்க உதவுகிறது.",
  },
  {
    number: "02",
    title: "வயிறு உப்புசத்தைக் குறைக்கிறது",
    description:
      "ஆரோக்கியமான குடல் செயல்பாட்டை ஆதரித்து வயிற்றுக் கனம் மற்றும் உப்புசத்தைத் தணிக்க உதவுகிறது.",
  },
  {
    number: "03",
    title: "ஆரோக்கியமான எடை மேலாண்மையை ஆதரிக்கிறது",
    description:
      "சமச்சீர் உணவு மற்றும் சுறுசுறுப்பான வாழ்க்கை முறையுடன் இணைந்து ஆரோக்கியமான எடைப் பராமரிப்பை ஆதரிக்கிறது.",
  },
  {
    number: "04",
    title: "சீரான குடல் இயக்கத்தை ஆதரிக்கிறது",
    description:
      "இயற்கையான முறையில் மலச்சிக்கலைத் தணித்து சீரான குடல் இயக்கத்தை ஆதரிக்கிறது.",
  },
  {
    number: "05",
    title: "குடல் ஆரோக்கியத்தை மேம்படுத்துகிறது",
    description:
      "நல்ல பாக்டீரியாக்களுக்கு ஊட்டமளித்து ஆரோக்கியமான குடல் சூழலை உருவாக்குகிறது.",
  },
  {
    number: "06",
    title: "இயற்கை சுத்திகரிப்பு",
    description:
      "கழிவுகளை வெளியேற்றி புத்துணர்ச்சியான, ஆரோக்கியமான உணர்வை ஆதரிக்கிறது.",
  },
] as const;

export const SLIM_CARE_RESULT_PILLARS_TA = [
  "ஆரோக்கியமான எடைக்குத் துணை",
  "இலகுவான & சுறுசுறுப்பான உணர்வு",
  "சிறந்த செரிமானம்",
  "முழுமையான நலன்",
] as const;

export const TRUST_BADGES_TA = [
  "பாரம்பரிய மூலிகைப் பொருட்கள்",
  "இயற்கையானது & பாதுகாப்பானது",
  "நம்பிக்கைக்குரிய தரம்",
] as const;

export function getLocalizedCatalog(lang: Language) {
  if (lang === "ta") {
    return {
      brandTagline: "பாரம்பரிய உட்பொருட்கள். சிந்திக்கப்பட்ட தயாரிப்புகள். அன்றாட ஆரோக்கியம்.",
      brandHours: "திங்கள் - சனி : காலை 9 - மாலை 5 (ஞாயிறு: விடுமுறை)",
      products: PRODUCTS_TA,
      orderingJourney: ORDERING_JOURNEY_TA,
      whyHerbaln: WHY_HERBALN_TA,
      homepageFaqs: HOMEPAGE_FAQS_TA,
      preOrderCallSteps: PRE_ORDER_CALL_STEPS_TA,
      whyChooseSlimCare: WHY_CHOOSE_SLIM_CARE_TA,
      slimCareBodyBenefits: SLIM_CARE_BODY_BENEFITS_TA,
      slimCareResultPillars: SLIM_CARE_RESULT_PILLARS_TA,
      trustBadges: TRUST_BADGES_TA,
    };
  }

  return {
    brandTagline: BRAND.tagline,
    brandHours: BRAND.hours,
    products: PRODUCTS,
    orderingJourney: ORDERING_JOURNEY,
    whyHerbaln: WHY_HERBALN,
    homepageFaqs: HOMEPAGE_FAQS,
    preOrderCallSteps: PRE_ORDER_CALL_STEPS,
    whyChooseSlimCare: WHY_CHOOSE_SLIM_CARE,
    slimCareBodyBenefits: SLIM_CARE_BODY_BENEFITS,
    slimCareResultPillars: SLIM_CARE_RESULT_PILLARS,
    trustBadges: TRUST_BADGES,
  };
}
