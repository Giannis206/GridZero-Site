/**
 * Κεντρικές ρυθμίσεις Grid Zero.
 * Άλλαξε εδώ το studio URL, τα στοιχεία προπονητών και τα κείμενα —
 * χωρίς να αγγίξεις τα components.
 */

export const SITE_NAME = "Grid Zero";
export const SITE_DOMAIN = "gridzero.gr";
export const SITE_URL = "https://gridzero.gr";

/**
 * Gym Booking embed URL.
 * Προεπιλογή: η αρχική του gymbooking.gr μέχρι να δοθεί το ακριβές studio URL.
 * Αντικατάσταση σε ένα σημείο:
 *   1) άλλαξε το fallback string παρακάτω, ή
 *   2) όρισε VITE_GYM_BOOKING_URL στο .env
 */
export const GYM_BOOKING_URL =
  import.meta.env.VITE_GYM_BOOKING_URL?.trim() || "https://gymbooking.gr/";

export const CAPACITY_LABEL = "8–10 μέλη ανά ώρα";

export const NAV_LINKS = [
  {
    href: "#proponisi",
    label: "Προπόνηση",
    preview: "Λειτουργική προπόνηση ως ενιαίο σύστημα",
    sectionIds: ["proponisi"],
  },
  {
    href: "#filosofia",
    label: "Φιλοσοφία",
    preview: "Το πλεονέκτημα των 8–10 ατόμων, κοινότητα & ασφάλεια",
    sectionIds: ["filosofia", "koinotita", "asfaleia"],
  },
  {
    href: "#programma",
    label: "Πρόγραμμα",
    preview: "Ωράριο Δευ–Σάβ & διαθέσιμες ώρες",
    sectionIds: ["programma"],
  },
  {
    href: "#proponites",
    label: "Προπονητές",
    preview: "Η ομάδα προπονητών του Grid Zero",
    sectionIds: ["proponites"],
  },
  {
    href: "#epikoinonia",
    label: "Επικοινωνία",
    preview: "Κράτηση ραντεβού & στοιχεία στούντιο",
    sectionIds: ["epikoinonia"],
  },
] as const;

export const HOURS = [
  {
    days: "Δευτέρα – Παρασκευή",
    slots: ["08:00 – 13:00", "16:00 – 21:00"],
  },
  {
    days: "Σάββατο",
    slots: ["10:00 – 14:00"],
  },
  {
    days: "Κυριακή",
    slots: ["Κλειστά"],
  },
] as const;

export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export const WEEK_DAYS: { key: DayKey; label: string; short: string }[] = [
  { key: "monday", label: "Δευτέρα", short: "Δευ" },
  { key: "tuesday", label: "Τρίτη", short: "Τρι" },
  { key: "wednesday", label: "Τετάρτη", short: "Τετ" },
  { key: "thursday", label: "Πέμπτη", short: "Πεμ" },
  { key: "friday", label: "Παρασκευή", short: "Παρ" },
  { key: "saturday", label: "Σάββατο", short: "Σαβ" },
  { key: "sunday", label: "Κυριακή", short: "Κυρ" },
];

const WEEKDAY_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

const SATURDAY_SLOTS = ["10:00", "11:00", "12:00", "13:00"];

export function slotsForDay(day: DayKey): string[] {
  if (day === "sunday") return [];
  if (day === "saturday") return SATURDAY_SLOTS;
  return WEEKDAY_SLOTS;
}

export function slotEnd(start: string): string {
  const [hours, minutes] = start.split(":").map(Number);
  const endHour = String(hours + 1).padStart(2, "0");
  return `${endHour}:${String(minutes).padStart(2, "0")}`;
}

export const HERO = {
  eyebrow: "Boutique functional training studio",
  title: "Λειτουργική προπόνηση με χώρο να κινηθείς σωστά.",
  subcopy:
    "Στο Grid Zero κάθε ώρα χωράει 8–10 μέλη. Ο προπονητής σε βλέπει, σε διορθώνει στην ώρα της κίνησης και ο χώρος μένει ήρεμος — χωρίς συνωστισμό, χωρίς αναμονή στον εξοπλισμό.",
  stats: [
    { value: "8–10", label: "μέλη ανά ώρα" },
    { value: "Δευ–Σάβ", label: "ωράριο λειτουργίας" },
    { value: "Κάθε επανάληψη", label: "προσωπική καθοδήγηση" },
  ],
} as const;

