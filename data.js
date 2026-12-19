// data.js - all SAMPLE student records live here (one place to edit).
// Every email/phone is fictional.
const students = [
  { id: 1,  name: "Aarav Sharma",    studentId: "STU2024001", programme: "BCA",              year: 1, email: "aarav.sharma@example.edu",    phone: "+91 90000 00001" },
  { id: 2,  name: "Ananya Verma",    studentId: "STU2024002", programme: "BCA",              year: 2, email: "ananya.verma@example.edu",    phone: "+91 90000 00002" },
  { id: 3,  name: "Bhavya Singh",    studentId: "STU2024003", programme: "BCA",              year: 3, email: "bhavya.singh@example.edu",    phone: "+91 90000 00003" },
  { id: 4,  name: "Chirag Mehta",    studentId: "STU2024004", programme: "B.Tech CSE",       year: 1, email: "chirag.mehta@example.edu",    phone: "+91 90000 00004" },
  { id: 5,  name: "Divya Nair",      studentId: "STU2024005", programme: "B.Tech CSE",       year: 2, email: "divya.nair@example.edu",      phone: "+91 90000 00005" },
  { id: 6,  name: "Eshaan Gupta",    studentId: "STU2024006", programme: "B.Tech CSE",       year: 3, email: "eshaan.gupta@example.edu",    phone: "+91 90000 00006" },
  { id: 7,  name: "Farhan Ali",      studentId: "STU2024007", programme: "B.Tech CSE",       year: 4, email: "farhan.ali@example.edu",      phone: "+91 90000 00007" },
  { id: 8,  name: "Gauri Joshi",     studentId: "STU2024008", programme: "BBA",              year: 1, email: "gauri.joshi@example.edu",     phone: "+91 90000 00008" },
  { id: 9,  name: "Harsh Rawat",     studentId: "STU2024009", programme: "BBA",              year: 2, email: "harsh.rawat@example.edu",     phone: "+91 90000 00009" },
  { id: 10, name: "Ishita Bisht",    studentId: "STU2024010", programme: "BBA",              year: 3, email: "ishita.bisht@example.edu",    phone: "+91 90000 00010" },
  { id: 11, name: "Jatin Kapoor",    studentId: "STU2024011", programme: "B.Sc Data Science", year: 1, email: "jatin.kapoor@example.edu",   phone: "+91 90000 00011" },
  { id: 12, name: "Kavya Reddy",     studentId: "STU2024012", programme: "B.Sc Data Science", year: 2, email: "kavya.reddy@example.edu",    phone: "+91 90000 00012" },
  { id: 13, name: "Lakshay Chauhan", studentId: "STU2024013", programme: "B.Sc Data Science", year: 3, email: "lakshay.chauhan@example.edu", phone: "+91 90000 00013" },
  { id: 14, name: "Meera Pandey",    studentId: "STU2024014", programme: "BCA",              year: 1, email: "meera.pandey@example.edu",    phone: "+91 90000 00014" },
  { id: 15, name: "Nikhil Thakur",   studentId: "STU2024015", programme: "B.Tech CSE",       year: 2, email: "nikhil.thakur@example.edu",   phone: "+91 90000 00015" },
  { id: 16, name: "Pooja Negi",      studentId: "STU2024016", programme: "BBA",              year: 1, email: "pooja.negi@example.edu",      phone: "+91 90000 00016" },
  { id: 17, name: "Rohan Bhatt",     studentId: "STU2024017", programme: "B.Sc Data Science", year: 2, email: "rohan.bhatt@example.edu",    phone: "+91 90000 00017" },
  { id: 18, name: "Sanya Malhotra",  studentId: "STU2024018", programme: "BCA",              year: 2, email: "sanya.malhotra@example.edu",  phone: "+91 90000 00018" },
  { id: 19, name: "Tanishq Rana",    studentId: "STU2024019", programme: "B.Tech CSE",       year: 1, email: "tanishq.rana@example.edu",    phone: "+91 90000 00019" },
  { id: 20, name: "Vedika Saxena",   studentId: "STU2024020", programme: "BBA",              year: 2, email: "vedika.saxena@example.edu",   phone: "+91 90000 00020" }
];

// Helper lists built from the data (used for dropdowns and grouping)
const programmes = [...new Set(students.map(s => s.programme))].sort();
const years = [...new Set(students.map(s => s.year))].sort();
