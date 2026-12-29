import type { AdminUser, Clinic, LocalizedText, Service } from "./types";
import {
  CHARGES_NOTE_DEFAULT,
  EMERGENCY_DEFAULT,
  GRIEVANCE_DEFAULT,
  PATIENT_RIGHTS_DEFAULT,
  PRIVACY_DEFAULT,
} from "./compliance";
import { hashPassword } from "./password";

const t = (en: string, hi = en, mr = en): LocalizedText => ({ en, hi, mr });

const serviceSeed: Service[] = [
  { id: "general", icon: "🩺", title: t("General Medicine", "सामान्य चिकित्सा", "सामान्य वैद्यक"), desc: t("Everyday illnesses, fever, infection and continuous care.", "बुखार, संक्रमण और लगातार देखभाल।", "ताप, संसर्ग आणि सतत काळजी।") },
  { id: "pediatrics", icon: "🧒", title: t("Paediatrics", "बाल रोग", "बालरोग"), desc: t("Gentle, age-specific care for children and infants.", "बच्चों और शिशुओं के लिए कोमल, आयु-अनुकूल देखभाल।", "बालक आणि अर्भकांसाठी सौम्य, वयात अनुरूप काळजी।") },
  { id: "diagnostics", icon: "🧪", title: t("Diagnostics", "निदान", "निदान"), desc: t("Tests, reports and clear next-step guidance.", "जांच, रिपोर्ट और स्पष्ट अगले कदम।", "तपासणी, रिपोर्ट आणि पुढील स्पष्ट मार्गदर्शन।") },
  { id: "vaccination", icon: "💉", title: t("Vaccination", "टीकाकरण", "प्रतिबंधक लसीकरण"), desc: t("Routine and travel vaccinations with records.", "नियमित और यात्रा टीकाकरण, रिकॉर्ड के साथ।", "नियमित आणि प्रवास लसीकरण, नोंदींसह।") },
];

const doctorSeed = [
  { name: "Dr. Ananya Sharma", qualification: "MBBS, MD", speciality: t("General Medicine", "सामान्य चिकित्सा", "सामान्य वैद्यक"), experience: "12 yrs", days: "Mon–Sat", timings: "09:00–13:00" },
  { name: "Dr. Rohan Patil", qualification: "MBBS, DCH", speciality: t("Paediatrics", "बाल रोग", "बालरोग"), experience: "9 yrs", days: "Mon–Fri", timings: "10:00–14:00" },
  { name: "Dr. Meera Kulkarni", qualification: "MBBS, MS", speciality: t("General Surgery", "सामान्य शल्य चिकित्सा", "सामान्य शल्यचिकित्सा"), experience: "15 yrs", days: "Tue–Sat", timings: "11:00–16:00" },
];

