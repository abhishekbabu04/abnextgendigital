// Sab editable content yahin hai. Baad me ye data API/DB se aa sakta hai.
export const SITE = {
  name: 'ABNextGen Digital',
  owner: 'Abhishek Babu',
  email: 'abnextgendigital@gmail.com',
  phone: '+91 88536 40602',
  whatsapp: '918853640602',
  address: 'Kalyanpur, Kanpur, Uttar Pradesh, India',
  portfolio: 'https://abhiportfoliome.vercel.app/',
  startingPrice: '₹9,999',
  social: { github: '', linkedin: '', instagram: '' }, // khali = footer me nahi dikhega
};

export const HERO_SLIDES = [
  { img: 'hero1', color: 'sky', eyebrow: 'Websites', title: 'Websites that win customers', text: 'Fast, modern websites designed around your brand and built to bring you enquiries.', to: '/services/custom-website', cta: 'Explore websites' },
  { img: 'hero2', color: 'amber', eyebrow: 'Mobile Apps', title: 'Android and iOS apps people enjoy using', text: 'Native Kotlin apps and cross-platform Flutter apps with a reliable backend.', to: '/services/android-kotlin', cta: 'Explore mobile apps' },
  { img: 'hero3', color: 'rose', eyebrow: 'AI Solutions', title: 'AI chatbots and assistants for your business', text: 'Answer customers, search your documents and automate repeat work.', to: '/services/ai-chatbot', cta: 'Explore AI solutions' },
  { img: 'hero4', color: 'violet', eyebrow: 'Backend', title: 'Secure, fast systems behind every great app', text: 'APIs, databases and logins built to stay quick as your users grow.', to: '/services/api-development', cta: 'Explore backend' },
];

export const GROUPS = [
  { id: 'web', title: 'Web Development', image: 'grpWeb', blurb: 'Business websites, web apps and online stores that look sharp and load fast.' },
  { id: 'mobile', title: 'Mobile App Development', image: 'grpMobile', blurb: 'Native Android apps in Kotlin and Android plus iOS apps in Flutter.' },
  { id: 'backend', title: 'Backend and Database', image: 'grpBackend', blurb: 'Secure APIs, databases and logins that power your website or app.' },
  { id: 'ai', title: 'AI Solutions', image: 'grpAi', blurb: 'Chatbots, RAG assistants and agents that save time and answer customers.' },
  { id: 'other', title: 'Design and Support', image: '', blurb: 'UI/UX design, speed and SEO, hosting and long-term maintenance.' },
];

import { MORE_SERVICES } from './services-more.js';
import { MORE_TECHS } from './techs-more.js';

