import type { Lang } from "./types";

// UI chrome translations. Compliance sections are always backed by EN/HI/MR
// (see compliance.ts). Admins can edit these strings per clinic if needed.

export type Dict = {
  nav: { services: string; doctors: string; charges: string; rights: string; contact: string; book: string };
  hero: { badge: string; cta1: string; cta2: string; trust: string };
  booking: {
    title: string; sub: string; name: string; phone: string; email: string; age: string;
    gender: string; department: string; doctor: string; date: string; time: string;
    reason: string; submit: string; success: string; error: string; select: string;
  };
  sections: {
    services: string; servicesSub: string; doctors: string; doctorsSub: string;
    stats: string; testimonials: string; testimonialsSub: string; about: string;
    contact: string; charges: string; rights: string; emergency: string;
    grievance: string; privacy: string; registration: string; bookNow: string;
  };
  footer: { rights: string; made: string };
  common: { call: string; whatsapp: string; viewCharges: string; learnMore: string; back: string };
};

const en: Dict = {
  nav: { services: "Services", doctors: "Doctors", charges: "Charges", rights: "Patient Rights", contact: "Contact", book: "Book Appointment" },
  hero: { badge: "Trusted OPD Care", cta1: "Book Appointment", cta2: "View Services", trust: "Registered under Maharashtra CE Act, 2026" },
  booking: {
    title: "Book an Appointment", sub: "Fill the form and we will confirm your slot shortly.",
    name: "Full Name", phone: "Mobile Number", email: "Email (optional)", age: "Age", gender: "Gender",
    department: "Department", doctor: "Doctor (optional)", date: "Preferred Date", time: "Time Slot",
    reason: "Reason for visit", submit: "Confirm Booking", success: "Appointment request received! We will call you to confirm.",
    error: "Something went wrong. Please try again.", select: "Select",
  },
  sections: {
    services: "Our Services", servicesSub: "Comprehensive care under one roof",
    doctors: "Meet Our Doctors", doctorsSub: "Experienced specialists you can trust",
    stats: "Care in Numbers", testimonials: "Patient Stories", testimonialsSub: "What our patients say",
    about: "About Us", contact: "Visit Us", charges: "Charges & Rates", rights: "Charter of Patients' Rights",
    emergency: "Emergency & Golden Hour", grievance: "Grievance Redressal", privacy: "Privacy & Records",
    registration: "Registration", bookNow: "Book Now",
  },
  footer: { rights: "© All rights reserved.", made: "Compliant with Maharashtra Clinical Establishments Act, 2026" },
  common: { call: "Call", whatsapp: "WhatsApp", viewCharges: "View Charges", learnMore: "Learn More", back: "Back" },
};

