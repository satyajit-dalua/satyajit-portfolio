/**
 * SINGLE SOURCE OF TRUTH — Satyajit Dalua Portfolio Data
 *
 * Strictly contains owner-provided facts. Any optional public URL, email,
 * location, resume PDF path, or screenshot stays `null` until supplied by you.
 * Never ship fake placeholder links.
 */

export const PROFILE = {
  name: 'Satyajit Dalua',
  monogram: 'SD',
  role: 'Software Developer',
  availability: 'Open to Internships & Junior Developer Roles',
  aboutParagraphs: [
    'I am a developer currently pursuing my BCA (2nd Year) at Creative Techno College. My focus spans Python development, cross-platform Flutter apps, and clean web and C++ software systems.',
    'My flagship build is Drishti—a unified App + IoT assistive project for visually impaired users that pairs the Drishti mobile application (AI object detection and voice accessibility) with the Smart Navigation Stick (ESP32-based obstacle-sensing hardware).',
    'Alongside assistive tech, I build grounded software tools such as an online shopping cart system, a weather forecasting application, a currency converter, and a Python & Tkinter dice rolling simulator—prioritizing clean logic, readable interfaces, and solid fundamentals.',
  ],
  pillars: [
    {
      icon: 'eye',
      accent: 'cyan',
      title: 'App + IoT Assistive Tech',
      description:
        'Uniting the Drishti mobile app and Smart Navigation Stick (ESP32) into one project supporting safer, independent mobility.',
    },
    {
      icon: 'terminal',
      accent: 'violet',
      title: 'Strong Core Fundamentals',
      description:
        'Practical grounding across Python, C, C++, relational MySQL schemas, and clean client logic.',
    },
    {
      icon: 'smartphone',
      accent: 'cyan',
      title: 'User-First Cross-Platform UI',
      description:
        'Building clear, responsive interfaces across Flutter/Dart mobile apps and semantic HTML/CSS/JS web views.',
    },
  ],

  // --- Owner-supplied links & details ---
  location: 'Anugola, Odisha, India',
  email: 'gunanidhidalua@gmail.com',
  githubUrl: 'https://github.com/satyajit-dalua',
  linkedinUrl: 'https://www.linkedin.com/in/satyajit-dalua',
  resumePdfPath: null, // Place PDF at assets/resume/Satyajit-Dalua-Resume.pdf and set path here
  contactFormEndpoint: 'https://formsubmit.co/ajax/gunanidhidalua@gmail.com', // Fallback until EmailJS keys below are set
  emailjs: {
    // EmailJS IDs wired to the custom HTML email template (docs/emailjs-template.html)
    serviceId: 'service_79pmnf9',
    templateId: 'template_dy4e15h',
    publicKey: 'IBWKD5eZDXCZ37jOK',
  },
};

export const HIGHLIGHTS = [
  { value: 'BCA · 2nd Year', label: 'Current Degree Track' },
  { value: '5 Projects', label: 'IoT · Python · Web' },
  { value: '9 Skills', label: 'Core Technical Stack' },
];