const BASE_SERVICES = [
  { slug: 'custom-website', group: 'web', icon: 'Globe', title: 'Custom Website Design and Development', tagline: 'A website made for your brand, not a template.',
    intro: 'We design and build websites from scratch around your brand, your customers and your goals. Every page is planned to build trust and move visitors toward contacting you.',
    what: 'A custom website is designed and coded specifically for your business instead of being copied from a ready-made template. You get your own layout, your own style and full freedom to grow.',
    why: 'Your website is often the first thing a customer sees. A distinctive, fast and clear site makes you look professional and helps people choose you over competitors.',
    advantages: ['Unique design that matches your brand', 'Faster than heavy templates', 'Easy to extend with new pages and features', 'Built with SEO and mobile users in mind'],
    includes: ['Page planning and wireframes', 'Original UI design', 'Responsive development', 'Contact and enquiry forms', 'Launch and basic training'],
    tech: ['React', 'Tailwind CSS', 'HTML5', 'CSS3', 'Node.js'] },
  { slug: 'web-application', group: 'web', icon: 'Layers', title: 'Web Application Development', tagline: 'Powerful web apps that handle the heavy lifting simply.',
    intro: 'We build web applications where users log in, manage data and get work done: dashboards, portals, booking systems and internal tools.',
    what: 'A web application is software that runs in the browser. Unlike a brochure website, it stores data, handles users and responds to actions in real time.',
    why: 'Moving manual work such as sheets, calls and paperwork into one application saves time, reduces mistakes and gives you a clear view of your business.',
    advantages: ['One place for users, data and reports', 'Role-based access for admin and staff', 'Works on any device with a browser', 'Designed to grow with your users'],
    includes: ['User login and roles', 'Admin dashboard', 'Database design', 'REST API', 'Deployment and handover'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'MySQL'] },
  { slug: 'ecommerce-website', group: 'web', icon: 'ShoppingCart', title: 'E-Commerce Website Development', tagline: 'Sell your products online with a store customers trust.',
    intro: 'We build online stores with a product catalogue, cart and order management so you can sell beyond your local area.',
    what: 'An e-commerce website lets customers browse products, add them to a cart and place orders online, while you manage stock and orders from an admin panel.',
    why: 'More customers shop online every year. A fast, simple store with clear product pages turns visitors into buyers and gives you sales around the clock.',
    advantages: ['Sell 24 hours a day', 'Manage products and orders in one panel', 'Mobile-friendly checkout flow', 'Payment gateway ready structure'],
    includes: ['Product and category pages', 'Cart and checkout', 'Order management', 'Admin panel', 'Payment gateway integration, as required'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'MySQL'] },
  { slug: 'responsive-website', group: 'web', icon: 'MonitorSmartphone', title: 'Responsive Website Design', tagline: 'One website that looks right on every screen.',
    intro: 'Most visitors arrive on a phone. We make sure your site is comfortable to read and use on mobile, tablet and desktop.',
    what: 'Responsive design means the layout adjusts to the screen size, so text, images and buttons stay clear without zooming or sideways scrolling.',
    why: 'A site that is hard to use on a phone loses visitors quickly. Responsive design also helps search ranking and keeps you to one website instead of separate versions.',
    advantages: ['Better experience on phones', 'One site for all devices', 'Improved search visibility', 'Lower maintenance'],
    includes: ['Mobile-first layouts', 'Touch-friendly buttons', 'Image optimisation', 'Testing on real devices'],
    tech: ['HTML5', 'CSS3', 'Tailwind CSS', 'React'] },
  { slug: 'android-kotlin', group: 'mobile', icon: 'Smartphone', title: 'Android App Development (Kotlin)', tagline: 'Native Android apps that feel fast and smooth.',
    intro: 'We build native Android apps in Kotlin, the language Google recommends, with a clean interface and a reliable backend.',
    what: 'A native app is written specifically for Android. It can use the phone’s camera, location, notifications and storage with the best speed and stability.',
    why: 'Most smartphone users in India use Android. A well-built app keeps customers close, sends them updates and lets them use your service in a few taps.',
    advantages: ['Best performance on Android devices', 'Full access to phone features', 'Smooth, modern material design', 'Play Store ready'],
    includes: ['App design', 'Kotlin development', 'API connection', 'Push notifications', 'Play Store publishing help'],
    tech: ['Kotlin', 'Android Studio', 'REST APIs', 'Firebase'] },
  { slug: 'flutter-app', group: 'mobile', icon: 'Blocks', title: 'Flutter App Development', tagline: 'One codebase for Android and iOS.',
    intro: 'With Flutter we build one app that runs on both Android and iOS, so you reach more users with less time and cost.',
    what: 'Flutter is Google’s toolkit for building apps for several platforms from a single codebase, with smooth animations and a consistent look.',
    why: 'If you need both platforms on a budget, Flutter avoids paying for two separate apps and makes later updates faster.',
    advantages: ['Android and iOS together', 'Faster delivery and lower cost', 'Smooth custom interfaces', 'Easy to update in one place'],
    includes: ['UI design', 'Flutter development', 'Backend integration', 'Testing on both platforms', 'Store publishing help'],
    tech: ['Flutter', 'Dart', 'REST APIs', 'Firebase'] },
  { slug: 'api-development', group: 'backend', icon: 'Server', title: 'Backend and API Development', tagline: 'The secure engine behind your website or app.',
    intro: 'We build the server side: APIs, databases and logins that power your web and mobile apps quickly and safely.',
    what: 'The backend stores your data and applies your business rules. An API lets your website and apps talk to it in a clean, standard way.',
    why: 'A weak backend makes even a beautiful app slow and unreliable. A good one keeps data safe, responds fast and is easy to extend.',
    advantages: ['Fast, well-structured APIs', 'Secure login and data protection', 'Clear documentation', 'Ready for new features'],
    includes: ['REST API design', 'Database modelling', 'Authentication and roles', 'Caching for speed', 'API documentation'],
    tech: ['Node.js', 'Express', 'MySQL', 'MongoDB', 'Redis'] },
  { slug: 'ai-chatbot', group: 'ai', icon: 'MessageSquare', title: 'AI Chatbot Development', tagline: 'Answer customers instantly, day and night.',
    intro: 'We build chatbots for your website or app that answer questions in your tone and pass complex cases to you.',
    what: 'An AI chatbot understands questions written in normal language and replies using the information you provide, instead of fixed menus.',
    why: 'Many customer questions repeat every day. A chatbot answers them at once, saves your time and never misses an enquiry.',
    advantages: ['Instant replies 24 hours a day', 'Your tone and your rules', 'Fewer repeated questions for your team', 'Easy hand-off to a human'],
    includes: ['Chat widget for web or app', 'Custom instructions', 'Conversation history', 'Admin view of chats', 'Safety and usage limits'],
    tech: ['OpenAI API', 'Gemini API', 'Groq API', 'LangChain', 'React'] },
  { slug: 'ai-integration', group: 'ai', icon: 'Plug', title: 'AI Integration', tagline: 'Add smart features to your existing product.',
    intro: 'Already have a website or app? We add AI features such as smart search, summaries, writing help and automatic sorting.',
    what: 'AI integration connects your product to AI models through their APIs, so new features appear inside the tools your users already know.',
    why: 'Small AI features can save users time and make your product stand out, without rebuilding it from scratch.',
    advantages: ['Works with your current product', 'Right model for your cost and quality needs', 'No need to rebuild', 'Careful handling of data'],
    includes: ['Use-case discovery', 'Model selection advice', 'API integration', 'Prompt design', 'Testing and monitoring'],
    tech: ['OpenAI API', 'Gemini API', 'Groq API', 'Node.js'] },
  { slug: 'rag-solutions', group: 'ai', icon: 'Database', title: 'RAG-Based AI Solutions', tagline: 'AI that answers from your own documents.',
    intro: 'We build assistants that search your PDFs, notes and data and answer with the source, so people can trust the result.',
    what: 'RAG (retrieval-augmented generation) finds the most relevant parts of your documents first, then lets the AI write an answer based only on them.',
    why: 'General AI can make things up. RAG keeps answers tied to your real information and turns scattered files into a helpful assistant.',
    advantages: ['Answers based on your data', 'Shows where an answer came from', 'Update knowledge by adding files', 'Private data stays under your control'],
    includes: ['Document ingestion', 'Vector search', 'Chat interface', 'Source references', 'Access control'],
    tech: ['LangChain', 'LangGraph', 'LLM APIs', 'Redis'] },
  { slug: 'ai-agents', group: 'ai', icon: 'Workflow', title: 'AI Agents and Automation', tagline: 'Let software plan and finish repeat tasks.',
    intro: 'We build agents that break a goal into steps, use your tools and APIs, and complete routine work with your approval.',
    what: 'An AI agent decides what to do next, calls tools such as search, databases or email, and keeps going until the task is done.',
    why: 'Repetitive multi-step work eats hours. Agents handle the routine part and ask you only when a decision is needed.',
    advantages: ['Saves hours of manual work', 'Human approval at key steps', 'Connects to your existing tools', 'Full log of what it did'],
    includes: ['Workflow design', 'Tool and API calling', 'Approval steps', 'Logging and monitoring', 'Error handling'],
    tech: ['LangGraph', 'LangChain', 'Node.js', 'Redis'] },
];

