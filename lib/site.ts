export const school = {
  name: "Sri Gurukula International Residential School",
  shortName: "Sri Gurukula",
  tagline: "A gurukula rooted in values, built for the modern world.",
  established: 2008,
  affiliation: "CBSE Affiliation No. 831045",
  city: "Davangere",
  state: "Karnataka",
  phones: ["+91 73386 04512", "+91 73386 04513"],
  email: "gurukula.secretary@gmail.com",
  ratio: "1:15",
  socials: {
    facebook: "https://www.facebook.com/gurukula.thurchagatta",
    instagram: "https://www.instagram.com/gurukula_school",
  },
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Vision & Mission", href: "/about#vision" },
      { label: "Chairman's Message", href: "/about#chairman" },
      { label: "Value System", href: "/about#values" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Curriculum", href: "/academics#curriculum" },
      { label: "Learning System", href: "/academics#learning" },
      { label: "Education Care", href: "/academics#care" },
      { label: "Student-Teacher Relation", href: "/academics#teachers" },
      { label: "Interactive Classrooms", href: "/academics#classrooms" },
      { label: "Project Work", href: "/academics#projects" },
    ],
  },
  {
    label: "Residential Life",
    href: "/residential",
    children: [
      { label: "Hostel Facilities", href: "/residential#hostel" },
      { label: "Transportation", href: "/residential#transport" },
    ],
  },
  {
    label: "Beyond Academics",
    href: "/beyond",
    children: [
      { label: "10+ Sports Options", href: "/beyond#sports" },
      { label: "Arts, Music & Performance", href: "/beyond#arts" },
      { label: "21st Century Skill Club", href: "/beyond#skills" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "2008", label: "Established" },
  { value: "1:15", label: "Teacher-student ratio" },
  { value: "I–X", label: "Day school grades" },
  { value: "10+", label: "Sports offered" },
];

export const programs = [
  {
    name: "Day School",
    grades: "Classes I to X",
    detail:
      "A full CBSE academic programme with structured learning, activity-based classrooms, sports and co-curricular exposure, for families in and around Davangere.",
    icon: "/images/icon-course.png",
  },
  {
    name: "Residential School",
    grades: "Classes IV to X",
    detail:
      "A disciplined, caring boarding life with supervised study, balanced routines, nutritious dining and round-the-clock wardens, for students from across the region.",
    icon: "/images/icon-house.png",
  },
  {
    name: "IIT & NEET Foundation",
    grades: "Competitive preparation",
    detail:
      "Focused foundation coaching alongside the regular curriculum, with weekly exams, extended study hours and mentor support for aspirants.",
    icon: "/images/icon-learning.png",
  },
];

export const values = [
  {
    name: "VIDYA",
    meaning: "True knowledge",
    summary:
      "Learning that goes beyond books: concepts understood deeply and applied in real life.",
    practice: [
      "Concept-based teaching instead of rote learning",
      "Smart classrooms and digital learning tools",
      "Experiments and project-based learning",
      "Regular assessments focused on understanding",
      "Individual attention for every student",
    ],
    outcome:
      "Strong academic knowledge, independent thinking and problem-solving ability.",
  },
  {
    name: "SADVIDYA",
    meaning: "Values with education",
    summary:
      "Education that shapes character, behaviour and attitude alongside academic growth.",
    practice: [
      "Morning assembly with moral reflections",
      "Stories from Indian culture and real life",
      "Respect for teachers, parents and peers",
      "Community service and helping activities",
      "Practice of honesty, discipline and responsibility",
    ],
    outcome:
      "Respectful, responsible and value-driven young people.",
  },
  {
    name: "GANDHARI VIDYA",
    meaning: "Inner strength",
    summary:
      "Focus on self-control and mental discipline, so students stay balanced in a busy world.",
    practice: [
      "Daily yoga and meditation",
      "Structured residential routines",
      "Silent study hours for concentration",
      "Guidance on emotional control and decisions",
      "Encouragement of self-discipline",
    ],
    outcome:
      "Calm, confident and mentally strong students who handle challenges well.",
  },
];

export const facilities = [
  { name: "Interactive Classrooms", icon: "/images/icon-learning.png" },
  { name: "Hostel Facilities", icon: "/images/icon-house.png" },
  { name: "10+ Sports Options", icon: "/images/icon-sports.png" },
  { name: "Arts, Music & Performance", icon: "/images/icon-music.png" },
  { name: "Transportation", icon: "/images/icon-bus.png" },
  { name: "21st Century Skill Club", icon: "/images/icon-arts.png" },
];

export const sports = [
  "Football",
  "Basketball",
  "Volleyball",
  "Badminton",
  "Athletics",
  "Kho-Kho",
  "Kabaddi",
  "Table Tennis",
  "Chess",
  "Yoga",
];

const galleryFiles = [
  "01", "02", "03", "05", "07", "08", "10", "11", "12", "13", "14", "15", "17", "18",
];

export const gallery = galleryFiles.map((n, i) => ({
  src: `/images/gallery-${n}.jpg`,
  alt: `Life at Sri Gurukula, campus photograph ${i + 1}`,
}));

export const eventPhotos = [
  {
    src: "/images/performance-dance.jpg",
    alt: "Classical dance performance by Sri Gurukula students on stage",
    caption: "Classical dance, annual day",
  },
  {
    src: "/images/performance-story.jpg",
    alt: "Students in costume performing a folk story on stage",
    caption: "Folk theatre, annual day",
  },
  {
    src: "/images/martial-arts.jpg",
    alt: "Martial arts students in uniform with their instructors",
    caption: "Martial arts team",
  },
];

export const hostelGroups = [
  {
    title: "Accommodation & comfort",
    points: [
      "Clean, well-maintained and ventilated rooms",
      "Separate accommodation for boys and girls",
      "Hygienic surroundings and regular housekeeping",
    ],
  },
  {
    title: "Care & supervision",
    points: [
      "Experienced, caring wardens",
      "24/7 supervision and support",
      "Focus on safety, discipline and well-being",
    ],
  },
  {
    title: "Routine & discipline",
    points: [
      "Structured daily schedule",
      "Fixed study hours with guidance",
      "Balanced time for study, sports and rest",
    ],
  },
  {
    title: "Food & dining",
    points: [
      "Nutritious, hygienic food",
      "Balanced diet planned for growing students",
      "Clean dining facilities",
    ],
  },
  {
    title: "Study support",
    points: [
      "Supervised study hours",
      "Quiet, focused study environment",
      "Teacher support for doubts and group study",
    ],
  },
  {
    title: "Safety & security",
    points: [
      "Secure campus with monitoring",
      "Strict hostel rules and discipline",
      "Health checks and emergency support",
    ],
  },
];
