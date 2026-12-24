// Service aur technology pages ka extra (detail) content. Slug se site.js ke data se judta hai.
export const SERVICE_DETAILS = {
  'custom-website': {
    deep: [
      { h: 'How we design your website', p: 'We start with your goals and your customers, then plan the pages, the message on each page and the action you want visitors to take. Only after that do we design the look, so every colour, image and button has a reason.' },
      { h: 'Built for speed and search', p: 'Pages are written with clean code, compressed images and a sensible structure, so they load quickly and are easy for Google to read. Titles, descriptions and headings are set properly from day one.' },
      { h: 'Easy to grow later', p: 'Your site is built in reusable components. Adding a new page, a blog, a booking form or an online store later does not mean starting over.' },
    ],
    forWhom: ['Local businesses and shops', 'Startups launching a brand', 'Consultants and professionals', 'Companies replacing an outdated website'],
    faqs: [
      ['How many pages will my website have?', 'That depends on your business. A typical business website has Home, About, Services, Portfolio and Contact. We agree the page list before starting.'],
      ['Will my website work on mobile?', 'Yes. Every site we build is designed mobile-first and tested on real phones.'],
      ['Can I update the content myself?', 'Yes. If you need it, we can add a simple admin panel so you can edit text and images without code.'],
    ],
  },
  'web-application': {
    deep: [
      { h: 'Structured like a real product', p: 'We plan users, roles, screens and data before writing code. This avoids rework and gives you a clear picture of what will be built and how long it will take.' },
      { h: 'Secure by design', p: 'Passwords are stored safely, access is controlled by role and every request is validated on the server. Your users’ data is treated as carefully as your own.' },
      { h: 'Connected to the rest of your business', p: 'Web apps can send emails, accept payments, talk to other software and export reports, so they fit into the way you already work.' },
    ],
    forWhom: ['Businesses replacing spreadsheets', 'Startups building an MVP', 'Institutes and clinics managing records', 'Teams that need an internal tool'],
    faqs: [
      ['What is the difference between a website and a web application?', 'A website mainly shows information. A web application lets users log in, enter data and do tasks, such as booking, ordering or managing records.'],
      ['Can the app grow with my business?', 'Yes. We structure the code and database so new features and more users can be added without a rewrite.'],
    ],
  },
  'ecommerce-website': {
    deep: [
      { h: 'A shopping flow that converts', p: 'Clear product pages, simple search and a short checkout help customers finish their purchase. We keep the path from product to payment as short as possible.' },
      { h: 'Easy store management', p: 'An admin panel lets you add products, update prices and stock, and track orders without technical help.' },
      { h: 'Payments and delivery ready', p: 'The store is structured to connect with payment gateways and delivery partners as your needs require.' },
    ],
    forWhom: ['Shops moving online', 'Brands selling their own products', 'Home businesses and sellers', 'Startups launching a store'],
    faqs: [
      ['Can I accept online payments?', 'Yes. We integrate a payment gateway that suits your business. You open the gateway account and we connect it.'],
      ['How many products can I add?', 'There is no fixed limit. The store is built to handle a growing catalogue.'],
    ],
  },
  'responsive-website': {
    deep: [
      { h: 'Mobile-first thinking', p: 'We design the phone layout first, then expand it for larger screens. This keeps the most important content and actions easy to reach.' },
      { h: 'Tested on real devices', p: 'We check the site on different phones, tablets and browsers, not only on a resized desktop window.' },
      { h: 'Fast on slow networks', p: 'Images are compressed and code is kept light so pages open quickly even on weak mobile data.' },
    ],
    forWhom: ['Businesses with an old, non-mobile site', 'Owners whose customers browse on phones', 'Brands that want better search ranking', 'Anyone planning a redesign'],
    faqs: [
      ['Can you make my existing website responsive?', 'Yes. We can redesign or rebuild it so it works well on every screen size.'],
      ['Does responsive design help SEO?', 'Yes. Search engines prefer mobile-friendly sites, so it can improve your visibility.'],
    ],
  },
  'android-kotlin': {
    deep: [
      { h: 'Native performance', p: 'Kotlin apps run directly on the device, so scrolling is smooth, screens open fast and battery use stays low.' },
      { h: 'Full phone features', p: 'We use the camera, location, notifications, biometrics and offline storage when your app needs them.' },
      { h: 'From idea to Play Store', p: 'We help with app design, testing on real devices, signing the build and publishing on Google Play.' },
    ],
    forWhom: ['Businesses wanting their own Android app', 'Startups launching a mobile-first product', 'Service providers with field staff', 'Teams needing a custom internal app'],
    faqs: [
      ['How long does an Android app take?', 'A simple app can take a few weeks. Larger apps take longer. You get a timeline in the plan.'],
      ['Do I need a backend?', 'Most apps do, to store users and data. We build the backend and the app together.'],
    ],
  },
  'flutter-app': {
    deep: [
      { h: 'One team, two platforms', p: 'The same code produces both the Android and iOS app, so features, fixes and designs stay consistent.' },
      { h: 'Smooth custom design', p: 'Flutter draws its own interface, which lets us build animations and custom screens without compromise.' },
      { h: 'Lower cost, faster updates', p: 'You pay for one build instead of two, and every update reaches both platforms together.' },
    ],
    forWhom: ['Startups needing both platforms on a budget', 'Businesses wanting a consistent brand look', 'Teams planning frequent updates', 'Founders validating an idea quickly'],
    faqs: [
      ['Is a Flutter app as good as a native app?', 'For most business apps, yes. It runs smoothly and looks polished. For very device-specific features, native Kotlin can be a better fit.'],
      ['Can I publish on the App Store?', 'Yes. You need an Apple developer account, and we help prepare and submit the build.'],
    ],
  },
  'api-development': {
    deep: [
      { h: 'Clean, documented APIs', p: 'We design endpoints that are consistent and easy to understand, and document them so other developers can use them quickly.' },
      { h: 'Safe and reliable', p: 'Authentication, input validation, rate limits and error handling protect your data and keep the system stable.' },
      { h: 'Fast under load', p: 'Database indexing and caching with Redis keep responses quick as the number of users increases.' },
    ],
    forWhom: ['Apps that need a reliable server', 'Businesses connecting multiple systems', 'Startups building an MVP backend', 'Teams with a slow or messy backend'],
    faqs: [
      ['Which database should I use?', 'It depends on your data. MySQL suits structured data such as orders and accounts. MongoDB suits flexible data. We recommend after understanding your needs.'],
      ['Can you fix or extend my existing backend?', 'Yes. We can review your current API, fix problems and add new features.'],
    ],
  },
  'ai-chatbot': {
    deep: [
      { h: 'Trained on your business', p: 'The chatbot answers from your own information, such as services, prices and policies, so replies are relevant and consistent.' },
      { h: 'Your tone, your rules', p: 'We set how the bot speaks, what it can and cannot answer, and when it should hand over to a person.' },
      { h: 'Safe and under control', p: 'Usage limits, filters and conversation logs help you stay in control of cost and quality.' },
    ],
    forWhom: ['Businesses with many repeat questions', 'Online stores needing instant support', 'Institutes handling admission queries', 'Service companies with after-hours enquiries'],
    faqs: [
      ['Will the chatbot give wrong answers?', 'We limit it to your information and test it carefully. For anything uncertain, it can pass the chat to you.'],
      ['Can it work in Hindi?', 'Yes. Modern AI models understand Hindi and English, and we can set the languages you need.'],
    ],
  },
  'ai-integration': {
    deep: [
      { h: 'Start with the use case', p: 'We first find where AI will save time or add value, rather than adding it for its own sake.' },
      { h: 'Right model, right cost', p: 'We compare models from OpenAI, Gemini and Groq for quality, speed and price, and choose what fits.' },
      { h: 'Careful with your data', p: 'We send only the data needed, keep keys safe on the server and add checks on the AI’s output.' },
    ],
    forWhom: ['Products that need smart search or summaries', 'Teams with repetitive text work', 'Apps that want an AI assistant', 'Businesses exploring AI safely'],
    faqs: [
      ['Do I need to rebuild my app?', 'No. AI features are added through APIs to your existing product.'],
      ['What does AI usage cost?', 'Model providers charge by usage. We estimate the cost for your use case and add limits to control it.'],
    ],
  },
  'rag-solutions': {
    deep: [
      { h: 'How RAG works', p: 'Your documents are split into small parts and stored in a searchable index. When someone asks a question, the most relevant parts are found and given to the AI, which then writes the answer.' },
      { h: 'Answers you can verify', p: 'Each answer shows the document and section it came from, so users can check it themselves.' },
      { h: 'Keeps your knowledge fresh', p: 'Add or replace files and the assistant learns the changes without retraining a model.' },
    ],
    forWhom: ['Companies with many PDFs and manuals', 'Institutes with study material', 'Support teams with long help documents', 'Legal, HR and policy teams'],
    faqs: [
      ['Is my data safe?', 'We design access control and avoid sending more data than needed. We explain exactly what goes to the AI provider.'],
      ['What file types can it read?', 'Common formats such as PDF, Word and text. Other formats can be added.'],
    ],
  },
  'ai-agents': {
    deep: [
      { h: 'Plan, act, check', p: 'An agent breaks a goal into steps, uses tools to do each step and checks the result before moving on.' },
      { h: 'You stay in control', p: 'For important actions, such as sending an email or changing data, the agent asks for your approval first.' },
      { h: 'Visible and reliable', p: 'Every step is logged, and errors are handled so the workflow does not silently fail.' },
    ],
    forWhom: ['Teams with repetitive multi-step tasks', 'Businesses moving data between tools', 'Support and operations teams', 'Founders wanting to automate routine work'],
    faqs: [
      ['What tasks suit an agent?', 'Tasks with clear steps and tools, such as collecting data, preparing reports or sorting requests.'],
      ['Can an agent make mistakes?', 'Yes, like any software. That is why we add approval steps, limits and logs.'],
    ],
  },
};