export const SERVICES = [...BASE_SERVICES, ...MORE_SERVICES];

export const PRODUCTS = [
  { slug: 'ecommerce-store', title: 'E-Commerce Store', desc: 'An online shop with products, cart, orders and an admin panel.', features: ['Product catalogue', 'Cart and orders', 'Admin panel'] },
  { slug: 'admin-dashboard', title: 'Admin Dashboard', desc: 'One screen to manage your customers, data and reports.', features: ['Charts and reports', 'Roles and permissions', 'Search and filters'] },
  { slug: 'booking-system', title: 'Booking and Appointment System', desc: 'Let customers book slots online and get reminders.', features: ['Calendar and slots', 'Email or WhatsApp alerts', 'Provider dashboard'] },
  { slug: 'management-portal', title: 'School and Coaching Management', desc: 'Students, batches, fees and results in one portal.', features: ['Student records', 'Fee tracking', 'Result and attendance'] },
  { slug: 'inventory-billing', title: 'Inventory and Billing App', desc: 'Track stock and create bills without spreadsheets.', features: ['Stock tracking', 'Invoice creation', 'Sales reports'] },
  { slug: 'ai-support', title: 'AI Support Assistant', desc: 'A chatbot trained on your business answers customers instantly.', features: ['Website chat widget', 'Your tone and rules', 'Human hand-off'] },
  { slug: 'doc-qa', title: 'Document Q&A (RAG)', desc: 'Ask questions to your PDFs and get answers with sources.', features: ['Upload documents', 'Answers with sources', 'Private and secure'] },
  { slug: 'mobile-app', title: 'Mobile App with Backend', desc: 'An Android or Flutter app connected to its own server.', features: ['Login and profiles', 'Push notifications', 'Admin control'] },
];