const configs = [
  { slug: "arogya-clinic", name: "Arogya Clinic", themeId: "arogya-minimal", city: "Pune", state: "Maharashtra", address: "12, FC Road, Shivajinagar", phone: "+91 98220 11001", email: "care@arogyaclinic.in", tagline: t("Clarity in care. Confidence in every visit."), about: t("A calm, modern neighbourhood clinic for everyday health and trusted specialist referrals.") },
  { slug: "ayush-ayurveda", name: "Ayush Heritage Clinic", themeId: "ayush-heritage", city: "Nashik", state: "Maharashtra", address: "24, Gangapur Road, Nashik", phone: "+91 98220 11002", email: "hello@ayushheritage.in", tagline: t("Traditional wisdom, thoughtful modern care."), about: t("Ayurvedic and general OPD care rooted in personal attention and time-honoured wellbeing practices.") },
  { slug: "meditech-clinic", name: "MediTech Clinic", themeId: "meditech-neon", city: "Mumbai", state: "Maharashtra", address: "88, Linking Road, Bandra West", phone: "+91 98220 11003", email: "care@meditechclinic.in", tagline: t("Healthcare, reimagined for you."), about: t("A digitally enabled multi-speciality clinic with fast appointments and transparent care.") },
  { slug: "greencare-clinic", name: "GreenCare Clinic", themeId: "greencare", city: "Nagpur", state: "Maharashtra", address: "7, Sadar Bazaar, Nagpur", phone: "+91 98220 11004", email: "namaste@greencareclinic.in", tagline: t("Feel better. Live greener."), about: t("Preventive health, family medicine and wellness guidance in a fresh, welcoming space.") },
  { slug: "boldcare-sports", name: "BoldCare Sports Clinic", themeId: "boldcare", city: "Pune", state: "Maharashtra", address: "45, Baner Road, Pune", phone: "+91 98220 11005", email: "train@boldcareclinic.in", tagline: t("Move well. Perform better."), about: t("Sports medicine, orthopaedics and recovery support for active people and athletes.") },
  { slug: "serene-mind", name: "Serene Mind Clinic", themeId: "serene", city: "Mumbai", state: "Maharashtra", address: "19, Pali Hill, Bandra", phone: "+91 98220 11006", email: "care@serenemind.in", tagline: t("A softer place to feel heard."), about: t("Confidential mental health, counselling and general OPD support in a serene environment.") },
  { slug: "trustcorp-hospital", name: "TrustCorp Hospital", themeId: "trustcorp", city: "Thane", state: "Maharashtra", address: "101, Ghodbunder Road, Thane", phone: "+91 98220 11007", email: "care@trustcorphospital.in", tagline: t("Advanced care. Human at heart."), about: t("A multi-speciality outpatient hospital with structured pathways and experienced teams.") },
  { slug: "neobrutal-dental", name: "NeoBrutal Dental Studio", themeId: "neobrutal", city: "Aurangabad", state: "Maharashtra", address: "32, MIDC, Chikalthana", phone: "+91 98220 11008", email: "smile@neobrutaldental.in", tagline: t("Good dentistry. No nonsense."), about: t("Straightforward dental care, clear pricing and a friendly team for the whole family.") },
  { slug: "familywarm-clinic", name: "FamilyWarm Clinic", themeId: "familywarm", city: "Kolhapur", state: "Maharashtra", address: "5, Shahupuri, Kolhapur", phone: "+91 98220 11009", email: "hello@familywarmclinic.in", tagline: t("Care that feels like family."), about: t("A warm family practice for children, parents and grandparents, close to home.") },
  { slug: "luxecare-concierge", name: "LuxeCare Concierge", themeId: "luxecare", city: "Mumbai", state: "Maharashtra", address: "14, Altamount Road, Cumballa Hill", phone: "+91 98220 11010", email: "concierge@luxecare.in", tagline: t("Exceptional care, beautifully personal."), about: t("Premium outpatient care with attentive coordination, privacy and personalised treatment plans.") },
];