const hi: Dict = {
  nav: { services: "सेवाएँ", doctors: "डॉक्टर", charges: "शुल्क", rights: "रोगी अधिकार", contact: "संपर्क", book: "अपॉइंटमेंट बुक करें" },
  hero: { badge: "विश्वसनीय OPD देखभाल", cta1: "अपॉइंटमेंट बुक करें", cta2: "सेवाएँ देखें", trust: "महाराष्ट्र CE अधिनियम, 2026 के तहत पंजीकृत" },
  booking: {
    title: "अपॉइंटमेंट बुक करें", sub: "फॉर्म भरें और हम शीघ्र ही आपका स्लॉट पक्का करेंगे।",
    name: "पूरा नाम", phone: "मोबाइल नंबर", email: "ईमेल (वैकल्पिक)", age: "आयु", gender: "लिंग",
    department: "विभाग", doctor: "डॉक्टर (वैकल्पिक)", date: "पसंदीदा तिथि", time: "समय स्लॉट",
    reason: "मुलाकात का कारण", submit: "बुकिंग पक्की करें", success: "अपॉइंटमेंट अनुरोध मिल गया! हम पुष्टि के लिए कॉल करेंगे।",
    error: "कुछ गलत हुआ। कृपया पुनः प्रयास करें।", select: "चुनें",
  },
  sections: {
    services: "हमारी सेवाएँ", servicesSub: "एक ही छत के नीचे संपूर्ण देखभाल",
    doctors: "हमारे डॉक्टरों से मिलें", doctorsSub: "अनुभवी विशेषज्ञ जिन पर आप भरोसा कर सकते हैं",
    stats: "आँकड़ों में देखभाल", testimonials: "रोगी कहानियाँ", testimonialsSub: "हमारे रोगी क्या कहते हैं",
    about: "हमारे बारे में", contact: "हमसे मिलें", charges: "शुल्क एवं दरें", rights: "रोगी अधिकार चार्टर",
    emergency: "आपातकालीन एवं गोल्डन आवर", grievance: "शिकायत निवारण", privacy: "गोपनीयता एवं रिकॉर्ड",
    registration: "पंजीकरण", bookNow: "अभी बुक करें",
  },
  footer: { rights: "© सर्वाधिकार सुरक्षित।", made: "महाराष्ट्र नैदानिक प्रतिष्ठान अधिनियम, 2026 के अनुरूप" },
  common: { call: "कॉल करें", whatsapp: "व्हाट्सएप", viewCharges: "शुल्क देखें", learnMore: "और जानें", back: "वापस" },
};

const mr: Dict = {
  nav: { services: "सेवा", doctors: "डॉक्टर", charges: "शुल्क", rights: "रुग्ण हक्क", contact: "संपर्क", book: "अपॉइंटमेंट बुक करा" },
  hero: { badge: "विश्वासार्ह OPD काळजी", cta1: "अपॉइंटमेंट बुक करा", cta2: "सेवा पहा", trust: "महाराष्ट्र CE अधिनियम, 2026 अंतर्गत नोंदणीकृत" },
  booking: {
    title: "अपॉइंटमेंट बुक करा", sub: "फॉर्म भरा आणि आम्ही तुमचा स्लॉट लवकरच निश्चित करू.",
    name: "पूर्ण नाव", phone: "मोबाईल नंबर", email: "ईमेल (ऐच्छिक)", age: "वय", gender: "लिंग",
    department: "विभाग", doctor: "डॉक्टर (ऐच्छिक)", date: "पसंतीची तारीख", time: "वेळेचा स्लॉट",
    reason: "भेटीचे कारण", submit: "बुकिंग निश्चित करा", success: "अपॉइंटमेंट विनंती मिळाली! आम्ही निश्चितीसाठी कॉल करू.",
    error: "काहीतरी बिघडले. कृपया पुन्हा प्रयत्न करा.", select: "निवडा",
  },
  sections: {
    services: "आमच्या सेवा", servicesSub: "एकाच छताखाली संपूर्ण काळजी",
    doctors: "आमच्या डॉक्टरांना भेटा", doctorsSub: "विश्वास ठेवता येतील असे अनुभवी तज्ज्ञ",
    stats: "आकड्यांमध्ये काळजी", testimonials: "रुग्णांच्या गोष्टी", testimonialsSub: "आमचे रुग्ण काय म्हणतात",
    about: "आमच्याबद्दल", contact: "आम्हाला भेट द्या", charges: "शुल्क व दर", rights: "रुग्ण हक्क सनद",
    emergency: "आपत्कालीन व गोल्डन आवर", grievance: "तक्रार निवारण", privacy: "गोपनीयता व नोंदी",
    registration: "नोंदणी", bookNow: "आता बुक करा",
  },
  footer: { rights: "© सर्व हक्क राखीव.", made: "महाराष्ट्र नैदानिक आस्थापना अधिनियम, 2026 अनुरूप" },
  common: { call: "कॉल करा", whatsapp: "व्हॉट्सअॅप", viewCharges: "शुल्क पहा", learnMore: "अधिक जाणून घ्या", back: "मागे" },
};