const BASE_TECHS = [
  { slug: 'react', icon: 'Atom', title: 'React.js and MERN Stack', tagline: 'Fast, modern interfaces for web applications.',
    intro: 'React lets us build interactive pages that update instantly without reloading. Together with Node.js, Express and MongoDB it forms the MERN stack.',
    why: 'Reusable components keep code clean and make new features easy to add. React also has a huge community, so the tools stay supported for years.',
    solutions: ['Business websites', 'Admin dashboards', 'Online stores', 'Customer portals', 'Single-page web apps'],
    tools: ['React', 'React Router', 'Tailwind CSS', 'Vite', 'JavaScript'] },
  { slug: 'nodejs', icon: 'Server', title: 'Node.js and Express', tagline: 'A fast backend in the same language as your frontend.',
    intro: 'Node.js runs JavaScript on the server. With Express we build clean REST APIs that connect your website and apps to your data.',
    why: 'One language across frontend and backend speeds up development and makes the code easier to maintain.',
    solutions: ['REST APIs', 'Login and authentication', 'Real-time features', 'Email and payment integrations', 'Background jobs'],
    tools: ['Node.js', 'Express', 'JWT', 'REST', 'Nodemailer'] },
  { slug: 'databases', icon: 'Database', title: 'MySQL, MongoDB and Redis', tagline: 'The right database for the right job.',
    intro: 'MySQL suits structured data like orders and accounts. MongoDB suits flexible data. Redis keeps frequently used data in memory for speed.',
    why: 'Choosing the right database early keeps your app fast and your data clean as it grows.',
    solutions: ['Relational data with MySQL', 'Flexible documents with MongoDB', 'Caching with Redis', 'Reporting queries', 'Data modelling'],
    tools: ['MySQL', 'MongoDB', 'Redis'] },
  { slug: 'kotlin', icon: 'Smartphone', title: 'Kotlin for Android', tagline: 'The modern language for native Android apps.',
    intro: 'Kotlin is the language Google recommends for Android. It is concise, safe and works smoothly with all Android features.',
    why: 'Native Kotlin apps are fast, stable and make full use of the phone, which gives users the best experience.',
    solutions: ['Customer apps', 'Service and booking apps', 'Delivery and tracking apps', 'Apps with push notifications', 'Apps connected to your backend'],
    tools: ['Kotlin', 'Android Studio', 'Firebase', 'REST APIs'] },
  { slug: 'flutter', icon: 'Blocks', title: 'Flutter', tagline: 'Android and iOS from a single codebase.',
    intro: 'Flutter builds apps for several platforms from one codebase, with smooth animations and a polished look.',
    why: 'You reach Android and iOS users together, with less cost and faster updates than two separate apps.',
    solutions: ['Cross-platform business apps', 'Startup MVPs', 'Booking and ordering apps', 'Apps with custom designs', 'Apps with a shared backend'],
    tools: ['Flutter', 'Dart', 'Firebase', 'REST APIs'] },
  { slug: 'ai', icon: 'Bot', title: 'AI: LangChain, LangGraph and LLM APIs', tagline: 'Practical AI built into real products.',
    intro: 'We use LLM APIs from OpenAI, Gemini and Groq, with LangChain and LangGraph to build chatbots, RAG assistants and agents.',
    why: 'These tools let us connect AI to your own data and tools, so the result is useful and reliable instead of a demo.',
    solutions: ['AI chatbots', 'RAG assistants for documents', 'AI agents and workflows', 'Smart search and summaries', 'AI inside existing apps'],
    tools: ['LangChain', 'LangGraph', 'OpenAI API', 'Gemini API', 'Groq API'] },
];