export const FUNCTIONAL_TRAINING = {
  id: "proponisi",
  title: "Λειτουργική Προπόνηση",
  body: "Η λειτουργική προπόνηση δεν χτίζει απλώς μυς — εκπαιδεύει το σώμα να κινείται όπως κινείται στη ζωή. Σκαρφάλωμα, σήκωμα, στροφή, ισορροπία: κάθε επανάληψη μιμείται πραγματικές κινήσεις, οπότε γίνεσαι πιο δυνατός, πιο ευκίνητος και πιο ανθεκτικός σε ό,τι σου ζητάει η καθημερινότητα. Κάθε προπόνηση είναι διαφορετική — συνδυάζουμε κινήσεις, ένταση και εξοπλισμό ώστε να μην υπάρχει ρουτίνα που βαριέσαι. Δεν δουλεύουμε απομονωμένες μυϊκές ομάδες· δουλεύουμε το σώμα ως ενιαίο σύστημα.",
} as const;

export const PILLARS = [
  {
    id: "filosofia",
    title: "Το πλεονέκτημα των 8–10 ατόμων",
    body: "Σε ένα γυμναστήριο χιλίων ατόμων είσαι αόρατος. Εδώ, ο προπονητής σε παρακολουθεί σε κάθε επανάληψη και σε διορθώνει τη στιγμή που το χρειάζεσαι — όχι μετά από τρεις εβδομάδες όταν έχει ήδη διαμορφωθεί λάθος συνήθεια. Η διόρθωση σε πραγματικό χρόνο είναι αυτό που κάνει τη διαφορά ανάμεσα στο να προπονείσαι και στο να προπονείσαι σωστά.",
  },
  {
    id: "koinotita",
    title: "Η κοινότητα",
    body: "Οκτώ με δέκα άνθρωποι ανά ώρα σημαίνει ότι προπονείσαι πλάι-πλάι με τους ίδιους. Μαθαίνεις ονόματα, ενθαρρύνετε ο ένας τον άλλον, και η προπόνηση γίνεται κάτι που περιμένεις — όχι κάτι που αναβάλλεις.",
  },
  {
    id: "asfaleia",
    title: "Η ασφάλεια",
    body: "Χωρίς συνωστισμό, με ελεγχόμενη χωρητικότητα, κάθε κίνηση γίνεται με χώρο γύρω σου. Κανείς δεν σε σπρώχνει, κανείς δεν μπαίνει στη διαδρομή σου.",
  },
] as const;

/**
 * Προπονητές — placeholder ρόλων.
 * Συμπλήρωσε name, photoUrl και, αν θέλεις, monogram.
 * Όσο το name μένει κενό, στην κάρτα φαίνεται μόνο ο ρόλος.
 */
export const TRAINERS = [
  {
    id: "lead",
    role: "Επικεφαλής Προπονητής",
    name: "",
    monogram: "01",
    specialty: "Functional & Strength",
    focus:
      "Τεχνική, δύναμη και προοδευτική επιβάρυνση μέσα στη λειτουργική προπόνηση.",
    photoUrl: "",
  },
  {
    id: "mobility",
    role: "Προπονήτρια Functional & Mobility",
    name: "",
    monogram: "02",
    specialty: "Mobility & Conditioning",
    focus:
      "Κινητικότητα, έλεγχος κίνησης και αντοχή που στηρίζουν κάθε συνεδρία.",
    photoUrl: "",
  },
  {
    id: "performance",
    role: "Προπονητής Athletic Performance",
    name: "",
    monogram: "03",
    specialty: "Athletic Performance",
    focus:
      "Ισχύς, ρυθμός και αθλητική μεταφορά για όσους θέλουν πιο απαιτητική προπόνηση.",
    photoUrl: "",
  },
] as const;

export const BOOKING_COPY = {
  title: "Κλείσε τη θέση σου",
  body: "Διάλεξε ώρα μέσα από το πρόγραμμα κρατήσεων. Η διαδικασία ολοκληρώνεται εδώ, μέσα στη σελίδα του Grid Zero — χωρίς να φύγεις από το site.",
  loading: "Φόρτωση προγράμματος κρατήσεων…",
  fallback:
    "Αν το ημερολόγιο δεν εμφανιστεί σε αυτό το πλαίσιο, συνδέουμε εδώ το ακριβές studio URL του Gym Booking. Η κράτηση παραμένει μέσα στη σελίδα.",
} as const;