const ta: Dict = {
  nav: { services: "சேவைகள்", doctors: "மருத்துவர்கள்", charges: "கட்டணம்", rights: "நோயாளர் உரிமைகள்", contact: "தொடர்பு", book: "சந்திப்பு பதிவு" },
  hero: { badge: "நம்பகமான OPD பராமரிப்பு", cta1: "சந்திப்பு பதிவு", cta2: "சேவைகளைப் பார்க்கவும்", trust: "மகாராஷ்டிரா CE சட்டம், 2026 இன் கீழ் பதிவு செய்யப்பட்டது" },
  booking: {
    title: "சந்திப்பைப் பதிவு செய்யவும்", sub: "படிவத்தை நிரப்பவும், உங்கள் ஸ்லாட்டை விரைவில் உறுதிப்படுத்துவோம்.",
    name: "முழு பெயர்", phone: "கைபேசி எண்", email: "மின்னஞ்சல் (விருப்பம்)", age: "வயது", gender: "பாலினம்",
    department: "துறை", doctor: "மருத்துவர் (விருப்பம்)", date: "விருப்ப தேதி", time: "நேர ஸ்லாட்",
    reason: "வருகை காரணம்", submit: "பதிவை உறுதிப்படுத்தவும்", success: "சந்திப்பு கோரிக்கை பெறப்பட்டது! உறுதிப்படுத்த அழைப்போம்.",
    error: "ஏதோ தவறு ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.", select: "தேர்வு செய்யவும்",
  },
  sections: {
    services: "எங்கள் சேவைகள்", servicesSub: "ஒரே கூரையின் கீழ் முழுமையான பராமரிப்பு",
    doctors: "எங்கள் மருத்துவர்களைச் சந்திக்கவும்", doctorsSub: "நம்பகமான அனுபவமிக்க நிபுணர்கள்",
    stats: "எண்களில் பராமரிப்பு", testimonials: "நோயாளர் கதைகள்", testimonialsSub: "எங்கள் நோயாளர்கள் என்ன சொல்கிறார்கள்",
    about: "எங்களைப் பற்றி", contact: "எங்களைச் சந்திக்கவும்", charges: "கட்டணங்கள்", rights: "நோயாளர் உரிமைகள் சாசனம்",
    emergency: "அவசரம் & கோல்டன் ஹவர்", grievance: "குறை தீர்ப்பு", privacy: "தனியுரிமை & பதிவுகள்",
    registration: "பதிவு", bookNow: "இப்போது பதிவு செய்யவும்",
  },
  footer: { rights: "© அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.", made: "மகாராஷ்டிரா மருத்துவ நிறுவனங்கள் சட்டம், 2026 க்கு இணங்குகிறது" },
  common: { call: "அழைக்கவும்", whatsapp: "வாட்ஸ்அப்", viewCharges: "கட்டணங்களைப் பார்க்கவும்", learnMore: "மேலும் அறியவும்", back: "பின்" },
};

