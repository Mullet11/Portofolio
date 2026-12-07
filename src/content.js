// All text and links on the site live here, so they can be edited without touching the layout.

export const profile = {
  name: "Muhammad Rakha' Athallah",
  location: 'Banjarmasin, Indonesia',
  headline: 'I build web and mobile apps that are easy to use.',
  intro:
    'Freelance web and Android development for small businesses and startups. Where it saves time, I add AI, like reading receipts with the phone camera.',
};

export const contact = {
  email: 'rakha1140athallah@gmail.com',
  whatsappDisplay: '0822 9054 6065',
  whatsappUrl: 'https://wa.me/6282290546065',
  github: 'https://github.com/Mullet11',
  linkedin: 'https://www.linkedin.com/in/muhammad-rakha-athallah',
};

export const services = [
  {
    name: 'Web development',
    text: 'Web apps and admin dashboards with user roles and a database.',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'CodeIgniter 4', 'Bootstrap', 'Tailwind CSS', 'Vite', 'MySQL'],
  },
  {
    name: 'Mobile apps',
    text: 'Native Android apps that store data on the phone and in the cloud.',
    tools: ['Kotlin', 'Jetpack Compose', 'XML views', 'Room', 'Retrofit', 'Coroutines', 'Firebase'],
  },
  {
    name: 'AI integration',
    text: 'AI features such as receipt scanning and spending summaries, plus data dashboards built from raw records.',
    tools: ['Gemini API', 'ML Kit', 'Python', 'pandas', 'Plotly', 'Streamlit'],
  },
];

export const projects = [
  {
    id: 'sicuan',
    name: 'SiCuan',
    category: 'Android app',
    year: '2026',
    stack: 'Kotlin, Jetpack Compose, Clean Architecture, Room, Retrofit, Firebase, Gemini API, ML Kit',
    summary: 'Personal finance and financial-literacy app for Android.',
    images: [
      { src: '/projects/sicuan-1.jpg', alt: 'SiCuan home screen with balance, quick actions and financial analysis' },
      { src: '/projects/sicuan-2.jpg', alt: 'SiCuan camera screen for scanning a shopping receipt' },
      { src: '/projects/sicuan-3.jpg', alt: 'SiCuan report screen with income, expenses and spending categories' },
    ],
    layout: 'phones',
    caseStudy: [
      ['Problem', 'Writing down every expense by hand is tedious, so personal budgets are easy to give up on.'],
      ['What I built', 'An Android app to record transactions, set financial plans and learn through short education modules. Firebase handles sign-in and cloud data; Room keeps data on the device.'],
      ['Result', 'Point the camera at a receipt and the app reads it into a transaction. Gemini also explains your spending in plain language.'],
    ],
    link: 'https://github.com/Mullet11/SiCuan-App',
  },
  {
    id: 'smartclass',
    name: 'Smart Class Booking',
    category: 'Web app, team project',
    year: '2026',
    stack: 'Laravel 12, PHP, Tailwind CSS, Vite, SQLite / MySQL',
    summary: 'Room booking system for students and staff at Universitas Lambung Mangkurat.',
    images: [{ src: '/projects/smartclass.jpg', alt: 'Smart Class Booking room page with a grid of available time slots' }],
    layout: 'wide',
    caseStudy: [
      ['My role', 'Backend and database.'],
      ['Problem', 'Students had no single place to see which classrooms and labs were free, and bookings could clash with regular lectures.'],
      ['What I built', 'A Laravel web app where students search rooms by campus and faculty, check the daily agenda and request a time slot. Admins approve or reject requests from their own dashboard.'],
      ['Result', 'Requests that overlap a lecture or another booking are blocked automatically, and students get an email when their request is approved or rejected.'],
    ],
    link: 'https://github.com/Mullet11/Project-Web2-Team8',
  },
  {
    id: 'sivera',
    name: 'Sivera',
    category: 'Desktop app',
    year: '2025',
    stack: 'Java, JavaFX, MySQL, DAO pattern',
    summary: 'Monitoring system for plant racks and growing batches.',
    images: [{ src: '/projects/sivera.jpg', alt: 'Sivera dashboard with live temperature and pH charts and batch status cards' }],
    layout: 'wide',
    caseStudy: [
      ['Problem', 'A growing operation needs to know which rack holds which batch, and whether temperature and pH are still in a safe range.'],
      ['What I built', 'A JavaFX desktop app to manage plants, racks and batches, backed by MySQL through a DAO layer, with leaf and fruit plants modelled as separate types.'],
      ['Result', 'A dashboard with live temperature and pH charts, a status per batch (safe, warning, critical) and a harvest-readiness check based on each plant\'s minimum harvest age.'],
    ],
    link: 'https://github.com/Mullet11/Pemrograman-2/tree/main/SIVERA',
  },
  {
    id: 'patpet',
    name: 'PatPet',
    category: 'Desktop utility',
    year: '2026',
    stack: 'Rust, Win32, Direct2D',
    summary: 'A lightweight "dynamic island" for Windows with a pixel-art pet that lives in it.',
    images: [{ src: '/projects/patpet.jpg', alt: 'PatPet pet room showing the cat, its level and its four needs' }],
    layout: 'wide',
    caseStudy: [
      ['Problem', 'Desktop widgets are often heavy web views that use far more memory than their size suggests.'],
      ['What I built', 'A native Windows app in Rust using Win32 and Direct2D directly, with no web view. Only the pet\'s area is redrawn, and animations follow the display\'s refresh rate.'],
      ['Result', 'A single executable under 1 MB that uses about 12 MB of memory and around 1% of one CPU core while the pet animates.'],
    ],
    link: 'https://github.com/Mullet11/PatPet',
  },
  {
    id: 'surgery',
    name: 'Operating room dashboard',
    category: 'Data dashboard',
    year: '2026',
    stack: 'Python, pandas, Plotly, Streamlit',
    summary: 'Interactive dashboard of 3,077 surgeries at a hospital in Banjarmasin.',
    images: [{ src: '/projects/dashboard.jpg', alt: 'Operating room dashboard with summary numbers, top procedures and key insights' }],
    layout: 'wide',
    caseStudy: [
      ['Problem', 'Ten months of operating room records sat in a register that was hard to read at a glance.'],
      ['What I built', 'A Streamlit dashboard that filters by month, age group, procedure and surgery type, with charts built in Plotly from data cleaned in pandas.'],
      ['Result', 'Five findings stated in plain language, for example that kidney and urinary stone surgery made up 26% of all operations.'],
    ],
    link: 'https://github.com/Mullet11/Data-visualization',
  },
];