export const TECH_DETAILS = {
  react: {
    sections: [
      { h: 'What is React?', p: 'React is a JavaScript library for building user interfaces. Screens are built from small reusable pieces called components, and React updates only the parts of the page that change, which makes apps feel instant.' },
      { h: 'Key concepts we use', p: 'Components, props and state describe what the screen shows. Hooks manage data and side effects, React Router handles pages, and Tailwind CSS keeps styling consistent.' },
      { h: 'How it fits in the MERN stack', p: 'In MERN, React is the front end, Node.js and Express form the server, and MongoDB stores the data. All four use JavaScript, so one developer can build the whole product.' },
    ],
    capabilities: ['Reusable component library', 'Fast updates without page reloads', 'Client-side routing for multiple pages', 'Forms with validation', 'State management for larger apps'],
    practices: ['Small, reusable components', 'Consistent design tokens', 'Lazy loading for speed', 'Accessible, semantic markup'],
    useCases: ['Company websites with many pages', 'Admin dashboards and analytics screens', 'Customer portals with login', 'Online stores and booking apps'],
    faqs: [
      ['Is React good for SEO?', 'Yes, with proper page titles and descriptions. For content-heavy sites we can add server rendering.'],
      ['Why not use WordPress?', 'WordPress suits simple content sites. React gives more control, speed and flexibility for custom products.'],
    ],
  },
  nodejs: {
    sections: [
      { h: 'What is Node.js?', p: 'Node.js lets JavaScript run on the server. It handles many connections at once without waiting, which makes it a good fit for APIs, chat and real-time features.' },
      { h: 'Express and APIs', p: 'Express is a light framework on top of Node.js. We use it to define routes, validate input, handle errors and connect to databases in a clean, organised way.' },
      { h: 'Security and structure', p: 'We use JWT authentication, password hashing, input validation and environment variables. Code is organised into routes, controllers and services so it stays easy to maintain.' },
    ],
    capabilities: ['REST API development', 'Login, roles and permissions', 'File uploads and email sending', 'Real-time updates with WebSockets', 'Scheduled background tasks'],
    practices: ['Input validation on every route', 'Consistent error responses', 'Secrets kept in environment files', 'Logging for debugging'],
    useCases: ['APIs for web and mobile apps', 'User login systems', 'Payment and email integrations', 'Real-time chat and notifications'],
    faqs: [
      ['Can Node.js handle many users?', 'Yes. It is designed for many simultaneous connections, and with caching and proper design it scales well.'],
      ['Do you document the APIs?', 'Yes, so your team or other developers can use them easily.'],
    ],
  },
  databases: {
    sections: [
      { h: 'MySQL: structured data', p: 'MySQL stores data in tables with clear relationships, such as customers, orders and payments. It is reliable and ideal when data must stay consistent and be reported accurately.' },
      { h: 'MongoDB: flexible documents', p: 'MongoDB stores data as flexible documents. It suits content, user profiles and data whose shape changes often, and it fits naturally with JavaScript.' },
      { h: 'Redis: speed', p: 'Redis keeps frequently used data in memory. We use it for caching, sessions and rate limiting so common requests are answered in milliseconds.' },
    ],
    capabilities: ['Schema and relationship design', 'Indexes for fast queries', 'Caching with Redis', 'Backups and data safety', 'Reports and exports'],
    practices: ['Plan the data model before coding', 'Index the fields you search often', 'Never store plain-text passwords', 'Regular backups'],
    useCases: ['Orders and billing systems', 'User accounts and profiles', 'Content and catalogues', 'Sessions and cached results'],
    faqs: [
      ['MySQL or MongoDB, which is better?', 'Neither is always better. MySQL suits strict, related data. MongoDB suits flexible data. We choose based on your project.'],
      ['Do I need Redis?', 'Not for every project. It helps when speed matters or traffic grows.'],
    ],
  },
  kotlin: {
    sections: [
      { h: 'What is Kotlin?', p: 'Kotlin is a modern language for Android, officially recommended by Google. It is concise and safe, which means fewer bugs and cleaner code.' },
      { h: 'How an Android app is built', p: 'We design screens with Jetpack Compose, handle data with a clear architecture such as MVVM, and connect to your server through APIs. Local storage lets the app work on weak networks.' },
      { h: 'From build to Play Store', p: 'We test on real devices, set up crash reporting, sign the release build and help publish on Google Play.' },
    ],
    capabilities: ['Modern, material-style screens', 'Push notifications with Firebase', 'Camera, location and storage access', 'Offline support', 'Secure login'],
    practices: ['Clean architecture (MVVM)', 'Testing on multiple devices', 'Small, optimised app size', 'Privacy-friendly permissions'],
    useCases: ['Customer and service apps', 'Delivery and tracking apps', 'Booking and ordering apps', 'Field staff apps'],
    faqs: [
      ['Why Kotlin and not Java?', 'Kotlin is shorter, safer and the standard for new Android apps.'],
      ['Can the app work offline?', 'Yes. We can store data on the device and sync when the internet returns.'],
    ],
  },
  flutter: {
    sections: [
      { h: 'What is Flutter?', p: 'Flutter is Google’s toolkit for building apps for Android, iOS and the web from one codebase, written in the Dart language.' },
      { h: 'How we build with Flutter', p: 'Screens are made of widgets, which makes custom designs and animations simple. We manage state cleanly, connect to your APIs and add features such as login and notifications.' },
      { h: 'One app, two stores', p: 'The same project builds an Android app and an iOS app. We test on both and help with Google Play and App Store publishing.' },
    ],
    capabilities: ['Beautiful custom interfaces', 'Smooth animations', 'Single codebase for two platforms', 'Firebase and API integration', 'Hot reload for fast iteration'],
    practices: ['Reusable widgets', 'Clear state management', 'Testing on both platforms', 'Performance profiling'],
    useCases: ['Startup MVPs', 'Booking and ordering apps', 'Business apps for staff or customers', 'Apps with a custom brand design'],
    faqs: [
      ['Is Flutter good for large apps?', 'Yes. Many large products use it. Good structure matters more than the tool.'],
      ['Can I add features later?', 'Yes. A clean codebase makes adding screens and features straightforward.'],
    ],
  },
  ai: {
    sections: [
      { h: 'LLMs and APIs', p: 'Large language models from OpenAI, Gemini and Groq understand and write text. We call them through APIs and choose a model for quality, speed and cost.' },
      { h: 'LangChain and LangGraph', p: 'LangChain connects models to your documents, tools and memory. LangGraph lets us build agents as clear step-by-step graphs with branching, loops and approval points.' },
      { h: 'RAG and safety', p: 'With RAG, the AI answers from your own data and shows its sources. We add filters, usage limits and logging so the system is safe and predictable.' },
    ],
    capabilities: ['Chatbots with memory', 'Document question answering', 'Multi-step agents', 'Smart search and summaries', 'Tool and API calling'],
    practices: ['Answer from your data, with sources', 'Human approval for important actions', 'Cost and usage limits', 'Logging and monitoring'],
    useCases: ['Customer support assistants', 'Internal knowledge search', 'Workflow automation', 'AI features inside existing apps'],
    faqs: [
      ['Which AI model do you use?', 'We choose per project, among OpenAI, Gemini and Groq, based on quality, speed and cost.'],
      ['Will the AI learn from my data?', 'It uses your data to answer, through retrieval. We explain exactly what is sent to the provider.'],
    ],
  },
};