const te: Dict = {
  nav: { services: "సేవలు", doctors: "వైద్యులు", charges: "రుసుములు", rights: "రోగి హక్కులు", contact: "సంప్రదించండి", book: "అపాయింట్‌మెంట్ బుక్ చేయండి" },
  hero: { badge: "నమ్మకమైన OPD సంరక్షణ", cta1: "అపాయింట్‌మెంట్ బుక్ చేయండి", cta2: "సేవలను చూడండి", trust: "మహారాష్ట్ర CE చట్టం, 2026 కింద నమోదితం" },
  booking: {
    title: "అపాయింట్‌మెంట్ బుక్ చేయండి", sub: "ఫారమ్ నింపండి, మీ స్లాట్‌ను త్వరలోనే నిర్ధారిస్తాము.",
    name: "పూర్తి పేరు", phone: "మొబైల్ నంబర్", email: "ఈమెయిల్ (ఐచ్ఛికం)", age: "వయస్సు", gender: "లింగం",
    department: "విభాగం", doctor: "వైద్యుడు (ఐచ్ఛికం)", date: "ప్రాధాన్య తేదీ", time: "సమయ స్లాట్",
    reason: "సందర్శన కారణం", submit: "బుకింగ్ నిర్ధారించండి", success: "అపాయింట్‌మెంట్ అభ్యర్థన అందింది! నిర్ధారణ కోసం కాల్ చేస్తాము.",
    error: "ఏదో తప్పు జరిగింది. దయచేసి మళ్లీ ప్రయత్నించండి.", select: "ఎంచుకోండి",
  },
  sections: {
    services: "మా సేవలు", servicesSub: "ఒకే పైకప్పు కింద సమగ్ర సంరక్షణ",
    doctors: "మా వైద్యులను కలవండి", doctorsSub: "నమ్మదగిన అనుభవజ్ఞులైన నిపుణులు",
    stats: "సంఖ్యల్లో సంరక్షణ", testimonials: "రోగి కథలు", testimonialsSub: "మా రోగులు ఏమంటారు",
    about: "మా గురించి", contact: "మమ్మల్ని సందర్శించండి", charges: "రుసుములు & రేట్లు", rights: "రోగి హక్కుల చార్టర్",
    emergency: "అత్యవసరం & గోల్డెన్ అవర్", grievance: "ఫిర్యాదు పరిష్కారం", privacy: "గోప్యత & రికార్డులు",
    registration: "నమోదు", bookNow: "ఇప్పుడే బుక్ చేయండి",
  },
  footer: { rights: "© అన్ని హక్కులు ప్రత్యేకించబడినవి.", made: "మహారాష్ట్ర క్లినికల్ ఎస్టాబ్లిష్‌మెంట్స్ చట్టం, 2026 కు అనుగుణంగా" },
  common: { call: "కాల్ చేయండి", whatsapp: "వాట్సాప్", viewCharges: "రుసుములు చూడండి", learnMore: "మరింత తెలుసుకోండి", back: "వెనుకకు" },
};

const bn: Dict = {
  nav: { services: "সেবা", doctors: "ডাক্তার", charges: "চার্জ", rights: "রোগীর অধিকার", contact: "যোগাযোগ", book: "অ্যাপয়েন্টমেন্ট বুক করুন" },
  hero: { badge: "বিশ্বস্ত OPD যত্ন", cta1: "অ্যাপয়েন্টমেন্ট বুক করুন", cta2: "সেবা দেখুন", trust: "মহারাষ্ট্র CE আইন, 2026 এর অধীনে নিবন্ধিত" },
  booking: {
    title: "অ্যাপয়েন্টমেন্ট বুক করুন", sub: "ফর্মটি পূরণ করুন, আমরা শীঘ্রই আপনার স্লট নিশ্চিত করব।",
    name: "পূর্ণ নাম", phone: "মোবাইল নম্বর", email: "ইমেল (ঐচ্ছিক)", age: "বয়স", gender: "লিঙ্গ",
    department: "বিভাগ", doctor: "ডাক্তার (ঐচ্ছিক)", date: "পছন্দের তারিখ", time: "সময়ের স্লট",
    reason: "পরিদর্শনের কারণ", submit: "বুকিং নিশ্চিত করুন", success: "অ্যাপয়েন্টমেন্ট অনুরোধ পেয়েছি! নিশ্চিত করতে কল করব।",
    error: "কিছু ভুল হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।", select: "নির্বাচন করুন",
  },
  sections: {
    services: "আমাদের সেবা", servicesSub: "এক ছাদের নিচে সম্পূর্ণ যত্ন",
    doctors: "আমাদের ডাক্তারদের সাথে দেখা করুন", doctorsSub: "অভিজ্ঞ বিশেষজ্ঞ যাদের উপর আস্থা রাখা যায়",
    stats: "সংখ্যায় যত্ন", testimonials: "রোগীর গল্প", testimonialsSub: "আমাদের রোগীরা যা বলেন",
    about: "আমাদের সম্পর্কে", contact: "আমাদের দেখুন", charges: "চার্জ ও রেট", rights: "রোগীর অধিকারের সনদ",
    emergency: "জরুরি ও গোল্ডেন আওয়ার", grievance: "অভিযোগ নিষ্পত্তি", privacy: "গোপনীয়তা ও রেকর্ড",
    registration: "নিবন্ধন", bookNow: "এখনই বুক করুন",
  },
  footer: { rights: "© সর্বস্বত্ব সংরক্ষিত।", made: "মহারাষ্ট্র ক্লিনিক্যাল এস্টাবলিশমেন্টস আইন, 2026 অনুগত" },
  common: { call: "কল করুন", whatsapp: "হোয়াটসঅ্যাপ", viewCharges: "চার্জ দেখুন", learnMore: "আরও জানুন", back: "পিছনে" },
};

