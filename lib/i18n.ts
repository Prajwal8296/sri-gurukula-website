export type Lang = "en" | "kn";

export const NAV_KANNADA: Record<string, string> = {
  "/": "ಮುಖಪುಟ",
  "/about": "ಬಗ್ಗೆ",
  "/academics": "ಶೈಕ್ಷಣಿಕ",
  "/residential": "ವಸತಿ ಜೀವನ",
  "/beyond": "ಪಠ್ಯೇತರ ಚಟುವಟಿಕೆಗಳು",
  "/admissions": "ದಾಖಲಾತಿ",
  "/gallery": "ಗ್ಯಾಲರಿ",
  "/news": "ಸುದ್ದಿ",
  "/results": "ಫಲಿತಾಂಶಗಳು",
  "/alumni": "ಹಳೆ ವಿದ್ಯಾರ್ಥಿಗಳು",
  "/transport": "ಸಾರಿಗೆ ಮಾರ್ಗಗಳು",
  "/downloads": "ಡೌನ್‌ಲೋಡ್‌ಗಳು",
  "/contact": "ಸಂಪರ್ಕಿಸಿ",
};

export const UI_STRINGS = {
  en: {
    admissionEnquiry: "Admission Enquiry",
    quickLinks: "Quick Links",
    reachUs: "Reach Us",
    callOffice: "Call office",
    chatOffice: "Chat with office",
    office: "Office",
    officeLogin: "Office login",
    menu: "Menu",
  },
  kn: {
    admissionEnquiry: "ದಾಖಲಾತಿ ವಿಚಾರಣೆ",
    quickLinks: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
    reachUs: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    callOffice: "ಕಚೇರಿಗೆ ಕರೆ ಮಾಡಿ",
    chatOffice: "ಕಚೇರಿಗೆ ಚಾಟ್ ಮಾಡಿ",
    office: "ಕಚೇರಿ",
    officeLogin: "ಕಚೇರಿ ಲಾಗಿನ್",
    menu: "ಮೆನು",
  },
} as const;

export type UiKey = keyof (typeof UI_STRINGS)["en"];
