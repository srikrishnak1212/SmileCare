/**
 * SmileCare Dental Clinic - Centralized Brand & Site Configuration
 * 
 * Edit this configuration object to customize all clinic details, services, 
 * doctor profiles, testimonials, statistics, and FAQs for client rebranding.
 */

export const CLINIC_CONFIG = {
  brand: {
    name: "SmileCare",
    tagline: "SmileCare Dental Clinic",
    slogan: "Your Smile, Our Priority",
    subtitle: "Comfortable, modern, personalized dental care — for a healthier, brighter smile.",
    establishedYear: 2014,
    badgeText: "Award-Winning Dental Clinic",
    isDemo: true,
    demoNotice: "Demo Website Template — Easily Customizable for Your Dental Clinic"
  },

  contact: {
    phoneDisplay: "+91 (800) 555-7890",
    phoneRaw: "+918005557890",
    whatsappDisplay: "+91 98765 43210",
    whatsappRaw: "919876543210",
    whatsappDefaultMessage: "Hello, I would like to book an appointment at SmileCare Dental Clinic.",
    email: "care@smilecaredental.com",
    address: {
      street: "Suite 402, Wellness Plaza, MG Road",
      city: "Metro City",
      state: "KA",
      zip: "560001",
      country: "India"
    },
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=12.9716,77.5946&z=15&output=embed",
    workingHours: [
      { days: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
      { days: "Sunday", time: "Emergency Only / Closed" }
    ],
    socials: {
      instagram: "https://instagram.com/smilecaredental",
      facebook: "https://facebook.com/smilecaredental",
      youtube: "https://youtube.com/@smilecaredental",
      linkedin: "https://linkedin.com/company/smilecaredental"
    }
  },

  stats: [
    { value: 10, suffix: "+", label: "Years Experience" },
    { value: 5000, suffix: "+", label: "Happy Patients" },
    { value: 8000, suffix: "+", label: "Successful Treatments" },
    { value: 5, suffix: "+", label: "Specialist Dentists" },
    { value: 4.9, suffix: "/5", label: "Patient Rating", isDecimal: true }
  ],

  trustChips: [
    { icon: "users", text: "5,000+ Happy Patients" },
    { icon: "award", text: "10+ Years Experience" },
    { icon: "cpu", text: "Modern Technology" }
  ],

  services: [
    {
      id: "general-dentistry",
      title: "General Dentistry",
      shortDesc: "Comprehensive checkups, cavity fillings, digital X-rays, and preventive care for lifelong oral health.",
      icon: "shield-check",
      image: "/images/services/general-dentistry.png",
      duration: "30 - 45 mins",
      fullDesc: "General Dentistry forms the foundation of great oral health. We perform comprehensive digital examinations, low-radiation 3D intraoral scans, painless tooth-colored composite fillings, and custom oral hygiene instruction tailored to keep your teeth strong and cavity-free.",
      benefits: [
        "Digital intraoral camera inspection",
        "Painless tooth-colored composite restorations",
        "Customized oral hygiene counseling",
        "Early cavity & gum disease detection"
      ]
    },
    {
      id: "teeth-whitening",
      title: "Teeth Whitening",
      shortDesc: "Professional laser whitening treatments to brighten your smile up to 8 shades in a single session.",
      icon: "sparkles",
      image: "/images/services/teeth-whitening.png",
      duration: "45 - 60 mins",
      fullDesc: "Restore your smile's natural brilliance with our clinical-grade LED laser teeth whitening system. Our pH-balanced formula removes deep stubborn stains from coffee, tea, and aging without causing enamel sensitivity or gum irritation.",
      benefits: [
        "Up to 8 shades whiter in 1 session",
        "Enamel-safe, zero-sensitivity formula",
        "Includes touch-up kit for home maintenance",
        "Instant visible results in under 60 minutes"
      ]
    },
    {
      id: "root-canal",
      title: "Root Canal Treatment",
      shortDesc: "Single-sitting microscopic root canal procedures to save infected teeth with zero discomfort.",
      icon: "activity",
      image: "/images/services/root-canal.png",
      duration: "45 - 60 mins",
      fullDesc: "Don't let tooth pain compromise your day. Our micro-endodontic root canal treatments clean infected pulp using rotary titanium technology, soothing pain instantly and saving your natural tooth with painless local anesthesia.",
      benefits: [
        "Single-visit painless therapy available",
        "Precision microscope endodontics",
        "Saves original tooth structure",
        "Biocompatible sealing & crown preparation"
      ]
    },
    {
      id: "braces-aligners",
      title: "Braces & Aligners",
      shortDesc: "Invisible clear aligners and modern aesthetic ceramic braces for a perfectly aligned, confident smile.",
      icon: "grid",
      image: "/images/services/braces-aligners.png",
      duration: "30 mins consultation",
      fullDesc: "Straighten your teeth comfortably with virtually invisible clear aligners or low-profile ceramic braces. Using 3D intraoral scanner modeling, we map out your step-by-step smile transformation before treatment even begins.",
      benefits: [
        "3D digital smile simulation before starting",
        "Removable clear aligners for easy eating",
        "Customized alignment plan by MDS Orthodontist",
        "Flexible appointment scheduling"
      ]
    },
    {
      id: "dental-implants",
      title: "Dental Implants",
      shortDesc: "Permanent, natural-looking titanium tooth replacements with lifetime durability and strength.",
      icon: "circle-dot",
      image: "/images/services/dental-implants.png",
      duration: "60 mins procedure",
      fullDesc: "Dental implants look, feel, and function just like natural teeth. Using computer-guided surgical navigation, we place ultra-pure titanium implants that fuse with your bone to restore 100% chewing efficiency and facial aesthetics.",
      benefits: [
        "Lifetime manufacturer warranty on implant post",
        "Restores natural chewing power & facial structure",
        "Custom computer-guided placement",
        "Natural translucency zirconic ceramic crown"
      ]
    },
    {
      id: "teeth-cleaning",
      title: "Teeth Cleaning & Scaling",
      shortDesc: "Ultrasonic scaling and polishing to eliminate plaque, calculus stains, and bad breath.",
      icon: "refresh-cw",
      image: "/images/services/teeth-cleaning.png",
      duration: "30 - 40 mins",
      fullDesc: "Professional ultrasonic scaling removes hardened tartar and harmful bacterial biofilms that regular brushing cannot reach. Finished with air-polishing, your teeth will feel noticeably smoother and fresher.",
      benefits: [
        "Removes stubborn tartar & plaque build-up",
        "Prevents gum recession & periodontitis",
        "Removes surface stains for a cleaner feel",
        "Painless gentle ultrasonic technology"
      ]
    }
  ],

  doctors: [
    {
      id: "dr-arun-kumar",
      name: "Dr. Arun Kumar",
      title: "Chief Cosmetic Dentist & Orthodontist",
      degree: "BDS, MDS (Orthodontics)",
      experience: "12+ Years Experience",
      image: "/images/doctor_arun.jpg",
      bio: "Dr. Arun Kumar is a renowned cosmetic dentist and MDS Orthodontist with over 12 years of clinical expertise. Specialized in invisible aligners, digital smile design, and complex orthodontic treatments, Dr. Arun has designed over 2,500 radiant smiles with exceptional precision.",
      achievements: [
        "Certified Invisalign & Clear Aligner Specialist",
        "Gold Medalist in MDS Orthodontics",
        "Member of Indian Orthodontic Society (IOS)"
      ]
    },
    {
      id: "dr-ananya-sharma",
      name: "Dr. Ananya Sharma",
      title: "Senior Endodontist & Implantologist",
      degree: "BDS, MDS (Endodontics)",
      experience: "10+ Years Experience",
      image: "/images/doctor_ananya.jpg",
      bio: "Dr. Ananya Sharma excels in micro-endodontics and painless root canal treatments. With extensive international training in computer-guided dental implants, she is dedicated to preserving natural tooth structures and delivering smooth surgical care.",
      achievements: [
        "Fellow of International Congress of Oral Implantologists (ICOI)",
        "Pioneer in Painless Single-Visit Root Canals",
        "Published author in 8 peer-reviewed dental journals"
      ]
    },
    {
      id: "dr-rajesh-varma",
      name: "Dr. Rajesh Varma",
      title: "Pediatric & General Dental Surgeon",
      degree: "BDS, Fellowship in Pediatric Care",
      experience: "8+ Years Experience",
      image: "/images/doctor_rajesh.jpg",
      bio: "Dr. Rajesh Varma brings gentle warmth to family dental care. Passionate about pediatric dentistry and anxiety-free appointments, he ensures children and adults alike enjoy a relaxing, reassuring clinical environment.",
      achievements: [
        "Specialist in Anxiety-Free Pediatric Dental Care",
        "Certified Dental Laser Surgeon",
        "Conducted over 100 free community oral hygiene camps"
      ]
    }
  ],

  achievements: [
    { year: "2024", title: "Excellence in Dental Care Award", desc: "Recognized as Top Rated Dental Clinic in Metro City for patient satisfaction." },
    { year: "2023", title: "Advanced Implant Certification", desc: "Equipped full clinic with 3D CBCT guided surgical navigation systems." },
    { year: "2022", title: "10+ Years Clinical Milestone", desc: "Celebrated a decade of continuous service and 5,000+ happy smiles." },
    { year: "2021", title: "2,000+ Successful Procedures", desc: "Crossed milestone of 2,000+ invisible aligners & laser whitening cases." },
    { year: "2020", title: "Patient Care Recognition", desc: "Voted Best Hygiene & Sterilization Standard Dental Center." }
  ],

  whyChooseUs: [
    { icon: "cpu", title: "Advanced Technology", desc: "State-of-the-art 3D CBCT imaging, intraoral scanners, and soft-tissue lasers." },
    { icon: "user-check", title: "Experienced Specialists", desc: "MDS doctors with 10+ years of dedicated clinical expertise." },
    { icon: "heart", title: "Patient-Centered Care", desc: "Empathetic, anxiety-free atmosphere designed for maximum comfort." },
    { icon: "shield", title: "High Hygiene Standards", desc: "Strict 7-step autoclave sterilization protocol following international norms." },
    { icon: "search", title: "Comprehensive Diagnostics", desc: "Detailed intraoral scans and customized treatment planning." },
    { icon: "phone-call", title: "Direct Doctor Access", desc: "Easy phone and WhatsApp communication directly with our clinic staff." }
  ],

  treatmentFinder: [
    {
      id: "tooth-pain",
      symptom: "Tooth Pain / Sensitivity",
      icon: "alert-circle",
      recommendation: "Root Canal Treatment or Deep Cavity Restoration",
      suggestedServiceId: "root-canal",
      detail: "Sudden or sharp pain often indicates inflamed tooth pulp or deep decay. A digital scan and single-session root canal can instantly relieve discomfort and save your tooth."
    },
    {
      id: "yellow-teeth",
      symptom: "Yellow / Discolored Teeth",
      icon: "sun",
      recommendation: "Laser Teeth Whitening",
      suggestedServiceId: "teeth-whitening",
      detail: "Enamel staining from coffee, food, or aging can be reversed up to 8 shades in 45 minutes using our gentle LED laser whitening system."
    },
    {
      id: "crooked-teeth",
      symptom: "Crooked or Gapped Teeth",
      icon: "grid",
      recommendation: "Clear Aligners / Ceramic Braces Consultation",
      suggestedServiceId: "braces-aligners",
      detail: "Modern invisible aligners gently reposition misaligned teeth without metallic brackets. Preview your 3D smile design in your initial visit!"
    },
    {
      id: "missing-tooth",
      symptom: "Missing Tooth",
      icon: "circle-dot",
      recommendation: "Dental Implant Consultation",
      suggestedServiceId: "dental-implants",
      detail: "Dental implants replace missing roots and crowns permanently, restoring your chewing ability, speech, and jawline structure."
    },
    {
      id: "bleeding-gums",
      symptom: "Bleeding or Swollen Gums",
      icon: "droplet",
      recommendation: "Teeth Cleaning & Deep Gum Scaling",
      suggestedServiceId: "teeth-cleaning",
      detail: "Bleeding during brushing is an early sign of gingivitis. Ultrasonic scaling removes plaque toxins and restores firm, healthy gums."
    },
    {
      id: "regular-checkup",
      symptom: "Routine Preventive Checkup",
      icon: "check-square",
      recommendation: "Comprehensive Oral Examination & Scan",
      suggestedServiceId: "general-dentistry",
      detail: "Preventive care every 6 months catches micro-cavities early, saving time, money, and hassle in the long run."
    }
  ],

  galleryTransformations: [
    {
      id: "whitening",
      category: "Teeth Whitening",
      beforeImage: "/images/before_whitening.jpg",
      afterImage: "/images/after_whitening.jpg",
      caption: "Single 45-minute LED Laser Whitening Session"
    },
    {
      id: "ortho",
      category: "Braces & Aligners",
      beforeImage: "/images/before_ortho.jpg",
      afterImage: "/images/after_ortho.jpg",
      caption: "10-Month Clear Aligner Transformation"
    }
  ],

  testimonials: [
    {
      name: "Priya Sundaram",
      role: "Software Architect",
      stars: 5,
      avatarText: "PS",
      review: "I was extremely anxious about getting a root canal, but Dr. Ananya made the whole procedure completely painless! The clinic feels more like a relaxing spa than a dental clinic."
    },
    {
      name: "Vikram Malhotra",
      role: "Entrepreneur",
      stars: 5,
      avatarText: "VM",
      review: "Got my laser teeth whitening done before my wedding. The results exceeded my expectations — 6 shades whiter in under an hour. Highly recommend SmileCare!"
    },
    {
      name: "Meera Krishnan",
      role: "University Professor",
      stars: 5,
      avatarText: "MK",
      review: "Dr. Arun transformed my crooked teeth with clear aligners. Nobody even noticed I was wearing them! The team is warm, gentle, and always punctual."
    },
    {
      name: "Rohan Kapoor",
      role: "Product Designer",
      stars: 5,
      avatarText: "RK",
      review: "Outstanding clinic aesthetics, top-notch hygiene, and doctor expertise. Reaching out via WhatsApp was super fast and convenient!"
    }
  ],

  faqs: [
    {
      question: "How do I book an appointment?",
      answer: "You can book directly by calling our clinic helpline or sending us a message on WhatsApp. Our patient care team will help you schedule a convenient time slot."
    },
    {
      question: "What are your clinic operating hours?",
      answer: "We are open Monday through Saturday from 9:00 AM to 8:00 PM. Emergency cases are prioritized and covered 24/7 on call."
    },
    {
      question: "Are root canal treatments painful?",
      answer: "Not at SmileCare! We utilize computerized local anesthesia delivery and rotary micro-endodontics. Most patients feel zero pain and describe it as comfortable as getting a routine filling."
    },
    {
      question: "How do I schedule my first consultation?",
      answer: "Simply call our clinic or click 'WhatsApp Us' on this site. Our team will guide you on preparing for your visit and confirm your appointment slot instantly."
    },
    {
      question: "How often should I get my teeth cleaned?",
      answer: "We recommend professional ultrasonic dental cleaning every 6 months to prevent calculus buildup, gum inflammation, and surface staining."
    },
    {
      question: "Do you offer warranty on dental implants?",
      answer: "Yes! Our high-grade titanium dental implants come with a lifetime post warranty and a 10-year warranty on zirconia ceramic crowns."
    }
  ]
};