export const SKILL_GROUPS = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core logic, algorithms & systems thinking',
    icon: 'terminal',
    accent: 'cyan',
    skills: [
      { name: 'Python', projectIds: ['drishti', 'dice-simulator'] },
      { name: 'C', projectIds: ['drishti'] },
      { name: 'C++', projectIds: ['drishti', 'ctcshop', 'skycast', 'currency'] },
      { name: 'PHP', projectIds: [] },
    ],
  },
  {
    id: 'app-development',
    title: 'App Development',
    subtitle: 'Cross-platform mobile interfaces & state',
    icon: 'smartphone',
    accent: 'cyan',
    skills: [
      { name: 'Flutter', projectIds: ['drishti'] },
      { name: 'Dart', projectIds: ['drishti'] },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Semantic markup, layout & interactivity',
    icon: 'globe',
    accent: 'violet',
    skills: [
      { name: 'HTML', projectIds: ['ctcshop', 'skycast', 'currency'] },
      { name: 'CSS', projectIds: ['ctcshop', 'skycast', 'currency'] },
      { name: 'JavaScript', projectIds: ['ctcshop', 'skycast', 'currency'] },
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'App + IoT',
  'Web & Backend',
  'Python',
];

export const PROJECTS = [
  {
    id: 'drishti',
    title: 'Drishti',
    tagline: 'App + IoT assistive system: Drishti mobile app & ESP32 Smart Navigation Stick.',
    shortDescription:
      'One unified assistive project for visually impaired users combining the Drishti mobile app (object detection and voice accessibility) with the Smart Navigation Stick (ESP32-based obstacle-sensing hardware).',
    category: 'App + IoT',
    featured: true,
    status: 'In Progress',
    role: 'App & IoT Developer',
    tableStack: 'FLUTTER / ESP32',
    techStack: ['Flutter', 'Dart', 'ESP32', 'C / C++', 'Python', 'Object Detection', 'Voice Accessibility'],
    relatedSkills: ['Flutter', 'Dart', 'Python', 'C', 'C++'],
    screenshotPath: null, // Example: 'assets/images/projects/drishti.webp'
    screenshotAlt: 'Drishti App + IoT assistive system combining mobile object detection and ESP32 Smart Navigation Stick',
    repoUrl: null,
    liveUrl: null,
    caseStudy: {
      problem:
        'Conventional white canes detect ground-level obstacles only on physical contact, while camera-only apps miss precise proximity distances. Combining a smart stick with a voice-first mobile app closes both gaps.',
      approach:
        'Designed as one integrated App + IoT system: the ESP32 Smart Navigation Stick handles continuous proximity sensing and immediate non-visual alerts in C/C++, while the Drishti mobile app delivers AI object detection and clear spoken voice guidance.',
      architectureSteps: [
        {
          label: '1. Hardware — Smart Navigation Stick',
          detail: 'ESP32 microcontroller with distance sensor continuously measures obstacle clearance ahead.',
        },
        {
          label: '2. Embedded Signal Filtering',
          detail: 'C/C++ loop smooths noisy distance spikes and maps safe vs. alert proximity thresholds.',
        },
        {
          label: '3. App — Drishti Vision Layer',
          detail: 'Mobile camera runs AI object detection with confidence filtering to identify everyday objects.',
        },
        {
          label: '4. Unified Audio & Alert Feedback',
          detail: 'Combines immediate tactile/audio stick alerts with concise, non-repetitive spoken guidance.',
        },
      ],
      keyFeatures: [
        'Mobile app (Drishti): real-time AI object detection tailored for everyday obstacle awareness.',
        'Voice accessibility layer translating detected objects into clear, calm spoken prompts.',
        'Hardware unit (Smart Navigation Stick): ESP32-powered proximity sensing with threshold alerts.',
        'High-contrast, large-touch mobile controls built with accessibility first.',
      ],
      challenges: [
        'Avoiding noisy, repeated spoken alerts while keeping visual guidance timely.',
        'Filtering occasional fluctuating ESP32 distance spikes to minimize false warnings.',
        'Keeping detection logic, voice output, and embedded sensing cleanly modular.',
      ],
      roadmap: [
        'Integrate direct Bluetooth Low Energy (BLE) telemetry between the ESP32 stick and Drishti app.',
        'Explore quantized on-device inference for stronger offline reliability.',
        'Add battery-level monitoring, sleep states, and configurable speech rate.',
      ],
      debugNotes: [
        {
          issue: 'Repeated spoken alerts overwhelming the user (App)',
          fix: 'Track last spoken label plus a short cooldown window so voice output speaks only when a new object appears or meaningfully changes.',
        },
        {
          issue: 'Noisy distance sensor spikes causing false alerts (ESP32)',
          fix: 'Read 3 quick ultrasonic samples and take the median distance in C++ before triggering warning alerts.',
        },
      ],
      codeSnippet: {
        lang: 'C++ (ESP32) + Dart Concept (Illustrative)',
        filename: 'drishti_filter_and_guard.txt',
        code: `// Smart Navigation Stick (ESP32): median smoothing\nint readFilteredDistanceCm() {\n  int r[3];\n  for (int i = 0; i < 3; i++) { r[i] = measureUltrasonicCm(); delay(15); }\n  if (r[0] > r[1]) std::swap(r[0], r[1]);\n  if (r[1] > r[2]) std::swap(r[1], r[2]);\n  if (r[0] > r[1]) std::swap(r[0], r[1]);\n  return r[1];\n}\n\n// Drishti App (Dart): cooldown guard for calm voice output\nbool shouldSpeak(String label, double confidence) {\n  if (confidence < 0.60) return false;\n  final elapsed = DateTime.now().difference(_lastSpoken);\n  if (label == _lastLabel && elapsed.inSeconds < 4) return false;\n  _lastLabel = label; _lastSpoken = DateTime.now();\n  return true;\n}`,
      },
    },
  },
  {
    id: 'ctcshop',
    title: 'CTCShop',
    tagline: 'Online Shopping Cart System with web frontend and C++ backend.',
    shortDescription:
      'An online shopping cart system combining a responsive HTML/CSS/JavaScript storefront with a C++ backend managing catalog, cart quantities, and order totals.',
    category: 'Web & Backend',
    featured: false,
    status: 'Completed',
    role: 'Web & C++ Backend Developer',
    tableStack: 'WEB / C++',
    techStack: ['HTML', 'CSS', 'JavaScript', 'C++'],
    relatedSkills: ['HTML', 'CSS', 'JavaScript', 'C++'],
    screenshotPath: null,
    screenshotAlt: 'CTCShop online shopping cart web and C++ backend interface preview',
    repoUrl: null,
    liveUrl: null,
    caseStudy: {
      problem:
        'Managing product browsing, cart quantities, and totals reliably requires fast, accurate coordination between frontend forms and backend cart logic.',
      approach:
        'Combined a responsive HTML/CSS/JavaScript storefront with a C++ backend layer that validates item quantities, manages cart state, and computes accurate order totals.',
      architectureSteps: [
        {
          label: '1. Web Storefront',
          detail: 'HTML, CSS, and JavaScript render the product catalog, pricing, and add-to-cart controls.',
        },
        {
          label: '2. C++ Backend Layer',
          detail: 'Processes cart additions, quantity adjustments, and item removals with strict validation.',
        },
        {
          label: '3. Cart State & Totals',
          detail: 'Computes accurate line totals and overall subtotal using trusted product prices.',
        },
        {
          label: '4. Checkout Summary',
          detail: 'Returns clean structured cart updates back to the browser interface.',
        },
      ],
      keyFeatures: [
        'Catalog browsing layout with responsive item cards.',
        'Full shopping cart actions: add, update quantity, remove, and review subtotal.',
        'C++ backend handling cart logic, validation, and price calculations.',
        'Clean separation between web UI markup, styling, client scripts, and C++ logic.',
      ],
      challenges: [
        'Keeping displayed cart subtotals synchronized accurately with backend cart state.',
        'Validating zero, negative, or out-of-range quantity updates safely in C++.',
        'Maintaining clear navigation between browsing and cart review.',
      ],
      roadmap: [
        'Add search and category filtering across products.',
        'Expand inventory management and order history views.',
        'Add persistent database storage alongside the C++ backend.',
      ],
      debugNotes: [
        {
          issue: 'Out-of-sync totals after quantity edits',
          fix: 'Recompute line totals and cart subtotal directly from trusted backend product prices rather than client form values.',
        },
        {
          issue: 'Invalid or zero quantity submissions',
          fix: 'Validate integer bounds in C++ and remove items cleanly when quantity drops to zero.',
        },
      ],
      codeSnippet: {
        lang: 'C++ Backend (Illustrative Pattern)',
        filename: 'cart_manager.cpp',
        code: `#include <algorithm>\n#include <unordered_map>\n\nstruct CartItem { int productId; int qty; double unitPrice; };\n\ndouble updateCartAndTotal(std::unordered_map<int, CartItem>& cart, int id, int qty, double price) {\n  if (qty <= 0) { cart.erase(id); }\n  else { cart[id] = { id, std::min(qty, 20), price }; }\n  double total = 0.0;\n  for (const auto& [_, item] : cart) total += item.qty * item.unitPrice;\n  return total;\n}`,
      },
    },
  },
  {
    id: 'skycast',
    title: 'SkyCast',
    tagline: 'Weather Forecasting System with web frontend and C++ backend.',
    shortDescription:
      'A web-based weather forecasting system powered by a C++ backend that processes forecast data and delivers clear, glanceable conditions to the browser.',
    category: 'Web & Backend',
    featured: false,
    status: 'Completed',
    role: 'Web & C++ Backend Developer',
    tableStack: 'WEB / C++',
    techStack: ['HTML', 'CSS', 'JavaScript', 'C++', 'Weather API'],
    relatedSkills: ['HTML', 'CSS', 'JavaScript', 'C++'],
    screenshotPath: null,
    screenshotAlt: 'SkyCast weather forecasting web application interface preview',
    repoUrl: null,
    liveUrl: null,
    caseStudy: {
      problem:
        'Many weather sites overwhelm users with crowded charts. SkyCast focuses on communicating current temperature and key outlook details clearly through a fast, lightweight web interface.',
      approach:
        'Built with an HTML/CSS/JavaScript frontend communicating with a C++ backend layer that handles request validation, forecast lookup/parsing, and clean JSON responses.',
      architectureSteps: [
        {
          label: '1. Web Frontend',
          detail: 'HTML, CSS, and JavaScript capture city queries and render clean forecast cards.',
        },
        {
          label: '2. C++ Backend Layer',
          detail: 'Processes incoming weather requests, validates inputs, and structures responses fast.',
        },
        {
          label: '3. Data Normalization',
          detail: 'Maps raw weather data into predictable temperature, humidity, and condition fields.',
        },
        {
          label: '4. Forecast View',
          detail: 'Displays primary metrics prominently with explicit loading and error states.',
        },
      ],
      keyFeatures: [
        'Clean web-based city lookup and glanceable forecast overview.',
        'C++ backend handling request processing and structured response output.',
        'High-contrast card layout prioritizing quick legibility across devices.',
        'Graceful empty, loading, and network-error recovery states.',
      ],
      challenges: [
        'Handling invalid location queries and dropped connections cleanly between browser and C++ backend.',
        'Formatting forecast units and timestamps consistently for the UI.',
        'Preventing layout jumps while asynchronous responses resolve.',
      ],
      roadmap: [
        'Cache recent forecast responses inside the C++ backend for faster repeat queries.',
        'Add °C / °F unit toggle and multi-day outlook.',
        'Support pinned favorite locations in browser storage.',
      ],
      debugNotes: [
        {
          issue: 'Layout jumps while weather response resolves',
          fix: 'Reserve explicit container heights in CSS and show a structured loading state before populating values.',
        },
        {
          issue: 'Malformed city input crashing backend parsing',
          fix: 'Sanitize and validate city strings in C++ before constructing outbound queries or JSON responses.',
        },
      ],
      codeSnippet: {
        lang: 'C++ Backend (Illustrative Pattern)',
        filename: 'weather_handler.cpp',
        code: `#include <string>\n\nstruct WeatherSummary {\n  std::string city;\n  double tempC;\n  std::string condition;\n};\n\nstd::string toJsonResponse(const WeatherSummary& w) {\n  return "{\\"city\\":\\"" + w.city +\n         "\\",\\"tempC\\":" + std::to_string(w.tempC) +\n         ",\\"condition\\":\\"" + w.condition + "\\"}";\n}`,
      },
    },
  },
  {
    id: 'currency',
    title: 'Currency Converter',
    tagline: 'Exchange-rate-based currency converter with web frontend and C++ backend.',
    shortDescription:
      'A responsive web utility backed by C++ logic that converts amounts across international currencies with clear formatting and quick pair swaps.',
    category: 'Web & Backend',
    featured: false,
    status: 'Completed',
    role: 'Web & C++ Backend Developer',
    tableStack: 'WEB / C++',
    techStack: ['HTML', 'CSS', 'JavaScript', 'C++', 'Exchange-Rate Logic'],
    relatedSkills: ['HTML', 'CSS', 'JavaScript', 'C++'],
    screenshotPath: null,
    screenshotAlt: 'Currency Converter web and C++ backend utility preview',
    repoUrl: null,
    liveUrl: null,
    caseStudy: {
      problem:
        'Quick everyday currency conversions should not require navigating cluttered web calculators or dealing with unclear decimal rounding.',
      approach:
        'Combines a clean HTML/CSS/JavaScript calculator UI with C++ backend conversion logic handling validation, base-currency normalization, and precise output formatting.',
      architectureSteps: [
        {
          label: '1. Web Input & Pair UI',
          detail: 'HTML/CSS/JS captures amount and currency pair with one-tap swap support.',
        },
        {
          label: '2. C++ Conversion Engine',
          detail: 'Validates numeric input and converts via normalized base exchange rates.',
        },
        {
          label: '3. Precision Formatting',
          detail: 'Applies consistent decimal rounding tailored to currency display.',
        },
        {
          label: '4. Instant Browser Update',
          detail: 'Renders converted total and unit-rate reference clearly without page reload.',
        },
      ],
      keyFeatures: [
        'Exchange-rate-based conversion across multiple currency pairs.',
        'Fast C++ backend logic paired with a responsive web frontend.',
        'One-tap swap between source and target currencies.',
        'Input validation preventing empty, negative, or malformed calculations.',
      ],
      challenges: [
        'Keeping floating-point rounding accurate and readable across differing currencies.',
        'Validating numeric strings cleanly before performing C++ arithmetic.',
        'Maintaining crisp alignment across narrow mobile viewports.',
      ],
      roadmap: [
        'Cache last fetched exchange rates for offline fallback conversion.',
        'Add pinned quick-access currency pairs.',
        'Show lightweight rate history snapshots.',
      ],
      debugNotes: [
        {
          issue: 'Floating-point display clutter on converted totals',
          fix: 'Round results cleanly using locale-aware formatting tailored to currency precision (e.g., 0 decimals for JPY, 2 for USD/INR).',
        },
        {
          issue: 'Malformed or negative input breaking conversion math',
          fix: 'Validate finite non-negative numbers in both JS UI and C++ backend before computing.',
        },
      ],
      codeSnippet: {
        lang: 'C++ Backend (Illustrative Pattern)',
        filename: 'currency_engine.cpp',
        code: `#include <stdexcept>\n#include <unordered_map>\n#include <string>\n\ndouble convertAmount(\n  double amount,\n  const std::string& base,\n  const std::string& target,\n  const std::unordered_map<std::string, double>& ratesUsd\n) {\n  if (amount < 0.0) throw std::invalid_argument("Negative amount");\n  double amountInUsd = amount / ratesUsd.at(base);\n  return amountInUsd * ratesUsd.at(target);\n}`,
      },
    },
  },
  {
    id: 'dice-simulator',
    title: 'Dice Rolling Simulator',
    tagline: 'GUI-based two-player Ludo-style board game built with Python & Tkinter (BCA Sem 1).',
    shortDescription:
      'A desktop two-player board game built with Python and Tkinter featuring a 35-box grid, animated 3D-style canvas dice, exact-roll win rules, scrollable roll history, optional click audio, and a confetti celebration.',
    category: 'Python',
    featured: false,
    status: 'Completed',
    role: 'Python GUI Developer',
    tableStack: 'PYTHON / TKINTER',
    techStack: ['Python', 'Tkinter', 'Canvas Graphics', 'random', 'winsound', 'Zero pip deps'],
    relatedSkills: ['Python'],
    screenshotPath: null,
    screenshotAlt: 'Dice Rolling Simulator — Python Tkinter two-player board game built in BCA Semester 1',
    repoUrl: 'https://github.com/satyajit-dalua/dice-rolling-simulator',
    liveUrl: null,
    caseStudy: {
      problem:
        'Built as my BCA Semester 1 project at Creative Techno College to go beyond a basic terminal script — creating a complete, polished, two-player desktop board game using only Python\'s standard library.',
      approach:
        'Uses a 900×680 Tkinter card layout with custom Canvas rendering for the 5×7 board (35 boxes: START to END), animated rounded dice with colored pips, non-blocking root.after() loops, safe optional winsound playback, and clean timer cancellation on reset or exit.',
      architectureSteps: [
        {
          label: '1. Player Setup & State',
          detail: 'Editable P1/P2 names, off-board start (-1), turn tracking, roll counters, and history lists.',
        },
        {
          label: '2. Animated Canvas Dice',
          detail: '6-frame roll animation via root.after(55ms) with custom rounded rectangle & PIP_MAP drawing.',
        },
        {
          label: '3. Board Rules Engine',
          detail: 'Roll 6 to enter START, extra turn on 6, exact roll required to land on END (tile 34).',
        },
        {
          label: '4. Feedback & Celebration',
          detail: 'Side-by-side token offset when sharing tiles, live status banner, click.wav audio, and 45-dot confetti win animation.',
        },
      ],
      keyFeatures: [
        'Modern 900×680 Tkinter card UI with dark slate header, soft pastel 35-box board, and Segoe UI typography.',
        'Animated 3D-style Canvas die with drop shadow and color-coded pips (1 red, 6 green, others slate).',
        'Two-player rules: roll a 6 to enter START, bonus turn on 6, and exact roll required to reach END (34).',
        'Smart token rendering: red P1 & blue P2 tokens shift side-by-side when occupying the same square.',
        'Custom player names, live status banner, score/roll counter cards, and read-only scrollable Roll History.',
        'Cross-platform click.wav sound effect (optional winsound) and 45-particle confetti celebration on win.',
      ],
      challenges: [
        'Preventing overlapping player tokens cleanly when both P1 and P2 share the same board cell.',
        'Running dice-roll and confetti animations smoothly on Tkinter\'s main thread without freezing the UI.',
        'Handling game resets and window closes cleanly without leaving dangling after() timers.',
      ],
      roadmap: [
        'Add optional AI opponent mode for single-player games.',
        'Include board shortcuts/special tiles and persistent high-score logs.',
      ],
      debugNotes: [
        {
          issue: 'winsound ImportError crashing on non-Windows platforms',
          fix: 'Wrapped winsound import in try/except and guarded PlaySound() against RuntimeError/OSError so the game stays runnable anywhere.',
        },
        {
          issue: 'Animation callbacks firing after clicking Reset or Exit',
          fix: 'Tracked roll_after_id and confetti_after_id and called root.after_cancel() cleanly inside reset_game() and exit_game().',
        },
      ],
      codeSnippet: {
        lang: 'Python / Tkinter (Dice_Rolling_simulator.py)',
        filename: 'Dice_Rolling_simulator.py',
        code: `def animate_roll(frames_left):\n    global roll_after_id\n    if frames_left > 0:\n        draw_die(random.randint(1, 6), rolling=True)\n        roll_after_id = root.after(55, lambda: animate_roll(frames_left - 1))\n    else:\n        roll_after_id = None\n        finish_roll()\n\n# Rule check: roll 6 to enter START, exact roll to reach END (34)\nif player_pos[current_player] == -1:\n    if dice == 6:\n        player_pos[current_player] = 0\n        extra_turn = True`,
      },
    },
  },
];

export const EDUCATION = [
  {
    id: 'bca',
    period: '2025 – 2029 · Pursuing',
    title: 'Bachelor of Computer Applications (BCA)',
    subtitle: '2nd Year · Creative Techno College',
    status: 'Current',
    tone: 'cyan',
    highlights: [
      'Studying at Creative Techno College with a focus on programming, software logic, and web development.',
      'Translating coursework into Drishti — an App + IoT assistive project uniting a mobile app and ESP32 Smart Navigation Stick.',
    ],
  },
  {
    id: 'hs-12',
    period: '2024 · Completed',
    title: 'Higher Secondary (12th) — Science',
    subtitle: 'Sri Chandrasekhar Higher Secondary School, Bantala',
    status: 'Completed',
    tone: 'success',
    highlights: [
      'Completed Higher Secondary education in the Science stream, building strong analytical and problem-solving foundations.',
    ],
  },
  {
    id: 'high-10',
    period: '2022 · Completed',
    title: 'Secondary School (10th)',
    subtitle: 'PTC Nodal High School, Anugola',
    status: 'Completed',
    tone: 'success',
    highlights: [
      'Completed 10th board education with strong fundamentals in mathematics, science, and logical reasoning.',
    ],
  },
  {
    id: 'growth',
    period: 'Ongoing Focus',
    title: 'Applied Software & Assistive Systems',
    subtitle: 'Self-Directed Learning',
    status: 'Next Focus',
    tone: 'violet',
    highlights: [
      'Advancing Python, Flutter/Dart architecture, and accessible UI engineering.',
      'Exploring hardware-to-mobile communication between ESP32 devices and assistive apps.',
    ],
  },
];