const TECH_ORDER = ['react','web-fundamentals','tailwind','nodejs','mysql','mongodb','redis','kotlin','flutter','langchain','rag','llm-apis'];
export const TECHS = TECH_ORDER.map((k) => [...BASE_TECHS, ...MORE_TECHS].find((t) => t.slug === k));

export const LOGOS = [
  ['React', 'tl-react', 'Atom', '#0EA5E9'], ['Node.js', 'tl-nodejs', 'Hexagon', '#65A30D'], ['Express', 'tl-express', 'Server', '#374151'], ['MongoDB', 'tl-mongodb', 'Leaf', '#16A34A'],
  ['MySQL', 'tl-mysql', 'Database', '#0284C7'], ['Redis', 'tl-redis', 'Zap', '#DC2626'], ['Kotlin', 'tl-kotlin', 'Code2', '#7C3AED'], ['Flutter', 'tl-flutter', 'Feather', '#0284C7'],
  ['LangChain', 'tl-langchain', 'Link2', '#059669'], ['LangGraph', 'tl-langgraph', 'Workflow', '#D97706'], ['OpenAI', 'tl-openai', 'Sparkles', '#111827'], ['Gemini', 'tl-gemini', 'Gem', '#4F46E5'],
  ['Groq', 'tl-groq', 'Zap', '#EA580C'], ['Tailwind CSS', 'tl-tailwind', 'Wind', '#0891B2'], ['HTML5', 'tl-html', 'Code', '#EA580C'], ['JavaScript', 'tl-js', 'Braces', '#CA8A04'],
  ['Firebase', 'tl-firebase', 'Flame', '#D97706'], ['REST APIs', 'tl-rest', 'Plug', '#9333EA'],
];

export const WHY = [
  ['Modern technology', 'Current tools chosen for your project, not for fashion.'],
  ['Custom solutions', 'Built around your problem, never a recycled template.'],
  ['Clean, maintainable code', 'Readable code that another developer can continue.'],
  ['Responsive design', 'Works properly on phones, tablets and desktops.'],
  ['Scalable structure', 'Organised so growth does not mean a rewrite.'],
  ['Performance first', 'Fast loading pages and efficient servers.'],
  ['AI-powered innovation', 'Practical AI where it actually helps your business.'],
];

export const PROCESS = [
  ['Understand requirements', 'We listen first: goals, users, budget and deadline.'],
  ['Plan and strategy', 'Scope, features, stack and timeline agreed in writing.'],
  ['UI/UX design', 'Screens and flows you can react to before coding.'],
  ['Development', 'Built in small steps with regular demos.'],
  ['Testing', 'Checked on real devices and real scenarios.'],
  ['Launch and support', 'Go-live, handover and help afterwards.'],
];

export const PRICING_FACTORS = [
  ['Scope', 'How many pages, screens and features you need.'],
  ['Complexity', 'Simple website, full web app, mobile app or AI system.'],
  ['Timeline', 'Faster delivery needs more focused time.'],
];

export const FAQ = [
  ['How much does a project cost?', `Projects start from ${SITE.startingPrice}. The final price depends on scope and complexity, and you get it in writing before work begins.`],
  ['How long will it take?', 'A simple website can take days. Apps and AI systems take weeks. You get a timeline in the plan.'],
  ['How do I pay?', 'Payment is discussed directly with you after we agree on the plan. It is not collected on this website.'],
  ['Will I get the source code?', 'Yes, this is agreed at the start. We can also hand over the project to your own team.'],
  ['Do you offer support after launch?', 'Yes. Bug fixes and updates are available after delivery.'],
  ['Kotlin or Flutter, which should I choose?', 'Kotlin is best for an Android-only app with the most native feel. Flutter is best when you need Android and iOS together. We will help you choose.'],
];

// Real projects. Naya project jodne ke liye ek object aur add karo (image key images.js me daalo).
export const PROJECTS = [
  { id: 'p1', image: 'project2', title: 'Developer Portfolio Website', desc: 'A modern animated portfolio showing skills, experience, education and projects.', details: 'Personal portfolio with smooth animations, light and dark mode, experience and education timelines, and a contact section.', tech: ['Portfolio', 'Animations', 'Responsive'], demo: 'https://abhiportfoliome.vercel.app', github: null },
];
