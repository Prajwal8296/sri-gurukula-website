import {
  school,
  stats,
  programs,
  values,
  facilities,
  sports,
  eventPhotos,
  hostelGroups,
} from "../site";
import type { Content } from "./schema";

export const defaultContent: Content = {
  school,
  hero: {
    headline: "Rooted in values. Ready for the world.",
    lede: "A co-educational day and residential school in Davangere for children aged 5 to 18, blending gurukula tradition with modern CBSE academics since 2008.",
  },
  films: { campus: "", admission: "" },
  about: {
    storyTitle: "Seventeen years of growing children, not just results.",
    storyBody: [
      "Since 2008, the school has grown into a well-developed campus in Davangere that supports both academic and personal growth. Students come from the city and from farther away to live and learn here.",
      "Academic excellence is the floor, not the ceiling. Leadership, confidence and curiosity are built through co-curricular programmes, sport, performance and the daily rhythm of hostel life.",
    ],
    vision:
      "To shape confident individuals through holistic education and strong values, so that every student leaves ready for life, not just for exams.",
    mission: [
      "Deliver a strong CBSE academic foundation with concept-first teaching.",
      "Raise children in Indian values without giving up on modern skills.",
      "Keep class sizes personal: a 1:15 teacher-student ratio.",
      "Balance study, sport, arts and rest in a structured day.",
      "Care for the whole child, in the classroom and in the hostel.",
    ],
    chairmanName: "Mrs. Bhavya Meghraj",
    chairmanRole: "Founder Trustee Chairman",
    chairmanMessage: [
      "Choosing a school is one of the biggest decisions a family makes. The years children spend here shape what comes after, and we treat that responsibility with care.",
      "Gurukula is a busy, happy school where the relationship between staff, students and parents is the real engine of success. We hold high expectations of ourselves as well as of our students, and our results in recent years reflect that.",
      "We want students to leave as happy, confident people with the qualifications and skills to make their own choices. Success does not make us complacent; we are determined to keep getting better.",
    ],
  },
  stats,
  programs,
  values,
  facilities,
  sports,
  eventPhotos,
  hostelGroups,
  results: [],
  alumni: [],
  transportRoutes: [
    {
      route: "Route 1",
      busNumber: "Bus 1",
      timing: "Morning & evening",
      stops: ["Davangere", "Lokikere Main Road", "Thurchaghatta Village"],
    },
  ],
};