export const about = [
  "I am an Information Technology student at Universitas Lambung Mangkurat in Banjarmasin, Indonesia, and I take freelance work.",
  'I prefer software that is fast and easy to follow. PatPet, for example, runs in about 12\u00a0MB of memory.',
];

// Steps shown in the "How I work" section, in order.
export const workSteps = [
  ['Tell me what you need', 'Send a short description by email or WhatsApp. I reply quickly, usually with a few questions.'],
  ['Agree on the scope', 'We settle the features, timeline and price before any code is written.'],
  ['Build and review', 'You get working versions to try along the way, so changes happen early.'],
  ['Hand over', 'You receive the source code and help putting the app online.'],
];

// Each skill lists the projects above that use it (by id). 'coursework' means university assignments.
export const skills = [
  ['Web', [
    ['HTML & CSS', ['smartclass']],
    ['JavaScript', ['smartclass']],
    ['PHP', ['smartclass']],
    ['Laravel', ['smartclass']],
    ['CodeIgniter 4', ['coursework']],
    ['Bootstrap', ['coursework']],
    ['Tailwind CSS', ['smartclass']],
    ['Vite', ['smartclass']],
  ]],
  ['Mobile', [
    ['Kotlin', ['sicuan']],
    ['Jetpack Compose', ['sicuan']],
    ['XML views', ['coursework']],
    ['Room', ['sicuan']],
    ['Retrofit', ['sicuan']],
    ['Firebase', ['sicuan']],
  ]],
  ['AI & data', [
    ['Gemini API', ['sicuan']],
    ['ML Kit', ['sicuan']],
    ['Python', ['surgery']],
    ['pandas', ['surgery']],
    ['Plotly', ['surgery']],
    ['Streamlit', ['surgery']],
    ['MySQL', ['sivera']],
    ['Docker', ['coursework']],
  ]],
  ['Other', [
    ['Rust (Win32, Direct2D)', ['patpet']],
    ['Java & JavaFX', ['sivera']],
    ['C & C++', ['coursework']],
  ]],
];