export function seedClinics(): Clinic[] {
  return configs.map((config, index) => ({
    ...config,
    pincode: "400001",
    hours: t("Mon–Sat · 9:00 AM–6:00 PM · Sunday emergency guidance available", "सोम–शनि · सुबह 9 बजे–शाम 6 बजे · रविवार आपात मार्गदर्शन उपलब्ध", "सोम–शनि · सकाळी 9 ते संध्याकाळी 6 · रविवार आपत्कालीन मार्गदर्शन उपलब्ध"),
    enabledLanguages: ["en", "hi", "mr", "ta", "te", "bn", "gu"],
    defaultLanguage: index === 1 ? "mr" : index === 2 ? "hi" : "en",
    registration: {
      certNo: `MH-CE-2026-${String(1001 + index)}`,
      authority: "Office of the Chief District Health Officer, Maharashtra",
      validFrom: "2026-01-01",
      validTo: "2027-12-31",
      status: "registered" as const,
    },
    charges: [
      { category: t("Consultation", "परामर्श", "परामर्श"), item: t("OPD consultation", "ओपीडी परामर्श", "ओपीडी परामर्श"), price: "₹300" },
      { category: t("Consultation", "परामर्श", "परामर्श"), item: t("Follow-up consultation", "फॉलो-अप परामर्श", "फॉलो-अप परामर्श"), price: "₹200" },
      { category: t("Diagnostics", "जांच", "तपासणी"), item: t("Basic pathology panel", "बुनियादी पैथोलॉजी पैनल", "मूलभूत पॅथॉलॉजी पॅनल"), price: "₹450" },
      { category: t("Procedures", "प्रक्रियाएँ", "प्रक्रिया"), item: t("Dressing / minor procedure", "ड्रेसिंग / छोटी प्रक्रिया", "ड्रेसिंग / छोटी प्रक्रिया"), price: "₹500" },
    ],
    chargesNote: CHARGES_NOTE_DEFAULT,
    patientRights: PATIENT_RIGHTS_DEFAULT,
    emergencyNote: EMERGENCY_DEFAULT,
    privacyNote: PRIVACY_DEFAULT,
    grievance: {
      officer: "Patient Grievance Officer",
      phone: config.phone,
      email: config.email,
      note: GRIEVANCE_DEFAULT,
    },
    services: serviceSeed.map((service, i) => ({ ...service, id: `${config.slug}-${service.id}-${i}` })),
    doctors: doctorSeed.map((doctor, i) => ({ ...doctor, id: `${config.slug}-doctor-${i}` })),
    testimonials: [
      { id: `${config.slug}-review-1`, name: "Ritu Desai", text: t("Very patient and clear about the treatment plan. Booking took less than a minute.", "डॉक्टर ने उपचार योजना को बहुत धैर्य से समझाया। बुकिंग में एक मिनट से भी कम लगा।", "डॉक्टरांनी उपचार योजना खूप संयमाने समजावून सांगितली. बुकिंग एका मिनिटापेक्षा कमी वेळेत झाले."), rating: 5 },
      { id: `${config.slug}-review-2`, name: "Vikram Joshi", text: t("The team explained everything in a language I understood. Highly recommended.", "टीम ने सब कुछ उस भाषा में समझाया जो मैं समझता था। अत्यधिक अनुशंसित।", "टीमने सर्व काही मला समजणाऱ्या भाषेत समजावून सांगितले. अत्यंत शिफारसयोग्य."), rating: 5 },
      { id: `${config.slug}-review-3`, name: "Neha Shah", text: t("Clean, organised and genuinely caring. My whole family visits here now.", "स्वच्छ, व्यवस्थित और genuinely caring। अब पूरा परिवार यहाँ आता है।", "स्वच्छ, सुव्यवस्थित आणि खरोखर काळजी घेणारे. आता संपूर्ण कुटुंब येथे येते."), rating: 4 },
    ],
    stats: [
      { value: "25+", label: t("Years of combined experience", "संयुक्त अनुभव के वर्ष", "संयुक्त अनुभवाची वर्षे") },
      { value: "12k+", label: t("Happy patients", "खुश रोगी", "आनंदी रुग्ण") },
      { value: "4.9/5", label: t("Patient rating", "रोगी рейтинг", "रुग्ण रेटिंग") },
      { value: "24/7", label: t("Emergency guidance", "आपात मार्गदर्शन", "आपत्कालीन मार्गदर्शन") },
    ],
    settings: {
      showCharges: true,
      showPatientRights: true,
      showEmergency: true,
      showGrievance: true,
      showRegistration: true,
      showTestimonials: true,
      showStats: true,
      bookingEnabled: true,
      appointmentSlots: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "16:00", "16:30", "17:00", "17:30"],
      maxAdvanceDays: 30,
    },
    createdAt: new Date().toISOString(),
  }));
}

export function seedAdmins(): AdminUser[] {
  return seedClinics().map((clinic) => ({
    clinicId: clinic.slug,
    username: "admin",
    passwordHash: hashPassword("demo1234", `demo:${clinic.slug}`),
    role: "owner" as const,
    createdAt: new Date().toISOString(),
  }));
}

export { CHARGES_NOTE_DEFAULT };