const gu: Dict = {
  nav: { services: "સેવાઓ", doctors: "ડોક્ટરો", charges: "શુલ્ક", rights: "દર્દી અધિકારો", contact: "સંપર્ક", book: "એપોઇન્ટમેન્ટ બુક કરો" },
  hero: { badge: "વિશ્વસનીય OPD સંભાળ", cta1: "એપોઇન્ટમેન્ટ બુક કરો", cta2: "સેવાઓ જુઓ", trust: "મહારાષ્ટ્ર CE કાયદો, 2026 હેઠળ નોંધાયેલ" },
  booking: {
    title: "એપોઇન્ટમેન્ટ બુક કરો", sub: "ફોર્મ ભરો અને અમે ટૂંક સમયમાં તમારો સ્લોટ નક્કી કરીશું.",
    name: "પૂરું નામ", phone: "મોબાઇલ નંબર", email: "ઇમેઇલ (વૈકલ્પિક)", age: "ઉંમર", gender: "લિંગ",
    department: "વિભાગ", doctor: "ડોક્ટર (વૈકલ્પિક)", date: "પસંદગીની તારીખ", time: "સમય સ્લોટ",
    reason: "મુલાકાતનું કારણ", submit: "બુકિંગ નક્કી કરો", success: "એપોઇન્ટમેન્ટ વિનંતી મળી! અમે પુષ્ટિ માટે કોલ કરીશું.",
    error: "કંઈક ખોટું થયું. કૃપા કરીને ફરી પ્રયાસ કરો.", select: "પસંદ કરો",
  },
  sections: {
    services: "અમારી સેવાઓ", servicesSub: "એક જ છત નીચે સંપૂર્ણ સંભાળ",
    doctors: "અમારા ડોક્ટરોને મળો", doctorsSub: "અનુભવી નિષ્ણાતો જેના પર વિશ્વાસ કરી શકાય",
    stats: "સંખ્યામાં સંભાળ", testimonials: "દર્દી વાર્તાઓ", testimonialsSub: "અમારા દર્દીઓ શું કહે છે",
    about: "અમારા વિશે", contact: "અમને મળો", charges: "શુલ્ક અને દરો", rights: "દર્દી અધિકારો ચાર્ટર",
    emergency: "કટોકટી અને ગોલ્ડન અવર", grievance: "ફરિયાદ નિરાકરણ", privacy: "ગોપનીયતા અને રેકોર્ડ",
    registration: "નોંધણી", bookNow: "હમણાં બુક કરો",
  },
  footer: { rights: "© બધા અધિકારો સુરક્ષિત.", made: "મહારાષ્ટ્ર ક્લિનિકલ એસ્ટાબ્લિશમેન્ટ્સ કાયદો, 2026 અનુરૂપ" },
  common: { call: "કોલ કરો", whatsapp: "વ્હોટ્સએપ", viewCharges: "શુલ્ક જુઓ", learnMore: "વધુ જાણો", back: "પાછળ" },
};

export const DICTS: Record<Lang, Dict> = { en, hi, mr, ta, te, bn, gu };

export function getDict(lang: Lang): Dict {
  return DICTS[lang] ?? en;
}
