// Blog posts data
const me1 = '/images/me1.webp';
const cover1 = '/images/posts/getting-started-laravel-11.webp';
const cover2 = '/images/posts/best-tech-2025.webp';
const cover3 = '/images/posts/best-laravel-tech-2025.webp';
const cover4 = '/images/posts/Best-Sites-for-Finding-Remote-Work-Online.webp';
const cover5 = '/images/posts/laravel-packages-you-must-know.webp';
const cover6 = '/images/posts/best-mvc-frameworks-2025.webp';
const cover7 = '/images/posts/vuejs-beginner-guide.webp';
const cover8 = '/images/posts/advanced-vuejs-features.webp';
const cover9 = '/images/posts/react-for-beginners.webp';
const cover10 = '/images/posts/advanced-react-performance-patterns.webp';
const cover11 = '/images/posts/algorithm-patterns-dev-interview.webp';
const cover12 = '/images/posts/laravel-advanced-tips.webp';
const cover13 = '/images/posts/common-web-dev-interview-questions.webp';
const cover14 = '/images/posts/eager-vs-lazy-loading-laravel.webp';
const cover15 = '/images/posts/laravel-pulse-vs-telescope.webp';
const cover16 = '/images/posts/find-website-clients.webp';
const cover17 = '/images/posts/laravel-filament-guide.webp';
const cover18 = '/images/posts/laravel-nova-guide.webp';
const cover19 = '/images/posts/laravel-multi-tenancy-guide.webp';
const cover20 = '/images/posts/laravel-dto-vs-model.webp';
const cover21 = '/images/posts/firebase-vs-supabase.webp';
const cover22 = '/images/posts/laravel-service-container-vs-provider.webp';
const cover23 = '/images/posts/20-core-javascript-concepts.webp';
const cover24 = '/images/posts/25-laravel-interview-questions.webp';
const cover25 = '/images/posts/php-8-5-new-features.webp';
const cover26 = '/images/posts/us-local-businesses-need-websites.webp';
const cover27 = '/images/posts/annaba-businesses-need-websites.webp';
const cover28 = '/images/posts/algeria-businesses-need-websites.webp';
const cover29 = '/images/posts/top-developer-tools-2025.webp';
const cover30 = '/images/posts/not-found-image.webp';
const cover31 = '/images/posts/web-dev-pitch-2025-dz.webp';
const cover32 = '/images/posts/jobs-that-need-website-2025.webp';
const cover33 = '/images/posts/modern-clinic-management-system-2026.webp';
const cover34 = '/images/posts/find-freelance-clients-linkedin-laravel.webp';
const cover35 = '/images/posts/docker-setup-laravel-apache-mysql.webp';
const cover36 = '/images/posts/linkedin-beginners-guide-2026-ar.webp';
const cover37 = '/images/posts/linkedin-posts-web-developers-engagement.webp';
const cover38 = '/images/posts/laravel-rust-and-laravel-go-announcement.webp';
const cover39 = '/images/posts/laravel-rust-vs-laravel-go-which-to-learn.webp';
const cover40 = '/images/posts/is-laravel-php-dead.webp';
const cover41 = '/images/posts/laravel-rust-benchmarks-explained.webp';
const cover42 = '/images/posts/building-api-with-laravel-go-getting-started.webp';
const cover43 = '/images/posts/laravel-go-inertia-vue-react.webp';
const cover44 = '/images/posts/laravel-rust-for-php-developers.webp';
const cover45 = '/images/posts/laravel-go-realtime-reverb-live-props.webp';
const cover46 = '/images/posts/deploy-go-rust-rails-django-laravel-cloud.webp';
const cover47 = '/images/posts/php-vs-go-vs-rust-decision-framework.webp';
const cover48 = '/images/posts/not-found-image.webp';
const cover49 = '/images/posts/not-found-image.webp';
const cover50 = '/images/posts/not-found-image.webp';
const cover51 = '/images/posts/not-found-image.webp';
const cover52 = '/images/posts/not-found-image.webp';
const cover53 = '/images/posts/not-found-image.webp';
const not_found_image = '/images/posts/not-found-image.webp';
const authorMostefaBoudjema = {
    name: 'Mostefa Boudjema',
    avatar: me1,
    bio: 'Laravel dev',
};
const authorMostefaBoudjemaAR = {
    name: 'مصطفى بوجمعة',
    avatar: me1,
    bio: 'مطور لارافيل',
};
const authorMostefaBoudjemaFR = {
    name: 'Mostefa Boudjema',
    avatar: me1,
    bio: 'Développeur Laravel',
};

// Nuxt 3: Use runtime config for useAllPosts

let postsList = [{
        id: 1,
        lang: 'en',
        title: 'Getting Started with Laravel 11: A Step-by-Step Guide',
        summary: 'A beginner-friendly walkthrough to set up, configure, and run your first Laravel 11 application.',
        date: '2025-07-02',
        tags: ['laravel', 'php', 'getting started'],
        slug: 'getting-started-laravel-11',
        author: authorMostefaBoudjema,
        coverImage: cover1,
        readingTime: '4 min read',
        published: true,
        category: 'Backend',
        updatedAt: '2025-07-02',
        metaDescription: 'Learn how to install and run your first Laravel 11 project step-by-step.',
        excerpt: 'Kickstart your Laravel 11 journey with this beginner-friendly guide to installation, configuration, and setup.',
        content: `
    ## Introduction
    
    Laravel 11 is a powerful and elegant PHP framework built to make web development faster and cleaner. Whether you're building a personal project or an enterprise-level app, Laravel provides a rich set of tools to speed up development.
    
    In this guide, you'll learn how to set up Laravel 11 from scratch, run your first app, and understand the basic file structure and flow of a Laravel project.
    
    ---
    
    ## Step 1: Install Laravel
    
    Before starting, make sure you have Composer installed globally. Composer is a PHP package manager used to install Laravel and its dependencies.
    
    To create a new Laravel 11 project, run:
    
    \`\`\`bash
    composer create-project laravel/laravel:^11.0 my-app
    \`\`\`
    
    This command creates a new Laravel project in the \`my-app\` directory.
    
    > ✅ **Tip:** Laravel 11 requires PHP 8.2+.
    
    ---
    
    ## Step 2: Serve the App
    
    Navigate into your newly created project directory:
    
    \`\`\`bash
    cd my-app
    \`\`\`
    
    Now start the development server:
    
    \`\`\`bash
    php artisan serve
    \`\`\`
    
    Visit [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser you should see Laravel’s default welcome page.
    
    ---
    
    ## Step 3: Set Up Environment Configuration
    
    Open the \`.env\` file this contains all your app's environment-specific settings.
    
    For example, to configure your database connection:
    
    \`\`\`env
    DB_CONNECTION=mysql
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_DATABASE=myapp_db
    DB_USERNAME=root
    DB_PASSWORD=
    \`\`\`
    
    Run migrations to prepare the default tables:
    
    \`\`\`bash
    php artisan migrate
    \`\`\`
    
    ---
    
    ## Step 4: Understand the Folder Structure
    
    Laravel has a clean and intuitive structure:
    
    - \`app/\`: Contains your core app logic (models, controllers).
    - \`routes/web.php\`: Define your web routes here.
    - \`resources/views/\`: Blade templates go here.
    - \`database/migrations/\`: DB schema definitions.
    - \`public/\`: Web-accessible directory.
    
    Understanding this layout early will help you navigate and scale your project smoothly.
    
    ---
    
    ## Step 5: Create Your First Route
    
    Let’s edit the default route in \`routes/web.php\`:
    
    \`\`\`php
    Route::get('/', function () {
        return view('welcome');
    });
    \`\`\`
    
    To return custom content:
    
    \`\`\`php
    Route::get('/hello', function () {
        return 'Hello, Laravel 11!';
    });
    \`\`\`
    
    Visit [http://127.0.0.1:8000/hello](http://127.0.0.1:8000/hello) you should see your custom message.
    
    ---
    
    ## Step 6: Generate a Controller
    
    You can create a controller to handle business logic using Artisan:
    
    \`\`\`bash
    php artisan make:controller HomeController
    \`\`\`
    
    This creates \`app/Http/Controllers/HomeController.php\`.
    
    Edit it like so:
    
    \`\`\`php
    public function index()
    {
        return view('home');
    }
    \`\`\`
    
    Then register it in your routes:
    
    \`\`\`php
    Route::get('/home', [HomeController::class, 'index']);
    \`\`\`
    
    ---
    
    ## Step 7: Blade Templates
    
    Create a new view file:
    
    \`\`\`
    resources/views/home.blade.php
    \`\`\`
    
    Add some HTML:
    
    \`\`\`blade
    <!DOCTYPE html>
    <html>
    <head>
        <title>My First Page</title>
    </head>
    <body>
        <h1>Welcome to Laravel 11!</h1>
    </body>
    </html>
    \`\`\`
    
    Blade is Laravel's templating engine and supports conditionals, loops, and includes.
    
    ---
    
    ## Step 8: What's Next?
    
    Now that you're up and running, here are some next steps:
    
    - Learn about **Eloquent** ORM for working with databases.
    - Use **middleware** to protect routes.
    - Add **authentication** using Laravel Breeze or Jetstream.
    - Try building a simple CRUD app.
    - Explore **queues**, **events**, and **notifications**.
    
    ---
    
    ## Conclusion
    
    You’ve just created and configured a Laravel 11 application, set up your first route, created a controller, and built a basic view.
    
    Laravel's learning curve is smooth, and the ecosystem is incredibly rich. Stick with it, build real things, and you’ll master backend development in no time.
    
    > ⭐ Bonus tip: Follow Laravel News and the official docs to stay updated.
    
    Happy coding! 🚀
    `,
    },

    {
        id: 2,
        lang: 'en',
        title: 'Best Technology to Learn in 2025',
        summary: 'Explore the top technologies you should master in 2025 to stay ahead in tech.',
        date: '2025-07-05',
        tags: ['trending tech', 'career growth', 'web development'],
        slug: 'best-technology-to-learn-2025',
        author: authorMostefaBoudjema,
        coverImage: cover2,
        readingTime: '4 min read',
        published: true,
        category: 'Tech Trends',
        updatedAt: '2025-07-05',
        metaDescription: 'Discover the best technologies to learn in 2025 for developers and tech enthusiasts.',
        excerpt: 'Top skills to stay ahead in the rapidly evolving tech industry.',
        content: `## Best Technologies to Learn in 2025

    Technology is evolving faster than ever, and staying updated is critical for every developer. Whether you're starting out or looking to upskill, here are the top tech trends to invest in for 2025.
    
    ---
    
    ### 🚀 1. **AI & Machine Learning**
    
    AI is no longer optional it's shaping industries. From AI coding assistants to intelligent automation and data prediction, tools like **OpenAI**, **TensorFlow**, and **PyTorch** are leading the way.
    
    > **Tip:** Start by learning Python, then move into model training and deployment using cloud tools like AWS Sagemaker or Google AI Studio.
    
    ---
    
    ### 🕸️ 2. **WebAssembly (Wasm)**
    
    WebAssembly allows you to run low-level code in the browser at near-native speed. This is a game changer for performance-critical applications like gaming, video editing, or 3D modeling in the browser.
    
    > **Why it matters:** It expands what’s possible with JavaScript and allows languages like Rust or C++ to run in the browser.
    
    ---
    
    ### 🌐 3. **Edge Computing**
    
    Data is moving closer to the user. With **Edge Computing**, apps become faster and more scalable by processing data at the source (user’s location) instead of the central server.
    
    - Frameworks to explore: **Cloudflare Workers**, **AWS Lambda@Edge**, **Vercel Edge Functions**.
    - Ideal for: IoT apps, real-time dashboards, location-aware services.
    
    ---
    
    ### ⚡ 4. **Bun & Deno**
    
    Node.js has competition. **Bun** and **Deno** are modern runtimes that offer better speed, built-in TypeScript support, and simpler tooling.
    
    > **Why switch?** Bun is 3x faster than Node in many tasks, and Deno prioritizes security and modern APIs.
    
    ---
    
    ### 🔧 5. **Laravel + Livewire / Filament**
    
    Laravel remains dominant in PHP. In 2025, tools like **Livewire**, **Filament**, and **Laravel Octane** are making full-stack development even smoother and faster.
    
    - **Livewire**: Build interactive UIs without leaving PHP.
    - **Filament**: Admin panels and custom dashboards in minutes.
    - **Laravel Octane**: Supercharge performance with Swoole or RoadRunner.
    
    ---
    
    ### 📱 6. **Cross-Platform Mobile: Flutter & React Native**
    
    Businesses want fast deployment across platforms. **Flutter** (by Google) and **React Native** (by Meta) are still top picks for writing once and deploying to iOS & Android.
    
    - Flutter’s UI engine gives native-like experience.
    - React Native has a larger ecosystem and third-party libraries.
    
    ---
    
    ### 🎯 Final Thoughts
    
    Don’t chase hype choose based on your goals.
    
    - Want backend mastery? Laravel + Octane + Filament.
    - Want performance? WebAssembly + Bun.
    - Want to break into AI? Python + TensorFlow + OpenAI APIs.
    
    **Master fewer tools deeply**, rather than skimming the surface of too many. 2025 is all about smart specialization and adapting fast.
    
    ---
    
    _“Learning never exhausts the mind.” – Leonardo da Vinci_
    `,
    },
    {
        id: 2,
        lang: 'ar',
        title: 'أفضل التقنيات لتعلمها في 2025',
        summary: 'اكتشف أبرز التقنيات اللي لازم تتعلمها في 2025 باش تبقى دايمًا مواكب.',
        date: '2025-07-05',
        tags: ['تقنية حديثة', 'تطوير المهارات', 'تطوير الويب', 'laravel'],
        slug: 'best-technology-to-learn-2025-ar',
        author: authorMostefaBoudjemaAR,
        coverImage: cover2,
        readingTime: '4 دقائق قراءة',
        published: true,
        category: 'اتجاهات تقنية',
        updatedAt: '2025-07-05',
        metaDescription: 'تعرف على أفضل التقنيات اللي لازم تتعلمها في 2025 كمطور أو هاوي للتكنولوجيا.',
        excerpt: 'مهارات أساسية باش تبقى سابق في عالم التقنية المتطور.',
        content: `## أفضل التقنيات لتعلمها في 2025

التكنولوجيا راهي تتطور بسرعة كبيرة، ولازم كل مطور يكون دايمًا على الخط. سواء كنت مبتدئ أو حاب تطور مهاراتك، هاذي أبرز المجالات اللي تستاهل تعطيها من وقتك في 2025.

---

### 🚀 1. **الذكاء الاصطناعي وتعلم الآلة**

الذكاء الاصطناعي ما بقاش حاجة ثانوية، راهو يغيّر في مجالات كاملة. من مساعدات البرمجة إلى التنبؤ وتحليل البيانات، أدوات كيما **OpenAI**، **TensorFlow** و **PyTorch** راهي رائدة.

> **نصيحة:** تعلم Python كبداية، وبعدها ادخل لعالم تدريب النماذج وخدم Deployment على أدوات سحابية كيف AWS Sagemaker أو Google AI Studio.

---

### 🕸️ 2. **WebAssembly (Wasm)**

تخيل تخدم كود منخفض المستوى مباشرة في المتصفح وبسرعة قريبة من native! WebAssembly ولىّ ضروري لتطبيقات الأداء العالي كيما الألعاب أو تعديل الفيديو.

> **واش الفايدة؟** يخليك تستعمل لغات كيما Rust أو C++ فالـ browser ويزيد لك إمكانيات JavaScript.

---

### 🌐 3. **الحوسبة الطرفية (Edge Computing)**

وش نقصد بـ Edge Computing؟ معناها البيانات تتعالج قريب من المستخدم، ماش في الخوادم المركزية. هكذا تولي التطبيقات أسرع وأسهل في التوسع.

- جرب: **Cloudflare Workers**، **AWS Lambda@Edge**، **Vercel Edge Functions**.
- تخدم مليح مع: تطبيقات إنترنت الأشياء، لوحات تحكم حية، وخدمات تعتمد على الموقع.

---

### ⚡ 4. **Bun و Deno**

Node.js ولى عندو منافسين. **Bun** و **Deno** يوفروا أداء أعلى، دعم TypeScript مباشر، وأدوات أسهل.

> **علش تبدل؟** Bun أسرع 3 مرات في بزاف المهام، وDeno يركز على الأمان ودعم حديث للـ APIs.

---

### 🔧 5. **Laravel + Livewire / Filament**

Laravel مازال ملك في عالم PHP. أدوات كيما **Livewire**، **Filament**، و **Laravel Octane** سهّلت بزاف خدمة الواجهات والإدارة.

- **Livewire**: واجهات تفاعلية بلا ما تخرج من PHP.
- **Filament**: لوحات إدارة جميلة في وقت قصير.
- **Laravel Octane**: أداء عالي مع Swoole ولا RoadRunner.

---

### 📱 6. **Flutter و React Native**

الشركات تحب تطبيقات تخدم على iOS وAndroid في نفس الوقت. **Flutter** من Google و**React Native** من Meta مازالو خيارات ممتازة.

- Flutter يعطي تجربة شبه أصلية.
- React Native عندو مجتمع ضخم ومكتبات كثيرة.

---

### 🎯 خلاصة

ما تروحش تجري ورا الترندات فقط ختار حسب أهدافك.

- باغي تتقن الباك؟ Laravel + Octane + Filament.
- باغي أداء؟ WebAssembly + Bun.
- حاب تدخل عالم الذكاء الاصطناعي؟ Python + TensorFlow + OpenAI APIs.

**تعلم أقل، لكن بعمق**. سنة 2025 تتطلب تخصص ذكي وتطور سريع.

---

_“العقل لا يتعب من التعلم.” – ليوناردو دا فينشي_
`,
    },
    {
        id: 3,
        lang: 'en',
        title: 'Best Laravel-Related Technologies to Learn in 2025',
        summary: 'Explore top Laravel-related tools and technologies that will boost your productivity and job prospects in 2025.',
        date: '2025-07-07',
        tags: ['laravel', 'php', 'backend', 'productivity'],
        slug: 'best-laravel-related-tech-2025',
        author: authorMostefaBoudjema,
        coverImage: cover3,
        readingTime: '10 min read',
        published: true,
        category: 'Backend',
        updatedAt: '2025-07-07',
        metaDescription: 'Discover the top Laravel-related tools and technologies to learn in 2025 from Livewire and Filament to Octane and Vapor.',
        excerpt: 'Master the Laravel ecosystem in 2025 with these powerful tools and frameworks.',
        content: `
  ## Introduction
  
  Laravel keeps evolving, and the ecosystem around it is getting more powerful. In 2025, mastering Laravel alone isn’t enough you need to embrace the tools and packages that supercharge development.
  
  Here are the **top Laravel-related technologies** you should learn this year to stay relevant and efficient.
  
  ---
  
  
  ### 1. **Laravel Livewire**
  
  Livewire lets you build dynamic, reactive interfaces using only Blade and PHP no JavaScript needed. Perfect for building dashboards, admin panels, or interactive components without switching stacks.
  
  > 🔥 Bonus: Pair it with Alpine.js for extra interactivity.
  
  ---
  
  
  ### 2. **Filament PHP**
  
  Filament is the go-to tool in 2025 for building beautiful admin panels, forms, and tables fast.
  
  - Built on top of Livewire and Tailwind.
  - Includes support for multi-tenancy, custom widgets, and actions.
  - Great for internal tools, SaaS dashboards, and CMS-like interfaces.
  
  ---
  
  
  ### 3. **Laravel Octane**
  
  Need speed? Octane boosts your Laravel app performance by running it using Swoole or RoadRunner.
  
  - Up to 10x faster response time.
  - Ideal for high-traffic APIs and real-time apps.
  
  ---
  
  
  ### 4. **Laravel Pulse**
  
  A new, elegant way to monitor your app's health and performance without third-party services.
  
  - See queue times, slow queries, and more.
  - Integrated with Laravel, no external config needed.
  
  ---
  
  
  ### 5. **Laravel Breeze + API Stack**
  
  For lightweight authentication and a solid API foundation, Laravel Breeze is now commonly used with:
  
  - Sanctum (token-based auth)
  - Inertia.js (for full-stack apps)
  - Tailwind (for styling)
  
  Want to build a modern SPA or hybrid app with Laravel? This is your starter pack.
  
  ---
  
  
  ### 6. **Pest PHP**
  
  Forget clunky PHPUnit syntax. Pest is a modern, readable PHP testing framework built for humans.
  
  - Simple syntax
  - Fast feedback loop
  - Built for Laravel out of the box
  
  ---
  
  
  ### 7. **Laravel Forge / Vapor**
  
  DevOps for developers. Forge (for traditional servers) and Vapor (for serverless on AWS) make deployment painless.
  
  - Forge is great for VPS hosting (DigitalOcean, Linode, etc.)
  - Vapor scales apps on demand, ideal for startups
  
  ---
  
  
  ### 8. **Tailwind CSS & Blade Components**
  
  If you're still writing vanilla CSS with Blade stop. Tailwind + reusable Blade components = clean, consistent UIs fast.
  
  > Tip: Combine with Laravel's \`@props\` syntax to build modular UI kits.
  
  ---
  
  
  ## Conclusion
  
  Laravel isn’t just a framework it's a whole ecosystem.
  
  By mastering tools like Livewire, Filament, Octane, and Vapor, you position yourself as a **modern Laravel developer** one who can build, ship, and scale full-featured apps efficiently.
  
  > Focus on the tools that align with your goals (SaaS, APIs, admin panels), and go deep. Laravel in 2025 is all about productivity and performance.
  
  `,
    },
    {
        id: 3,
        lang: 'fr',
        title: 'Les Meilleures Technologies Liées à Laravel à Apprendre en 2025',
        summary: 'Découvrez les meilleurs outils et technologies autour de Laravel qui boosteront votre productivité et vos opportunités en 2025.',
        date: '2025-07-07',
        tags: ['laravel', 'php', 'backend', 'productivité'],
        slug: 'meilleures-technos-laravel-2025',
        author: authorMostefaBoudjemaFR,
        coverImage: cover3,
        readingTime: '10 min de lecture',
        published: true,
        category: 'Backend',
        updatedAt: '2025-07-07',
        metaDescription: 'Découvrez les outils et technologies Laravel les plus puissants à maîtriser en 2025 Livewire, Filament, Octane, Vapor et plus encore.',
        excerpt: 'Maîtrisez l’écosystème Laravel en 2025 avec ces outils et frameworks incontournables.',
        content: `
## Introduction

Laravel évolue constamment, et son écosystème devient de plus en plus riche. En 2025, il ne suffit plus de connaître Laravel il faut aussi maîtriser les outils qui accélèrent le développement.

Voici les **technologies incontournables liées à Laravel** à apprendre cette année.

---

### 1. **Laravel Livewire**

Livewire vous permet de créer des interfaces réactives en utilisant uniquement Blade et PHP pas besoin de JavaScript.

> 🔥 Bonus : utilisez-le avec Alpine.js pour encore plus d’interactivité.

---

### 2. **Filament PHP**

Filament est l’outil phare de 2025 pour créer rapidement des interfaces admin élégantes.

- Basé sur Livewire et Tailwind.
- Supporte la multi-location, les widgets personnalisés et les actions.
- Parfait pour des outils internes, backoffices SaaS, CMS, etc.

---

### 3. **Laravel Octane**

Besoin de performances ? Octane booste vos apps Laravel grâce à Swoole ou RoadRunner.

- Jusqu’à 10 fois plus rapide.
- Idéal pour des APIs à fort trafic ou apps en temps réel.

---

### 4. **Laravel Pulse**

Un moyen élégant de surveiller la performance de votre app sans service externe.

- Données sur les files d’attente, requêtes lentes, etc.
- Aucune configuration, intégré nativement.

---

### 5. **Laravel Breeze + API Stack**

Pour un démarrage API léger mais solide : Breeze est souvent combiné avec :

- Sanctum (auth par token)
- Inertia.js (full-stack)
- Tailwind CSS (style)

Un pack idéal pour créer une SPA moderne.

---

### 6. **Pest PHP**

Pest simplifie les tests en PHP avec une syntaxe claire et moderne.

- Simple et lisible
- Rapide à exécuter
- Intégré à Laravel

---

### 7. **Laravel Forge / Vapor**

Des outils DevOps faits pour les devs : déploiement facile avec Forge (VPS) ou Vapor (serverless AWS).

- Forge : simple et rapide pour VPS.
- Vapor : scalable et parfait pour startups.

---

### 8. **Tailwind CSS & Composants Blade**

Tailwind + Blade Components = développement d’interfaces cohérentes et rapides.

> Astuce : combinez avec \`@props\` pour des composants modulaires.

---

## Conclusion

Laravel, c’est plus qu’un framework : c’est un écosystème complet.

Maîtriser Livewire, Filament, Octane et Vapor fera de vous un **développeur Laravel moderne** rapide, efficace et prêt à scaler.

> Choisissez les outils selon vos objectifs (SaaS, API, outils internes) et allez en profondeur.
`,
    },
    {
        id: 3,
        lang: 'ar',
        title: 'أهم التقنيات المرتبطة بلارافيل لي لازمك تتعلمها في 2025',
        summary: 'شوف الأدوات والتقنيات لي مع لارافيل باش تزيد في الإنتاجية وتفتح بيبان جديدة في خدمتك كمطور.',
        date: '2025-07-07',
        tags: ['laravel', 'php', 'backend', 'إنتاجية'],
        slug: 'تقنيات-لارافيل-2025',
        author: authorMostefaBoudjemaAR,
        coverImage: cover3,
        readingTime: '10 دقايق قراية',
        published: true,
        category: 'الخلفية',
        updatedAt: '2025-07-07',
        metaDescription: 'تعرف على الأدوات والتقنيات المهمة لي تخليك قوي في لارافيل في عام 2025 كيف Livewire، Filament، Octane، Vapor، وغيرهم.',
        excerpt: 'تحكم في منظومة لارافيل في 2025 بهذو الأدوات القوية وسهّل حياتك كمطور.',
        content: `
## المقدمة

لارافيل راهو يتطور من عام لعام، واللي يخدمو بيه ويفهمو النظام اللي معاه، ديما يكونو سابقين بخطوة. في 2025، ما يكفيش تعرف تخدم غير لارافيل لازمك تتعلم الأدوات لي تعاونك تخدم أسرع وبطريقة أنظف.

هاك **أهم الأدوات والتقنيات** المرتبطة بلارافيل لي ننصحك تتعلمهم هاد العام.

---

### 1. **Laravel Livewire**

Livewire يسمحلك تبني واجهات تفاعلية بلا ما تمس الجافاسكريبت غير Blade وPHP.

> 🔥 نصيحة: زيدلو Alpine.js وراح تولي عندك واجهات خفيفة وتخدم بنينة.

---

### 2. **Filament PHP**

Filament ولا اليوم هو الحل السريع والجميل باش تبني لوحات تحكم ونماذج وجدوال.

- مبني فوق Livewire وTailwind.
- يدعم Multi-tenancy، Widgets، وActions مخصصة.
- ممتاز لأدوات داخلية، SaaS، ولوحات الإدارة.

---

### 3. **Laravel Octane**

حاب تطبيقك يكون سريع؟ Octane يخلي استجابة لارافيل أسرع حتى 10 مرات باستعمال Swoole ولا RoadRunner.

- مثالي للتطبيقات لي فيها ضغط كبير أو حية (real-time).

---

### 4. **Laravel Pulse**

أداة جديدة باش تراقب أداء التطبيق ديالك بلا ما تستعمل خدمات خارجية.

- تشوف الطوابير، الاستعلامات الثقيلة، والبطء في العمليات.
- كلشي مدمج في لارافيل بلا صداع راس.

---

### 5. **Laravel Breeze + API Stack**

بغيت تبدأ API نظيف وخفيف؟ استعمل Breeze مع:

- Sanctum (توثيق بالتوكن)
- Inertia.js (لو بغيت Full-stack app)
- Tailwind (للتصميم)

هدومة يخلوك تنطلق في بناء SPA عصري بلا مشاكل.

---

### 6. **Pest PHP**

Pest جا باش يسهل علينا كتابة التستات. بسيط، واضح، ويدعم لارافيل 

- الكود مفهوم، سهل القراءة.
- التجارب أسرع من PHPUnit.
- مثالي لمطوري لارافيل.

---

### 7. **Laravel Forge / Vapor**

Forge وVapor يخلوك تنشر التطبيقات بلا ما تدخل في مشاكل DevOps:

- Forge: يخدم مع VPS كيما DigitalOcean وLinode.
- Vapor: scalable على AWS، مثالي للي يخدمو SaaS.

---

### 8. **Tailwind CSS + Blade Components**

كفاك من CSS العشوائي! Tailwind + Blade Components يخلوك تبني واجهات واضحة وسريعة.

> نصيحة: استعمل \`@props\` وديّر مكونات تعاود تستعملها وين ما حبيت.

---

## الخاتمة

لارافيل ماشي غير فريمورك راهو نظام كامل يخليك تبني وتنشر وتطور مشاريع قوية.

إذا ركزت على الأدوات الصح كيما Livewire، Filament، Octane وVapor، راك تولي مطور لارافيل عصري يخدم بذكاء وسرعة.

> نصيحة أخوية: شوف انت وين حاب تروح (SaaS؟ APIs؟ لوحات تحكم؟) وخدم صح على الأدوات لي تخدم مصلحتك.
`,
    },
    {
        id: 4,
        lang: 'en',
        title: 'Top Remote Job Platforms for Full-Stack Developers (International-Friendly)',
        summary: 'A curated list of the best remote job platforms that hire full-stack developers globally no entry fees, no location bias.',
        date: '2025-07-09',
        tags: [
            'remote work',
            'full-stack',
            'job search',
            'laravel',
            'vue',
            'freelance',
        ],
        slug: 'top-remote-job-platforms-fullstack-developers',
        author: authorMostefaBoudjema,
        coverImage: cover4,
        readingTime: '5 min read',
        published: true,
        category: 'Career',
        updatedAt: '2025-07-09',
        metaDescription: 'Explore the top international-friendly remote job platforms for full-stack developers. Laravel, Vue, and React developers welcome.',
        excerpt: 'Best remote job platforms for full-stack developers that support international applicants without fees. Includes curated dev boards and freelance sites.',
        content: `
  ## Introduction
  
  Remote work is booming, but finding the **right platforms** that accept **international applicants** without charging upfront fees can be tricky especially as a **full-stack developer** working with stacks like Laravel, Vue, or React.
  
  Here’s a curated, no-fluff list of the best platforms that support **international full-stack devs**, including from countries like Algeria.
  
  ---
  
  ## 🏆 Top Picks for Full-Stack Developers
  
  ### 1. **Toptal** – [toptal.com](https://www.toptal.com)
  - 🔍 Highly selective (you’ll need to pass tests)
  - 💼 Enterprise clients + top startups
  - 💰 Very high-paying contracts
  - 📍 Global open to devs from anywhere
  
  ---
  
  ### 2. **Turing** – [turing.com](https://www.turing.com)
  - 🤖 AI matches your profile with U.S. companies
  - 🧪 Technical skill assessment required
  - 🔥 Full-time, long-term remote roles
  - ✅ Laravel + Vue/React stacks are in demand
  
  ---
  
  ### 3. **Arc** – [arc.dev](https://arc.dev)
  - 🔎 Focused on remote developers only
  - 👌 Offers freelance and full-time positions
  - 🌍 International applicants welcome
  - 🧠 Curated roles for mid/senior devs
  
  ---
  
  ## 💻 Dev-Friendly Job Boards
  
  ### 4. **We Work Remotely** – [weworkremotely.com](https://weworkremotely.com)
  - 📄 Simple, effective remote job listings
  - 📦 Dedicated full-stack section
  - ✅ No sign-up required
  - 🗺 Most roles are open globally
  
  ---
  
  ### 5. **Remote OK** – [remoteok.com](https://remoteok.com)
  - 🔍 Tags like “Laravel”, “Vue”, “Full-stack”
  - 🛠 Startups, tech companies, and SaaS
  - 💬 No login required
  - 🌍 International-friendly by default
  
  ---
  
  ### 6. **Remotive** – [remotive.io](https://remotive.io)
  - 🧭 Easy filters by job type, stack, and location
  - 💼 Good quality control on listings
  - 🌎 Most companies support async and global teams
  
  ---
  
  ## 🌍 Freelance Marketplaces (Free to Join)
  
  ### 7. **Upwork** – [upwork.com](https://upwork.com)
  - 💼 Massive client base
  - 📈 Laravel/Vue/React full-stack gigs in abundance
  - ⚠️ Competitive early on, but scalable
  - ✅ Open to developers from anywhere
  
  ---
  
  ### 8. **Lemon.io** – [lemon.io](https://lemon.io)
  - 🧠 You’ll need to pass vetting tests
  - 🤑 Matches with EU/US-based clients
  - 📦 Laravel + React/Vue = strong demand
  
  ---
  
  ### 9. **Freelancer.com** – [freelancer.com](https://freelancer.com)
  - 🎯 Tons of Laravel/React/Vue full-stack projects
  - 📉 Lower budgets common, but good exposure
  - ✅ Global access and easy sign-up
  
  ---
  
  ## 🎯 Bonus Options
  
  ### 10. **Jobspresso** – [jobspresso.co](https://jobspresso.co)
  - 🔍 Fully remote, dev-heavy listings
  - 🌍 Offers roles in dev, design, product
  - ✅ Works well for full-stack roles
  
  ### 11. **Working Nomads** – [workingnomads.co](https://www.workingnomads.co)
  - 📧 Job alerts by category (dev, full-stack, etc.)
  - 📊 Aggregates quality listings across the web
  - ✅ Global-friendly filters
  
  ---
  
  ## Conclusion
  
  If you're a **full-stack developer** with Laravel, Vue, React, or similar in your stack, you don't need to limit your job search to local markets or low-paying freelance sites. These platforms connect you with **real remote jobs** from reputable companies, without charging you to apply.
  
  > 🚀 Tip: Focus on 2–3 platforms, polish your profile, and apply consistently. Remote work rewards persistence.
  
  ---
  
  ## What’s Next?
  
  - Want a guide on writing a killer Upwork/Lemon.io profile?
  - Need help building a portfolio or CV for Arc/Toptal?
  
  Let me know I’ve got you covered.
    `,
    },
    {
        id: 5,
        lang: 'en',
        title: 'Laravel Packages You Must Know as a Developer',
        summary: 'Level up your Laravel development by using the best community-supported packages for performance, security, and productivity.',
        date: '2025-07-13',
        tags: ['laravel', 'php', 'backend', 'tools', 'packages'],
        slug: 'laravel-packages-you-must-know',
        author: authorMostefaBoudjema,
        coverImage: cover5,
        readingTime: '6 min read',
        published: true,
        category: 'Backend',
        updatedAt: '2025-07-13',
        metaDescription: 'Discover the top Laravel packages that every backend developer should know. Boost performance, security, and productivity in your projects.',
        excerpt: 'A practical list of essential Laravel packages that solve real problems from debugging and security to file uploads and APIs.',
        content: `
  ## Introduction
  
  Laravel is great out of the box but the ecosystem around it is even better. With thousands of open-source packages, you can boost productivity, reduce boilerplate, and solve complex tasks in minutes.
  
  Here are the **Laravel packages you must know** whether you're building a startup MVP, managing a SaaS app, or freelancing.
  
  ---
  
  ## 🧰 Top Laravel Packages Every Dev Should Know
  
  ### 1. **Spatie Laravel Permission**
  - 🔒 Role and permission management
  - 📦 Easy integration with users and guards
  - 🧠 Clear API for assigning roles and checking permissions
  
  \`\`\`bash
  composer require spatie/laravel-permission
  \`\`\`
  
  ---
  
  ### 2. **Laravel Debugbar**
  - 🛠 Adds a debug toolbar to your app
  - 🔍 View queries, request data, route info, and more
  - ✅ Great for local development
  
  \`\`\`bash
  composer require barryvdh/laravel-debugbar --dev
  \`\`\`
  
  ---
  
  ### 3. **Laravel IDE Helper**
  - 💡 Improves code completion in editors like VSCode or PHPStorm
  - 📚 Generates helpful docblocks for models, facades, routes
  - 👌 Works great for large projects
  
  \`\`\`bash
  composer require barryvdh/laravel-ide-helper --dev
  \`\`\`
  
  ---
  
  ### 4. **Laravel Excel**
  - 📊 Import/export Excel/CSV with ease
  - ✅ Simple syntax to read/write data
  - 🔄 Good for reporting, data migration
  
  \`\`\`bash
  composer require maatwebsite/excel
  \`\`\`
  
  ---
  
  ### 5. **Laravel Backup (Spatie)**
  - 💾 Automatically backup your database/files
  - 🌍 Supports multiple storage locations (local, S3, Dropbox)
  - 📬 Notifies on failures via Slack, mail, etc.
  
  \`\`\`bash
  composer require spatie/laravel-backup
  \`\`\`
  
  ---
  
  ### 6. **Laravel Media Library (Spatie)**
  - 📁 Manage file uploads like a pro
  - 🖼 Easily associate images/files with Eloquent models
  - 🔄 Automatic conversions (thumbnails, PDFs, etc.)
  
  \`\`\`bash
  composer require spatie/laravel-medialibrary
  \`\`\`
  
  ---
  
  ### 7. **Laravel Socialite**
  - 🔐 OAuth authentication with Facebook, Google, GitHub, etc.
  - 🧱 Perfect for apps with social login
  - ⚡ Speeds up user onboarding
  
  \`\`\`bash
  composer require laravel/socialite
  \`\`\`
  
  ---
  
  ### 8. **Laravel Sanctum**
  - 🔑 API token authentication for SPAs and mobile apps
  - 🧼 Simple and clean compared to Passport
  - ✅ Ideal for Laravel+Vue or Laravel+React apps
  
  \`\`\`bash
  composer require laravel/sanctum
  \`\`\`
  
  ---
  
  ### 9. **Laravel Telescope**
  - 🔭 Debug assistant for Laravel apps
  - 🧠 Logs exceptions, requests, database queries, jobs, etc.
  - 🛠 Built and maintained by Laravel team
  
  \`\`\`bash
  composer require laravel/telescope --dev
  \`\`\`
  
  ---
  
  ### 10. **Laravel Horizon**
  - 🌀 Beautiful dashboard for managing queues
  - ✅ Built-in analytics, retry/fail handling
  - 📦 Works with Redis queues
  
  \`\`\`bash
  composer require laravel/horizon
  \`\`\`
  
  ---
  
  ## Conclusion
  
  These packages are must-haves in any serious Laravel dev's toolbox. They save you hours, prevent bugs, and add advanced capabilities with little effort.
  
  > 🛠 Tip: Don’t install every package blindly. Add them when needed, and always test for conflicts or performance hits.
  
  ---
  
  ## What’s Next?
  
  - Want a curated Laravel starter template with the best packages pre-installed?
  - Need tips on writing your own Laravel packages?
  
  Let me know happy to help.
    `,
    },
    {
        id: 6,
        lang: 'en',
        title: 'Best MVC Frameworks Developers Should Know in 2025',
        summary: 'Explore the top MVC frameworks used by developers in 2025 whether you’re building web apps, APIs, or full-stack projects.',
        date: '2025-07-15',
        tags: ['mvc', 'frameworks', 'laravel', 'backend', 'architecture'],
        slug: 'best-mvc-frameworks-2025',
        author: authorMostefaBoudjema,
        coverImage: cover6,
        readingTime: '6 min read',
        published: true,
        category: 'Architecture',
        updatedAt: '2025-07-15',
        metaDescription: 'Discover the best MVC frameworks in 2025 including Laravel, Django, Rails, and more. A practical guide for modern web developers.',
        excerpt: 'A curated list of top MVC frameworks developers should learn in 2025 from Laravel and Django to Rails and Spring Boot.',
        content: `
  ## Introduction
  
  The MVC (Model-View-Controller) pattern is still one of the most widely used architectural patterns in modern web development. It helps separate concerns, organize logic, and scale applications more efficiently.
  
  Whether you’re a backend developer, full-stack engineer, or just getting started, here’s a breakdown of the best MVC frameworks you should consider using in 2025.
  
  ---
  
  ## 🏆 Top MVC Frameworks in 2025
  
  ### 1. **Laravel (PHP)**
  - 🌍 One of the most popular MVC frameworks worldwide
  - 🧰 Built-in tools like routing, authentication, queues, and more
  - 💎 Elegant syntax, active community, massive ecosystem
  
  \`\`\`bash
  composer create-project laravel/laravel my-app
  \`\`\`
  
  > ✅ Ideal for full-stack apps, REST APIs, or admin panels.
  
  ---
  
  ### 2. **Ruby on Rails (Ruby)**
  - 🚅 Convention over configuration
  - 🧠 Built-in generators, scaffolding, and testing support
  - ✅ Great for startups and fast MVPs
  
  \`\`\`bash
  rails new my-app
  \`\`\`
  
  > 🔥 Still relevant in 2025 thanks to its simplicity and productivity.
  
  ---
  
  ### 3. **Django (Python)**
  - 🐍 Secure, batteries-included framework
  - 📦 Comes with ORM, admin panel, and user auth out of the box
  - 📈 Great for data-heavy apps, dashboards, and backend APIs
  
  \`\`\`bash
  django-admin startproject myapp
  \`\`\`
  
  > 📊 Often used in analytics tools, fintech, and ed-tech platforms.
  
  ---
  
  ### 4. **Spring (Java)**
  - ☕ Powerful framework for building robust, scalable enterprise apps
  - 🔒 Strong focus on security, testing, and dependency injection
  - 📦 Spring Boot simplifies configuration and microservice architecture
  
  > 💼 Commonly used in banking, insurance, and enterprise platforms.
  
  ---
  
  ### 5. **ASP.NET Core MVC (C#)**
  - 🖥 Microsoft’s modern web framework
  - ⚙️ Fast, secure, and scalable
  - ☁️ Great integration with Azure and other MS tools
  
  \`\`\`bash
  dotnet new mvc -n MyApp
  \`\`\`
  
  > 🧱 Solid choice for corporate apps, CRMs, and internal systems.
  
  ---
  
  ## ⚙️ Bonus Picks
  
  ### 6. **AdonisJS (Node.js)**
  - 🔄 Inspired by Laravel brings MVC structure to Node
  - ✅ TypeScript-first, CLI support, built-in ORM
  - 🔧 Suitable for API-driven apps and SPAs
  
  ---
  
  ### 7. **Symfony (PHP)**
  - 🧱 Component-based PHP framework
  - 🧠 Used under the hood by Laravel
  - 📦 Perfect for large, modular apps or legacy migrations
  
  ---
  
  ## Conclusion
  
  If you're building a modern web app and want structure, scalability, and community support, MVC frameworks are still the way to go.
  
  Each of these frameworks fits a different use case, but all of them follow the same core principle: separate concerns and keep your codebase clean.
  
  > 💡 My top pick? Laravel for its simplicity, power, and growing ecosystem.
  
  ---
  
  ## What’s Next?
  
  - Want a Laravel vs Django vs Rails breakdown?
  - Need help choosing the right framework for your next project?
  
  Check out more guides on my blog:  
  🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  
  Happy building! 🚀
    `,
    },
    {
        id: 6,
        lang: 'ar',
        title: 'أفضل أطر MVC لي لازمك تعرفهم كمطور في 2025',
        summary: 'تعرف على أقوى أطر MVC المستخدمة من طرف المطورين في 2025 سواء كنت تبني تطبيقات ويب، APIs، ولا مشاريع Full Stack.',
        date: '2025-07-15',
        tags: [
            'mvc',
            'إطارات العمل',
            'laravel',
            'backend',
            'الهندسة المعمارية',
        ],
        slug: 'افضل-mvc-frameworks-2025',
        author: authorMostefaBoudjemaAR,
        coverImage: cover6,
        readingTime: '6 دقايق قراية',
        published: true,
        category: 'الهندسة',
        updatedAt: '2025-07-15',
        metaDescription: 'اكتشف أفضل أطر عمل MVC في 2025 مثل Laravel وDjango وRails وغيرها. دليل عملي للمطورين العصريين.',
        excerpt: 'قائمة منتقاة لأهم أطر MVC لي يستحق كل مطور يتعلمها في 2025 من Laravel وDjango إلى Rails وSpring Boot.',
        content: `
## المقدمة

نمط MVC (Model-View-Controller) مازال من أكثر الأنماط استخدامًا في تطوير الويب الحديث. ينظم الكود، يفصل المهام، ويسهل عليك توسعة التطبيق بدون ما تدوّخ.

سواء كنت مطور Backend، ولا Full Stack، ولا حتى مزال في بداية الطريق، هذي قائمة بأهم أطر MVC لي تستحق تجربها في 2025.

---

## 🏆 أفضل أطر MVC في 2025

### 1. **Laravel (PHP)**
- 🌍 من أكثر الأطر شهرة في العالم
- 🧰 فيه كلش: الراوتينغ، التوثيق، الكيوز، والمزيد
- 💎 كود أنيق، مجتمع نشيط، ونظام ضخم من الحزم

\`\`\`bash
composer create-project laravel/laravel my-app
\`\`\`

> ✅ مثالي لتطبيقات كاملة، REST APIs، أو لوحات الإدارة.

---

### 2. **Ruby on Rails (روبي)**
- 🚅 يعتمد على مبدأ "الاتفاق بدل التهيئة"
- 🧠 فيه أدوات توليد تلقائي، scaffold، ودعم اختبارات جاهز
- ✅ مثالي للشركات الناشئة ولي حابة MVP سريع

\`\`\`bash
rails new my-app
\`\`\`

> 🔥 مازال في 2025 فريمورك خفيف وفعّال.

---

### 3. **Django (بايثون)**
- 🐍 آمن ويجي مع كلشي "بطاريات مشحونة"
- 📦 ORM، لوحة إدارة، توثيق المستخدم كلشي جاهز
- 📈 رائع للتطبيقات الثقيلة، الداشبورد، والـ APIs

\`\`\`bash
django-admin startproject myapp
\`\`\`

> 📊 يستعملوه كثير في التحليلات، التعليم الإلكتروني، والـ fintech.

---

### 4. **Spring (جافا)**
- ☕ إطار قوي لبناء تطبيقات مؤسساتية قابلة للتوسعة
- 🔒 فيه تركيز كبير على الأمان، التستينغ، والـ Dependency Injection
- 📦 Spring Boot يسهل التهيئة ويخدم مع الميكروسيرفيس

> 💼 كثير الاستعمال في البنوك، التأمينات، وأنظمة المؤسسات.

---

### 5. **ASP.NET Core MVC (C#)**
- 🖥 فريمورك الويب العصري من Microsoft
- ⚙️ سريع، آمن، ويقبل التوسعة
- ☁️ يندمج بسهولة مع Azure وأدوات مايكروسوفت

\`\`\`bash
dotnet new mvc -n MyApp
\`\`\`

> 🧱 ممتاز لتطبيقات الشركات، الأنظمة الداخلية، وCRMs.

---

## ⚙️ إضافات تستحق التجربة

### 6. **AdonisJS (Node.js)**
- 🔄 مستوحى من Laravel جاب روح MVC للـ Node
- ✅ TypeScript أولاً، واجهة CLI، ORM مدمج
- 🔧 يخدم مليح في APIs وتطبيقات الـ SPA

---

### 7. **Symfony (PHP)**
- 🧱 إطار PHP مبني من مكونات قابلة لإعادة الاستخدام
- 🧠 Laravel مبني عليه جزئياً
- 📦 قوي في المشاريع الكبيرة أو التحديث من كود قديم

---

## الخلاصة

لو راك تخدم على تطبيق ويب حديث وتحب التنظيم، التوسعة، والدعم المجتمعي أطر MVC تبقى الحل الأمثل.

كل واحد من هذو عندو حالة استخدام خاصة، بصح القاعدة وحدة: نظم الكود، وخليه نظيف وسهل الصيانة.

> 💡 ترشيحي الأول؟ Laravel لأنه بسيط، قوي، والمجتمع ديالو كبير ويتطور يوم بعد يوم.

---


شوف باقي المقالات في المدونة تاعي:  
🔗 [https://mostefa-boudjema.vercel.app/ar/blog](https://mostefa-boudjema.vercel.app/ar/blog)

بالتوفيق في مشروعك! 🚀
`,
    },
    {
        id: 7,
        lang: 'en',
        title: "Vue.js: A Beginner's Guide to Getting Started",
        summary: 'Learn how to set up and start building with Vue.js, the popular JavaScript framework for creating interactive user interfaces.',
        date: '2025-06-17',
        tags: [
            'vuejs',
            'javascript',
            'frontend',
            'framework',
            'getting started',
        ],
        slug: 'vuejs-beginner-guide',
        author: authorMostefaBoudjema,
        coverImage: cover7,
        readingTime: '5 min read',
        published: true,
        category: 'Frontend',
        updatedAt: '2025-06-17',
        metaDescription: 'Learn how to get started with Vue.js in this beginner’s guide, including setup and creating your first app.',
        excerpt: 'A beginner’s guide to Vue.js, helping you get started with this powerful JavaScript framework.',
        content: `
  ## Introduction
  
  Vue.js is a progressive JavaScript framework used for building interactive web interfaces. Whether you're starting from scratch or integrating it into an existing project, Vue.js offers flexibility and simplicity.
  
  In this guide, you'll learn the basics of setting up Vue.js and building your first app.
  
  ---
  
  ## 🛠 Step 1: Installing Vue.js
  
  To get started, install Vue via npm or use Vue CLI for an easier setup.
  
  \`\`\`bash
  npm install vue
  \`\`\`
  
  For a full project setup, install Vue CLI:
  
  \`\`\`bash
  npm install -g @vue/cli
  \`\`\`
  
  Then, create a new project:
  
  \`\`\`bash
  vue create my-vue-app
  \`\`\`
  
  ---
  
  ## 💡 Step 2: Setting Up Your First Component
  
  Create a simple component:
  
  \`\`\`javascript
  <template>
    <div>
      <h1>Hello, Vue!</h1>
    </div>
  </template>
  
  <script>
  export default {
    name: 'App'
  }
  </script>
  \`\`\`
  
  ---
  
  ## 🔄 Step 3: Vue Router and State Management
  
  You can also set up Vue Router and Vuex for routing and state management.
  
  Install Vue Router:
  
  \`\`\`bash
  npm install vue-router
  \`\`\`
  
  Then, configure routes in your project.
  
  ---
  
  ## Conclusion
  
  Vue.js is perfect for building simple to complex applications. By breaking your app into components, managing state, and using Vue Router, you’ll have a solid foundation to work with.
  
  ---
  
  ## What’s Next?
  
  - Need more advanced Vue techniques, like using Vue 3's Composition API?
  - Interested in integrating Vue with Laravel or React?
  
  Check out more guides on my blog:  
  🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
    `,
    },
    {
        id: 8,
        lang: 'en',
        title: 'Advanced Vue.js Features You Should Know',
        summary: 'Explore advanced features in Vue.js that can help you scale your apps, from Vue Router to Vuex and dynamic components.',
        date: '2025-07-19',
        tags: ['vuejs', 'advanced', 'frontend', 'javascript', 'router', 'vuex'],
        slug: 'advanced-vuejs-features',
        author: authorMostefaBoudjema,
        coverImage: cover8,
        readingTime: '6 min read',
        published: true,
        category: 'Frontend',
        updatedAt: '2025-07-19',
        metaDescription: 'Explore advanced Vue.js features like Vue Router, Vuex, and dynamic components in this post.',
        excerpt: 'Take your Vue.js skills to the next level with advanced techniques for routing, state management, and dynamic components.',
        content: `
## Introduction

Once you’re comfortable with Vue.js basics, it’s time to explore some advanced features that can take your app to the next level. These features make Vue.js a powerful tool for complex, large-scale applications.

---

## 🔑 Advanced Feature 1: Vue Router

Vue Router allows you to manage app navigation. It’s essential for building single-page apps (SPAs).

To start, you need to set up your routes in a dedicated file:

\`\`\`javascript
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
\`\`\`

---

## 🧠 Advanced Feature 2: Vuex for State Management

Managing state across components in large applications can be tricky. Vuex provides a centralized store that helps you manage the state of your app.

\`\`\`javascript
import { createStore } from 'vuex'

const store = createStore({
  state () {
    return {
      count: 0
    }
  },
  mutations: {
    increment (state) {
      state.count++
    }
  }
})
\`\`\`

---

## 🎨 Advanced Feature 3: Dynamic Components

Dynamic components let you switch components dynamically based on your application’s state.

Use the '<component>' tag to dynamically load a component:

\`\`\`html
<component :is="currentComponent"></component>
\`\`\`

---

## Conclusion

By mastering Vue Router, Vuex, and dynamic components, you’ll be ready to tackle more complex projects and build large-scale, scalable apps.

---

## What’s Next?

- Want to learn how to integrate Vue with Laravel or React?
- Interested in building a Vue.js app with real-time features?

Check out more guides on my blog:  
🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 9,
        lang: 'en',
        title: 'React for Beginners: A Quick Start Guide',
        summary: 'Learn how to get started with React and build your first interactive web app.',
        date: '2025-05-21',
        tags: ['react', 'javascript', 'frontend', 'getting started'],
        slug: 'react-for-beginners',
        author: authorMostefaBoudjema,
        coverImage: cover9,
        readingTime: '5 min read',
        published: true,
        category: 'Frontend',
        updatedAt: '2025-05-21',
        metaDescription: 'A beginner’s guide to getting started with React, including components and state management.',
        excerpt: 'Learn how to build your first interactive web app with React in this quick start guide.',
        content: `
## Introduction

React is one of the most popular JavaScript libraries for building user interfaces. In this guide, we’ll show you how to get started with React by building your first app.

---

## Step 1: Setting Up React

To get started, you can create a new React app with **Create React App**.

\`\`\`bash
npx create-react-app my-react-app
\`\`\`

---

## Step 2: Understanding Components

React is all about **components**. Here’s a simple component:

\`\`\`jsx
import React from 'react';

function App() {
  return <h1>Hello, React!</h1>;
}

export default App;
\`\`\`

---

## Step 3: Using State in React

React allows you to manage state in your components. Here's how you can use the useState hook:

\`\`\`jsx
import React, { useState } from 'react';
const [count, setCount] = useState(0);

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;
\`\`\`

---

## Conclusion

With React, building interactive UIs becomes much easier. Once you’ve built a basic app, you can dive deeper into React's ecosystem like React Router and Redux.

---

## What’s Next?

- Want to explore React hooks and context API?
- Interested in using React with Laravel?

Check out more on my blog:  
🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 10,
        lang: 'en',
        title: 'Advanced React: Optimizing Performance and Advanced Patterns',
        summary: 'Dive deeper into React with performance optimization techniques, hooks, and advanced patterns.',
        date: '2025-07-23',
        tags: ['react', 'performance', 'javascript', 'advanced', 'react hooks'],
        slug: 'advanced-react-performance-patterns',
        author: authorMostefaBoudjema,
        coverImage: cover10,
        readingTime: '6 min read',
        published: true,
        category: 'Frontend',
        updatedAt: '2025-07-23',
        metaDescription: 'Learn advanced React patterns and performance optimization techniques in this detailed guide.',
        excerpt: 'Take your React skills to the next level with these performance optimizations and advanced patterns.',
        content: `
## Introduction

React is fast, but as your app grows, you’ll need to pay attention to performance and best practices. In this post, we’ll cover advanced techniques and patterns to optimize your React app.

---

## 1. Performance Optimization with React.memo

React.memo is a higher-order component that helps you optimize rendering performance by preventing unnecessary re-renders.

\`\`\`jsx
const MyComponent = React.memo(function MyComponent(props) {
  return <div>{props.name}</div>;
});
\`\`\`

---

## 2. Lazy Loading Components with React.lazy

To improve initial load time, use React.lazy to dynamically import components only when needed:

\`\`\`jsx
const LazyComponent = React.lazy(() => import('./LazyComponent'));
\`\`\`

---

## 3. Using Context API for Global State

React's Context API is great for sharing state across multiple components. Here’s a basic setup:

\`\`\`jsx
const MyContext = React.createContext();

function App() {
  const [value, setValue] = useState('Hello, Context!');
  return (
    <MyContext.Provider value={value}>
      <Child />
    </MyContext.Provider>
  );
}
\`\`\`

---

## Conclusion

By using tools like 'React.memo','React.lazy', and the Context API, you can make your React apps more performant and scalable.

---

## What’s Next?

- Want more advanced React patterns and performance tuning tips?
- Need help integrating React with Laravel?

Visit my blog for in-depth React tutorials:  
🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 11,
        lang: 'en',
        title: '7 Algorithm Patterns Every Developer Should Master for Interviews',
        summary: 'Learn the most common algorithmic patterns that appear in coding interviews. Mastering these will help you solve 80% of LeetCode-style problems.',
        date: '2025-07-25',
        tags: [
            'algorithms',
            'interview prep',
            'leetcode',
            'coding',
            'developer job',
            'javascript',
        ],
        slug: 'algorithm-patterns-dev-interview',
        author: authorMostefaBoudjema,
        coverImage: cover11,
        readingTime: '6 min read',
        published: true,
        category: 'Career',
        updatedAt: '2025-07-25',
        metaDescription: 'Master the 7 algorithm patterns most commonly used in developer interviews with examples and practical tips.',
        excerpt: 'Stop solving random LeetCode questions. Focus on these 7 algorithm patterns that show up in most dev interviews.',
        content: `
## Introduction

Tech interviews are tough but not random. Most algorithm problems fall under a handful of **core patterns**. If you can recognize these, you can solve almost anything on LeetCode, HackerRank, or Codeforces.

Here are the **7 most popular algorithm problem patterns** that show up across frontend, backend, and full-stack developer interviews.

---

## 🧩 1. Sliding Window

Used for subarray or substring problems typically involving sums, lengths, or frequencies.

📌 Common question: *Find the longest substring without repeating characters*

**When to use:** Fixed-size or dynamic size window problems involving arrays or strings.

---

## 🔁 2. Two Pointers

Involves iterating from both ends of a structure (like arrays or strings) and moving inward or outward.

📌 Common question: *Container with most water*

**When to use:** Sorted arrays, palindromes, merging, reversing in-place.

---

## 🧠 3. Fast and Slow Pointers

A variation of two pointers used to detect cycles or middle elements.

📌 Common question: *Linked List Cycle*

**When to use:** Linked lists, circular arrays, Floyd’s cycle detection.

---

## 🔁 4. Depth-First Search (DFS)

Recursively explores all paths often used in trees and graphs.

📌 Common question: *Number of Islands*

**When to use:** Tree traversal, graph connectivity, backtracking.

---

## 🌊 5. Breadth-First Search (BFS)

Explores level-by-level useful for shortest path and spreading processes.

📌 Common question: *Minimum depth of binary tree*

**When to use:** Shortest paths, social networks, grid problems.

---

## 📊 6. Hash Map + Set

Optimizes brute-force solutions by using fast lookup structures.

📌 Common question: *Two Sum*, *Group Anagrams*

**When to use:** Lookups, duplicates, frequency counts.

---

## 📐 7. Binary Search

Cuts search space in half not just for numbers, also for optimization problems.

📌 Common question: *Find minimum in rotated sorted array*

**When to use:** Sorted arrays, partitioning, search-based optimization.

---

## Conclusion

Don’t memorize 500 LeetCode problems. **Master these 7 patterns** and you’ll start to see the structure behind almost every interview question.

> 🎯 Tip: Try solving 3–5 problems for each pattern to lock in the concepts.

---

## What’s Next?

- Want a curated list of sliding window problems in JavaScript?
- Need mock interview prep focused on Laravel/JS full-stack roles?

Check out the blog for focused guides and coding patterns:  
🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 12,
        lang: 'en',
        title: 'Laravel: Advanced Tips and Techniques for Power Users',
        summary: 'Take your Laravel skills to the next level with these advanced tips and techniques.',
        date: '2025-04-27',
        tags: ['laravel', 'php', 'backend', 'advanced', 'tips'],
        slug: 'laravel-advanced-tips',
        author: authorMostefaBoudjema,
        coverImage: cover12,
        readingTime: '6 min read',
        published: true,
        category: 'Backend',
        updatedAt: '2025-04-27',
        metaDescription: 'Advanced Laravel tips and techniques for experienced developers, covering Artisan commands, broadcasting, and policies.',
        excerpt: 'Take your Laravel skills to the next level with these advanced tips and techniques for power users.',
        content: `
## Introduction

Laravel offers a lot out of the box, but as you become more comfortable with it, you’ll want to explore some of its advanced features and techniques. This post will dive deeper into Laravel’s power features and help you optimize your workflow.

---

## 1. Custom Artisan Commands

Laravel’s Artisan CLI is a powerful tool for developers. You can create your own custom Artisan commands to automate repetitive tasks.

To create a custom command:

\`\`\`bash
php artisan make:command CustomCommand
\`\`\`

Then, define the command’s functionality in the 'handle()' method.

---

## 2. Event Broadcasting with Laravel Echo

Laravel Echo makes it easy to broadcast events and update your front-end in real time. This is perfect for applications with live notifications, chats, or real-time dashboards.

\`\`\`bash
composer require pusher/pusher-php-server
\`\`\`

Configure the broadcaster in 'config/broadcasting.php' and emit events to the front end using Laravel Echo.

---

## 3. Using Policies for Authorization

Instead of using gates, you can create **policies** to organize your authorization logic for specific models. Create a policy for your model:

\`\`\`bash
php artisan make:policy PostPolicy
\`\`\`

Then, register the policy in 'AuthServiceProvider'.

---

## Conclusion

With these advanced tips, you'll be able to create more efficient and scalable Laravel applications, from automating tasks to handling real-time events.

---

## What’s Next?

- Want to dive deeper into Laravel queues and background jobs?
- Need help optimizing your app’s performance?

Visit my blog for more advanced Laravel tutorials:  
🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 13,
        lang: 'en',
        title: 'Top Web Development Interview Questions (And How to Answer Them Right)',
        summary: 'Get ready for your next frontend, backend, or full-stack interview with this list of real web dev questions and the best ways to answer them.',
        date: '2025-07-29',
        tags: [
            'web development',
            'interview',
            'frontend',
            'backend',
            'career',
            'javascript',
            'laravel',
        ],
        slug: 'common-web-dev-interview-questions',
        author: authorMostefaBoudjema,
        coverImage: cover13,
        readingTime: '6 min read',
        published: true,
        category: 'Career',
        updatedAt: '2025-07-29',
        metaDescription: 'Be ready for your next web dev interview with these real questions and smart, no-fluff answers.',
        excerpt: 'Get the top web dev interview questions and how to answer them clearly. Frontend, backend, and full-stack covered.',
        content: `
## Introduction

Web development interviews don’t just test your skills they test your communication, reasoning, and confidence.

Here’s a list of **real web developer interview questions** (for frontend, backend, and full-stack roles) and **the best way to approach each one** without sounding robotic or rehearsed.

---

## 🧠 1. “What’s the difference between '==' and '===' in JavaScript?”

**What they want:** Understanding of type coercion and strict comparison.

**Good answer:**  
\`\`\`
== checks for value equality, allowing type conversion. === checks for both value and type, no conversion. Always prefer === to avoid unexpected bugs.
\`\`\`

---

## 🔄 2. “Explain how the MVC architecture works.”

**What they want:** Practical knowledge of frameworks like Laravel or Rails.

**Good answer:**  
\`\`\`
MVC separates concerns: Models handle data, Views handle UI, Controllers handle requests and glue everything together. It makes apps easier to maintain and scale.
\`\`\`

---

## ⚡ 3. “What happens when you enter a URL in the browser?”

**What they want:** Understanding of HTTP, DNS, rendering.

**Good answer:**  
\`\`\`
The browser looks up the domain via DNS, makes an HTTP request, receives HTML/CSS/JS, and starts parsing. It builds the DOM, runs scripts, and renders the page.
\`\`\`

---

## 🔐 4. “How do you prevent SQL injection in a backend app?”

**What they want:** Secure coding practices.

**Good answer:**  
\`\`\`
Use parameterized queries or ORM methods that handle escaping. Never trust user input directly. Laravel’s Eloquent and query builder handle this automatically.
\`\`\`

---

## 🚀 5. “How would you optimize a slow web page?”

**What they want:** Real-world performance techniques.

**Good answer:**  
\`\`\`
Start with auditing tools like Lighthouse. Minimize CSS/JS, lazy-load images, use caching and a CDN. Avoid render-blocking assets and optimize backend queries.
\`\`\`

---

## 📦 6. “What’s the difference between REST and GraphQL?”

**What they want:** API design understanding.

**Good answer:**  
\`\`\`
REST uses multiple endpoints, each returning fixed data. GraphQL has one endpoint, and clients request exactly what they need it’s more flexible for modern apps.
\`\`\`

---

## 📚 7. “Tell me about a project you’re proud of.”

**What they want:** Real experience, not textbook talk.

**Good answer:**  
\`\`\`
On my last Laravel + Vue project, I built a booking system for clinics. I integrated Stripe, Twilio SMS, and WhatsApp API end-to-end. It’s now used by 5+ clinics daily.
\`\`\`

---

## Conclusion

Don’t memorize answers. Understand the **why** behind each question, and always give answers based on **what you’ve done**, not what you’ve read.

> 🎯 Tip: Use the STAR method (Situation, Task, Action, Result) when explaining your experience.

---

## What’s Next?

- Want mock answers tailored to your Laravel/Vue full-stack experience?
- Need help preparing for a real job opportunity?

Visit my blog for more real-world prep tips and example answers:  
🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 14,
        lang: 'en',
        title: 'Eager vs Lazy Loading in Laravel (Clear, Practical Guide)',
        summary: 'Avoid N+1 query issues and speed up your Laravel app. Learn the difference between eager and lazy loading, with simple examples.',
        date: '2025-07-31',
        tags: [
            'laravel',
            'php',
            'eloquent',
            'performance',
            'backend',
            'web development',
        ],
        slug: 'eager-vs-lazy-loading-laravel',
        author: authorMostefaBoudjema,
        coverImage: cover14,
        readingTime: '5 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2025-07-31',
        metaDescription: 'Learn the difference between eager and lazy loading in Laravel, how to avoid N+1 problems, and when to use each technique for better app performance.',
        excerpt: 'Speed up your Laravel app by mastering the difference between eager and lazy loading. Avoid N+1 queries with clear examples.',
        content: `
  ## Introduction
  
  Loading relationships in Laravel can either make your app fly or crawl.
  
  This guide breaks down **eager vs lazy loading in Laravel**, how they impact performance, and **when to use each** with real examples.
  
  ---
  
  ## 🐢 What Is Lazy Loading?
  
  **What it means:** Laravel loads related data **only when you access it** not before.
  
  **Example:**
  \`\`\`php
  $posts = Post::all(); // no relations yet
  
  foreach ($posts as $post) {
      echo $post->user->name; // triggers a separate query per post
  }
  \`\`\`
  
  🔴 **Problem:** This causes the **N+1 query issue** one query for all posts, then one extra for each post’s user.
  
  ---
  
  ## ⚡ What Is Eager Loading?
  
  **What it means:** You tell Laravel up front to load relationships **in the same query**.
  
  **Example:**
  \`\`\`php
  $posts = Post::with('user')->get();
  
  foreach ($posts as $post) {
      echo $post->user->name; // already loaded
  }
  \`\`\`
  
  ✅ **Advantage:** Cuts the number of queries down to 2 (posts + users). Much faster for lists.
  
  ---
  
  ## 🔄 When Should You Use Each?
  
  ### Use **lazy loading** when:
  - You only need the relation in rare cases
  - You’re loading just one model, not a list
  
  ### Use **eager loading** when:
  - You’re looping over many models with related data
  - You care about performance and want to avoid N+1
  
  ---
  
  ## 🎯 Bonus: Eager Load Multiple or Nested Relations
  
  **Multiple relations:**
  \`\`\`php
  $posts = Post::with(['user', 'comments'])->get();
  \`\`\`
  
  **Nested relations:**
  \`\`\`php
  $posts = Post::with('comments.user')->get();
  \`\`\`
  
  ---
  
  ## 🧪 Pro Tip: Debug with Laravel Debugbar or Telescope
  
  They’ll show you exactly **how many queries are being run**, and if you’re accidentally lazy-loading inside a loop.
  
  ---
  
  ## Conclusion
  
  Lazy loading is simple, but dangerous in loops. Eager loading is your best friend for performance if you use it smartly.
  
  > 💡 Tip: Always check your query count when dealing with Eloquent relationships.
  
  ---
  
  ## What’s Next?
  
  - Want real project examples where eager loading saved performance?
  - Need help optimizing a slow Laravel app?
  
  Check out more Laravel deep-dives on my blog:  
  🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 15,
        lang: 'en',
        title: 'Laravel Pulse vs Telescope: Best Monitoring Tool for Production',
        summary: 'Confused between Laravel Pulse and Telescope? This post compares both tools and helps you decide which one fits your app’s needs.',
        date: '2025-08-01',
        tags: [
            'laravel',
            'monitoring',
            'pulse',
            'telescope',
            'debugging',
            'performance',
            'backend',
        ],
        slug: 'laravel-pulse-vs-telescope',
        author: authorMostefaBoudjema,
        coverImage: cover15,
        readingTime: '6 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2025-08-01',
        metaDescription: 'Laravel Pulse vs Telescope which one is better for production? Learn the key differences, use cases, and when to use each.',
        excerpt: 'Compare Laravel Pulse and Telescope. See which one is better for monitoring your Laravel app in development vs production.',
        content: `
  ## Introduction
  
  When your Laravel app hits production, you need solid monitoring. 
  
  Two first-party tools stand out: **Laravel Pulse** and **Laravel Telescope**. But they’re not the same and using the wrong one in production could backfire.
  
  Let’s break down what each tool does best, and when to use them.
  
  ---
  
  ## 🔍 What is Laravel Telescope?
  
  **Telescope is a powerful debugging assistant** for Laravel apps.
  
  It tracks:
  - Requests
  - Exceptions
  - Queries
  - Jobs
  - Events
  - Cache
  - Mail
  - Notifications
  - Auth
  
  **Good for:** Development environments, QA, local debugging
  
  **Example use case:**
  \`\`\`php
  Route::get('/telescope', function () {
      // Monitor incoming requests, exceptions, DB queries
  });
  \`\`\`
  
  🔴 **Downside:** Telescope stores *a lot* of data. Not ideal for production unless it’s a private/internal app.
  
  ---
  
  ## 📊 What is Laravel Pulse?
  
  **Pulse is a lightweight production-ready monitoring tool**, built for performance insights.
  
  It tracks:
  - HTTP traffic
  - Queries
  - Queue jobs
  - Exceptions
  - Logs
  - Cache usage
  - App load & memory
  
  **Good for:** Monitoring real-time performance and health in production.
  
  **Example use case:**
  \`\`\`bash
  php artisan pulse:install
  # View metrics via /pulse dashboard
  \`\`\`
  
  ✅ **Designed to be fast, low-overhead, and safe for production use.**
  
  ---
  
  ## ⚔️ Telescope vs Pulse: Key Differences
  
  | Feature            | Telescope               | Pulse                    |
  |--------------------|--------------------------|---------------------------|
  | Purpose            | Debugging during dev     | Monitoring in production  |
  | Performance impact | Heavy                    | Lightweight               |
  | Data stored        | Detailed per-request logs| Aggregated metrics        |
  | UI                 | Rich debugger UI         | Clean real-time dashboard |
  | Use in production  | Not recommended          | Yes, designed for it      |
  
  ---
  
  ## 🤔 Which One Should You Use?
  
  | Environment | Use        |
  |-------------|------------|
  | Local dev   | Telescope  |
  | Staging     | Telescope  |
  | Production  | Pulse      |
  | Debugging   | Telescope  |
  | Live monitoring | Pulse  |
  
  ---
  
  ## 🧪 Can You Use Both?
  
  Yes use **Telescope for debugging during dev**, and **Pulse for performance in production**.
  
  Just don’t keep Telescope running in production unless you lock it behind auth and limit data collection.
  
  ---
  
  ## Conclusion
  
  Both tools serve different purposes.
  
  > 🧠 Use **Telescope** when you're building and debugging.  
  > 🚀 Use **Pulse** when you're live and need insight without slowing down your app.
  
  ---
  
  ## What’s Next?
  
  - Want help setting up Pulse in your production server?
  - Need to debug performance issues in a live Laravel app?
  
  Check out my Laravel guides and real-world tips on the blog:  
  🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 16,
        lang: 'en',
        title: 'How to Find People That Need a New Website or a Redesign',
        summary: 'Struggling to find web dev clients? Here’s a straight-to-the-point guide to help you identify and reach people who need a new website or a redesign.',
        date: '2027-08-02',
        tags: [
            'web development',
            'freelance',
            'marketing',
            'portfolio',
            'clients',
        ],
        slug: 'find-website-clients',
        author: authorMostefaBoudjema,
        coverImage: cover16,
        readingTime: '6 min read',
        published: true,
        category: 'Freelance',
        updatedAt: '2027-08-02',
        metaDescription: 'Learn practical strategies to find people or businesses that need a new website or a redesign. Perfect for freelance web developers looking to get more clients.',
        excerpt: 'If you’re a web developer looking for more clients, here’s how to find businesses that desperately need a website redesign and how to pitch them.',
        content: `
  ## 🔎 How to Find People Who Need a New Website or Redesign
  
  Not enough clients? You're probably chasing the wrong ones.  
  Truth is, there are tons of people who need a new website or a redesign they just don't know it yet.
  
  Here's how to find them, pitch them, and land the job.
  
  ---
  
  \`\`\`
  🏪 1 - Local Businesses with Bad or Outdated Websites
  
  What to look for:
  - Websites that look like they're from 2008
  - Not mobile-friendly
  - Slow to load
  - No HTTPS
  
  How to approach:
  Walk into the shop, call, or email.
  
  Example:
  “Hi, I noticed your website isn’t mobile-friendly. I build modern, mobile-first websites that help businesses get more clients. Want a quick audit?”
  \`\`\`
  
  ---
  
  \`\`\`
  💬 2 - Facebook Groups = Free Leads
  
  Join groups like:
  - Small Business Owners
  - Startups
  - Entrepreneurs in [Your City]
  
  How to offer value:
  “Free 2-minute website audit drop your link below and I’ll tell you what’s working and what’s not.”
  
  This builds trust fast. Then pitch the redesign.
  \`\`\`
  
  ---
  
  \`\`\`
  💼 3 - Freelance Platforms (But Smarter)
  
  Use platforms like:
  - Upwork
  - Fiverr
  - Freelancer
  
  Search for:
  - “Website redesign”
  - “Modern landing page”
  - “Mobile-friendly website”
  
  Even if you're not active on those sites, you'll spot real pain points businesses are dealing with.
  \`\`\`
  
  ---
  
  \`\`\`
  🧑‍💼 4 - LinkedIn Cold Outreach
  
  Target industries:
  - Real estate agents
  - Dentists
  - Coaches
  - Local shop owners
  
  Message idea:
  “Hey [Name], I help businesses like yours modernize their websites to increase leads and trust. Want a free homepage review?”
  \`\`\`
  
  ---
  
  \`\`\`
  📧 5 - Cold Email Works (If You’re Not Spamming)
  
  Find leads with:
  - Google Maps
  - Yelp
  - Yellow Pages
  - Local directories
  
  Use Hunter.io or Apollo.io to grab emails.
  
  Simple email script:
  Subject: Quick Tip About Your Website
  
  Hi [Name],
  I noticed your website isn’t mobile-friendly or secure (no HTTPS). I specialize in redesigning websites that load fast and look modern. Want a quick free audit?
  
  Attach a before/after sample. That’s all.
  \`\`\`
  
  ---
  
  \`\`\`
  📝 6 - Google Hack: “Not Secure” Websites
  
  Search this in Google:
  site:.com "not secure" "contact us"
  
  These are businesses that haven’t added HTTPS and if they missed that, their whole site is probably outdated.
  
  Great redesign targets.
  \`\`\`
  
  ---
  
  \`\`\`
  📲 7 - DM Small Brands on Instagram
  
  Perfect for:
  - Artists
  - Coaches
  - Creators
  - Small shops
  
  Message idea:
  “Love your brand. Just checked your website a few tweaks could really boost your conversions. Want a quick look?”
  
  Keep it short, specific, and helpful.
  \`\`\`
  
  ---
  
  \`\`\`
  🎯 8 - Run Targeted Facebook/Instagram Ads
  
  Ad idea:
  “Still using a 2012-style website? I build modern, fast, mobile-first websites for small businesses.”
  
  Target audience:
  - Your city
  - Business interests
  - Age 30–50 (business owners)
  
  Even $20 can get you solid leads.
  \`\`\`
  
  ---
  
  \`\`\`
  🙋 9 - Referrals: Ask Every Single Client
  
  After delivering a website:
  “If you know someone else who needs a site refresh, let me know I’ll give them a discount and you’ll get a referral bonus.”
  
  Don’t wait. Just ask.
  \`\`\`
  
  ---
  
  \`\`\`
  🌟 Final Tip
  
  You don’t need 100 leads just 3–5 good ones who see the value in your work.  
  Focus on showing clear, simple value. Fix problems, don’t sell pixels.
    
  Check out more no-fluff freelance guides on the blog:
  https://mostefa-boudjema.vercel.app/blog
  \`\`\`
  `,
    },
    {
        id: 16,
        lang: 'ar',
        title: 'كيف تلقى ناس يحتاجو موقع جديد ولا إعادة تصميم',
        summary: 'تعبان باش تلقى كليان في الويب ديف؟ هاك دليل مباشر باش تعرف وتوصل للناس اللي يحتاجو موقع جديد ولا إعادة تصميم.',
        date: '2027-08-02',
        tags: ['تطوير مواقع', 'فريلانس', 'ماركيتينغ', 'بورتفوليو', 'كليان'],
        slug: 'find-website-clients-ar',
        author: authorMostefaBoudjema,
        coverImage: cover16,
        readingTime: '6 دقايق قراءة',
        published: true,
        category: 'فريلانس',
        updatedAt: '2027-08-02',
        metaDescription: 'استراتيجيات عملية باش تلقى ناس ولا شركات تحتاج موقع جديد ولا إعادة تصميم. مثالية للمطورين الفريلانس اللي حابين يجيبو كليان أكثر.',
        excerpt: 'إذا كنت مطور مواقع وتحب تجيب كليان جدد، هاك كيف تلقى شركات ولا محلات تحتاج ضروري إعادة تصميم وكيف تعرض عليهم الخدمة.',
        content: `
  ## 🔎 كيف تلقى ناس يحتاجو موقع جديد ولا إعادة تصميم
  
  ما عندكش كليان كفاية؟ يمكن راك تلاحق في الناس الغالطين.  
  بصح كاين بزاف ناس يحتاجو موقع جديد ولا إعادة تصميم غير هما ما يعرفوش بلي يحتاجوه.
  
  هاك كيفاش تلقاهم، تكلمهم، وتخدم معاهم.
  
  ---
  
  \`\`\`
  🏪 1 - محلات محلية بمواقع قديمة ولا تعبانة
  
  واش تراقب:
  - مواقع شكلها قديم (2008 وما قبل)
  - ما تخدمش في الهاتف
  - ثقيلة بزاف
  - ما فيهاش HTTPS
  
  كيف تواصل:
  تدخل للمحل، تتصل، ولا تبعت إيميل.
  
  مثال:
  “سلام، لاحظت بلي موقعكم ما يخدمش مليح في الهاتف. أنا نبني مواقع عصرية ومتجاوبة تساعد المحلات تجيب كليان أكثر. تحب ندير لك مراجعة سريعة؟”
  \`\`\`
  
  ---
  
  \`\`\`
  💬 2 - مجموعات فيسبوك = فرص مجانية
  
  شارك في مجموعات كيما:
  - أصحاب المشاريع الصغيرة
  - ستارت أب
  - رجال أعمال في [مدينتك]
  
  كيف تزيد الثقة:
  “مراجعة موقعك في دقيقتين مجاناً خلي الرابط تاعك وأنا نقولك واش يخدم وواش ما يخدمش.”
  
  تبني الثقة بسرعة. ومن بعد تعرض عليهم إعادة التصميم.
  \`\`\`
  
  ---
  
  \`\`\`
  💼 3 - منصات الفريلانس (بذكاء)
  
  استعمل مواقع كيما:
  - Upwork
  - Fiverr
  - Freelancer
  
  دور على:
  - “إعادة تصميم موقع”
  - “صفحة هبوط عصرية”
  - “موقع متجاوب للهاتف”
  
  حتى لو ما تخدمش عليهم بزاف، تقدر تعرف المشاكل الحقيقية اللي يعانيو منها الكليان.
  \`\`\`
  
  ---
  
  \`\`\`
  🧑‍💼 4 - رسائل LinkedIn مباشرة
  
  استهدف قطاعات كيما:
  - وكالات العقار
  - أطباء الأسنان
  - الكوتشز
  - أصحاب المحلات
  
  مثال رسالة:
  “سلام [الاسم]، أنا نساعد مشاريع كيما تاعك باش نطور المواقع لزيادة الكليان والثقة. تحب مراجعة مجانية لواجهة موقعك؟”
  \`\`\`
  
  ---
  
  \`\`\`
  📧 5 - الإيميل البارد يخدم (إذا ما كانش سبام)
  
  تلقى الكليان من:
  - Google Maps
  - Yelp
  - الصفحات الصفراء
  - أدلّة محلية
  
  استعمل Hunter.io ولا Apollo.io باش تجيب الإيميلات.
  
  مثال بسيط:
  الموضوع: نصيحة سريعة على موقعك
  
  سلام [الاسم]،
  لاحظت بلي موقعك ما يخدمش مليح في الهاتف ولا ما فيهش أمان (HTTPS). أنا متخصص في إعادة تصميم المواقع باش تولي سريعة وعصرية. تحب مراجعة مجانية سريعة؟
  
  زيد صورة قبل/بعد. وخلاص.
  \`\`\`
  
  ---
  
  \`\`\`
  📝 6 - حيلة Google: مواقع “غير آمنة”
  
  دير في جوجل:
  site:.com "غير آمن" "اتصل بنا"
  
  هاد الناس ما ركّبوش HTTPS وإذا فوتو هذي، غالباً الموقع كامل قديم.
  
  فرص ممتازة لإعادة التصميم.
  \`\`\`
  
  ---
  
  \`\`\`
  📲 7 - راسل البراندات الصغيرة في إنستغرام
  
  مثالي لـ:
  - فنانين
  - كوتشز
  - صانعين محتوى
  - محلات صغيرة
  
  مثال:
  “عجبني البراند تاعك. شفت الموقع كاين تعديلات بسيطة تقدّر تزيدلك المبيعات. تحب نشوفه معاك؟”
  
  خلي الرسالة قصيرة، واضحة، ومفيدة.
  \`\`\`
  
  ---
  
  \`\`\`
  🎯 8 - إعلانات مستهدفة في فيسبوك/إنستغرام
  
  فكرة إعلان:
  “ما زال تستعمل موقع قديم من 2012؟ أنا نبني مواقع عصرية، سريعة، ومتجاوبة للهاتف للمحلات الصغيرة.”
  
  استهدف:
  - مدينتك
  - اهتمامات الأعمال
  - عمر 30–50 (أصحاب المشاريع)
  
  حتى بـ 20 دولار تقدر تجيب كليان مليحين.
  \`\`\`
  
  ---
  
  \`\`\`
  🙋 9 - الإحالات: اسأل أي كليان تخدم معاه
  
  بعد ما تسلم الموقع:
  “إذا تعرف واحد يحتاج موقع جديد، قول له عليا نعطيه تخفيض وانت تاخذ مكافأة إحالة.”
  
  ما تستناش. اسأل دايماً.
  \`\`\`
  
  ---
  
  \`\`\`
  🌟 نصيحة أخيرة
  
  ما تحتاجش 100 كليان غير 3–5 مليحين اللي يشوفو القيمة في خدمتك.  
  ركّز على إظهار القيمة بوضوح. حل المشاكل، ما تبيعش بيكسلات.
    
  شوف المزيد من النصائح العملية على المدونة:
  https://mostefa-boudjema.vercel.app/ar/blog
  \`\`\`
  `,
    },
    {
        id: 17,
        lang: 'en',
        title: 'Laravel Filament: Powerful Admin Panels Made Easy',
        summary: 'Need a modern admin panel fast? Laravel Filament gives you beautiful dashboards, resource management, and more with zero boilerplate. Here’s how to get started and when to use it.',
        date: '2025-08-05',
        tags: ['laravel', 'filament', 'php', 'admin panel', 'dashboard'],
        slug: 'laravel-filament-guide',
        author: authorMostefaBoudjema,
        coverImage: cover17,
        readingTime: '10 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2025-08-05',
        metaDescription: 'A complete beginner-to-advanced guide on Laravel Filament. Learn how to install, integrate with existing projects, and use it to build powerful admin panels fast.',
        excerpt: 'Laravel Filament makes building admin dashboards ridiculously fast. In this guide, you’ll learn how to install it, use it with your current Laravel project, and the best use cases where it shines.',
        content: `
  ## 🚀 What is Laravel Filament?
  
  Filament is a **beautiful, fast, and highly extensible admin panel** for Laravel. It's built with TALL stack (Tailwind, Alpine.js, Laravel, Livewire), and it saves you hours building dashboards from scratch.
  
  Great for:
  - Admin panels
  - Internal dashboards
  - CMS-style management
  - CRUD for Eloquent models
  
  ---
  
  \`\`\`
  🧰 Installing Filament in a New Laravel Project
  
  1. Make sure you're on Laravel 10+.
  2. Install Filament via Composer:
  
  \`\`\`bash
  composer require filament/filament
  \`\`\`
  
  3. Publish the assets and config:
  
  \`\`\`bash
  php artisan filament:install
  \`\`\`
  
  4. Create a user:
  
  \`\`\`bash
  php artisan make:filament-user
  \`\`\`
  
  Done. Visit '/admin' and log in.
  
  
  ---
  
  🔁 Integrating Filament into an Existing Project
  
  Already have a Laravel app? No problem.
  
  Steps:
  - Run the install command: \`php artisan filament:install\`
  - Make sure your User model uses \`HasFilamentDefaultProfilePhoto\` and implements \`FilamentUser\` interface (optional)
  - Register resources using \`php artisan make:filament-resource ModelName\`
  
  Example:
  
  \`\`\`bash
  php artisan make:filament-resource Post
  \`\`\`
  
  You’ll get:
  - A resource class
  - Create/edit/delete forms
  - List table with search, filters, actions all ready out of the box.
  
  
  ---
  
  📦 Best Use Cases for Filament
  
  🔹 CRUD for Eloquent models  
  🔹 Internal admin for clients  
  🔹 User management  
  🔹 Lightweight CMS features  
  🔹 Multi-tenant dashboards (yes, it supports that too)
  
  Avoid using it for:
  ❌ Public-facing pages  
  ❌ Complex frontend interactivity (use Vue/React there)
  
  
  ---
  
  🛠️ Customizing Filament Resources
  
  Each resource can be fully customized.
  
  - Change table columns
  - Add filters/sorting
  - Customize forms with relationships, toggles, uploads, repeaters
  
  Example: Add image upload to the Post form:
  
  \`\`\`php
  Forms\Components\FileUpload::make('thumbnail')->image()
  \`\`\`
  
  Need advanced logic? Use Livewire hooks inside the resource.
  
  
  ---
  
  🎨 Styling Filament (Yes, It’s Tailwind)
  
  Since it’s built on Tailwind, you can easily extend and customize styles.
  
  - Add your own Tailwind config
  - Override default views
  - Add custom components using Livewire + Blade
  
  Need dark mode, RTL, or theme switchers? Already built-in or supported via plugins.
  
  
  ---
  
  🔌 Useful Filament Plugins
  
  The Filament ecosystem is growing fast.
  
  Popular ones:
  - filament-spatie-laravel-permission: Easy role management
  - filament-log: View Laravel logs inside admin
  - filament-notifications: Push alerts to admins
  - filament-breezy: Laravel Breeze + Filament auth combo
  
  You can build your own plugins too.
  
  
  ---
  
  🌍 Filament in a Multi-Tenant App?
  
  Yes, it supports multi-tenancy.
  
  Use packages like:
  - \`stancl/tenancy\`
  - \`spatie/multitenancy\`
  
  Each tenant can have their own admin panel, or share one with scoped data. Depends on how you configure Filament’s global resources and auth.
  
  You can use:
  \`\`\`php
  Filament::getTenant()
  \`\`\`
  to get tenant context inside your resources.
  
  
  ---
  
  🧪 Filament vs Laravel Nova vs Voyager
  
  | Feature         | Filament     | Nova        | Voyager      |
  |----------------|--------------|-------------|--------------|
  | Open Source    | ✅ Free       | ❌ Paid      | ✅ Free       |
  | Modern UI      | ✅ Tailwind   | ✅ Tailwind  | ❌ Bootstrap  |
  | Extensible     | ✅ Plugins    | ✅ Fields    | ❌ Limited    |
  | Community      | 🔥 Growing    | 💤 Slower    | 🤷‍♂️ Aging     |
  
  For most Laravel devs in 2025 **Filament is the best choice**.
  
  
  ---
  
  🧩 Final Tips
  
  ✅ Use Filament if:
  - You need CRUD fast  
  - You don’t want to build admin UI from scratch  
  - You want something customizable and clean  
  
  ❌ Skip it if:
  - Your app is 100% headless
  - You want a full CMS (try Statamic)
  
  Want a full working demo with roles, auth, plugins?
  
  📎 Download the Filament Starter Kit on my GitHub (coming soon)
  
  💬 Need help integrating Filament into a client project?
  Let’s chat: https://mostefa-boudjema.vercel.app
  
    `,
    },
    {
        id: 18,
        lang: 'en',
        title: 'Laravel Nova: Setup, Integration & Best Use Cases',
        summary: 'Laravel Nova is a sleek admin panel for Laravel. Learn how to set it up, use it effectively, and decide when it’s the right tool for your project.',
        date: '2025-08-03',
        tags: ['laravel', 'nova', 'admin panel', 'dashboard', 'backend'],
        slug: 'laravel-nova-guide',
        author: authorMostefaBoudjema,
        coverImage: cover18,
        readingTime: '10 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2025-08-03',
        metaDescription: 'Everything you need to know about Laravel Nova: what it is, how to install it, integrate it into existing projects, and when you should use it.',
        excerpt: 'Laravel Nova is a powerful admin panel that saves dev time. In this guide, learn how to install Nova, use it, and know when it’s the right tool for your Laravel project.',
        content: `
  ## ⚙️ What Is Laravel Nova?
  
  Laravel Nova is an official Laravel admin panel package.  
  It gives you a beautiful UI to manage your Eloquent models without writing your own dashboard from scratch.
  
  Think of it like:
  - A Laravel-flavored CMS
  - A back-office tool for managing users, posts, orders, etc.
  - A data admin layer for your clients or internal team
  
  ---
  
  \`\`\`
  📦 How to Install Laravel Nova
  
  Nova is **not free**. It’s a paid product from Laravel (https://nova.laravel.com).
  
  Once purchased, you’ll get access to a private Nova repository.
  
  Steps:
  1. Add your Nova repo credentials to your 'auth.json' or 'composer config':
     \`\`\`bash
     composer config repositories.nova composer https://nova.laravel.com
     composer config --global --auth http-basic.nova.laravel.com your-email your-license-key
     \`\`\`
  
  2. Require Nova:
     \`\`\`bash
     composer require laravel/nova
     \`\`\`
  
  3. Publish assets and migrate:
     \`\`\`bash
     php artisan nova:install
     php artisan migrate
     \`\`\`
  
  4. Create your first Nova resource:
     \`\`\`bash
     php artisan nova:resource User
     \`\`\`
  
  That’s it. You’ll now see '/nova' in your browser.
  
  \`\`\`
  
  ---
  
  \`\`\`
  🔁 How to Add Nova to an Existing Project
  
  Nova works great in both new and old Laravel apps.
  
  If your project already has Eloquent models, just generate the resources:
  
  Example:
  \`\`\`bash
  php artisan nova:resource Product
  php artisan nova:resource Order
  \`\`\`
  
  This creates files like \`app/Nova/Product.php\`, where you can define fields, filters, cards, and actions.
  
  You can customize:
  - Fields: Text, Boolean, File, Image, etc.
  - Relationships: BelongsTo, HasMany, MorphMany, etc.
  - Metrics: Like number of new users this week
  - Actions: Like “Approve Order” or “Mark as Shipped”
    
  ---
  
  🎯 When Should You Use Laravel Nova?
  
  Nova shines when:
  - You want a quick admin dashboard for CRUD
  - You’re building internal tools or client portals
  - You don’t want to maintain your own admin UI
  - You’re already deep into Laravel and want a native experience
  
  Avoid Nova if:
  - You need heavy customization in the UI/UX
  - You want a free/open source alternative (look into Filament or Voyager)
  
  
  ---
  
  🔐 Securing Nova Access
  
  Out of the box, Nova is restricted to users who pass the \`Gate::allows('viewNova')\` check.
  
  To control access:
  1. Open \`app/Providers/NovaServiceProvider.php\`
  2. Modify the gate logic:
     \`\`\`php
     Gate::define('viewNova', function ($user) {
         return $user->is_admin;
     });
     \`\`\`
  
  Now only admin users can access '/nova'.
  
  
  ---
  
  🧩 Nova Custom Fields & Tools
  
  Nova lets you extend it via:
  - Custom fields (e.g., Color Picker, Markdown Editor)
  - Custom cards (e.g., Metrics)
  - Custom tools (e.g., whole Vue components)
  
  Install community packages or build your own:
  \`\`\`bash
  php artisan nova:field StatusToggle
  php artisan nova:tool CustomAnalytics
  \`\`\`
  
  It uses Vue under the hood, so frontend extensions are flexible.
  
  
  ---
  
  🗂 Example Use Cases
  
  Here’s where Nova works best:
  - CRM panels
  - Inventory dashboards
  - Blog/article admin
  - User management (for SaaS)
  - Order processing panel
  
  For client work, it’s a good way to hand over admin tools fast without building a custom backend.
  
  
  ---
  
  📌 Pros vs Cons
  
  ✅ Pros:
  - Built by Laravel team
  - Native Laravel experience
  - Beautiful UI
  - Great for CRUD + metrics
  
  ❌ Cons:
  - Paid (starts at $99)
  - UI is less customizable than Filament
  - Not ideal for frontend-heavy admin panels
  
 
  🚀 Final Tip
  
  Nova isn’t just for big enterprise dashboards. It’s great for small internal tools too.
  
  Start with a few resources, build actions, metrics, and filters and you’ve got a full admin suite in days, not weeks.
  
  Need a Filament vs Nova comparison?  
  Want help building custom Nova tools?
  
  Check out more practical Laravel tips on the blog:  
  https://mostefa-boudjema.vercel.app/blog
 
  `,
    },
    {
        id: 19,
        lang: 'en',
        title: 'Laravel Multi-Tenancy: How to Get Started and When to Use It',
        summary: 'Building a SaaS app? Laravel multi-tenancy might be what you need. Learn the core concepts, how to set it up, and when it actually makes sense to use.',
        date: '2025-08-04',
        tags: ['laravel', 'multi-tenancy', 'saas', 'architecture', 'database'],
        slug: 'laravel-multi-tenancy-guide',
        author: authorMostefaBoudjema,
        coverImage: cover19,
        readingTime: '10 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2025-08-04',
        metaDescription: 'Learn how to set up multi-tenancy in Laravel using practical packages and clean architecture. Understand the different tenancy types and when you should (or shouldn’t) use them.',
        excerpt: 'Thinking about building a SaaS or client-facing app with isolated data? Laravel multi-tenancy is what you’re looking for. This guide walks you through setup, strategy, and best use cases.',
        content: `
  ## 🏢 What Is Multi-Tenancy?
  
  Multi-tenancy means a single app serves **multiple clients (tenants)** with isolated data.
  
  Example:
  - A SaaS CRM where each company has its own users, leads, and data.
  - A real estate system where each agency has separate listings.
  
  ---
  
  \`\`\`
  🧠 Multi-Tenancy Types in Laravel
  
  There are 3 main strategies:
  
  1. **Single Database – Shared Schema**  
     All tenants use the same DB and tables, identified by a \`tenant_id\` field.
  
  2. **Single Database – Separate Schemas**  
     One DB, but each tenant has their own schema (PostgreSQL only).
  
  3. **Multiple Databases**  
     Each tenant has their own database. Best for strong isolation and scaling.
  
  Pick based on:
  - # of tenants
  - Data isolation/security needs
  - App complexity
  
  \`\`\`
  
  ---
  
  \`\`\`
  🔧 Getting Started with Laravel Tenancy
  
  Use [stancl/tenancy](https://tenancyforlaravel.com) it’s the most popular and well-documented package for Laravel multi-tenancy.
  
  Installation:
  
  \`\`\`bash
  composer require stancl/tenancy
  php artisan tenancy:install
  php artisan migrate
  \`\`\`
  
  This package supports:
  - Multiple DBs per tenant
  - Central and tenant-specific routes
  - Tenant-aware queues, events, jobs, and storage
  
  \`\`\`
  
  ---
  
  \`\`\`
  📁 Folder Structure Tips
  
  Your app will have:
  - **Central app**: authentication, tenant creation, billing, etc.
  - **Tenant app**: the actual business logic (dashboard, resources, etc.)
  
  Stancl keeps the structure simple:
  - \`routes/tenant.php\` – for tenant-specific routes
  - \`routes/web.php\` – for central app
  - Tenants auto-resolve based on domain or subdomain
  
  \`\`\`
  
  ---
  
  \`\`\`
  🌐 Route Handling (Central vs Tenant)
  
  Stancl automatically detects the tenant using domains or subdomains.
  
  Example:
  - \`yourapp.com\` → Central
  - \`client1.yourapp.com\` → Tenant 1
  - \`client2.yourapp.com\` → Tenant 2
  
  Tenant routes go inside:
  \`\`\`php
  // routes/tenant.php
  Route::middleware(['web', 'tenant'])->group(function () {
      Route::get('/dashboard', function () {
          return 'Tenant dashboard';
      });
  });
  \`\`\`
  
  \`\`\`
  
  ---
  
  \`\`\`
  🗃 Database Per Tenant (Best Isolation)
  
  This is the default and safest setup.
  
  Every tenant gets its own DB, which is created automatically:
  
  \`\`\`php
  Tenant::create([
    'id' => 'client1',
    'domain' => 'client1.yourapp.com',
  ]);
  \`\`\`
  
  You define what migrations run for tenants:
  \`\`\`bash
  php artisan tenants:migrate
  \`\`\`
  
  You can even seed data per tenant.
  
  \`\`\`
  
  ---
  
  \`\`\`
  ⚙️ Useful Stancl Commands
  
  - \`php artisan tenants:create\`
  - \`php artisan tenants:list\`
  - \`php artisan tenants:migrate\`
  - \`php artisan tenants:seed\`
  
  You can also dispatch jobs or queue events tenant-by-tenant.
  
  \`\`\`
  
  ---
  
  \`\`\`
  📦 When Should You Use Multi-Tenancy?
  
  Use multi-tenancy if:
  - You’re building a **SaaS**
  - You need data separation between clients
  - You want clients to have their own subdomain
  - You need to scale easily by moving tenants across DB servers
  
  Don’t use multi-tenancy if:
  - You’re building a simple one-client app
  - Your app only has different user roles (admin/user) that’s **not** tenancy
  
  \`\`\`
  
  ---
  
  \`\`\`
  ⚠️ Challenges to Keep in Mind
  
  - Backups: each tenant DB needs its own backup routine
  - Migrations: test carefully before running tenant-wide
  - Caching: isolate tenant cache to avoid data leaks
  - Debugging: more moving parts = more complexity
  
  \`\`\`
  
  ---
  
  \`\`\`
  🌟 Final Tip
  
  Start simple one DB per tenant is usually enough.  
  Use [stancl/tenancy](https://github.com/stancl/tenancy) for Laravel, and only introduce custom logic if you really need it.
  
  Need a starter template for Laravel SaaS with tenancy?  
  Want tips on user billing + tenant creation?
  
  Check out more Laravel SaaS tips on the blog:  
  https://mostefa-boudjema.vercel.app/blog
  \`\`\`
  `,
    },
    {
        id: 20,
        lang: 'en',
        title: 'What Is the Advantage of DTO (Over Model Instances)?',
        summary: 'DTOs can make your Laravel app cleaner, more testable, and easier to scale. Here’s when and why to use Data Transfer Objects instead of Eloquent models directly.',
        date: '2025-08-06',
        tags: [
            'laravel',
            'dto',
            'architecture',
            'clean code',
            'best practices',
        ],
        slug: 'laravel-dto-vs-model',
        author: authorMostefaBoudjema,
        coverImage: cover20,
        readingTime: '7 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2025-08-06',
        metaDescription: 'Learn what DTOs are in Laravel, why they matter, and how they improve maintainability, testability, and decoupling over using raw model instances.',
        excerpt: 'Stop passing around Eloquent models like candy. Use DTOs to make your Laravel app more predictable, testable, and future-proof. Here’s the what, why, and how.',
        content: `
  ## 📦 What Is a DTO?
  
  DTO = **Data Transfer Object**  
  It's a simple object that holds **only data**, no logic or database access.
  
  Think of it as a plain container for structured data.
  
  Example:
  - Instead of passing an Eloquent model to a service/controller, you pass a DTO.
  - Instead of injecting request input directly into business logic, you wrap it in a DTO.
  
  ---
  
  \`\`\`
  🧠 Why Not Just Use Models Everywhere?
  
  Because models come with baggage:
  - Database logic
  - Relationships
  - Mutators
  - Lazy-loaded data
  
  Using them **everywhere** tightly couples your logic to the database.
  
  DTOs give you:
  - Clean boundaries
  - Predictable, fixed shape
  - No side effects or DB calls
  
  \`\`\`
  
  ---
  
  \`\`\`
  ✅ DTO vs Model: Quick Comparison
  
  | Feature        | DTO              | Model           |
  |----------------|------------------|-----------------|
  | Holds data     | ✅ Yes           | ✅ Yes         |
  | Has logic      | ❌ No            | ✅ Yes         |
  | Lazy loading   | ❌ No            | ✅ Yes         |
  | Tied to DB     | ❌ No            | ✅ Yes         |
  | Good for APIs  | ✅ Yes           | 🚫 Risky       |
  
  \`\`\`
  
  ---
  
  \`\`\`
  🧱 Where to Use DTOs in Laravel
  
  DTOs are great for:
  - Service layer inputs/outputs
  - Form requests → services
  - API responses
  - Jobs and Events
  - External APIs (normalizing structure)
  
  Example use case:
  Instead of passing the full \`User\` model:
  \`\`\`php
  $user = new UserData(
    name: 'John',
    email: 'john@example.com',
    role: 'admin'
  );
  \`\`\`
  
  Now your service or controller isn’t tied to the database anymore.
  
  
  ---
  
  📐 How to Build a Simple DTO in Laravel
  
  You can use plain PHP classes or Laravel Data tools (like Spatie or Laravel Data).
  
  Example using native PHP 8+:
  \`\`\`php
  class UserData
  {
    public function __construct(
      public string \$name,
      public string \$email,
      public string \$role,
    ) {}
  }
  \`\`\`
  
  Or make it immutable:
  \`\`\`php
  final readonly class UserData
  {
    public function __construct(
      public string \$name,
      public string \$email,
      public string \$role,
    ) {}
  }
  \`\`\`
  
  
  ---
  
  🔁 How to Convert Request to DTO
  
  Instead of this:
  \`\`\`php
  MyService::handle(\$request->all());
  \`\`\`
  
  Use:
  \`\`\`php
  $userData = new UserData(
    name: \$request->input('name'),
    email: \$request->input('email'),
    role: \$request->input('role'),
  );
  
  MyService::handle(\$userData);
  \`\`\`
  
  Cleaner. Explicit. Easier to test.
  
  
  ---
  
  📤 DTOs for API Responses
  
  You can also return DTOs instead of models in JSON APIs.
  
  Wrap your data:
  \`\`\`php
  return response()->json(new UserData(...));
  \`\`\`
  
  Or transform them into arrays using custom logic:
  \`\`\`php
  public function toArray(): array
  {
    return [
      'name' => \$this->name,
      'email' => \$this->email,
    ];
  }
  \`\`\`
  
  This protects your app from leaking model internals (timestamps, relationships, etc.).
  
  
  ---
  
  📦 DTO Tools for Laravel
  
  If you want better control, type safety, and transformations:
  
  - **spatie/data-transfer-object**  
  - **spatie/laravel-data** (most flexible)
  - **laravel-datafy** (lightweight)
  
  These help you validate, cast, and serialize DTOs easily.
  
  ---
  
  🌟 Final Tip
  
  Using DTOs feels like “extra work” at first. But long-term, it pays off.
  
  ✅ Better architecture  
  ✅ Loosely coupled logic  
  ✅ Easier testing  
  ✅ No accidental DB queries
  
  Still passing models around? Time to clean it up.
  
  Want real-world DTO examples for services, jobs, or APIs?  
  Check out more Laravel best practices on the blog:  
  https://mostefa-boudjema.vercel.app/blog

  `,
    },
    {
        id: 21,
        lang: 'en',
        title: 'Firebase vs Supabase: Which One Should You Use?',
        summary: 'Both Firebase and Supabase offer backend-as-a-service tools but they take very different approaches. Here’s a no-fluff comparison to help you choose.',
        date: '2025-08-07',
        tags: ['firebase', 'supabase', 'backend', 'baas', 'databases'],
        slug: 'firebase-vs-supabase',
        author: authorMostefaBoudjema,
        coverImage: cover21,
        readingTime: '9 min read',
        published: true,
        category: 'Backend',
        updatedAt: '2025-08-07',
        metaDescription: 'A practical comparison of Firebase and Supabase for developers. Learn the key differences, when to choose one over the other, and which stacks they work best with.',
        excerpt: 'Firebase vs Supabase which one fits your project better? We break down auth, databases, pricing, real-time features, and more. No fluff, just the facts.',
        content: `
  ## ⚔️ Firebase vs Supabase: The Showdown
  
  Both **Firebase** and **Supabase** are "backend-as-a-service" (BaaS) platforms. They help you build full-stack apps without writing your own backend from scratch.
  
  But they’re very different under the hood.
  
  ---
  
  \`\`\`
  🔥 Firebase Overview
  
  - Built by Google
  - Uses Firestore (NoSQL)
  - Real-time database
  - Auth, hosting, cloud functions, ML, analytics
  - Great for mobile apps
  
  \`\`\`
  
  ---
  
  \`\`\`
  🧊 Supabase Overview
  
  - Open-source Firebase alternative
  - Uses PostgreSQL (SQL)
  - Real-time via Postgres replication
  - Auth, storage, edge functions, admin UI
  - Great for web apps with relational data
  
  \`\`\`
  
  ---
  
  \`\`\`
  🗃️ Database Comparison
  
  Firebase:
  - Firestore (NoSQL)
  - Document-based
  - Scales easily
  - Not great for joins or relational data
  
  Supabase:
  - PostgreSQL (SQL)
  - Full relational support
  - Joins, triggers, views, constraints everything SQL
  - Use raw SQL or client libraries
  
  💡 Pick Supabase if your data is relational (users, posts, comments...).
  
  \`\`\`
  
  ---
  
  \`\`\`
  🔐 Auth & Security
  
  Firebase:
  - Battle-tested Google auth system
  - Supports Google, Facebook, Apple, etc.
  - Rules-based access control (can get complex)
  
  Supabase:
  - Auth powered by GoTrue (like Netlify)
  - Also supports OAuth providers
  - Uses RLS (Row Level Security) SQL-driven, powerful but requires SQL know-how
  
  💡 Firebase is easier for beginners. Supabase is more flexible for devs who know SQL.
  
  \`\`\`
  
  ---
  
  \`\`\`
  📡 Real-time Support
  
  Firebase:
  - Real-time is native (built-in to Firestore)
  - Push updates instantly to clients
  
  Supabase:
  - Real-time via Postgres' replication + websockets
  - Works well but slightly heavier setup
  - Great for collaborative apps
  
  💡 Both are solid. Firebase wins on speed, Supabase wins on structure.
  
  \`\`\`
  
  ---
  
  \`\`\`
  🧮 Functions (Serverless Logic)
  
  Firebase:
  - Cloud Functions
  - Deploy JS/TS to run backend logic
  
  Supabase:
  - Edge Functions (based on Deno)
  - Deploy logic close to the user
  - Lightweight, modern
  
  💡 Firebase is more mature, Supabase is faster and simpler for quick tasks.
  
  \`\`\`
  
  ---
  
  \`\`\`
  💰 Pricing
  
  Firebase:
  - Free tier is generous
  - Pay-as-you-go pricing
  - Firestore reads/writes can get expensive at scale
  
  Supabase:
  - Free tier includes Postgres, auth, and storage
  - Predictable pricing tiers
  - Full database access no hidden costs on reads/writes
  
  💡 Firebase can surprise you with read/write costs. Supabase is more transparent.
  
  \`\`\`
  
  ---
  
  \`\`\`
  🔌 Ecosystem & Tooling
  
  Firebase:
  - Massive ecosystem
  - Well integrated with Android, Flutter, and web
  - Proprietary tech
  
  Supabase:
  - Growing fast (fully open-source)
  - Self-hosting possible
  - More control, but smaller ecosystem (for now)
  
  💡 Firebase is safer for enterprise apps, Supabase is developer-friendly and flexible.
  
  \`\`\`
  
  ---
  
  \`\`\`
  📊 TL;DR Comparison Table
  
  | Feature        | Firebase            | Supabase           |
  |----------------|---------------------|--------------------|
  | Database       | Firestore (NoSQL)   | PostgreSQL (SQL)   |
  | Auth           | Google Auth         | GoTrue + RLS       |
  | Real-time      | Built-in            | Postgres channels  |
  | Functions      | Cloud Functions     | Edge (Deno)        |
  | Hosting        | Yes                 | Yes (Vercel/Netlify-style) |
  | Open Source    | ❌                  | ✅                 |
  | Offline Support| ✅ Native           | ❌ Experimental     |
  | Pricing Model  | Pay-per-request     | Flat/Usage tiers   |
  
  \`\`\`
  
  ---
  
  \`\`\`
  🚀 When to Use Firebase
  
  ✅ Best for:
  - Mobile-first apps
  - MVPs that need fast real-time DB
  - Google Cloud-integrated workflows
  
  ❌ Not ideal for:
  - Complex queries
  - SQL-heavy apps
  - Multi-table joins
  
  \`\`\`
  
  ---
  
  \`\`\`
  🧠 When to Use Supabase
  
  ✅ Best for:
  - Web apps with structured data
  - Projects where you want full SQL
  - Self-hosted/controlled apps
  
  ❌ Not ideal for:
  - Mobile apps with heavy offline support
  - Real-time heavy apps at massive scale (yet)
  
  \`\`\`
  
  ---
  
  \`\`\`
  🧩 Final Thoughts
  
  Both are amazing. But they serve **different needs**.
  
  👉 Firebase is ideal when you need **speed and scalability** for unstructured data.  
  👉 Supabase is ideal when you want **relational power, open-source flexibility**, and full control.
  
  Still confused? Here’s the rule:
  
  If your schema looks like a SQL ERD → use Supabase.  
  If your data is loose, dynamic, and heavily real-time → use Firebase.
  
  Want starter templates for both? Check the blog:
  https://mostefa-boudjema.vercel.app/blog
  
  \`\`\`
    `,
    },
    {
        id: 22,
        lang: 'en',
        title: 'Laravel Service Container vs Service Provider: What’s the Difference?',
        summary: 'Still confused between Laravel’s Service Container and Service Providers? This post clears it up with real examples and explains how they work together.',
        date: '2025-08-08',
        tags: [
            'laravel',
            'php',
            'dependency injection',
            'service container',
            'service provider',
        ],
        slug: 'laravel-service-container-vs-provider',
        author: authorMostefaBoudjema,
        coverImage: cover22,
        readingTime: '7 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2025-08-08',
        metaDescription: 'Learn the real difference between Laravel’s service container and service providers. Understand how they work together with examples and practical use cases.',
        excerpt: 'Service Container? Service Provider? If these two concepts confuse you in Laravel, this article will finally clear things up with simple examples and real use cases.',
        content: `
## 🧠 Service Container vs Service Provider What’s the Deal?

They sound similar, right?  
But they’re not the same thing.

In Laravel, **Service Container** is the *engine*, and **Service Providers** are the *fuel*. Let’s break it down.

---

\`\`\`
🔌 What is the Laravel Service Container?

The **Service Container** is Laravel’s dependency injection container.

It’s what resolves classes, dependencies, singletons, and bindings.

Example:

\`\`\`php
// Bind something manually
app()->bind('PaymentService', function () {
    return new StripePaymentService();
});

// Resolve it
$payment = app()->make('PaymentService');
\`\`\`

You can also use constructor injection:

\`\`\`php
public function __construct(StripePaymentService \$service) {
    \$this->service = \$service;
}
\`\`\`

💡 Think of it as the thing that **holds and resolves your dependencies**.


---

🛠️ What is a Service Provider?

A **Service Provider** is the class where you *register things* into the service container.

It’s like the container’s config file.

Example:

\`\`\`php
// app/Providers/PaymentServiceProvider.php

public function register() {
    \$this->app->singleton(PaymentService::class, function () {
        return new StripePaymentService();
    });
}
\`\`\`

And then register the provider in \`config/app.php\` or use package auto-discovery.

💡 It’s where you define how things get added to the container.

\`\`\`

---

\`\`\`
🧩 So What’s the Real Difference?

| Feature              | Service Container              | Service Provider                  |
|----------------------|--------------------------------|------------------------------------|
| Role                | Stores and resolves bindings   | Registers bindings into container |
| Used for            | Dependency injection           | Bootstrapping services            |
| When it runs        | Every time a class is resolved | At app startup                    |
| Common methods      | bind(), make(), singleton()    | register(), boot()                |

💡 You *use* the Service Container but you *define things* in Service Providers.

\`\`\`

---

\`\`\`
⚙️ Real World Example: Registering a Custom Service

Let’s say you build a custom logger class.

1. Create your class:

\`\`\`php
class CustomLogger {
    public function log(\$msg) {
        file_put_contents('log.txt', \$msg);
    }
}
\`\`\`

2. Create a provider:

\`\`\`php
class LoggerServiceProvider extends ServiceProvider {
    public function register() {
        \$this->app->singleton(CustomLogger::class, function () {
            return new CustomLogger();
        });
    }
}
\`\`\`

3. Use it anywhere:

\`\`\`php
use App\\Services\\CustomLogger;

class ReportController {
    public function __construct(CustomLogger \$logger) {
        \$logger->log("Page loaded");
    }
}
\`\`\`

Laravel will resolve \`CustomLogger\` automatically using the Service Container.


---

🧠 When to Use Which?

✅ Use the **Service Container**:
- Inside controllers or services
- When you want to manually resolve something
- In tests or dynamic logic

✅ Use a **Service Provider**:
- When registering services, bindings, facades, singletons
- When building packages
- When bootstrapping app-wide logic

💡 TL;DR:
- Service Provider = where you **put things into** the container
- Service Container = where you **pull things out** of the container


---

🔁 How They Work Together

1. **You bind stuff** in the Service Provider.
2. Laravel adds it to the **Service Container**.
3. Later, you **resolve** it via injection or \`app()->make()\`.

They’re two halves of the same system.


---

✅ Final Tip

If you’re building Laravel apps:
- You’ll mostly *use* the Service Container without touching it directly
- But you’ll *write* bindings in a Service Provider for anything custom

Still unsure?

If you’ve ever used:
\`\`\`php
Route::get(...)
View::share(...)
Auth::guard(...)
\`\`\`
…you’ve already used things that were registered via **Service Providers** and resolved from the **Service Container**.

💬 Need real-world examples from your Laravel project?
Check out more Laravel deep dives here:  
https://mostefa-boudjema.vercel.app/blog

  `,
    },
    {
        id: 23,
        lang: 'en',
        title: '20 Core JavaScript Concepts That Will Instantly Make You a More Confident Developer',
        summary: 'Still guessing your way through JS? Learn these 20 core concepts and start coding with real confidence. Each concept is explained with clarity and zero fluff.',
        date: '2025-08-09',
        tags: [
            'javascript',
            'frontend',
            'web development',
            'js concepts',
            'programming',
        ],
        slug: '20-core-javascript-concepts',
        author: authorMostefaBoudjema,
        coverImage: cover23,
        readingTime: '10 min read',
        published: true,
        category: 'JavaScript',
        updatedAt: '2025-08-09',
        metaDescription: 'Master JavaScript by understanding these 20 fundamental concepts closures, hoisting, scope, promises, async/await, this, event loop, and more.',
        excerpt: 'JavaScript is full of “gotchas” but once you understand these 20 core concepts, things will finally start making sense. Let’s break them down.',
        content: `
## 💡 20 Core JavaScript Concepts Every Dev Should Know

You can copy-paste code all day…  
But if you want to build confidently, **you need to truly understand JavaScript.**

Here are 20 concepts that will give you that edge with real examples.

---

\`\`\`
1. 🔄 Variable Scopes (var, let, const)

- \`var\` is function-scoped.
- \`let\` and \`const\` are block-scoped.

Example:

\`\`\`js
if (true) {
  var a = 1;
  let b = 2;
}
console.log(a); // 1
console.log(b); // Error
\`\`\`


---

2. 🎯 The "this" Keyword

Depends on how a function is called not where it’s defined.

Example:

\`\`\`js
const user = {
  name: "Ali",
  greet() {
    console.log(this.name);
  }
}
user.greet(); // "Ali"
\`\`\`


---

3. 🧠 Closures

A function remembers variables from the scope it was created in.

\`\`\`js
function outer() {
  let counter = 0;
  return function inner() {
    counter++;
    return counter;
  };
}
const inc = outer();
console.log(inc()); // 1
console.log(inc()); // 2
\`\`\`


---

4. 🏗️ Hoisting

Variables and functions are "hoisted" to the top of their scope.

\`\`\`js
console.log(a); // undefined
var a = 5;

sayHi(); // works
function sayHi() {
  console.log("Hello");
}
\`\`\`


---

5. 🕳️ Falsy vs Truthy

Falsy values: \`false\`, \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`

Everything else is truthy.

\`\`\`js
if ("0") console.log("Truthy"); // runs
if (0) console.log("Falsy");   // doesn't run
\`\`\`


---

6. 🔁 Loops and Array Methods

Master these:
- \`for\`, \`for...of\`, \`forEach()\`
- \`map()\`, \`filter()\`, \`reduce()\`

\`\`\`js
[1,2,3].map(n => n * 2); // [2,4,6]
\`\`\`


---

7. 🧩 Destructuring

Extract values from arrays/objects in one line.

\`\`\`js
const [a, b] = [1, 2];
const { name } = { name: "Sara", age: 30 };
\`\`\`


---

8. 📦 Spread & Rest Operators

Spread = expand, Rest = collect

\`\`\`js
const arr = [1, 2, 3];
const copy = [...arr]; // spread

function sum(...nums) { // rest
  return nums.reduce((a, b) => a + b, 0);
}
\`\`\`


---

9. 🔃 Promises

Handle async operations cleanly.

\`\`\`js
fetch('/api').then(res => res.json()).then(data => console.log(data));
\`\`\`


---

10. ⏱️ async / await

Cleaner syntax for promises.

\`\`\`js
async function getData() {
  const res = await fetch('/api');
  const data = await res.json();
}
\`\`\`


---

11. 🌊 The Event Loop

JS is single-threaded. The event loop handles async callbacks.

\`\`\`js
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3"); // output: 1, 3, 2
\`\`\`


---

12. 📚 Data Types

Primitive: string, number, boolean, null, undefined, symbol, bigint  
Reference: object, array, function


---

13. 🔍 typeof vs instanceof

\`typeof\` checks primitive types.  
\`instanceof\` checks object instances.

\`\`\`js
typeof "hello" // "string"
[] instanceof Array // true
\`\`\`


---

14. 🧪 == vs ===

- \`==\` does type coercion
- \`===\` checks type + value (use this)

\`\`\`js
"5" == 5   // true
"5" === 5  // false
\`\`\`


---

15. 🧱 IIFE (Immediately Invoked Function Expression)

Runs a function as soon as it’s defined.

\`\`\`js
(function() {
  console.log("I run immediately!");
})();
\`\`\`


---

16. 🧵 Callback Hell

Too many nested callbacks → messy code.

Fix with:
- Promises
- async/await
- abstraction


---

17. 🔧 Object Methods: keys(), values(), entries()

\`\`\`js
const obj = { a: 1, b: 2 };
Object.keys(obj); // ['a', 'b']
Object.values(obj); // [1, 2]
Object.entries(obj); // [['a',1], ['b',2]]
\`\`\`


---

18. 📏 Array.isArray() vs typeof

\`typeof [] === "object"\` → not helpful

Use:

\`\`\`js
Array.isArray([]); // true
\`\`\`


---

19. 📛 Error Handling: try...catch

\`\`\`js
try {
  throw new Error("Something broke");
} catch (e) {
  console.log(e.message);
}
\`\`\`


---

20. 🧠 Pure Functions

Functions with:
- No side effects
- Same input → same output

This makes your code more testable and maintainable.

\`\`\`js
function add(a, b) {
  return a + b;
}
\`\`\`


---

🎯 Final Tip

You don’t need to master the *entire language* to be confident.  
Just understand these 20 core concepts and practice using them.

💬 Want flashcards, cheatsheets, or exercises for these topics?
Check the blog:  
https://mostefa-boudjema.vercel.app/blog

  `,
    },
    {
        id: 23,
        lang: 'fr',
        title: '20 concepts JavaScript essentiels pour devenir un développeur plus confiant',
        summary: 'Tu tâtonnes encore avec JavaScript ? Apprends ces 20 concepts clés et code enfin avec assurance. Explications claires, sans blabla.',
        date: '2025-08-09',
        tags: [
            'javascript',
            'frontend',
            'développement web',
            'concepts JS',
            'programmation',
        ],
        slug: '20-concepts-javascript-essentiels',
        author: authorMostefaBoudjemaFR,
        coverImage: cover23,
        readingTime: '10 min de lecture',
        published: true,
        category: 'JavaScript',
        updatedAt: '2025-08-09',
        metaDescription: 'Maîtrise JavaScript en comprenant ces 20 concepts fondamentaux : closures, hoisting, scope, promesses, async/await, this, event loop, etc.',
        excerpt: 'JavaScript est plein de pièges mais dès que tu comprends ces 20 concepts de base, tout devient plus clair. Voici l’essentiel à connaître.',
        content: `
## 💡 20 Concepts JavaScript Essentiels à Connaître

Tu peux copier-coller du code à l’infini…  
Mais si tu veux coder avec confiance, **tu dois vraiment comprendre JavaScript.**

Voici 20 concepts qui vont faire passer ton niveau à la vitesse supérieure.

---

\`\`\`
1. 🔄 Portée des variables (var, let, const)

- \`var\` → portée fonction
- \`let\` et \`const\` → portée bloc

\`\`\`js
if (true) {
  var a = 1;
  let b = 2;
}
console.log(a); // 1
console.log(b); // Erreur
\`\`\`


---

2. 🎯 Le mot-clé "this"

\`this\` dépend de **comment** la fonction est appelée.

\`\`\`js
const user = {
  name: "Ali",
  greet() {
    console.log(this.name);
  }
}
user.greet(); // "Ali"
\`\`\`


---

3. 🧠 Closures (fermetures)

Une fonction se souvient des variables de son scope d’origine.

\`\`\`js
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}
const inc = outer();
console.log(inc()); // 1
console.log(inc()); // 2
\`\`\`


---

4. 🏗️ Hoisting (remontée)

Les déclarations sont remontées en haut du scope.

\`\`\`js
console.log(a); // undefined
var a = 5;

sayHi(); // fonctionne
function sayHi() {
  console.log("Salut");
}
\`\`\`


---

5. 🕳️ Falsy vs Truthy

Falsy : \`false\`, \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`  
Tout le reste est truthy.

\`\`\`js
if ("0") console.log("Truthy"); // s'exécute
if (0) console.log("Falsy");   // ne s'exécute pas
\`\`\`


---

6. 🔁 Boucles et méthodes de tableau

À connaître :
- \`for\`, \`for...of\`, \`forEach()\`
- \`map()\`, \`filter()\`, \`reduce()\`

\`\`\`js
[1,2,3].map(n => n * 2); // [2,4,6]
\`\`\`


---

7. 🧩 Déstructuration

Extraire des valeurs en une ligne.

\`\`\`js
const [a, b] = [1, 2];
const { name } = { name: "Sara", age: 30 };
\`\`\`


---

8. 📦 Spread et Rest

Spread = étendre  
Rest = regrouper

\`\`\`js
const arr = [1, 2, 3];
const copy = [...arr];

function sum(...nombres) {
  return nombres.reduce((a, b) => a + b, 0);
}
\`\`\`


---

9. 🔃 Promesses (Promises)

Gérer l’asynchrone proprement.

\`\`\`js
fetch('/api').then(res => res.json()).then(data => console.log(data));
\`\`\`


---

10. ⏱️ async / await

Syntaxe plus lisible pour les promesses.

\`\`\`js
async function getData() {
  const res = await fetch('/api');
  const data = await res.json();
}
\`\`\`


---

11. 🌊 Event Loop

JS est mono-thread. L'event loop gère les callbacks asynchrones.

\`\`\`js
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3"); // Résultat : 1, 3, 2
\`\`\`


---

12. 📚 Types de données

Primitifs : string, number, boolean, null, undefined, symbol, bigint  
Références : object, array, function


---

13. 🔍 typeof vs instanceof

\`typeof\` → types primitifs  
\`instanceof\` → instances d'objet

\`\`\`js
typeof "hello" // "string"
[] instanceof Array // true
\`\`\`


---

14. 🧪 == vs ===

- \`==\` → conversion de type
- \`===\` → comparaison stricte

\`\`\`js
"5" == 5   // true
"5" === 5  // false
\`\`\`


---

15. 🧱 IIFE (Immediately Invoked Function Expression)

Fonction qui s’exécute tout de suite.

\`\`\`js
(function() {
  console.log("Je sors direct !");
})();
\`\`\`


---

16. 🧵 Callback Hell

Trop de callbacks imbriqués = cauchemar à lire.

À éviter avec :
- Promesses
- async/await
- Fonctions séparées


---

17. 🔧 Object.keys(), values(), entries()

\`\`\`js
const obj = { a: 1, b: 2 };
Object.keys(obj); // ['a', 'b']
Object.values(obj); // [1, 2]
Object.entries(obj); // [['a', 1], ['b', 2]]
\`\`\`


---

18. 📏 Array.isArray() vs typeof

\`typeof [] === "object"\` → peu utile  
Utilise :

\`\`\`js
Array.isArray([]); // true
\`\`\`


---

19. 📛 try...catch

Gérer les erreurs proprement.

\`\`\`js
try {
  throw new Error("Problème détecté");
} catch (e) {
  console.log(e.message);
}
\`\`\`


---

20. 🧠 Fonctions pures

Une fonction :
- Sans effet de bord
- Même entrée → même sortie

\`\`\`js
function add(a, b) {
  return a + b;
}
\`\`\`


---

🎯 Conclusion

Tu n’as pas besoin de tout savoir.  
Juste **comprendre ces 20 concepts** va te rendre 10x plus efficace.

💬 Tu veux des cartes mémoire ou des mini-exos ?
Passe sur le blog :  
https://mostefa-boudjema.vercel.app/fr/blog

  `,
    },
    {
        id: 23,
        lang: 'ar',
        title: '20 مفهوم لازم تكون فاهمهم في JavaScript',
        summary: 'ما تبقاش ديما تعوّل على StackOverflow! تعلّم هاد المفاهيم وتولي تفهم كود JavaScript بعينيك.',
        date: '2025-08-09',
        tags: [
            'javascript',
            'تطوير الواجهة',
            'برمجة الويب',
            'أساسيات جافاسكريبت',
        ],
        slug: '20-js-concepts-arabic',
        author: authorMostefaBoudjemaAR,
        coverImage: cover23,
        readingTime: '10 دقايق قراية',
        published: true,
        category: 'JavaScript',
        updatedAt: '2025-08-09',
        metaDescription: 'تعرّف على أهم 20 مفهوم في JavaScript مثل closures، hoisting، scope، promises، async/await، this، event loop وغيرها. شرح مبسط مع أمثلة.',
        excerpt: 'JavaScript تقدر تبانلك معقدة فالأول، بصح كي تفهم هاد المفاهيم، كلش يولي ساهل.',
        content: `
## 💡 20 مفهوم لازمك تفهمهم في JavaScript

كاين فرق كبير بين نسخ الكود وفهمو.  
لو تبغي تولي مبرمج محترف فعلاً، هاد المفاهيم لازم تكون عندك فالمخ.

---

\`\`\`
1. 🔄 var, let, const

- \`var\`: عندها نطاق الدالة (function scope)
- \`let\` و \`const\`: عندهم نطاق البلوك (block scope)

مثال:

\`\`\`js
if (true) {
  var a = 1;
  let b = 2;
}
console.log(a); // 1
console.log(b); // خطأ
\`\`\`


---

2. 🎯 this

تشير إلى السياق وين تم استدعاء الدالة، مش وين تكتبت.

\`\`\`js
const user = {
  name: "Ali",
  greet() {
    console.log(this.name);
  }
}
user.greet(); // "Ali"
\`\`\`


---

3. 🧠 Closures

دالة داخل دالة تبقى تقدر توصّل للمتغيرات اللي فوقها حتى من بعد ما تخلص الدالة الأصلية.

\`\`\`js
function outer() {
  let counter = 0;
  return function inner() {
    counter++;
    return counter;
  };
}
const inc = outer();
console.log(inc()); // 1
console.log(inc()); // 2
\`\`\`


---

4. 🏗️ Hoisting

JavaScript ترفع تعريفات المتغيرات والدوال لأعلى الملف وقت التنفيذ.

\`\`\`js
console.log(a); // undefined
var a = 5;

sayHi(); // "مرحبًا"
function sayHi() {
  console.log("مرحبًا");
}
\`\`\`


---

5. 🕳️ القيم Truthy و Falsy

Falsy:
- \`false\`
- \`0\`
- \`""\`
- \`null\`
- \`undefined\`
- \`NaN\`

\`\`\`js
if ("0") console.log("Truthy"); // يتنفذ
if (0) console.log("Falsy");   // ما يتنفذش
\`\`\`


---

6. 🔁 التكرار

أدوات التكرار:

- \`for\`, \`for...of\`, \`forEach()\`
- \`map()\`, \`filter()\`, \`reduce()\`

\`\`\`js
[1,2,3].map(n => n * 2); // [2,4,6]
\`\`\`


---

7. 🧩 Destructuring

تفكيك القيم بطريقة أنيقة.

\`\`\`js
const [a, b] = [1, 2];
const { name } = { name: "Sara", age: 30 };
\`\`\`


---

8. 📦 Spread و Rest

- Spread يوسع القيم
- Rest يجمع الباقي

\`\`\`js
const arr = [1, 2, 3];
const copy = [...arr];

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
\`\`\`


---

9. 🔃 Promises

تسهل التعامل مع الكود اللي يخدم بالوقت (asynchronous).

\`\`\`js
fetch('/api').then(res => res.json()).then(data => console.log(data));
\`\`\`


---

10. ⏱️ async / await

نفس الفكرة، لكن بصيغة أوضح وأسهل في القراءة.

\`\`\`js
async function getData() {
  const res = await fetch('/api');
  const data = await res.json();
}
\`\`\`

---

### 11. الوعود (Promises)
📌 \`Promise\` تسمح لك بالتعامل مع العمليات غير المتزامنة:
\`\`\`js
fetch("/api").then().catch();
\`\`\`

---

### 12. async/await
📌 تسهّل كتابة الكود غير المتزامن:
\`\`\`js
const data = await fetchData();
\`\`\`

---

### 13. المعاملات المنطقية (Logical Operators)
📌 \`&&\`, \`||\`, \`??\` تُستخدم لاتخاذ قرارات ذكية في الكود:
\`\`\`js
const name = user.name || "Guest";
\`\`\`

---

### 14. التدمير (Destructuring)
📌 سحب القيم مباشرة من كائن أو مصفوفة:
\`\`\`js
const { name, age } = user;
\`\`\`

---

### 15. المعامل المنتشر (Spread Operator)
📌 ينسخ أو يدمج المصفوفات والكائنات:
\`\`\`js
const clone = { ...obj };
\`\`\`

---

### 16. المعلمات الافتراضية (Default Parameters)
📌 تمنع الأخطاء لما ما ترسلش باراميتر:
\`\`\`js
function greet(name = "Guest") {
  return \`Hello \${name}\`;
}
\`\`\`

---

### 17. البرمجة الكائنية (OOP)
📌 استخدم \`class\`, \`constructor\`, \`extends\`, \`super\`
\`\`\`js
class Animal {
  speak() {
    console.log("Noise");
  }
}
\`\`\`

---

### 18. المصفوفات الدالة (Array Methods)
📌 \`map\`, \`filter\`, \`reduce\`, \`forEach\`:
\`\`\`js
users.map(user => user.name);
\`\`\`

---

### 19. الأحداث (Events)
📌 في المتصفح، الأحداث تُربط بالعناصر:
\`\`\`js
button.addEventListener("click", handleClick);
\`\`\`

---

### 20. المعالجة الشرطية المتقدمة
📌 استعمل \`switch\`, \`try...catch\`, و Optional Chaining:
\`\`\`js
user?.address?.city
  
`,
    },

    {
        id: 24,
        lang: 'en',
        title: '25 Laravel Interview Questions to Help You Land Remote Backend Jobs',
        summary: 'Interviewing for a Laravel backend role? These 25 project-manager-style questions will help you prepare and answer with clarity and confidence.',
        date: '2027-04-10',
        tags: [
            'laravel',
            'backend',
            'web development',
            'interview',
            'remote work',
        ],
        slug: '25-laravel-interview-questions',
        author: authorMostefaBoudjema,
        coverImage: cover24,
        readingTime: '8 min read',
        published: true,
        category: 'Laravel',
        updatedAt: '2027-04-11',
        metaDescription: 'Nail your Laravel backend interview with these 25 clear and concise questions and answers, tailored for remote job discussions with project managers.',
        excerpt: 'Preparing for a Laravel backend job interview with a project manager? These 25 questions cover everything from collaboration to Laravel practices, with quick-fire answers.',
        content: `
## 🚀 25 Laravel Interview Questions (With Quick Answers)

Interviewing for a Laravel backend developer job especially remote means answering a mix of technical, behavioral, and workflow questions. Here are the most common ones you'll likely face from a project manager:

---

### ✅ General & Workflow

\`\`\`
1. Tell me about yourself.
\`\`\`
Laravel backend dev with 4+ years experience building APIs, booking systems, CMS platforms, and admin dashboards.

\`\`\`
2. What types of Laravel projects have you worked on?
\`\`\`
Marketplaces, multi-step forms, appointment systems, API backends for mobile apps, and custom admin panels.

\`\`\`
3. Are you good at working independently?
\`\`\`
Yes. I manage my own tasks, meet deadlines, and use Trello or Notion to track progress and blockers.

\`\`\`
4. How do you work with frontend or mobile devs?
\`\`\`
Clear API contracts, Git collaboration, and async communication via Slack, Notion, or Loom videos.

\`\`\`
5. Do you use Trello, Jira, or ClickUp?
\`\`\`
Yes. Mainly Trello and ClickUp for sprints, task breakdowns, and status updates.

\`\`\`
6. Walk me through your process from task to deployment.
\`\`\`
Clarify the task → Create Git branch → Code → Local + staging tests → Merge + Deploy.

\`\`\`
7. How do you handle client feedback or changes?
\`\`\`
I track change requests, prioritize impact, and deliver fast iterations while keeping communication open.

\`\`\`
8. Can you overlap with our time zone?
\`\`\`
Yes. I’m flexible and can align for 3–4 hours/day for meetings or standups.

---

### 🧠 Laravel & Technical Questions

\`\`\`
9. How do you structure a Laravel project for scalability?
\`\`\`
I use service classes, repository patterns, jobs, and events for cleaner and testable code separation.

\`\`\`
10. How do you build APIs in Laravel?
\`\`\`
API Resource classes, Form Requests for validation, proper status codes, and Sanctum or Passport for auth.

\`\`\`
11. What do you use for auth in Laravel?
\`\`\`
Sanctum for SPAs or mobile APIs, Passport for OAuth. I also customize Laravel Breeze or Jetstream when needed.

\`\`\`
12. How do you manage environment configurations?
\`\`\`
'.env' files per environment, with secure storage of keys and config overrides on staging/production servers.

\`\`\`
13. Have you integrated third-party services?
\`\`\`
Yes: Stripe (payments), Twilio (SMS/WhatsApp), Firebase (push), and multiple external REST APIs.

\`\`\`
14. How do you use version control?
\`\`\`
Git with GitHub. I follow feature branching and use pull requests for reviews and team feedback.

\`\`\`
15. How do you test your backend before handoff?
\`\`\`
Manual Postman tests, some PHPUnit coverage, and staging server testing for full flows.

\`\`\`
16. How do you ensure secure code?
\`\`\`
I validate inputs, sanitize data, use Laravel’s built-in protections (CSRF, XSS, SQLi), and restrict sensitive info exposure.

---

### 🧩 Project-Based / Problem Solving

\`\`\`
17. Tell me about a tough bug you solved.
\`\`\`
Queue jobs failed silently due to misconfigured connection. I used logs, tried sync driver, and fixed it by adjusting 'config/queue.php'.

\`\`\`
18. How do you estimate tasks?
\`\`\`
Break down features into sub-tasks, estimate each based on past experience, and add margin for edge cases/testing.

\`\`\`
19. How do you prioritize tasks?
\`\`\`
Impact + urgency. I tackle blockers first, then critical tasks, and communicate delays early.

\`\`\`
20. Have you ever missed a deadline?
\`\`\`
Once due to unclear scope. I flagged it early, discussed trade-offs, and delivered a revised version the next day.

\`\`\`
21. What Laravel project are you most proud of?
\`\`\`
A clinic booking system with Stripe payments, Twilio reminders, user roles, and mobile-friendly API. Delivered in 3 weeks.

---

### 💬 Communication & Remote Skills

\`\`\`
22. How do you report progress remotely?
\`\`\`
Daily async updates (text/video), and task status in Trello/ClickUp. I also mention blockers early.

\`\`\`
23. Do you write documentation?
\`\`\`
Yes. I document API routes, env setup, and any custom logic that might help other devs or QA.

\`\`\`
24. What if a requirement isn’t clear?
\`\`\`
I clarify it ASAP, propose assumptions or examples, and wait for confirmation before moving forward.

\`\`\`
25. How do you stay productive while working remotely?
\`\`\`
Time blocks, minimal distractions, task list reviews, and async check-ins to stay on track.

---

🔥 Final Tip

Keep your answers short, specific, and backed by real experience. Project managers care more about **reliability, communication, and process** than deep technical jargon.

Good luck you got this!

🔗 Want more Laravel content?  
Visit: [mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
  `,
    },
    {
        id: 25,
        lang: 'en',
        title: 'PHP 8.5: New Features Every Backend Dev Should Know',
        summary: 'Explore the top new features in PHP 8.5, including the pipe operator, array helpers, fatal error backtraces, and more.',
        date: '2025-07-28',
        tags: ['php', 'backend', 'updates', 'release', 'developer'],
        slug: 'php-8-5-new-features',
        author: authorMostefaBoudjema,
        coverImage: cover25,
        readingTime: '7 min read',
        published: true,
        category: 'Backend',
        updatedAt: '2025-07-28',
        metaDescription: 'Discover what’s new in PHP 8.5: pipe operator, new array functions, fatal error stack traces, and useful improvements for Laravel and backend developers.',
        excerpt: 'Explore the most practical new features in PHP 8.5 that make your backend development faster, safer, and more expressive.',
        content: `
  ## 🚀 What’s New in PHP 8.5
  
  PHP 8.5 brings a clean mix of powerful syntax, debugging improvements, and utility upgrades that make backend development more fluent and productive. Here's a breakdown of what’s worth your attention.
  
  ---
  
  ## 1. Pipe Operator (\`|>\`)
  
  Chain functions in a readable, functional way:
  
  \`\`\`php
  $result = "hello world"
      |> strtoupper(...)
      |> trim(...)
      |> ucfirst(...);
  \`\`\`
  
  No more temporary variables or nested calls just clean data flow.
  
  ---
  
  ## 2. \`array_first()\` & \`array_last()\` Helpers
  
  Finally! Simple functions to grab the first or last item from an array:
  
  - \`array_first(\$array)\`
  - \`array_last(\$array)\`
  
  Works with both indexed and associative arrays.
  
  ---
  
  ## 3. Fatal Error Stack Traces
  
  With \`fatal_error_backtraces\` enabled, you'll get full stack traces even for fatal errors. Debugging just got easier.
  
  ---
  
  ## 4. Error/Exception Handler Introspection
  
  Two new functions:
  
  \`\`\`php
  get_error_handler();
  get_exception_handler();
  \`\`\`
  
  This helps debug and preserve handlers when libraries override them.
  
  ---
  
  ## 5. cURL Multi Handle Enhancements
  
  Use \`curl_multi_get_handles()\` to fetch all handles in a multi request. No more manual tracking.
  
  ---
  
  ## 6. \`PHP_BUILD_DATE\` Constant
  
  This new constant returns the build timestamp of your PHP binary. Great for audits and debugging.
  
  ---
  
  ## 7. Locale Utilities
  
  New methods like:
  
  \`\`\`php
  locale_is_right_to_left('ar_SA'); // true
  \`\`\`
  
  Also includes \`Locale::isRightToLeft()\` and \`IntlListFormatter\` for localized string lists.
  
  ---
  
  ## 8. CLI Upgrade: \`php --ini=diff\`
  
  See only the changed INI values compared to defaults. Helps track down config bugs fast.
  
  ---
  
  ## 9. Constant-Time Closures & Callables
  
  You can now use static closures in constant expressions, default values, and attributes.
  
  ---
  
  ## 10. \`#[\\NoDiscard]\` & Final Property Promotion
  
  Mark return values as mandatory to use:
  
  \`\`\`php
  #[\\NoDiscard]
  function riskyOperation() { ... }
  \`\`\`
  
  Also, constructor property promotion now supports \`final\`:
  
  \`\`\`php
  public function __construct(final string \$id) {}
  \`\`\`
  
  ---
  
  ## 11. Deprecated Features
  
  - The \`Directory\` class is gone. Use \`dir()\` instead.
  - All \`MHASH_*\` constants are deprecated.
  
  ---
  
  ## 🧠 Why It Matters for Laravel Devs
  
  - Pipe syntax helps clean up controller and service logic.
  - \`array_first\`/\`last\` simplifies common data operations.
  - Full backtraces on fatal errors = fewer blind spots.
  - Final promotion helps enforce immutability in DTOs.
  
  ---
  
  ## ✅ Conclusion
  
  PHP 8.5 isn't revolutionary, but it polishes the dev experience in all the right places. It's more readable, debuggable, and expressive without breaking everything.
  
  ---
  
  ## What’s Next?
  
  - Upgrade to 8.5 in a sandbox and test for deprecations.
  - Use the pipe operator and array helpers in new code.
  - Check my blog for Laravel 11 compatibility tips with PHP 8.5.
  
  🔗 [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
    `,
    },
    {
        id: 26,
        lang: 'en',
        title: 'Local US Businesses That Need a Website (But Often Don’t Have One)',
        summary: 'Discover which types of local businesses across the US still lack proper websites and how this creates a huge opportunity for web developers.',
        date: '2027-07-31',
        tags: ['local', 'business', 'websites', 'freelancing', 'opportunities'],
        slug: 'us-local-businesses-need-websites',
        author: authorMostefaBoudjema,
        coverImage: cover26,
        readingTime: '6 min read',
        published: true,
        category: 'Freelancing',
        updatedAt: '2027-07-31',
        metaDescription: 'Many US local businesses like plumbers, salons, and clinics still operate without a proper website. Learn which sectors to target for freelance web dev gigs.',
        excerpt: 'Here’s a clear list of local business types in the US that need websites but often still don’t have one. Perfect for freelance devs looking for high-impact clients.',
        content: `
  ## 🧭 Overview
  
  Tons of local businesses in the US still rely on Facebook pages, word-of-mouth, or worse nothing at all online. That’s where web developers come in.
  
  ---
  
  ## 🛠️ Service-Based Businesses
  
  These folks often operate offline or through outdated directories:
  
  - Plumbers
  - Electricians
  - HVAC technicians
  - Roofers
  - Home remodelers
  - Landscapers
  - Cleaning services
  - Auto repair & detailing
  - Pest control
  - Locksmiths
  
  **Why they need a site:** For local SEO, booking forms, service showcases, and credibility.
  
  ---
  
  ## 🩺 Health & Wellness Providers
  
  Many operate clinics or private practices with minimal online presence:
  
  - Chiropractors
  - Massage therapists
  - Private gyms/trainers
  - Mental health professionals
  - Dentists
  - Nutritionists
  
  **Missed opportunities:** No booking system, no testimonials, no info about services.
  
  ---
  
  ## 💇 Beauty & Personal Care
  
  Instagram might be popular, but it’s not enough:
  
  - Hair salons
  - Barbers
  - Nail technicians
  - Tattoo studios
  - Makeup artists
  
  **A website gives them:** Better discoverability, professional image, and booking integration.
  
  ---
  
  ## 📘 Education & Coaching
  
  Many work independently and lack marketing tools:
  
  - Tutors (SAT, math, etc.)
  - Music teachers
  - Driving schools
  - Life/business coaches
  - Skill training centers
  
  **Why it matters:** Websites help them showcase expertise, offer online scheduling, and collect leads.
  
  ---
  
  ## 🍔 Retail & Food Businesses
  
  Still too many without digital ordering or visibility:
  
  - Local boutiques
  - Bakeries
  - Food trucks
  - Cafés
  - Farmers
  
  **Biggest issues:** No online menus, hard to find, no delivery options.
  
  ---
  
  ## 🧑‍💼 Professionals & Others
  
  Surprisingly, many of these still don’t invest in proper sites:
  
  - Real estate agents
  - Lawyers
  - Nonprofits
  - Event planners
  - Local artists
  
  **Professionalism = trust.** A site is essential for their brand and outreach.
  
  ---
  
  ## 🚀 Final Word
  
  If you're a developer, these are high-potential clients. Look for businesses with:
  - No site or outdated site
  - Facebook-only presence
  - No mobile/responsive version
  - No booking/contact forms
  
  Reach out with value. Offer a demo. Show them what they’re missing.
  
  ---
  
  🔗 Need help pitching them? Check my freelance outreach templates here:
  [https://mostefa-boudjema.vercel.app/blog](https://mostefa-boudjema.vercel.app/blog)
    `,
    },
    {
        id: 27,
        lang: 'en',
        title: 'Local Businesses in Annaba That Desperately Need a Website',
        summary: 'A breakdown of which businesses in Annaba, Algeria still lack websites and why it’s a huge opportunity for web developers.',
        date: '2027-07-31',
        tags: ['algeria', 'business', 'annaba', 'websites', 'opportunity'],
        slug: 'annaba-businesses-need-websites',
        author: authorMostefaBoudjema,
        coverImage: cover27,
        readingTime: '6 min read',
        published: true,
        category: 'Freelancing',
        updatedAt: '2027-07-31',
        metaDescription: 'Explore the sectors in Annaba, Algeria where small businesses still lack websites from computer shops to cafés and how you can target them as a web developer.',
        excerpt: "Web developers in Algeria especially in Annaba are sitting on a goldmine. These business sectors need websites, and fast. Here's your list of who to target and why.",
        content: `
  ## 🔍 Businesses in Annaba That Still Need a Website
  
  ### 1. 🖥️ Computer & Electronics Stores
  - Out of ~57 stores in Annaba, **only 15 have websites**.
  - These stores mostly rely on social media or foot traffic. A clean site showing specs, prices, and contact options would instantly boost trust and sales.
  
  ### 2. 🍕 Restaurants, Cafés & Food Shops
  - Most small food businesses have no official site. Many only use Facebook or Instagram.
  - A simple website with a menu, contact info, and maybe a WhatsApp order button can make them stand out especially for tourists or delivery-focused clients.
  
  ### 3. 🧶 Artisan Crafts & Local Producers
  - Annaba has artisans and local producers selling rugs, pottery, sweets, etc., with **zero online presence**.
  - A basic portfolio or e-commerce site could help them reach customers outside the wilaya.
  
  ### 4. 🧰 Freelancers & Home Service Providers
  - Tutors, repairmen, IT freelancers, and personal coaches are typically invisible online.
  - A mini-portfolio with service listings, availability, and booking/contact form is a big plus for them.
  
  ### 5. 🚀 Local Startups & Innovators
  - Despite a growing startup scene (incubators, Innovation Center), **many startups lack proper websites**.
  - They need landing pages that explain their product, team, vision, and contact details especially if looking for funding.
  
  ---
  
  ## 💡 Why These Sectors Need Help
  
  - **Digital is growing fast in Annaba**, with local initiatives pushing digital literacy and entrepreneurship.
  - Social media is limited people want real contact info, full menus, reviews, and order buttons.
  - Tourists, expats, and students increasingly rely on Google to discover local services businesses without a site are basically invisible.
  
  ---
  
  ## 📊 At-a-Glance
  
  | Business Type                | Need Level | Why It Matters                                |
  |-----------------------------|------------|-----------------------------------------------|
  | Computer stores             | Very high  | Poor digital presence, high product demand     |
  | Restaurants & cafés         | High       | Visibility, menu access, contact/order options |
  | Artisans & crafts           | High       | No portfolio or online sales                   |
  | Freelancers & service pros  | Medium     | Need trust and lead generation                 |
  | Startups & incubated ideas  | High       | Need credibility and investor attention        |
  
  ---
  
  ## ⚙️ Minimal Website Features (By Sector)
  
  - **Shops**: Product catalog, pricing, contact form, Google Maps
  - **Food**: Menu, opening hours, contact/order form
  - **Artisans**: Gallery, “About Me,” WhatsApp button
  - **Freelancers**: Services, rates, testimonial slider
  - **Startups**: Landing page, value prop, team, investor CTA
  
  ---
  
  ## 🎯 The Developer Opportunity
  
  If you're a dev in Annaba, this is a real opportunity:
  - Offer affordable, fast-to-launch websites.
  - Focus on showing real business value (orders, leads, exposure).
  - Target businesses where a website = competitive edge.
  
  Use this info to pitch local businesses. Even a single-page site can make them more searchable, trustworthy, and professional.
  
  ---
  ## ✅ Final Thought
  
  Annaba is going digital but slowly. Be the developer who helps it move faster, one small business at a time.
    `,
    },
    {
        id: 28,
        lang: 'en',
        title: 'Which Businesses in Algeria Still Need a Website?',
        summary: "Thousands of Algerian businesses still operate without a proper website. Here's where the biggest opportunities are for developers.",
        date: '2027-07-31',
        tags: ['algeria', 'business', 'webdev', 'opportunity', 'freelancing'],
        slug: 'algeria-businesses-need-websites',
        author: authorMostefaBoudjema,
        coverImage: cover28,
        readingTime: '6 min read',
        published: true,
        category: 'Freelancing',
        updatedAt: '2027-07-31',
        metaDescription: 'Algeria is full of local businesses that lack proper websites. Discover which sectors are most in need and how web developers can tap into them.',
        excerpt: 'From insurance agencies to artisans and freelancers many Algerian businesses still have no website. Here’s a focused breakdown of who to target and why it’s worth it.',
        content: `
  ## 🇩🇿 What Kind of Businesses in Algeria Still Need a Website?
  
  Algeria is still early in digital adoption especially outside e-commerce giants. As a web dev, here's where the real opportunity lies.
  
  ---
  
  ### 1. 🛡️ Insurance Agencies
  
  - In Algiers alone, **266 insurance agencies** operate without a site.
  - Blida: 56 without a site.
  - They often rely on calls or in-person visits. A basic website = huge trust and lead-gen upgrade.
  
  ---
  
  ### 2. 🛍️ Local Retail Stores & Restaurants
  
  - Small stores, food spots, and bakeries are often stuck on Facebook pages or OuedKniss.
  - These lack menus, contact forms, delivery integration, or trust signals.
  - A clean website would instantly improve credibility and visibility.
  
  ---
  
  ### 3. 🧵 Artisans & Local Producers
  
  - Traditional goods sellers (pottery, rugs, sweets) are rarely online if at all.
  - They could easily benefit from a simple portfolio or e-commerce setup with WhatsApp checkout or online payments.
  
  ---
  
  ### 4. 👨‍🔧 Service Providers & Freelancers
  
  - Tutors, plumbers, electricians, coaches many are invisible online or stuck on souk-style platforms.
  - A minimal site with testimonials, service list, contact form = strong upgrade.
  
  ---
  
  ### 5. 💼 B2B & Niche Sellers
  
  - High-end sellers and suppliers often skip having a proper website even if they’re targeting businesses.
  - A catalog site (even static) is a solid credibility boost.
  
  ---
  
  ## 🧠 Why This Matters
  
  - **Social media is not enough**: It doesn’t show pricing, structure, or trust.
  - **Visibility = survival**: A business without a website is almost invisible to Google, tourists, or young Algerians looking online first.
  - **Gov & startups are pushing digital**: Digital entrepreneurship is growing across regions (Oran, Constantine, Algiers, etc.).
  
  ---
  
  ## 📊 Opportunity Table
  
  | Business Type                | Need Level | Why It’s a Good Target                       |
  |-----------------------------|------------|----------------------------------------------|
  | Insurance Agencies          | Very High  | Many active, most offline                    |
  | Shops & Restaurants         | High       | Rely on social media, not search-friendly    |
  | Artisans & Craft Makers     | High       | No online store, poor discoverability        |
  | Freelancers & Solo Workers  | Medium     | Need presence to compete                     |
  | B2B/Niche Sellers           | Medium     | Gain trust with just a product catalog site  |
  
  ---
  
  ## ⚙️ Suggested Website Features (MVP)
  
  - **Retailers/Food**: Gallery, prices/menu, WhatsApp or order button.
  - **Insurance/Service providers**: About, services list, contact form.
  - **Artisans**: Product showcase, WhatsApp checkout.
  - **B2B sellers**: Catalog, request quote form, credibility info.
  
  ---
  
  ## 🎯 The Developer Play
  
  Algeria is full of small, under-digitalized businesses. As a Laravel or JS dev:
  - Offer fast MVP websites.
  - Use low-code tools or Laravel + Tailwind setups.
  - Sell the value: visibility, trust, leads not just “a site.”
  
  You don’t need to sell flashy design just **solve a pain**.
  
  ---
  
  ## ✅ Final Note
  
  This isn’t hype. This is where Algeria actually is right now.
  
  You’re not too late. You’re actually early.
  
  Start local. Solve a real problem. Repeat.
    `,
    },
    {
        id: 28,
        lang: 'ar',
        title: 'شكون المحلات في الجزائر اللي مازال ماعندهومش موقع ويب؟',
        summary: 'آلاف المحلات الجزائرية مازالو يخدمو بلا مواقع ويب. هنا تلقى القطاعات اللي فيها أكبر فرص للمطورين.',
        date: '2027-07-31',
        tags: ['الجزائر', 'أعمال', 'مطورين', 'فرصة', 'فريلانس'],
        slug: 'algeria-businesses-need-websites-ar',
        author: authorMostefaBoudjemaAR,
        coverImage: cover28,
        readingTime: '6 دقايق قراية',
        published: true,
        category: 'Freelancing',
        updatedAt: '2027-07-31',
        metaDescription: 'الجزائر مازال فيها بزاف من المحلات بلا مواقع. إكتشف القطاعات اللي فيها الطلب كبير، وكيفاش كمطور تقدر تستغل الفرصة.',
        excerpt: 'من وكالات التأمين للحرفيين والفريلانسرز بزاف من المحلات في الجزائر مازال ماعندهمش موقع. هاك التفاصيل: شكون تستهدف، وعلاش هذي فرصة كبيرة.',
        content: `
  ## 🇩🇿 شكون المحلات في الجزائر اللي مازال ما عندهمش موقع؟
  
  الرقمنة في الجزائر مازالها في بدايتها خصوصاً خارج التجارة الإلكترونية الكبيرة. كمطور، هاذي هي القطاعات اللي تقدر تدي منها فرص.
  
  ---
  
  ### 1. 🛡️ وكالات التأمين
  
  - في العاصمة وحدها، كاين **266 وكالة تأمين** بلا موقع.
  - في البليدة: 56 وكالة بلا موقع.
  - يخدمو بالمكالمات ولا بالحضور الشخصي. موقع بسيط = ثقة أكبر وطلبات أكثر.
  
  ---
  
  ### 2. 🛍️ محلات تجزئة ومطاعم
  
  - محلات صغار، خبازين، مطاعم... أغلبهم عايشين في الفيسبوك ولا Ouedkniss.
  - ماعندهمش مينو واضح، فورم تواصل، ولا حتى نظام طلب.
  - موقع نظيف يعطيهم مصداقية ويخليهم يبانوا في Google.
  
  ---
  
  ### 3. 🧵 الحرفيين والمنتجين المحليين
  
  - يبيعو الزرابي، الحلويات، الصناعات التقليدية... وماعندهم حتى تواجد أونلاين.
  - يقدرو يستفادو من موقع بسيط فيه صور المنتجات وطلب عبر واتساب ولا دفع أونلاين.
  
  ---
  
  ### 4. 👨‍🔧 مزودي الخدمات والفريلانسرز
  
  - أساتذة، بلومبيي، كهربائيين، مدربين... بزاف ما يبانوش أونلاين أو عندهم فقط إعلانات في مواقع سوق.
  - موقع صغير فيه الخدمات، آراء الزبائن، فورم تواصل = فرق كبير.
  
  ---
  
  ### 5. 💼 شركات B2B وموردين خاصين
  
  - بزاف من الشركات اللي تبيع بالجملة ولا تقدم خدمات للشركات الأخرى ماعندهاش موقع محترم.
  - حتى موقع ثابت فيه كاتالوج وخانة تواصل يزيدهم ثقة ويجلب زبائن جدد.
  
  ---
  
  ## 🧠 علاش هذا مهم؟
  
  - **السوشيال ميديا ما تكفيش**: ما تعطيش الأسعار، التفاصيل، ولا الثقة.
  - **الظهور = البقاء**: المحل اللي ماعندوش موقع كأنو ماكاش خصوصاً عند الشباب والسياح.
  - **الدولة والستارتاب راهي تشجع في الرقمنة**: بزاف ولايات راها تطور في المجال الرقمي (وهران، قسنطينة، العاصمة...).
  
  ---
  
  ## 📊 جدول الفرص
  
  | نوع النشاط                     | مستوى الحاجة | علاش هدف ممتاز                     |
  |-------------------------------|--------------|-------------------------------------|
  | وكالات التأمين               | عالي جداً    | كاين بزاف، ومعظمهم أوفلاين        |
  | المحلات والمطاعم             | عالي         | يعتمدو على الفيس، مش قابلين للبحث |
  | الحرفيين                     | عالي         | ماعندهمش تواجد ولا بيع أونلاين    |
  | فريلانسرز وخدمات فردية       | متوسط        | باش يبان لازم موقع بسيط           |
  | شركات B2B وموردين            | متوسط        | كاتالوج بسيط يعطيهم ثقة كبيرة     |
  
  ---
  
  ## ⚙️ خصائص المواقع المقترحة (MVP)
  
  - **محلات/أكل**: صور، الأسعار ولا المينو، زر واتساب أو فورم طلب
  - **تأمين/خدمات**: تعريف، الخدمات، فورم تواصل
  - **حرفيين**: عرض المنتجات، زر طلب عبر واتساب
  - **B2B**: كاتالوج، فورم طلب عرض أسعار، معلومات ثقة
  
  ---
  
  ## 🎯 إستراتيجية المطور
  
  الجزائر فيها بزاف محلات مازال ما دخلتش لعالم الرقمنة. كمطور Laravel أو JavaScript:
  - عرض مواقع MVP سريعة.
  - إستعمل أدوات Low-code ولا Laravel مع Tailwind.
  - ما تبيعش غير "موقع" بيع **قيمة**: ظهور، ثقة، زبائن.
  
  ماشي لازم الموقع يكون واو لازم يحل مشكل.
  
  ---
  
  ## ✅ الخلاصة
  
  ماشي حكاية وهم. هذا هو الواقع الحالي في الجزائر.
  
  راك ماشي متأخر. بالعكس، راك فالوقت الصح.
  
  إبدأ محلياً. حل مشكل حقيقي. وكرر.
  `,
    },
    {
        id: 27,
        lang: 'ar',
        title: 'شكون المحلات في عنابة اللي مازال ماعندهومش موقع ويب؟',
        summary: 'تفصيل على المحلات في عنابة، الجزائر، اللي مازال ماعندهومش مواقع ويب وعلاش هاذي فرصة كبيرة للمطورين.',
        date: '2027-07-31',
        tags: ['الجزائر', 'أعمال', 'عنابة', 'مواقع', 'فرصة'],
        slug: 'annaba-businesses-need-websites-ar',
        author: authorMostefaBoudjemaAR,
        coverImage: cover27,
        readingTime: '6 دقايق قراية',
        published: true,
        category: 'Freelancing',
        updatedAt: '2027-07-31',
        metaDescription: 'إكتشف القطاعات في عنابة وين المحلات الصغار مازال ماعندهومش مواقع من محلات إلكترونيات حتى الكافيهات وكيفاش تستهدفهم كمطور ويب.',
        excerpt: 'مطورين الويب في الجزائر، خصوصاً في عنابة، راهي قدامهم منجم ذهب. هاذي القطاعات تحتاج مواقع، وبالسرعة. شوف معايا شكون تستهدف وعلاش.',
        content: `
  ## 🔍 محلات في عنابة مازال ماعندهومش موقع
  
  ### 1. 🖥️ محلات الإعلام الآلي والإلكترونيات
  - من أصل تقريباً 57 محل، غير **15 عندهم موقع**.
  - يعتمدو على الفيسبوك أو المارة. موقع بسيط فيه الأسعار والمواصفات ورقم الهاتف رايح يزيد المبيعات والثقة.
  
  ### 2. 🍕 مطاعم، كافيهات، ومحلات أكل
  - أغلبهم عندهم غير صفحة في الفيسبوك أو الإنستا.
  - موقع فيه المينو ورقم تواصل وأزرار طلب عبر واتساب يساعدهم يبانوا أكثر خصوصاً للزوار أو الناس لي تحب الديليفري.
  
  ### 3. 🧶 الحرفيين والمنتجين المحليين
  - يبيعوا الزرابي، الفخار، الحلويات... وما عندهم حتى تواجد رقمي.
  - موقع بسيط فيه صور المنتجات ومعلومات التواصل يساعدهم يبيعوا خارج الولاية.
  
  ### 4. 🧰 الفريلانسرز والخدمات المنزلية
  - الأساتذة، المصلحين، مدربين... أغلبهم ما يبانوش أونلاين.
  - موقع صغير فيه الخدمات، الأوقات، فورم الحجز يساعد بزاف في جذب الزبائن.
  
  ### 5. 🚀 الستارتاب المحلية
  - رغم كاين حركية في مراكز الابتكار، **كثير منهم ماعندهومش مواقع**.
  - يحتاجوا صفحات تعريفية تبين الخدمة، الفريق، والرؤية تاعهم خصوصاً إذا راهم يدوروا على مستثمرين.
  
  ---
  
  ## 💡 علاش هاذ القطاعات تحتاج مواقع
  
  - **الرقمنة راهي تطلع في عنابة**، كاين مبادرات جديدة تشجع على الرقمية.
  - وسائل التواصل وحدها ما تكفيش الناس تحب تشوف معلومات كاملة، تقييمات، وأزرار الطلب.
  - السياح، الطلبة، وحتى السكان يستعملوا Google باش يلقاو الخدمات اللي ماعندهش موقع كأنو مش موجود.
  
  ---
  
  ## 📊 نظرة سريعة
  
  | نوع العمل                      | مستوى الحاجة | علاش مهم                            |
  |-------------------------------|--------------|--------------------------------------|
  | محلات إلكترونيات              | عالي جداً    | ماعندهمش حضور رقمي، عندهم طلب كبير |
  | مطاعم وكافيهات                | عالي         | يحتاجوا للمينو، الطلب، والظهور     |
  | حرفيين ومحليين                | عالي         | ماعندهمش تواجد ولا بيع أونلاين     |
  | فريلانسرز وخدمات              | متوسط        | يحتاجوا يبانوا ويكسبوا الثقة       |
  | ستارتاب وأفكار جديدة          | عالي         | يحتاجوا مصداقية وظهور للمستثمرين  |
  
  ---
  
  ## ⚙️ خصائص موقع بسيط حسب القطاع
  
  - **محلات**: كاتالوج، الأسعار، فورم تواصل، خرائط
  - **الأكل**: المينو، الأوقات، فورم أو زر طلب
  - **الحرفيين**: صور، نبذة، زر واتساب
  - **فريلانسرز**: الخدمات، الأسعار، تقييمات
  - **ستارتاب**: صفحة تعريفية، القيمة، الفريق، CTA للمستثمرين
  
  ---
  
  ## 🎯 فرصة للمطورين
  
  إذا كنت مطور في عنابة، راهي عندك فرصة حقيقية:
  - عرض مواقع سريعة، رخيصة، وسهلة.
  - ركز على الفائدة: طلبات، زبائن، ظهور.
  - استهدف المحلات اللي الموقع يعطيهم ميزة.
  
  حتى موقع بصفحة وحدة يقدر يخليهم يبانوا محترفين.
  
  ---
  
  ## ✅ الكلمة الأخيرة
  
  عنابة راهي رايحة نحو الرقمنة لكن ببطء. كن المطور اللي يسرّع هاذ التغيير، محل بمحل.
  `,
    },
    {
        id: 29,
        lang: 'en',
        title: 'Top 7 Developer Tools Used in 2025',
        summary: 'A practical breakdown of the most used developer tools in 2025 from coding editors and API testers to design and deployment tools.',
        date: '2025-08-02',
        tags: ['developer tools', '2025', 'programming', 'tech', 'software'],
        slug: 'top-developer-tools-2025',
        author: authorMostefaBoudjema,
        coverImage: cover29,
        readingTime: '5 min read',
        published: true,
        category: 'Tech',
        updatedAt: '2025-08-02',
        metaDescription: 'Check out the 7 most popular tools developers are using in 2025, including VS Code, GitHub, Docker, and more. Stay updated with the modern dev stack.',
        excerpt: "Whether you're coding, testing APIs, or managing containers, these are the must-have tools developers rely on in 2025. Here's what you should be using.",
        content: `
  ## 🚀 Top 7 Developer Tools in 2025
  
  ### 1. 🖊️ Visual Studio Code (VS Code)
  - Still the go-to editor for most developers.
  - Packed with AI features like GitHub Copilot, IntelliCode, and better TypeScript/JS tooling.
  - The marketplace is thriving nearly every framework and language has dedicated extensions.
  
  ### 2. 🔗 GitHub
  - More than just version control it's your full dev platform.
  - GitHub Copilot X brings chat-style coding and PR suggestions.
  - GitHub Codespaces allows you to spin up entire dev environments in the cloud.
  
  ### 3. 📮 Postman
  - Still dominating API testing (REST, GraphQL, WebSockets).
  - New AI assistant writes test cases and auto-generates documentation.
  - Better workspace/team sharing makes it perfect for collab.
  
  ### 4. 🐳 Docker
  - A staple for deployment and containerized dev environments.
  - Works great with GitHub Actions, CI/CD, and cloud services.
  - Faster boot times and Docker Desktop enhancements in 2025.
  
  ### 5. 🎨 Figma
  - UI/UX design with real-time team collab.
  - Dev Mode gives developers full specs and ready-to-copy code.
  - No serious frontend workflow is complete without it.
  
  ### 6. ⚡ Bun
  - JavaScript runtime that’s faster than Node.js.
  - Comes with a built-in bundler, test runner, and package manager.
  - Gaining serious traction in JS/TS communities.
  
  ### 7. 💡 Raycast
  - A productivity launcher for macOS that’s replaced Spotlight for devs.
  - Run scripts, open GitHub PRs, trigger APIs all from your keyboard.
  - Tons of extensions and a growing dev community.
  
  ---
  
  ## 📊 At-a-Glance
  
  | Tool       | Primary Use             | Why It's Hot in 2025                          |
  |------------|--------------------------|-----------------------------------------------|
  | VS Code    | Code editing             | AI-powered, fast, deeply extensible           |
  | GitHub     | Collaboration & versioning | Copilot X, Codespaces, full dev platform    |
  | Postman    | API testing              | AI-powered test/docs, GraphQL support         |
  | Docker     | Containers & deployments | Dev-prod parity, streamlined CI/CD            |
  | Figma      | Design collaboration     | Dev Mode, UI specs, instant feedback          |
  | Bun        | JS runtime               | Fast, integrated tools, zero config           |
  | Raycast    | Productivity tool        | Script automation, API triggers, keyboard-first UX |
  
  ---
  
  ## 🧰 Bonus Picks Worth Mentioning
  
  - **Zed Editor** – blazing fast Rust-based code editor.
  - **Warp Terminal** – next-gen terminal with AI, autocomplete, and modern UI.
  - **Deno** – still alive, but Bun is taking its spotlight.
  
  ---
  
  ## ✅ Final Word
  
  If you’re building apps in 2025, these tools are part of the modern dev stack. Learn them, master them, and use them to ship faster and cleaner. No fluff just the tools that get things done.
    `,
    },
    {
        id: 30,
        lang: 'en',
        title: 'Most In-Demand Landing Page Types in 2025 (Global & Algeria)',
        summary: 'A practical look at the landing page types businesses are actively investing in worldwide and in Algeria. Use this insight to target the right clients.',
        date: '2027-08-05',
        tags: [
            'landing pages',
            'web design',
            'algeria',
            'freelance',
            '2025 trends',
        ],
        slug: 'landing-page-demand-2025',
        author: authorMostefaBoudjema,
        coverImage: cover30,
        readingTime: '5 min read',
        published: true,
        category: 'Web Design',
        updatedAt: '2027-08-05',
        metaDescription: 'Explore the most requested landing page types in 2025 globally and in Algeria. Know what clients are looking for and how to pitch effectively.',
        excerpt: 'Whether you’re building pages for SaaS startups or local Algerian clinics, these are the landing pages businesses are paying for in 2025. Here’s the list.',
        content: `
## 🌟 Most In-Demand Landing Pages in 2025

Whether you’re targeting global clients or small businesses in Algeria, these are the landing pages that actually convert and sell in 2025.

---

### 🌍 Global Landing Pages That Work

#### 1. 💻 SaaS Product Pages
The backbone of most startups. These pages push free trials, demos, or subscriptions.

**Key Features:**  
- Clear product benefits  
- Testimonials  
- Pricing plans  
- Integrations (Stripe, Calendly, Intercom)

---

#### 2. 🎤 Webinar & Event Pages
Used by marketers, influencers, and coaches to fill seats.

**What Works:**  
- Countdown timers  
- Speaker bios  
- One-click registration  

---

#### 3. 🛒 E-Commerce One-Product Pages
Perfect for ad campaigns promoting a single item.

**Must-Haves:**  
- Strong CTA  
- Product reviews  
- Scarcity tactics (limited time / stock)

---

#### 4. 🎯 Freelancer / Agency Landing Pages
These pages sell your services whether you’re a dev, designer, or content writer.

**Effective Structure:**  
- Services with pricing  
- Portfolio previews  
- Lead capture or WhatsApp button

---

#### 5. 📱 App Landing Pages
Drives downloads from the App Store or Google Play.

**Convert Better With:**  
- Screenshots  
- App demo videos  
- Quick feature highlights  

---

#### 6. 🎓 Online Course Pages
Used by coaches and training businesses to sell programs.

**Best Converting Layout:**  
- Course outline  
- Testimonials  
- Payment/booking CTA

---

### 🇩🇿 Most Requested Landing Pages in Algeria

#### 1. 🏥 Clinic & Doctor Pages
This is the most common niche in Algeria. Simple design. High ROI.

**What works:**  
- WhatsApp contact button  
- Clinic map/location  
- Services listed with icons

---

#### 2. 🏫 Private Schools & Language Centers
Schools want to collect leads for open classes or seasonal offers.

**Tips:**  
- Registration via WhatsApp  
- Class pricing  
- Images of classrooms/students

---

#### 3. 🏘️ Real Estate Projects
Agencies need mobile-first landing pages for Facebook/TikTok ad traffic.

**Important Elements:**  
- Image gallery  
- Financing section  
- Call button + WhatsApp

---

#### 4. 💇‍♀️ Aesthetic Clinics & Salons
Often promoted on Instagram with direct links to their landing pages.

**Add-ons that help:**  
- Before/after results  
- Pricing table  
- Quick “Book Now” CTA

---

#### 5. 👨‍💻 Freelancer Services
Young Algerian creatives (devs, editors, designers) need a clean landing page.

**Suggested Format:**  
- Services  
- Featured work  
- Lead capture via form or WhatsApp

---

#### 6. 🛍️ Product Landing Pages (TikTok/Facebook)
Used for trending products sold directly via social media.

**Conversion Boosters:**  
- Video + reviews  
- WhatsApp checkout  
- Social proof

---

## 📊 Quick Comparison

| Region  | Page Type                | Why It Converts                                  |
|---------|--------------------------|--------------------------------------------------|
| Global  | SaaS / App Pages         | Clear problem solving, easy signup               |
| Global  | Event / Webinar Pages    | Urgency, calendar sync, simple form              |
| Algeria | Clinic / Doctor Pages    | Mobile-first, WhatsApp contact is key            |
| Algeria | School Registration      | Local language, fast CTA, class info             |
| Algeria | Real Estate Listings     | Big images, financing CTA, WhatsApp messaging    |
| Algeria | Social Product Pages     | Made for ads, short and visual                   |

---

## ✅ Final Thoughts

If you're building or selling landing pages in 2025, focus on results not flashy designs. Algerian businesses care about **WhatsApp, speed, and simplicity**. Global clients care about **conversion and clarity**.

Need help building reusable landing page templates for these niches? Let's build them together.
`,
    },
    {
        id: 31,
        lang: 'ar',
        title: 'كيفاش تعرض خدماتك في تطوير المواقع وجه لوجه (دليل 2025)',
        summary: 'واش هي أفضل طريقة تهدر مع الناس وتعرض عليهم خدمة إنشاء موقع؟ هاد الدليل يعلمك كيفاش تقنع الزبون وجه لوجه وتخرج بخدمة.',
        date: '2027-08-05',
        tags: ['فريلانس', 'خدمة المواقع', 'الجزائر', 'كيف تبيع', 'مطوّر ويب'],
        slug: 'web-dev-pitch-2025-dz',
        author: authorMostefaBoudjema,
        coverImage: cover31,
        readingTime: '5 دقايق قراية',
        published: true,
        category: 'Freelancing',
        updatedAt: '2027-08-05',
        metaDescription: 'حاب تزيد عدد الزبائن وتخدم أكثر كمطوّر ويب؟ هاك طريقة مجرّبة وفعالة كيفاش تعرض خدمتك للناس وجه لوجه وتخليهم مهتمّين.',
        excerpt: 'ما تحتاجش إشهار فايسبوك ولا موقع ضخم باش تجيب الزبائن. خذ تليفونك، خدم شوية كروت، وروح دق على البيبان. هكا تبدأ.',
        content: `
## 🚪 كيفاش تعرض خدمة تطوير المواقع وجه لوجه في 2025

أنت فريلانس وتحب تزيد الزبائن؟  
أسهل طريقة اليوم، خصوصاً في الجزائر، هي: **دقّ الباب وعرّف بنفسك**.

الناس مازال تحب تشوفك وتفهم واش راك تقدم. وهاد الشي يخليك تبان محترف وثقة.

---

## 🧱 قبل ما تخرج

حضّر روحك مليح:

- ✅ لبسة نقية، عادية محترمة
- ✅ تليفون فيه نماذج من خدمتك (يفضل مواقع لعيادات أو محلات جزائرية)
- ✅ كارت بزناسي ولا ورقة صغيرة فيها:
  - اسمك والخدمة (مثلاً: "نخدم مواقع احترافية للعيادات والمحلات")
  - صور من خدمتك
  - رقمك على واتساب

---

## 🗣️ النص اللي تحكي بيه (أقل من 30 ثانية)

كي تفتح الباب، قول باحترام:

> **السلام عليكم، نعتذر نزعجك لحظة برك.**  
> **أنا مصطفى، نطوّر مواقع إلكترونية للمحلات والعيادات. نخليهم يبانوا محترفين في Google، والناس توصلهم بسهولة عبر WhatsApp. تحب تشوف مثال من خدمتي؟**

(هنا تخرج التليفون وتوريه موقع واحد خدمت عليه)

---

## 🔍 إذا بدا مهتم

هدر معاه ببساطة وركز على النتيجة:

### سقسيه:
- "عندكم موقع إلكتروني ولا مازال؟"
- "كاين ناس يسقسوكم على Google ولا Facebook؟"
- "تحب الزبائن يلقاوكم بسهولة ويبعثولكم في واتساب؟"

### عطيه عرض واضح:
> **"نخدمك صفحة احترافية بـ 5000 دج، فيها كلش: صور، معلومات، خريطة، زر اتصال بـ WhatsApp، وتكون خفيفة في التليفون. وتخلاص في 4-5 أيام فقط."**

---

## 🙏 وإذا ما حبّش

ماشي مشكل، خليه في خاطرو:

> "ماشي مشكل خويا، نخلي عندك الكارت تاعي، وإذا بدّلت رأيك ولا حبيت تزيد وجودك فالأنترنت، راني هنا. يعطيك الصحة."

---

## 📍 الناس اللي تقدر تستهدفهم

هاك بعض المجالات اللي تحتاج مواقع بزاف:

| المجال                | علاش يخدم معهم العرض                        |
|-----------------------|---------------------------------------------|
| 🏥 عيادات وأطباء       | يحبوا الناس تتواصل معاهم بالواتساب          |
| 💇‍♀️ صالونات تجميل     | يخدموا بالإشهار فالإنستا، يحتاجوا صفحة سريعة |
| 🏫 مدارس خاصة          | يسجلو التلاميذ ويحتاجوا ناس تتواصل معاهم   |
| 🏘️ عقارات              | عندهم عروض، ويحبوا صور وخريطة وتمويل        |
| 👨‍💻 فريلانسر جزائري     | يحب صفحة بسيطة فيها أعمالو                  |
| 🛍️ بيع منتجات ترند     | يخدموا على TikTok/Facebook يحتاجوا صفحة خفيفة|

---

## 🛠️ أدوات تعطيك أفضلية

- **زر WhatsApp مباشر**: خلي الزبون يبعث رسالة بلا ما يدور
- **خريطة Google Maps**: الناس تلقى المكان بسهولة
- **CTA واضح**: مثلاً “احجز الآن” أو “راسلنا في واتساب”

---

## ✅ الخلاصة

في 2025، الناس في الجزائر تبغي البساطة، السرعة، وWhatsApp.

ماشي ضروري تعقّد الأمور، بالعكس، زيد تبسّطها وتبان صادق ومحترف.  
روح دق على 5-6 محلات في النهار، ومع الوقت تبدأ تجيب خدمة وحدة وراء وحدة.

`,
    },
    {
        id: 32,
        lang: 'en',
        title: 'Jobs That Need a Website in 2025',
        summary: 'From freelancers to local clinics, here’s a breakdown of professions where having a website is no longer optional but essential for growth.',
        date: '2025-08-28',
        tags: ['websites', 'freelance', 'algeria', 'jobs', 'small business'],
        slug: 'jobs-that-need-website-2025',
        author: authorMostefaBoudjema,
        coverImage: cover32,
        readingTime: '6 min read',
        published: true,
        category: 'Web Design',
        updatedAt: '2025-08-28',
        metaDescription: 'Discover the jobs and professions that absolutely require a website in 2025 globally and in Algeria. Target the right clients by knowing who needs you most.',
        excerpt: 'Whether it’s a doctor, a freelancer, or a local shop owner, some jobs simply can’t thrive without a website. Here’s the list of professions where websites make the biggest impact in 2025.',
        content: `
## 🌐 Why Certain Jobs Need a Website

In 2025, social media is powerful but it’s not enough. If you rely only on Facebook, Instagram, or TikTok, you’re always at the mercy of algorithms. A website gives professionals **control, credibility, and a place to convert clients**.

Here are the jobs where having a website is not just nice to have it’s essential.

---

### 💼 Service-Based Professionals

If you sell knowledge or expertise, clients expect to Google you. No site = less trust.

**Examples:**  
- Freelancers (devs, designers, writers)  
- Consultants (business, marketing, finance)  
- Coaches (life, career, fitness)  
- Lawyers & Legal Advisors  
- Accountants & Tax Advisors  
- Therapists / Psychologists  

**Must-Haves:**  
- Service list  
- Testimonials  
- Booking/contact button  

---

### 🛍️ Product-Based Businesses

Selling products online or showcasing a catalog needs more than a Facebook post.

**Examples:**  
- Small retail shops  
- Jewelry makers  
- Clothing boutiques  
- Furniture stores  
- Local food vendors / restaurants  

**Must-Haves:**  
- Product gallery  
- Pricing  
- WhatsApp or checkout CTA  

---

### 🧑‍🎨 Creative Professionals

A portfolio website can make the difference between landing a client or being ignored.

**Examples:**  
- Web Developers  
- Graphic Designers  
- Photographers & Videographers  
- UI/UX Designers  
- Artists / Illustrators  
- Musicians / Bands  
- Authors  

**Must-Haves:**  
- Portfolio/work samples  
- About page  
- Contact form  

---

### 📚 Education & Knowledge Sharing

Teachers and content creators benefit massively from structured websites.

**Examples:**  
- Tutors & Language teachers  
- Online course creators  
- Bloggers  
- YouTubers / Content creators  
- Podcasters  

**Must-Haves:**  
- Course info or blog  
- Newsletter sign-up  
- Easy way to book/purchase  

---

### 🏥 Local Services

Most Algerian clients search Google or click ads. If your service is local you need a site.

**Examples:**  
- Doctors & Clinics  
- Dentists  
- Real Estate Agents  
- Barbers & Hair stylists  
- Plumbers / Electricians  
- Car mechanics  
- Cleaning services  

**Must-Haves:**  
- Location map  
- WhatsApp button  
- Services list with pricing  

---

### 🧑‍💼 Personal Branding

If you’re public-facing, a personal website boosts authority.

**Examples:**  
- Politicians  
- Public speakers  
- Influencers  
- Entrepreneurs  
- Job seekers (resume websites)  

**Must-Haves:**  
- About section  
- Media/press mentions  
- Contact info  

---

## 📊 Quick Snapshot

| Category              | Who Needs It Most         | Why It Matters                        |
|-----------------------|---------------------------|---------------------------------------|
| Services              | Lawyers, consultants      | Builds trust + easy booking            |
| Creative professionals| Designers, photographers  | Portfolio showcase + client leads      |
| Product businesses    | Shops, restaurants        | Online catalog + direct ordering       |
| Education             | Tutors, course creators   | Sell courses + collect registrations   |
| Local services        | Doctors, real estate      | Local SEO + WhatsApp contact           |
| Personal branding     | Politicians, influencers  | Authority + audience trust             |

---

## ✅ Final Thoughts

If you’re a freelancer or agency, these are the **exact niches to target in 2025**.  
- **Algeria-specific:** clinics, schools, real estate, and local shops.  
- **Global market:** SaaS, creative portfolios, consultants, and course creators.  

Bottom line: If the profession depends on trust, credibility, or lead generation a website isn’t optional anymore. It’s the front door to their business.
`,
    },
    {
        id: 32,
        lang: 'ar',
        title: 'الوظائف التي تحتاج موقع إلكتروني في 2025',
        summary: 'من المستقلين إلى العيادات المحلية، هذه نظرة عملية على المهن التي أصبح وجود موقع إلكتروني فيها ضرورة للنمو.',
        date: '2025-08-28',
        tags: [
            'مواقع إلكترونية',
            'عمل حر',
            'الجزائر',
            'مشاريع صغيرة',
            'ويب ديزاين',
        ],
        slug: 'jobs-need-website-2025-ar',
        author: authorMostefaBoudjema,
        coverImage: cover32,
        readingTime: '6 دقائق قراءة',
        published: true,
        category: 'تصميم مواقع',
        updatedAt: '2025-08-28',
        metaDescription: 'اكتشف الوظائف والمهن التي تحتاج فعليًا إلى موقع إلكتروني في 2025، سواء عالميًا أو في الجزائر. استهدف العملاء الصح عبر معرفة من يحتاجك أكثر.',
        excerpt: 'سواء طبيب، فريلانسير أو صاحب متجر محلي، هناك مهن لا يمكنها النجاح بدون موقع إلكتروني. هذه قائمة بالوظائف الأكثر حاجة لمواقع في 2025.',
        content: `
## 🌐 لماذا بعض المهن تحتاج موقع؟

في 2025، وسائل التواصل الاجتماعي مهمة، لكن وحدها غير كافية. إذا اعتمدت فقط على فيسبوك أو إنستغرام فأنت رهينة الخوارزميات. الموقع الإلكتروني يعطيك **مصداقية، تحكم، ومساحة لتحويل الزوار إلى عملاء**.

إليك المهن التي صار الموقع الإلكتروني فيها ضرورة.

---

### 💼 أصحاب الخدمات

إذا كنت تبيع خبرة أو استشارة، فالعميل يتوقع أن يجدك على غوغل. عدم وجود موقع = ثقة أقل.

**أمثلة:**  
- مستقلون (مطورين، مصممين، كتّاب)  
- مستشارون (أعمال، تسويق، مالية)  
- مدربون (حياة، لياقة، مهنة)  
- محامون  
- خبراء محاسبة وضرائب  
- أطباء نفسانيون ومعالجون  

**ما يجب أن يتوفر:**  
- قائمة الخدمات  
- آراء العملاء  
- زر حجز أو تواصل مباشر  

---

### 🛍️ أصحاب المنتجات

بيع منتج أو عرض كتالوج يحتاج أكثر من منشور على فيسبوك.

**أمثلة:**  
- محلات بيع بالتجزئة  
- صانعي المجوهرات  
- البوتيكات  
- متاجر الأثاث  
- المطاعم والوجبات المحلية  

**ما يجب أن يتوفر:**  
- صور المنتجات  
- الأسعار  
- زر شراء أو واتساب  

---

### 🧑‍🎨 المبدعون

الموقع الشخصي = بورتفوليو يفتح لك أبواب عمل جديدة.

**أمثلة:**  
- مطورو ويب  
- مصممو غرافيك  
- مصورون ومخرجون  
- مصممو واجهة وتجربة مستخدم  
- فنانون ورسامون  
- موسيقيون / فرق موسيقية  
- كتاب ومؤلفون  

**ما يجب أن يتوفر:**  
- عينات من الأعمال  
- صفحة تعريفية  
- وسيلة تواصل  

---

### 📚 التعليم وصناعة المحتوى

المدرسون وصناع المحتوى يستفيدون من مواقع منظمة.

**أمثلة:**  
- أساتذة خصوصيون ومعلمو لغات  
- أصحاب دورات تدريبية أونلاين  
- مدونون  
- يوتيوبرز  
- بودكاسترز  

**ما يجب أن يتوفر:**  
- معلومات الدورة أو المدونة  
- تسجيل بالنشرة البريدية  
- وسيلة شراء أو حجز  

---

### 🏥 الخدمات المحلية

أغلب العملاء في الجزائر يبحثون عبر غوغل أو إعلانات. لو خدمتك محلية، لازم يكون عندك موقع.

**أمثلة:**  
- أطباء وعيادات  
- أطباء أسنان  
- وكلاء عقارات  
- حلاقون وصالونات  
- سباكون وكهربائيون  
- ميكانيك سيارات  
- شركات تنظيف  

**ما يجب أن يتوفر:**  
- خريطة الموقع  
- زر واتساب مباشر  
- قائمة خدمات مع أسعار  

---

### 🧑‍💼 بناء العلامة الشخصية

الموقع يعطي مصداقية أكبر للشخصيات العامة.

**أمثلة:**  
- سياسيون  
- متحدثون عامون  
- مؤثرون  
- رواد أعمال  
- باحثون عن عمل (مواقع سيرة ذاتية)  

**ما يجب أن يتوفر:**  
- صفحة تعريفية  
- مقالات/مقابلات صحفية  
- معلومات تواصل  

---

## 📊 لمحة سريعة

| الفئة                | من يحتاجه أكثر          | لماذا مهم؟                              |
|----------------------|--------------------------|-----------------------------------------|
| الخدمات              | محامون، مستشارون        | بناء الثقة + حجز سهل                   |
| المبدعون             | مصممون، مصورون           | عرض الأعمال + جذب عملاء                |
| المنتجات             | متاجر، مطاعم             | كتالوج إلكتروني + طلب مباشر            |
| التعليم              | أساتذة، صناع دورات       | بيع الدورات + تسجيل سريع               |
| الخدمات المحلية      | أطباء، عقارات            | نتائج محلية + تواصل واتساب             |
| العلامة الشخصية      | مؤثرون، سياسيون          | مصداقية + ثقة الجمهور                  |

---

## ✅ الخلاصة

لو كنت مطور أو مصمم وتبحث عن عملاء في 2025، هذه هي **القطاعات التي عليك تستهدفها**:  
- **في الجزائر:** العيادات، المدارس الخاصة، العقارات، والمحلات.  
- **عالميًا:** الاستشاريون، المبدعون، صناع المحتوى، والمشاريع الناشئة.  

القاعدة بسيطة: أي مهنة تعتمد على **الثقة أو جمع العملاء** لازم يكون عندها موقع إلكتروني. هو الباب الأول لعملهم.
`,
    },
    {
        id: 33,
        lang: 'en',
        title: 'How Modern Clinic Management Systems Are Built in 2026',
        summary: 'A practical look at the architecture, features, and technologies behind modern clinic management platforms.',
        date: '2025-09-02',
        tags: [
            'Laravel',
            'Nuxt',
            'Healthcare',
            'Clinic Management',
            'Web Development',
        ],
        slug: 'modern-clinic-management-system-2026',
        author: authorMostefaBoudjema,
        coverImage: cover33,
        readingTime: '7 min read',
        published: true,
        category: 'System Development',
        updatedAt: '2026-05-07',
        metaDescription: 'Explore how modern clinic management systems are built in 2026 using Laravel, Nuxt, and scalable healthcare-focused architecture.',
        excerpt: 'Clinic management systems are no longer simple CRUD apps. Here’s what a modern medical platform looks like in 2026.',
        content: `
## 🩺 Why Clinics Need Modern Systems

In 2026, spreadsheets and paper-based workflows are no longer enough for clinics and medical centers. Modern healthcare businesses need fast, organized, and scalable systems to manage patients, appointments, consultations, and finances efficiently.

A good clinic management system improves both operational efficiency and patient experience.

---

## 👤 Patient Management & Medical History

The foundation of any medical platform is structured patient data.

**Core features usually include:**  
- Detailed patient profiles  
- Unique patient codes  
- Medical history tracking  
- Allergies and chronic diseases  
- Historical vitals monitoring  

Centralized patient records allow doctors to access important medical information instantly during consultations.

---

## 🏥 Consultations & Diagnostics

Modern consultation systems go beyond simple notes.

**Essential features:**  
- Physical examination records  
- Diagnosis management  
- ICD-10 integration  
- Digital prescriptions  
- Laboratory test management  

This creates a complete medical workflow that is easier to track, review, and maintain.

---

## 📅 Appointment & Queue Management

Scheduling is one of the biggest operational challenges for clinics.

**Modern systems typically provide:**  
- Smart appointment booking  
- Status management (Scheduled, Completed, Cancelled)  
- Real-time queue monitoring  
- Doctor schedule organization  
- Automated reminders  

Efficient scheduling reduces waiting times and improves clinic organization.

---

## 💰 Financial Tracking & Analytics

Financial management is just as important as clinical operations.

**Key capabilities include:**  
- Payment tracking  
- Multiple payment methods  
- Revenue analytics  
- Financial reporting  
- Patient and medication statistics  

Dashboards and analytics help clinic owners make better operational decisions.

---

## ⚙️ Recommended Tech Stack in 2026

Building a scalable healthcare platform requires a modern architecture.

### Backend
- Laravel 12/13  
- PHP 8.3+  
- Laravel Sanctum  
- Service-based architecture  
- Spatie Activity Log  

### Frontend
- Nuxt 4 + Vue 3  
- TypeScript  
- Pinia  
- TailwindCSS  
- Shadcn-Vue  

This stack provides strong performance, maintainability, and scalability for long-term development.

---

## 🎨 UX Matters More Than Ever

Even powerful systems fail if they are difficult to use.

That’s why modern medical platforms focus on:
- Responsive layouts  
- Dark/Light mode  
- Skeleton loaders  
- Fast search and autocomplete  
- Clean dashboards for doctors and staff  

The goal is to reduce friction and improve workflow speed.

---

## 📊 Quick Overview

| Section                  | Main Purpose                          |
|---------------------------|---------------------------------------|
| Patient Management        | Centralized medical records           |
| Consultations             | Diagnoses and prescriptions           |
| Appointments              | Scheduling and queue organization     |
| Financial Records         | Billing and revenue tracking          |
| Analytics                 | Reports and real-time statistics      |
| Staff Management          | Role-based access control             |

---

## ✅ Final Thoughts

Modern clinic management systems are no longer simple CRUD dashboards.

Healthcare platforms in 2026 require:
- Clean architecture  
- Strong security  
- Fast UX  
- Scalable infrastructure  
- Reliable data management  

With technologies like Laravel and Nuxt, developers can build robust healthcare systems that scale from small clinics to large medical centers.
`,
    },
    {
        id: 33,
        lang: 'ar',
        title: 'كيف تبني نظام إدارة عيادة حديث في 2026',
        summary: 'نظرة عملية على أهم المكونات التي يحتاجها أي نظام طبي حديث لإدارة المرضى، المواعيد، والفواتير بكفاءة.',
        date: '2025-09-02',
        tags: ['Laravel', 'Nuxt', 'أنظمة طبية', 'إدارة عيادات', 'تطوير ويب'],
        slug: 'modern-clinic-management-system-2026-ar',
        author: authorMostefaBoudjema,
        coverImage: cover33,
        readingTime: '7 دقائق قراءة',
        published: true,
        category: 'تطوير الأنظمة',
        updatedAt: '2026-05-07',
        metaDescription: 'تعرف على المكونات الأساسية لبناء نظام إدارة عيادات حديث باستخدام Laravel و Nuxt، مع إدارة المرضى، المواعيد، والوصفات الطبية.',
        excerpt: 'أنظمة إدارة العيادات لم تعد مجرد CRUD بسيط. هذه نظرة على كيف يتم بناء منصة طبية حديثة وقابلة للتوسع في 2026.',
        content: `
## 🩺 لماذا تحتاج العيادات إلى أنظمة حديثة؟

في 2026، الاعتماد على الملفات الورقية أو جداول Excel لم يعد عمليًا. العيادات الحديثة تحتاج إلى نظام متكامل يساعد الأطباء والموظفين على إدارة المرضى، المواعيد، والوصفات بشكل سريع وآمن.

النظام الجيد لا يوفر الوقت فقط، بل يحسن تجربة المريض ويقلل الأخطاء الطبية والإدارية.

---

## 👤 إدارة المرضى والسجل الطبي

أهم جزء في أي نظام طبي هو إدارة بيانات المرضى بشكل منظم.

**ما يجب أن يدعمه النظام:**  
- معلومات المريض الأساسية  
- رقم مريض فريد  
- التاريخ الطبي والحساسيات  
- الأمراض المزمنة والعمليات السابقة  
- تتبع العلامات الحيوية مع الوقت  

وجود سجل طبي مركزي يسهل على الطبيب الوصول إلى كل المعلومات أثناء الاستشارة.

---

## 🏥 إدارة الاستشارات والوصفات

الاستشارة الطبية ليست مجرد ملاحظة قصيرة، بل عملية متكاملة.

**الخصائص الأساسية:**  
- تسجيل الفحص والتشخيص  
- دعم أكواد ICD-10  
- وصفات طبية رقمية  
- ربط الأدوية بقاعدة بيانات  
- طلبات التحاليل الطبية  

هذا يجعل المتابعة الطبية أوضح وأسهل للطبيب والمريض معًا.

---

## 📅 المواعيد وتنظيم العيادة

إدارة المواعيد من أكثر المشاكل شيوعًا في العيادات التقليدية.

**النظام الحديث يجب أن يوفر:**  
- حجز المواعيد  
- إدارة الحالات (مؤكد، مكتمل، ملغي)  
- نظام Queue مباشر  
- تنظيم وقت الأطباء  
- إشعارات وتذكيرات  

كل هذا يقلل الفوضى داخل العيادة ويحسن تجربة الاستقبال.

---

## 💰 الإدارة المالية والإحصائيات

الجانب المالي مهم بنفس أهمية الجانب الطبي.

**ما يجب توفره:**  
- تسجيل المدفوعات  
- طرق دفع متعددة  
- متابعة الإيرادات اليومية والشهرية  
- إحصائيات المرضى والأدوية  
- رسوم بيانية وتقارير مباشرة  

لوحة تحكم جيدة تساعد صاحب العيادة على اتخاذ قرارات أفضل.

---

## ⚙️ التقنيات المناسبة في 2026

بناء نظام طبي حديث يحتاج Stack قوي وقابل للتوسع.

### Backend
- Laravel 12/13  
- Laravel Sanctum  
- Services + Resources Architecture  
- Spatie Activity Log  

### Frontend
- Nuxt 4 + Vue 3  
- TypeScript  
- Pinia  
- TailwindCSS  
- Shadcn-Vue  

هذا النوع من المعمارية يجعل النظام سريع، قابل للصيانة، وسهل التطوير مستقبلًا.

---

## 🎨 تجربة المستخدم مهمة جدًا

حتى أقوى الأنظمة تفشل لو كانت معقدة.

لهذا الأنظمة الحديثة تعتمد على:
- تصميم Responsive  
- Dark/Light Mode  
- Skeleton Loaders  
- بحث سريع وAutocomplete  
- واجهات بسيطة للأطباء والاستقبال  

الهدف أن يكون النظام سريع التعلم والاستخدام.

---

## 📊 لمحة سريعة

| القسم                  | الوظيفة الأساسية                  |
|-------------------------|-----------------------------------|
| إدارة المرضى            | حفظ وتتبع السجل الطبي             |
| الاستشارات              | التشخيص والوصفات والتحاليل         |
| المواعيد                | تنظيم الحجوزات والطوابير          |
| الإدارة المالية         | الفواتير والإيرادات               |
| الإحصائيات              | تقارير وتحليلات مباشرة            |
| إدارة المستخدمين        | صلاحيات للأطباء والموظفين         |

---

## ✅ الخلاصة

بناء نظام إدارة عيادات في 2026 لم يعد مجرد CRUD تقليدي.  
الأنظمة الطبية الحديثة تحتاج إلى:
- Architecture نظيفة  
- UX سريع وواضح  
- أمان عالي للبيانات  
- أداء قوي وقابلية للتوسع  

ومع استخدام Laravel + Nuxt يمكن بناء منصة طبية احترافية تدعم العيادات الصغيرة وحتى المراكز الطبية الكبيرة.
`,
    },
    {
        id: 34,
        lang: 'en',
        title: 'How to Find Freelance Clients on LinkedIn as a Laravel Developer',
        summary: 'A straight-to-the-point guide for Laravel developers to land freelance work using LinkedIn covering profile optimization, networking, content strategy, and outreach.',
        date: '2025-09-17',
        tags: [
            'freelance',
            'laravel',
            'linkedin',
            'web development',
            'business',
        ],
        slug: 'find-freelance-clients-linkedin-laravel',
        author: authorMostefaBoudjema,
        coverImage: cover34,
        readingTime: '6 min read',
        published: true,
        category: 'Freelancing',
        updatedAt: '2025-09-17',
        metaDescription: 'Practical steps for Laravel developers to get freelance clients on LinkedIn: optimize your profile, grow your network, post valuable content, and reach out effectively.',
        excerpt: 'Want freelance Laravel projects? Here’s a pragmatic LinkedIn playbook to attract and convert clients from sharpening your profile to sending smart outreach messages.',
        content: `
## 🚀 Overview

LinkedIn is more than a résumé site it's a client-finding machine when used correctly.  
If you’re a Laravel web developer looking for freelance projects, here’s a **practical, no-fluff strategy**.

---

## 1️⃣ Optimize Your Profile

- **Headline:** Make it client-focused, not just “Laravel Developer.”  
  *Example:* \`Freelance Laravel Developer | Building custom web apps & SaaS solutions\`
- **About Section:** Show the problems you solve.  
  *“I help startups build scalable web apps using Laravel and Vue.js, delivering MVPs in weeks.”*
- **Portfolio:** Add screenshots, live links, or case studies with measurable results.

---

## 2️⃣ Grow a Targeted Network

- Connect with **decision-makers**: founders, CTOs, product managers, and marketing agencies that outsource projects.  
- Personalize connection requests:  
  *“Hi [Name], I see you’re working on [project]. I build custom Laravel solutions and would love to connect.”*

---

## 3️⃣ Post Valuable Content

- Share **mini case studies**: e.g., “Built a booking system saving a clinic 10 hours/week.”  
- Post Laravel or Vue tips and workflow tricks.  
- Comment meaningfully on startup or tech posts to get noticed.

---

## 4️⃣ Use LinkedIn Search & Filters

- Search phrases like “Looking for Laravel developer” or “Hiring web developer.”  
- Filter by location, industry, or titles such as Founder, CTO, Product Manager.  
- Send concise outreach messages:  
  *“Hi [Name], I specialize in Laravel and Vue.js and have helped similar businesses launch their platforms quickly. Interested in a short call?”*

---

## 5️⃣ Join & Engage in Groups

- Groups like “Freelance Developers” or “Startup Founders” are full of leads.  
- Offer advice, answer questions, and position yourself as an expert.

---

## 6️⃣ Showcase Work & Social Proof

- Pin a portfolio post or a problem/solution story to your profile.  
- Request LinkedIn recommendations from past clients.

---

## 💡 Quick Tips

- Focus on **value**, not hard selling.  
- Use a consistent posting schedule (even 1–2 posts/week).  
- Track which messages or posts get responses and refine.

---

## ✅ Final Thoughts

Finding freelance clients on LinkedIn isn’t about spamming messages it’s about **visibility, credibility, and targeted outreach**.  
Polish your profile, build a relevant network, share useful content, and approach leads strategically.  
Do this consistently, and projects will start finding you.
`,
    },
    {
        id: 35,
        lang: 'en',
        title: 'How to Set Up Docker for a Laravel Project (Apache & MySQL)',
        summary: 'Step-by-step guide to containerize a Laravel app with Docker using Apache and MySQL. Covers Dockerfile creation, docker-compose setup, environment configuration, and common fixes.',
        date: '2025-09-26',
        tags: ['laravel', 'docker', 'apache', 'mysql', 'devops'],
        slug: 'docker-setup-laravel-apache-mysql',
        author: authorMostefaBoudjema,
        coverImage: cover35,
        readingTime: '7 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2027-09-26',
        metaDescription: 'Learn how to run Laravel inside Docker with Apache and MySQL. This practical guide shows you how to write the Dockerfile, configure docker-compose, set environment variables, and troubleshoot common errors.',
        excerpt: 'A clear, no-fluff tutorial on Dockerizing Laravel with Apache and MySQL. From Dockerfile to docker-compose and database configuration, this guide gets your app running in containers fast.',
        content: `
## 🚀 Overview

Docker makes Laravel development consistent across any machine.  
Here’s a pragmatic guide to run a **Laravel app in Docker with Apache and MySQL**.

---

## 1️⃣ Prerequisites

- Docker & Docker Compose installed  
- Existing Laravel project (or run \`laravel new myapp\`)

---

## 2️⃣ Project Structure

laravel-app/
├─ Dockerfile
├─ docker-compose.yml
├─ .env
└─ ... (Laravel files)

yaml
Copy code

---

## 3️⃣ Create the Dockerfile

Add a \`Dockerfile\` to the project root:

\`\`\`dockerfile
FROM php:8.2-apache

# Required PHP extensions
RUN docker-php-ext-install pdo pdo_mysql

# Enable Apache rewrite
RUN a2enmod rewrite

# Copy project files
COPY . /var/www/html
WORKDIR /var/www/html

# Permissions
RUN chown -R www-data:www-data /var/www/html \\
    && chmod -R 755 /var/www/html

EXPOSE 80
\`\`\`

---

## 4️⃣ docker-compose.yml

Create \`docker-compose.yml\`:

\`\`\`yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "8080:80"
    volumes:
      - .:/var/www/html
    depends_on:
      - db

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: laravel
      MYSQL_USER: laravel
      MYSQL_PASSWORD: laravel
    volumes:
      - db_data:/var/lib/mysql

volumes:
  db_data:
\`\`\`


---

## 5️⃣ Update .env

Match database settings:

\`\`\`
DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=laravel
DB_PASSWORD=laravel
\`\`\`

---

## 6️⃣ Build & Run

From the root folder:

\`\`\`bash
docker compose up -d --build
\`\`\`

- App: **http://localhost:8080**  
- MySQL: port 3306 inside the \`db\` container.

---

## 7️⃣ Run Migrations

\`\`\`bash
docker compose exec app php artisan migrate
\`\`\`

---

## 8️⃣ Common Fixes

- **403 Forbidden:** Check \`public\` folder exists and permissions are correct.  
- **DB connection errors:** Ensure \`DB_HOST=db\` matches the service name.

---

## ✅ Done

You now have a fully Dockerized Laravel app running Apache & MySQL ready for local development or production tweaks.
`,
    },
    {
        id: 36,
        lang: 'ar',
        title: 'الدليل الشامل للمبتدئين على لينكدإن في 2026',
        summary: 'خطة عملية لبناء حضور قوي على لينكدإن خطوة بخطوة، من الصفر إلى جذب العملاء والفرص المهنية بشكل مستمر.',
        date: '2026-05-05',
        tags: [
            'لينكدإن',
            'العلامة الشخصية',
            'عمل حر',
            'التسويق الشخصي',
            'LinkedIn',
        ],
        slug: 'linkedin-beginners-guide-2026-ar',
        author: authorMostefaBoudjema,
        coverImage: cover36,
        readingTime: '7 دقائق قراءة',
        published: true,
        category: 'التسويق الشخصي',
        updatedAt: '2026-05-05',
        metaDescription: 'تعلم كيف تبني حساب لينكدإن قوي في 2026 عبر استراتيجية مجربة للنشر، التعليقات، بناء العلاقات وتحويل المتابعين إلى عملاء.',
        excerpt: 'إذا كنت تريد استخدام لينكدإن لجذب فرص عمل أو عملاء حقيقيين، فهذا الدليل العملي يشرح لك ما يجب فعله يوميًا وأسبوعيًا لتحقيق نتائج فعلية.',
        content: `

## 🚀 لماذا لينكدإن مهم اليوم؟

لينكدإن لم يعد مجرد منصة للبحث عن وظيفة.  
في 2026 أصبح **أقوى منصة لبناء السمعة المهنية وجذب العملاء والفرص**.

هذا الدليل مبني على تجربة طويلة مع آلاف الحسابات ونتائج حقيقية، وليس نصائح نظرية.

📌 احفظ هذا الدليل وارجع إليه دائمًا.

---

## ✅ 1. قبل كل شيء... اتخذ القرار

النجاح على لينكدإن لا يحدث خلال أسبوع.

🔹 **القاعدة الذهبية:**  
التزم لمدة **6 أشهر على الأقل** دون انقطاع.

لينكدإن = استثمار طويل الأمد في اسمك الشخصي.

---

## ✍️ 2. كم مرة يجب أن تنشر؟

ابدأ بالبساطة.

📌 في البداية:
- منشور واحد أسبوعيًا يكفي
- ثم انتقل تدريجيًا إلى **3–5 منشورات أسبوعيًا كحد أقصى**

💡 **معادلة المحتوى المثالية:**

- 60% محتوى تعليمي → يثبت خبرتك
- 30% محتوى شخصي → يبني الثقة
- 10% محتوى عام → يزيد الوصول

🔴 قاعدة مهمة:  
**لا تنشر فقط من أجل النشر. انشر عندما تملك قيمة حقيقية.**

---

## 💬 3. التعليقات أهم من النشر اليومي

أكبر خطأ يرتكبه المبتدئون هو التركيز فقط على المنشورات.

التعليقات الذكية يمكن أن تعطيك وصولًا أكبر من منشور كامل.

أنشئ 4 قوائم للتفاعل اليومي:

✅ العملاء المحتملون (ICPs)  
الأشخاص الذين قد يحتاجون خدماتك.

✅ الزملاء (Peers)  
للاستفادة من شبكة علاقاتهم.

✅ المؤثرون الكبار  
التفاعل المبكر يزيد ظهورك.

✅ مجتمعك الخاص  
أشخاص في نفس مستواك يبنون معك الرحلة.

🎯 الهدف المثالي:
**5 إلى 10 تعليقات يوميًا.**

💡 اجعل كل تعليق كأنه منشور صغير.

---

## 👤 4. طوّر حسابك الشخصي أولًا

زيادة الزيارات لا تعني شيئًا إذا كان ملفك ضعيفًا.

قبل أي استراتيجية محتوى، تأكد من:

- صورة احترافية
- عنوان واضح يشرح ماذا تفعل
- وصف شخصي يركز على القيمة التي تقدمها
- أمثلة أعمال أو نتائج

ملفك الشخصي هو صفحة الهبوط الخاصة بك.

---

## 📩 5. قدّم عروضك يوميًا (بذكاء)

لينكدإن ليس منصة محتوى فقط… بل منصة علاقات.

📌 تقديم عرض = التواصل عبر الرسائل الخاصة (DMs).

أفضل أشخاص للتواصل معهم:

- من علّق على منشوراتك
- من تفاعل مع محتواك
- زوار ملفك الشخصي
- عملاؤك المحتملون

🔴 الخطأ القاتل:
البيع من أول رسالة.

بدلًا من ذلك:

- أرسل رسالة شخصية
- استخدم صوت أو فيديو قصير
- شارك فيديو توضيحي سريع (Loom)
- الهدف = **حجز مكالمة** وليس البيع مباشرة

---

## 🎁 نصائح احترافية إضافية

✅ لا تذكر المؤثرين فقط للحصول على وصول  
✅ ركّز على زوار الملف الشخصي أكثر من مشاهدات المنشورات  
✅ ألغِ متابعة 5–10 حسابات يوميًا لتنظيف الخلاصة  
✅ علّق فقط على محتوى يدعم علامتك الشخصية  
✅ تابع صناع المحتوى في الأسواق التي تستهدفها  
✅ قدّم المساعدة بدون انتظار مقابل  
✅ الكرم الرقمي يعود دائمًا بفرص أكبر

---

## 📊 خطة عمل بسيطة

| النشاط | التكرار |
|--------|---------|
| نشر محتوى | 3 مرات أسبوعيًا |
| التعليق | يوميًا |
| تحسين الملف الشخصي | مرة شهريًا |
| رسائل تواصل | يوميًا |
| تحليل النتائج | أسبوعيًا |

---

## ✅ الخلاصة

لينكدإن ليس لعبة أرقام، بل لعبة **ثقة واستمرارية**.

إذا التزمت بهذه القواعد:
- تنشر بذكاء  
- تتفاعل بانتظام  
- تبني علاقات حقيقية  

ستتحول المنصة تدريجيًا إلى مصدر فرص وعملاء دائم.

🚀 السؤال الحقيقي ليس:  
"هل لينكدإن يعمل؟"

بل:  
**هل أنت مستعد للالتزام طويل المدى؟**
`,
    },
    {
        id: 37,
        lang: 'en',
        title: 'Which LinkedIn Posts Web Developers Should Target for Profile Views & Engagement',
        summary: 'A practical breakdown of the types of LinkedIn posts web developers should comment on to increase visibility, engagement, and profile clicks.',
        date: '2026-05-06',
        tags: [
            'LinkedIn',
            'Web Development',
            'Personal Branding',
            'Career Growth',
            'Freelancing',
        ],
        slug: 'linkedin-posts-web-developers-engagement',
        author: authorMostefaBoudjema,
        coverImage: cover37,
        readingTime: '5 minutes read',
        published: true,
        category: 'Career Growth',
        updatedAt: '2026-05-06',
        metaDescription: 'Discover the exact types of LinkedIn posts web developers should target to boost profile views, attract recruiters, and increase engagement in 2026.',
        excerpt: 'If you’re a web developer, commenting randomly on LinkedIn won’t help. Here are the exact post types that actually drive profile views and engagement.',
        content: `
## 🚀 Why targeting matters on LinkedIn

If your goal is **profile views and meaningful engagement as a web developer**, commenting everywhere is a waste of effort.  
You need to focus on posts where your input naturally adds value and the audience is active.

---

## 1) 💥 Technical debates (highest ROI)

These posts get massive engagement because developers love arguing opinions.

Look for:
- “React vs Vue vs Angular in 2026”
- “Is frontend dead?”
- “AI will replace developers?”
- “Freelancing vs full-time dev”

👉 Why it works:
High comment activity + recruiters and devs actively reading threads.

👉 How to comment:
Don’t just agree add insight or nuance.

Example:
> “The real issue usually isn’t the framework, it’s state management complexity and architecture decisions.”

---

## 2) 📈 Viral learning posts (best for reach)

Look for:
- “I built X in 7 days”
- “10 JavaScript tricks you didn’t know”
- “Full-stack roadmap for beginners”

👉 Why it works:
Beginners + junior devs = high curiosity = profile clicks.

👉 How to comment:
Add improvement, optimization, or alternative approach.

Example:
> “Nice project. You could reduce load time significantly by caching API responses earlier in the flow.”

---

## 3) 🧠 Code breakdown / debugging posts (highest trust)

Look for:
- code snippets
- architecture diagrams
- bug fixes
- performance optimization threads

👉 Why it works:
Developers respect practical insights → stronger profile credibility.

👉 How to comment:
Add edge cases or performance improvements.

Example:
> “Good fix. This could also prevent race conditions if you debounce the API call before state update.”

---

## 4) 💼 Hiring & job market posts (hidden goldmine)

Look for:
- “Why junior devs can’t get jobs”
- “We are hiring frontend devs”
- “Remote jobs are saturated”

👉 Why it works:
Recruiters + founders are reading comments carefully.

👉 How to comment:
Be thoughtful, not emotional.

---

## 5) 🔥 Trending tech opinions (high visibility)

Look for posts about:
- AI replacing developers
- Next.js vs backend frameworks
- monolith vs microservices

👉 Why it works:
These posts get boosted by LinkedIn algorithm due to debate volume.

---

## ❌ What NOT to target

- Low engagement posts (0–5 likes)
- Generic motivational content (“Keep grinding 💪”)
- Overcrowded viral comments where you won’t stand out
- Direct self-promotion threads

---

## ⚡ Simple rule

Only comment if:
- Post has **50+ likes**
- Active comment section
- Technical or controversial topic

---

## 🔥 Bonus strategy

Don’t stop at commenting.

👉 Reply to replies under your comment

That’s where:
- algorithm boosts your visibility
- profile clicks increase significantly
- real conversations happen

`,
    },
    {
        id: 38,
        lang: 'ar',
        title: 'Laravel Rust و Laravel Go: كل ما أُعلن عنه وماذا يعني لمطوري PHP',
        summary: 'ملخص واضح لإعلان Laravel عن إطاري عمل جديدين بلغتي Rust و Go، وتوسّع Laravel Cloud، وما الذي يتغيّر (وما الذي لا يتغيّر) لمطوري Laravel PHP.',
        date: '2026-12-08',
        tags: [
            'Laravel',
            'Laravel Rust',
            'Laravel Go',
            'PHP',
            'أخبار التقنية',
        ],
        slug: 'laravel-rust-and-laravel-go-announcement-ar',
        author: authorMostefaBoudjema,
        coverImage: cover38,
        readingTime: '5 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-08',
        metaDescription: 'تعرف على إعلان Laravel Rust و Laravel Go بنسخة بيتا، وتوسّع Laravel Cloud لدعم Rails وDjango وGo وRust، وماذا يعني ذلك لمطوري Laravel PHP.',
        excerpt: 'في أيام قليلة أعلنت Laravel عن إطاري عمل جديدين خارج PHP. إليك الخلاصة السريعة: ما هما، وما الجديد في Laravel Cloud، وهل يجب أن تقلق إن كنت تعمل بـ PHP؟',
        content: `

## 🚀 ماذا حدث بالضبط؟

في بداية ديسمبر 2026 أعلنت Laravel عن خطوة كبيرة: الخروج من عالم PHP.

✅ **Laravel Rust:** إطار عمل مفتوح المصدر بلغة Rust، متاح الآن بنسخة **بيتا**.
✅ **Laravel Go:** إطار عمل كامل (Full-Stack) بلغة Go، صدرت أول نسخة بيتا منه بعد Laravel Rust بيوم واحد.
✅ **Laravel Cloud:** أصبحت تشغّل تطبيقات Rails وDjango وGo وRust، بالإضافة إلى Laravel وSymfony وNode وغيرها.

---

## 🦀 ما هو Laravel Rust؟

هو إطار عمل يقدّم لمطوري Rust نفس تجربة "البطاريات المرفقة" التي اعتاد عليها مطورو Laravel: بدل أن تقضي أولى ساعات المشروع في ربط الـ Router والـ ORM والـ Queue والمصادقة، تبدأ مباشرة في بناء الميزة الأولى.

📌 تقول Laravel إنه صُمّم من الصفر ولم يُنقل سطرًا بسطر من Laravel PHP، وإنه ينتج **ملفًا تنفيذيًا واحدًا** يعمل بدون مفسّر (Interpreter) وبدون دورة إقلاع.

---

## 🐹 ما هو Laravel Go؟

إطار عمل مبني مباشرة على مكتبة net/http القياسية في Go وعلى الـ goroutines، **بدون أي إطار ويب خارجي** تحته. يتضمن:

- التوجيه (Routing) والـ Middleware
- الجلسات والمصادقة
- نماذج قاعدة البيانات
- الطوابير والبريد
- سير العمل (Workflows)
- أدوات الاختبار

ويدعم Inertia.js مع React وVue وSvelte.

---

## ☁️ ما الجديد في Laravel Cloud؟

تقول Laravel إن الفرق اليوم تخلط بين أكثر من إطار عمل في المنتج الواحد، لذلك أصبحت المنصة تكتشف إطار عملك تلقائيًا بعد رفع المستودع وتملأ أوامر البناء والتشغيل. كما أُضيف خادم **Cloud MCP** يسمح لوكلاء البرمجة بإدارة تطبيقاتك ونشراتك.

---

## 🐘 وماذا عن Laravel PHP؟

🔴 **لا شيء يتغيّر.** Laravel PHP يبقى مدعومًا بالكامل، وحصل في نفس الإعلان على أداتين مفتوحتي المصدر للعمل مع وكلاء الذكاء الاصطناعي: Agent Kit وConverse.

---

## ⚠️ تنبيه مهم

كلا الإطارين في **مرحلة بيتا**. توقّع حوافّ خشنة وتغييرات كاسرة قبل الإصدار 1.0. جرّبهما في مشاريع تجريبية أولًا.

---

## 📚 المصادر

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/blog/introducing-laravel-for-go
- laravel.com/go
`,
    },
    {
        id: 39,
        lang: 'ar',
        title: 'Laravel Rust أم Laravel Go: أيهما تتعلم أولًا؟',
        summary: 'مقارنة عملية بين إطاري Laravel الجديدين من حيث الفلسفة والصيغة وسرعة التعلم، مع توصية حسب خلفيتك كمطور.',
        date: '2026-12-09',
        tags: [
            'Laravel Rust',
            'Laravel Go',
            'Rust',
            'Go',
            'مقارنة',
        ],
        slug: 'laravel-rust-vs-laravel-go-which-to-learn-ar',
        author: authorMostefaBoudjema,
        coverImage: cover39,
        readingTime: '6 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-09',
        metaDescription: 'مقارنة بين Laravel Rust وLaravel Go: الفلسفة، الصيغة، منحنى التعلم، ومتى تختار كل واحد منهما كمطور Laravel PHP.',
        excerpt: 'إطاران جديدان من Laravel وسؤال واحد: أيهما أبدأ به؟ نقارن بينهما بهدوء ونعطيك إطارًا للقرار.',
        content: `

## 🤔 لماذا إطاران وليس واحدًا؟

أوضح Taylor Otwell أن Go وRust يقدّمان قفزة كبيرة في الأداء مقارنة بـ Laravel PHP، لكن كل لغة لها شخصية مختلفة، ولذلك جاء Laravel Go بتوازن مختلف عن Laravel Rust.

---

## ⚖️ المقارنة السريعة

| الجانب | Laravel Rust | Laravel Go |
|--------|--------------|------------|
| الحالة | بيتا، مفتوح المصدر | بيتا |
| الفلسفة | تصميم من الصفر، مع قدر من "السحر" في الصيغة | Go اصطلاحي 100% دون محاولة تحويلها إلى شيء آخر |
| الأساس | ملف تنفيذي واحد بلا مفسّر | مكتبة net/http القياسية وgoroutines |
| التعلم | منحنى أصعب (الملكية والاستعارة) | منحنى أسهل وصيغة بسيطة |
| زمن البناء | أطول عادة | سريع |

📌 تصف Laravel الفرق بأن Go تتنازل عن جزء من "سحر" Rust مقابل سرعة تجميع عالية واستهلاك أقل للمساحة وصيغة بسيطة.

---

## 🧭 متى تختار Laravel Go؟

✅ تريد الوصول لتطبيق يعمل بسرعة
✅ فريقك متنوع ولا يملك خبرة Rust
✅ تبني تطبيقًا مع واجهة Vue أو React عبر Inertia
✅ تفضّل صيغة مباشرة يسهل قراءتها

## 🧭 متى تختار Laravel Rust؟

✅ تريد ضمانات أكثر وقت التجميع
✅ لديك خبرة أو رغبة حقيقية في تعلم Rust
✅ تبني خدمة حساسة للأداء والموثوقية

---

## 💡 توصيتي كمطور Laravel PHP

هذا رأي شخصي وليس معلومة رسمية: إن كنت قادمًا من PHP فابدأ بـ **Laravel Go**. الصيغة أبسط، وزمن الدخول إلى أول تطبيق أقصر، وستتعلم المفاهيم نفسها (التوجيه، النماذج، الطوابير) بسرعة أكبر. اترك Rust لمرحلة لاحقة عندما تحتاج فعلًا لما تقدمه.

---

## ⚠️ تذكير

الإطاران في مرحلة بيتا. لا تبنِ عليهما نظام إنتاج حساسًا قبل أن تختبرهما جيدًا.

## 📚 المصادر

- laravel.com/blog/introducing-laravel-for-go
- laravel.com/rust
`,
    },
    {
        id: 40,
        lang: 'ar',
        title: 'هل مات Laravel PHP؟ لماذا الإجابة هي لا',
        summary: 'مع إطلاق Laravel Rust وLaravel Go ظهر قلق كبير عند مطوري PHP. نفكّك المخاوف ونوضّح ما قالته Laravel فعلًا.',
        date: '2026-12-10',
        tags: [
            'Laravel',
            'PHP',
            'مستقبل PHP',
            'Laravel Rust',
            'Laravel Go',
        ],
        slug: 'is-laravel-php-dead-ar',
        author: authorMostefaBoudjema,
        coverImage: cover40,
        readingTime: '5 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-10',
        metaDescription: 'هل ينتهي Laravel PHP بعد إطلاق Laravel Rust وLaravel Go؟ نوضح الحقائق، وما قالته Laravel، وكيف تحمي مسارك المهني كمطور.',
        excerpt: 'عنوان الأخبار يوحي بأن Laravel تترك PHP. الحقيقة أبسط من ذلك. هذا ما يجب أن تعرفه قبل أن تقلق.',
        content: `

## 😨 المخاوف الشائعة

بعد إعلان Laravel Rust وLaravel Go بدأ السؤال ينتشر بين المطورين: هل سيُهمَل PHP؟ هل أتعلم لغة جديدة الآن؟

دعنا نفصل بين الانطباع والمعلومة.

---

## ✅ ما قالته Laravel صراحة

📌 **Laravel PHP مدعوم ومُصان بالكامل.** وفي نفس يوم الإعلان حصل على أداتين مفتوحتي المصدر هما Agent Kit وConverse لتشغيل وكلاء الذكاء الاصطناعي.

📌 فكرة الإعلان أن فرقًا كثيرة، ومنها فرق Laravel نفسها وعملاؤها، تكتب Go وRust بجانب PHP، والهدف هو نقل **نفس الفلسفة** إلى هذه اللغات، وليس استبدال PHP.

---

## 🧠 لماذا ما زال PHP منطقيًا؟

- أغلب التطبيقات (لوحات تحكم، أنظمة إدارة، APIs عادية) لا تحتاج إلى أداء مضاعف
- منظومة Laravel الحالية ناضجة: Filament، Livewire، Inertia، والحزم الجاهزة
- سرعة التطوير في PHP عالية جدًا لمشاريع العملاء

---

## 📈 أين يفيدك التوسّع؟

ظهور Go وRust داخل عائلة Laravel يعني أنك تستطيع في مشروع واحد أن تحتفظ بـ PHP للجزء الإداري، وتستخدم لغة أسرع للأجزاء الحساسة. والمفاهيم التي تعرفها (التوجيه، الـ Middleware، النماذج، الطوابير) ستبدو مألوفة.

---

## 🎯 ماذا تفعل الآن؟

1. استمر في PHP، فلا يوجد ما يستدعي الاستعجال
2. جرّب Laravel Go في مشروع جانبي لتكوين رأي شخصي
3. تعلّم أساسيات Go كاستثمار منخفض التكلفة

---

## ✅ الخلاصة

الإعلان **توسيع** لعائلة Laravel وليس نهاية لـ PHP. اسأل نفسك بدل ذلك: ما المشروع الذي يستفيد فعلًا من لغة أسرع؟

## 📚 المصادر

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
`,
    },
    {
        id: 41,
        lang: 'ar',
        title: 'قراءة أرقام Laravel Rust بدون مبالغة: ماذا تعني فعلًا؟',
        summary: 'نحلّل أرقام الأداء المعلنة لـ Laravel Rust مقارنة بـ Rocket وBeego وRails وDjango وLaravel PHP، ونوضّح حدود هذه الأرقام.',
        date: '2026-12-11',
        tags: [
            'Laravel Rust',
            'الأداء',
            'Benchmarks',
            'Rust',
            'PHP',
        ],
        slug: 'laravel-rust-benchmarks-explained-ar',
        author: authorMostefaBoudjema,
        coverImage: cover41,
        readingTime: '6 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-11',
        metaDescription: 'تحليل أرقام أداء Laravel Rust: 1,774 طلب في الثانية مقابل Rocket وBeego وRails وDjango، وهل تعني أن تترك PHP؟',
        excerpt: 'الأرقام لافتة، لكن أي رقم بلا سياق قد يضللك. نشرح كيف تقرأ هذه النتائج وما الأسئلة التي يجب أن تطرحها.',
        content: `

## 📊 الأرقام المعلنة

بحسب اختبارات أجرتها Laravel نفسها:

| الإطار | اللغة | أقصى طلبات في الثانية | زمن الاستيقاظ بعد التوقف (ms) |
|--------|-------|------------------------|-------------------------------|
| Laravel Rust | Rust | 1,774 | 154 |
| Rocket | Rust | 1,623 | 156 |
| Beego | Go | 1,596 | 154 |
| Rails | Ruby | 253 | 259 |
| Django | Python | 183 | 350 |

وتقول Laravel أيضًا إن Laravel Rust عالج **18 ضعف** أقصى طلبات في الثانية مقارنة بـ Laravel PHP على نفس التطبيق ونفس النسخة.

---

## 🔍 ماذا نفهم من الجدول؟

✅ Laravel Rust يقع في نفس الحي مع أطر Rust وGo الراسخة مثل Rocket وBeego، وليس متفوقًا عليها بفارق ضخم
✅ الفارق الكبير هو مع Rails وDjango وPHP، أي مع اللغات المفسَّرة
✅ زمن الاستيقاظ بعد التوقف (Scale to Zero) جيد، وهذا مهم للتطبيقات الصغيرة التي تنام عند غياب الزوار

---

## ⚠️ الأسئلة التي يجب أن تطرحها

🔴 **من أجرى الاختبار؟** هذه أرقام الشركة نفسها، وليست دراسة مستقلة.
🔴 **ما نوع التطبيق؟** اختبار تطبيق بسيط لا يمثل بالضرورة تطبيقك.
🔴 **أين عنق الزجاجة عندك؟** في أغلب تطبيقات الأعمال، تكون قاعدة البيانات أو الشبكة هي المشكلة وليست لغة الـ Backend.

---

## 💡 قاعدة عملية

قبل أن تبدّل لغة بسبب الأداء:

1. قِس تطبيقك الحالي وحدد أين يضيع الوقت
2. حسّن الاستعلامات والكاش أولًا
3. إن بقيت المشكلة في معالجة الطلبات نفسها، ففكّر في Go أو Rust

---

## ✅ الخلاصة

الأرقام مشجعة وتستحق التجربة، لكنها نقطة بداية للاختبار وليست سببًا كافيًا لإعادة كتابة تطبيق يعمل جيدًا. أعد القياس على تطبيقك أنت.

## 📚 المصادر

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- phparch.com (تغطية الإعلان)
`,
    },
    {
        id: 42,
        lang: 'ar',
        title: 'بناء API مع Laravel Go: الخطوات الأولى والبنية',
        summary: 'جولة عملية في بنية مشروع Laravel Go وملفات التوجيه (Web وAPI) وأول Routes ومتطلبات التشغيل، لتبدأ API بسرعة.',
        date: '2026-12-12',
        tags: [
            'Laravel Go',
            'API',
            'Go',
            'Routing',
            'تعليمي',
        ],
        slug: 'building-api-with-laravel-go-getting-started-ar',
        author: authorMostefaBoudjema,
        coverImage: cover42,
        readingTime: '7 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-12',
        metaDescription: 'دليل بداية لبناء API مع Laravel Go: المتطلبات، ملفات التوجيه، تعريف Routes، الـ Middleware، وربط قاعدة البيانات.',
        excerpt: 'كيف تبدو بنية مشروع Laravel Go؟ وأين تضع Routes الخاصة بالـ API؟ هذه نقطة البداية.',
        content: `

## 🧰 المتطلبات

حسب التوثيق الرسمي تحتاج إلى:

- لغة **Go** بإصدار 1.27 أو أحدث
- **Node.js** و**Git**

📌 تذكير: Laravel Go في مرحلة بيتا، وقد تحدث تغييرات كاسرة قبل الإصدار 1.0.

---

## 🗂️ ملفات التوجيه

تعيش الـ Routes في دالتين داخل حزمة routes هما **Web** و **API**، ويُمرَّران إلى Laravel من ملف bootstrap/app.go:

\`\`\`go
package bootstrap

import (
    laravel "go.laravel.com"

    "app/routes"
)

func Options() laravel.Options {
    return laravel.Options{
        Routes: laravel.Routes{
            Web:    routes.Web,
            API:    routes.API,
            Health: "/up",
        },
    }
}
\`\`\`

لاحظ المسار Health على /up: نقطة جاهزة لمراقبة الصحة خلف Load Balancer.

---

## 🛣️ تعريف أول Routes

الـ Route يربط مسارًا بدالة معالجة (Handler). المثال التالي من التوثيق (لدالة Web)، والشكل نفسه تتوقعه في دالة API:

\`\`\`go
func Web(route *routing.Router, cfg *config.Config) {
    route.Get("/users", users.Index)
    route.Get("/users/{user}", users.Show)
    route.Post("/users", users.Store)
}
\`\`\`

والـ Handler دالة تستقبل الطلب وتعيد استجابة:

\`\`\`go
route.Get("/greeting", func(r *web.Request) *web.Response {
    return web.Text("Hello World")
})
\`\`\`

📌 لإرجاع JSON راجع قسم الاستجابات (Responses) في التوثيق للحصول على الدالة المناسبة، فلا أريد أن أخمّن اسمها هنا.

---

## 🛡️ الـ Middleware

يمكنك ربط Middleware بـ Route معيّن، مثل التحقق من توقيع Webhook:

\`\`\`go
route.Middleware(stripe.VerifySignature{}).Post("/webhooks/stripe", webhooks.Stripe)
\`\`\`

---

## 🗄️ قاعدة البيانات

يأتي المشروع مضبوطًا افتراضيًا على PostgreSQL، وتستطيع التبديل إلى SQLite أو MySQL باستبدال الـ Driver في bootstrap/app.go واستيراد الحزمة المناسبة (go.laravel.com/db/sqlite أو go.laravel.com/db/mysql).

---

## ✅ التحقق من المدخلات

يصف Laravel Go البيانات القادمة (نماذج وJSON) كـ **Go structs** عادية مع وسوم json ودالة Rules، ويوفّر validation.Sometimes للتمييز بين حقل لم يُرسل وحقل أُرسل بقيمة null في طلبات PATCH.

---

## 🚀 البناء والتشغيل

\`\`\`bash
npm run build
go build -o app .
./app
\`\`\`

النتيجة ملف تنفيذي واحد جاهز للنشر.

---

## ✅ الخطوة التالية

ابدأ بمورد واحد (مثل users)، واكتب له Index وShow وStore، ثم أضف التحقق والـ Middleware. نصيحتي أن تبني نسخة مصغّرة من API لديك قبل أن تقرر الانتقال.

## 📚 المصادر

- laravel.com/go/docs
- laravel.com/go/docs/routing
`,
    },
    {
        id: 43,
        lang: 'ar',
        title: 'Laravel Go مع Inertia: واجهات Vue وReact على Backend بلغة Go',
        summary: 'كيف يدعم Laravel Go مكتبة Inertia مع React وVue وSvelte، وما الإعداد الافتراضي، وكيف تعمل مع SSR.',
        date: '2026-12-13',
        tags: [
            'Laravel Go',
            'Inertia',
            'Vue',
            'React',
            'Full-Stack',
        ],
        slug: 'laravel-go-inertia-vue-react-ar',
        author: authorMostefaBoudjema,
        coverImage: cover43,
        readingTime: '6 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-13',
        metaDescription: 'تعلم كيف يعمل Laravel Go مع Inertia وReact وVue: الإعداد الافتراضي، تعريف صفحات Inertia في Routes، والتصيير من جهة الخادم SSR.',
        excerpt: 'تريد واجهة Vue أو React حديثة دون أن تبني API منفصلًا؟ Laravel Go يدعم Inertia من الصندوق.',
        content: `

## 🔌 ما هي Inertia ولماذا تهم؟

Inertia تتيح لك بناء تطبيق صفحة واحدة (SPA) باستخدام Vue أو React دون بناء API منفصل: التوجيه والمصادقة وتحميل البيانات تبقى في الخادم، والمتصفح يستلم تطبيقًا كاملًا.

وقد جاء Laravel Go مع Inertia **مدمجة**، ويدعم React وVue وSvelte.

---

## 🧱 الإعداد الافتراضي

حسب التوثيق، التطبيق الجديد يأتي مجهزًا بـ:

- Inertia
- React مع TypeScript
- Tailwind
- Vite Plus

📌 إن كنت من فريق Vue فراجع قسم اختيار الواجهة في التوثيق لمعرفة طريقة تفعيل Vue بدل React.

---

## 🛣️ صفحة Inertia من الـ Route مباشرة

عندما تكون الصفحة ثابتة (لا تحتاج معالجة)، يمكن للـ Route أن يعرض مكوّن Inertia بنفسه:

\`\`\`go
route.Inertia("/pricing", "Pricing")
\`\`\`

أما إذا احتجت بيانات من قاعدة البيانات فيمكن أن تمرر نتائج الاستعلام إلى صفحة Inertia من الـ Handler، وهذه نقطة قوة: نماذج Go تعمل كـ structs عادية ويمكن تمريرها للصفحة.

---

## ⚡ التصيير من جهة الخادم (SSR)

لتفعيل SSR:

1. عيّن المتغير INERTIA_SSR=true
2. ابنِ التطبيق بالأمر npm run build:ssr بدل npm run build
3. شغّل الملف bootstrap/ssr/app.js عبر Node بجانب تطبيقك

\`\`\`bash
npm run build:ssr
go build -o app .
node bootstrap/ssr/app.js
./app
\`\`\`

📌 يعني ذلك أن النشر سيتضمن عمليتين: ملف Go التنفيذي وعملية Node للـ SSR.

---

## 🧠 لماذا هذا المزيج جذاب؟

✅ Backend سريع بلغة مترجمة
✅ نفس تجربة Inertia التي تعرفها في Laravel PHP
✅ فريق الواجهة يعمل كما اعتاد بـ Vue أو React
✅ لا حاجة لطبقة API إضافية لتطبيقات الواجهة

---

## ⚠️ ملاحظات

- ما زال الإطار في بيتا
- راجع قسم Inertia في التوثيق لتفاصيل مشاركة البيانات المشتركة (Shared Props) والـ Forms

## 📚 المصادر

- laravel.com/go
- laravel.com/go/docs/0.x/installation
`,
    },
    {
        id: 44,
        lang: 'ar',
        title: 'Laravel Rust لمطوري PHP: خريطة المفاهيم ومسار التعلم',
        summary: 'ما الذي ينتقل معك من خبرتك في Laravel، وما الذي ستتعلمه من جديد في Rust، وخطة تعلم عملية قبل تجربة Laravel Rust.',
        date: '2026-12-14',
        tags: [
            'Laravel Rust',
            'Rust',
            'تعلم Rust',
            'PHP',
            'مسار تعلم',
        ],
        slug: 'laravel-rust-for-php-developers-ar',
        author: authorMostefaBoudjema,
        coverImage: cover44,
        readingTime: '7 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-14',
        metaDescription: 'دليل لمطوري Laravel PHP للانتقال إلى Laravel Rust: المفاهيم المشتركة، ما يجب تعلمه في Rust، وخطة عملية من الصفر.',
        excerpt: 'Rust لغة مختلفة جدًا عن PHP. هذه خريطة تساعدك على معرفة ما تعرفه أصلًا وما يجب أن تتعلمه.',
        content: `

## 🎯 الفكرة

Laravel Rust موجّه بوضوح لمطوري Rust الذين يريدون تجربة Laravel، ولمطوري Laravel الذين انتقلوا إلى Rust ويفتقدون "طريقة Laravel". والسؤال: كيف ينتقل مطور PHP إليه؟

---

## ✅ ما تعرفه أصلًا

المفاهيم التي تعلمتها في Laravel لن تضيع:

- التوجيه (Routing) وفكرة الـ Controller والـ Middleware
- النماذج وقواعد البيانات والعلاقات
- الطوابير والمهام المجدولة
- المصادقة والصلاحيات
- ترتيب المشروع وفلسفة "ابدأ من الميزة"

📌 تقول Laravel إن مشكلة Rust التي يحلها الإطار هي قضاء الساعات الأولى في ربط Router وORM وQueue ومصادقة بنفسك.

---

## 🦀 ما ستتعلمه من جديد

هذه مفاهيم عامة في Rust ستواجهها حتمًا:

1. **الملكية (Ownership) والاستعارة (Borrowing):** من يملك القيمة ومن يستعيرها، وهذا أكبر فرق عن PHP
2. **الأنواع الصارمة:** كل شيء له نوع ويُتحقق منه وقت التجميع
3. **Result وOption:** التعامل مع الأخطاء والقيم الفارغة بدل الاستثناءات وnull
4. **الـ Traits:** تشبه الواجهات (Interfaces) لكن أقوى
5. **البرمجة غير المتزامنة (async):** أساسية في تطبيقات الويب

---

## 🗺️ خطة تعلم من 4 أسابيع

| الأسبوع | الهدف |
|---------|-------|
| 1 | أساسيات Rust: المتغيرات، الأنواع، الدوال، الملكية |
| 2 | Result وOption والـ Traits ومعالجة الأخطاء |
| 3 | async وبناء برنامج صغير يتعامل مع HTTP |
| 4 | تجربة Laravel Rust في مشروع صغير وقراءة التوثيق |

---

## 🚀 كيف تبدأ مع الإطار

- الحزمة منشورة على crates.io باسم laravel-rust
- التوثيق والمعلومات على laravel.com/rust

📌 الإطار جديد وبيتا، وتقول Laravel نفسها إن عليك توقع بعض الحوافّ الخشنة.

---

## ✅ الخلاصة

لن تبدأ من الصفر: الفلسفة مألوفة، والجديد هو اللغة نفسها. ابدأ بالأساسيات ثم جرّب الإطار.

## 📚 المصادر

- laravel.com/rust
- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
`,
    },
    {
        id: 45,
        lang: 'ar',
        title: 'تطبيقات الوقت الحقيقي مع Laravel Go: البث وReverb وLive Props',
        summary: 'كيف يوفّر Laravel Go بثّ الأحداث عبر WebSockets مع خادم Reverb مكتوب بـ Go، وقنوات خاصة وحضورية، وخاصية Live Props في Inertia.',
        date: '2026-12-15',
        tags: [
            'Laravel Go',
            'Reverb',
            'WebSockets',
            'الوقت الحقيقي',
            'Inertia',
        ],
        slug: 'laravel-go-realtime-reverb-live-props-ar',
        author: authorMostefaBoudjema,
        coverImage: cover45,
        readingTime: '6 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-15',
        metaDescription: 'تعلم ميزات الوقت الحقيقي في Laravel Go: بث الأحداث، قنوات public وprivate وpresence، خادم Reverb، وLive Props مع Inertia.',
        excerpt: 'إشعارات فورية، دردشة، لوحات تتحدث وحدها... كيف يتعامل Laravel Go مع الوقت الحقيقي دون أن تبني نظام WebSockets بنفسك.',
        content: `

## ⚡ الوقت الحقيقي بدون عناء

من أكثر ما يرهق المطور بناء نظام WebSockets من الصفر. يحاول Laravel Go إزالة هذا العبء بثلاث قطع مترابطة.

---

## 📡 1. بث الأحداث (Broadcasting)

يمكن لأي حدث (Event) أن يُبثّ عبر WebSockets. تنفّذ الدالة **BroadcastOn** على الـ struct الخاص بالحدث لتحدد القنوات، ويدعم الإطار:

- قنوات **عامة** (Public)
- قنوات **خاصة** (Private)
- قنوات **حضورية** (Presence)

ويتولى Laravel تفويض القنوات وتسليم الرسائل عبر Reverb وعبر الطابور (Queue). وتُفوَّض القنوات الخاصة والحضورية بنفس أدوات الطلب المستخدمة في معالجات HTTP.

---

## 🖥️ 2. خادم Reverb بلغة Go

يتضمن الإطار خادم **Reverb** مكتوبًا بلغة Go:

- محليًا: تشغّله بنفسك أثناء التطوير
- للإنتاج: تنتقل إلى Reverb المُدار على Laravel Cloud

---

## 🌐 3. الواجهة الأمامية

في React تشترك في القناة الخاصة وتتعامل مع الأحداث الواردة عبر الـ Hook المسمى **useEcho** من مكتبة Laravel Echo.

---

## 🔄 4. Live Props: صفحات تحدّث نفسها

من أجمل الميزات: تربط حدث بث بخاصية (Prop) في صفحة Inertia باستخدام **inertia.Live**. وعندما يُطلق الحدث، تحدّث المتصفحات المتصلة تلك الخاصية وحدها تلقائيًا عبر WebSockets، دون كتابة كود WebSocket يدوي.

---

## 💡 أفكار تطبيقية لمشاريعك

| الفكرة | الاستخدام |
|--------|-----------|
| لوحة طلبات | تحدّث الطلبات الجديدة فورًا |
| إشعارات داخل التطبيق | قنوات خاصة لكل مستخدم |
| غرفة دردشة | قنوات Presence لمعرفة المتصلين |
| لوحة مزاد | تحديث السعر الأعلى لحظيًا |

---

## ⚠️ ملاحظات

- ما زال الإطار في بيتا
- راجع قسمي Broadcasting وLive Props في التوثيق للصيغة الدقيقة

## 📚 المصادر

- laravel.com/go
- laravel.com/blog/introducing-laravel-for-go
`,
    },
    {
        id: 46,
        lang: 'ar',
        title: 'نشر تطبيقات Go وRust وRails وDjango على Laravel Cloud',
        summary: 'دليل لفهم دعم Laravel Cloud الجديد متعدد اللغات: اكتشاف الإطار تلقائيًا، الطوابير، الدومينات، وخطوات نشر تطبيق Go.',
        date: '2026-12-16',
        tags: [
            'Laravel Cloud',
            'النشر',
            'Go',
            'Rust',
            'DevOps',
        ],
        slug: 'deploy-go-rust-rails-django-laravel-cloud-ar',
        author: authorMostefaBoudjema,
        coverImage: cover46,
        readingTime: '6 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-16',
        metaDescription: 'تعرف على دعم Laravel Cloud الجديد لـ Go وRust وRails وDjango: الاكتشاف التلقائي، الطوابير، النشر، وCloud MCP.',
        excerpt: 'Laravel Cloud لم تعد منصة PHP فقط. ما الأطر المدعومة، وكيف يعمل النشر، وما الذي يجب الانتباه له؟',
        content: `

## ☁️ Laravel Cloud تتجاوز PHP

أصبحت Laravel Cloud تشغّل تطبيقات: Laravel وSymfony وRails وDjango وFastAPI وFlask وExpress وNestJS وHono وNext.js وNuxt وTanStack Start وGo وRust.

📌 ترفع المستودع، فتكتشف المنصة الإطار وتملأ أوامر البناء والتشغيل تلقائيًا.

---

## 🧩 ما الذي تقدمه المنصة؟

✅ موارد مُدارة وتحجيم تلقائي (Autoscaling) وعمّال (Workers) لكل إطار
✅ تسجيل دومين من داخل المنصة أو ربط دومين تملكه، مع DNS وTLS
✅ حدود إنفاق تُضبط لكل بيئة
✅ بقاء المهام المجدولة والطوابير تعمل حتى عندما ينام التطبيق

---

## 📬 الطوابير: فرق مهم

| الإطار | الطوابير |
|--------|----------|
| Laravel, Symfony, Rails, Laravel Rust | طوابير مُدارة تتوسع مع حجم الأعمال المتراكمة |
| Python, Go, Node | تشغّل المهام الخلفية على Worker clusters |

📌 يعني ذلك أن تطبيق Laravel Go يحتاج لتهيئة مختلفة للمهام الخلفية عن تطبيق Laravel Rust.

---

## 🐹 نشر تطبيق Laravel Go

التوثيق يصف الخطوات المحلية للبناء:

\`\`\`bash
npm run build
go build -o app .
./app
\`\`\`

وبعدها توجّه خدمة المراقبة أو الـ Load Balancer إلى مسار الصحة /up. أما على Cloud فاتبع قسم النشر في التوثيق.

---

## 🤖 Cloud MCP

ميزة جديدة تسمح لوكلاء البرمجة مثل Claude وCursor وChatGPT بالاطلاع على تطبيقاتك وبيئاتك ونشراتك وإدارتها نيابة عنك.

⚠️ فكّر جيدًا في الصلاحيات التي تمنحها لأي وكيل قبل ربطه بنشراتك.

---

## 🏢 للفرق الحساسة

ما زالت Laravel Private Cloud متاحة للفرق التي تحتاج عُقدًا مخصصة وعزلًا للامتثال.

---

## ✅ الخلاصة

إن كنت تدير أكثر من إطار في منتج واحد، فهذا التوحيد قد يختصر عليك الكثير من عمل الـ DevOps. لكن قارن التكلفة والحدود مع خياراتك الحالية قبل الانتقال.

## 📚 المصادر

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/go/docs
`,
    },
    {
        id: 47,
        lang: 'ar',
        title: 'متى تبقى على PHP ومتى تنتقل إلى Go أو Rust؟ إطار للقرار',
        summary: 'إطار عملي يساعدك على اتخاذ قرار اللغة لمشروعك القادم، مع الحلول الهجينة وأسئلة يجب أن تجيب عنها قبل الانتقال.',
        date: '2026-12-17',
        tags: [
            'Laravel',
            'PHP',
            'Go',
            'Rust',
            'معمارية البرمجيات',
        ],
        slug: 'php-vs-go-vs-rust-decision-framework-ar',
        author: authorMostefaBoudjema,
        coverImage: cover47,
        readingTime: '7 دقائق قراءة',
        published: true,
        category: 'تطوير الويب',
        updatedAt: '2026-12-17',
        metaDescription: 'متى تستخدم Laravel PHP ومتى تنتقل إلى Laravel Go أو Laravel Rust؟ إطار قرار عملي وحلول هجينة للمشاريع.',
        excerpt: 'الأسئلة الصحيحة أهم من اللغة الأسرع. هذا إطار بسيط للقرار، مع فكرة الدمج بين PHP وGo أو Rust.',
        content: `

## 🧭 ابدأ من المشكلة وليس من اللغة

بعد إطلاق Laravel Rust وLaravel Go، يغريك الأداء. لكن اللغة وسيلة، والسؤال الأول دائمًا: ما المشكلة التي أحاول حلها؟

هذا المقال رأيي الشخصي مبني على المعلومات المعلنة، وليس توصية رسمية من Laravel.

---

## ❓ 6 أسئلة قبل أن تقرر

1. **هل الأداء هو عنق الزجاجة فعلًا؟** قِس أولًا، فقد تكون المشكلة في الاستعلامات أو الكاش
2. **ما خبرة فريقك؟** تعلّم لغة جديدة له كلفة في الوقت والأخطاء
3. **ما حجم الأحمال؟** كثير من التطبيقات لن تصل لحدود PHP أبدًا
4. **هل تحتاج الوقت الحقيقي أو معالجة ثقيلة؟** هنا يتألق Go وRust
5. **ما مدى نضج الحزم التي تعتمد عليها؟** منظومة PHP أنضج بكثير حاليًا
6. **هل تتحمل مخاطر البيتا؟** كلا الإطارين جديد وقد يتغير قبل 1.0

---

## 📊 جدول قرار مبسط

| الحالة | اقتراح |
|--------|--------|
| لوحات تحكم وأنظمة إدارة وتطبيقات CRUD | PHP مع Laravel |
| API بحمل كبير أو زمن استجابة حساس | جرّب Laravel Go |
| خدمة حساسة وتريد ضمانات أكثر وقت التجميع | جرّب Laravel Rust |
| مشروع قائم يعمل جيدًا | لا تُعد كتابته دون سبب قوي |

---

## 🔀 الحل الهجين

لا يجب أن تختار لغة واحدة. يمكنك:

- إبقاء PHP للوحة الإدارة والمنطق التجاري المعقد
- كتابة الخدمات الحساسة للأداء بـ Go أو Rust
- نشر الجميع على منصة واحدة، وهذا ما تقترحه Laravel Cloud الجديدة

⚠️ لكن الهجين يعني تعقيدًا أكبر في الصيانة، فلا تلجأ إليه إلا لسبب واضح.

---

## 🧪 كيف تجرّب بأمان؟

1. اختر خدمة صغيرة منفصلة (Webhook مثلًا)
2. أعد كتابتها بـ Laravel Go في مشروع تجريبي
3. قارن الأداء والتعقيد مع النسخة الحالية
4. قرّر بناءً على أرقامك أنت

---

## ✅ الخلاصة

لا يوجد إطار "أفضل" مطلقًا. اختر الأداة التي تحل مشكلتك بأقل تعقيد، وجرّب الجديد بجرعات صغيرة.

## 📚 المصادر

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/blog/introducing-laravel-for-go
`,
    },
    {
        id: 48,
        lang: 'en',
        title: 'Laravel Rust and Laravel Go: Everything Announced and What It Means for PHP Developers',
        summary: 'A clear summary of Laravel’s announcement of two new frameworks for Rust and Go, the expansion of Laravel Cloud, and what changes (and what doesn’t) for Laravel PHP developers.',
        date: '2026-12-08',
        tags: [
            'Laravel',
            'Laravel Rust',
            'Laravel Go',
            'PHP',
            'Tech News',
        ],
        slug: 'laravel-rust-and-laravel-go-announcement-en',
        author: authorMostefaBoudjema,
        coverImage: cover38,
        readingTime: '5 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-08',
        metaDescription: 'Learn about the Laravel Rust and Laravel Go beta announcements, Laravel Cloud’s new support for Rails, Django, Go and Rust, and what it means for Laravel PHP developers.',
        excerpt: 'In just a few days Laravel announced two new frameworks beyond PHP. Here is the quick rundown: what they are, what is new in Laravel Cloud, and whether PHP developers should worry.',
        content: `

## 🚀 What exactly happened?

In early December 2026, Laravel made a big move: stepping outside the PHP world.

✅ **Laravel Rust:** an open-source framework for Rust, available now in **beta**.
✅ **Laravel Go:** a full-stack framework for Go, whose first beta shipped one day after Laravel Rust.
✅ **Laravel Cloud:** it now runs Rails, Django, Go and Rust apps, alongside Laravel, Symfony, Node and others.

---

## 🦀 What is Laravel Rust?

It is a framework that gives Rust developers the same "batteries included" experience Laravel developers are used to. Instead of spending the first hours of a project wiring together a router, an ORM, a queue and authentication, you start on your first feature right away.

📌 Laravel says it was designed from scratch rather than ported line by line from Laravel PHP, and that it produces **a single binary** that runs with no interpreter and no boot cycle.

---

## 🐹 What is Laravel Go?

A full-stack framework built directly on Go’s standard net/http package and goroutines, with **no third-party web framework** underneath. It includes:

- Routing and middleware
- Sessions and authentication
- Database models
- Queues and mail
- Workflows
- Testing helpers

It also supports Inertia.js with React, Vue and Svelte.

---

## ☁️ What is new in Laravel Cloud?

Laravel says teams now mix more than one framework in a single product, so the platform detects your framework after you push your repository and fills in the build and start commands. A new **Cloud MCP** server also lets coding agents manage your apps and deployments.

---

## 🐘 What about Laravel PHP?

🔴 **Nothing changes.** Laravel PHP remains fully maintained and supported, and the same announcement gave it two new open-source tools for working with AI agents: Agent Kit and Converse.

---

## ⚠️ An important warning

Both frameworks are in **beta**. Expect rough edges and breaking changes before 1.0. Try them on side projects first.

---

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/blog/introducing-laravel-for-go
- laravel.com/go
`,
    },
    {
        id: 49,
        lang: 'en',
        title: 'Laravel Rust vs Laravel Go: Which One Should You Learn First?',
        summary: 'A practical comparison of Laravel’s two new frameworks in terms of philosophy, syntax and learning curve, with a recommendation based on your background.',
        date: '2026-12-09',
        tags: [
            'Laravel Rust',
            'Laravel Go',
            'Rust',
            'Go',
            'Comparison',
        ],
        slug: 'laravel-rust-vs-laravel-go-which-to-learn-en',
        author: authorMostefaBoudjema,
        coverImage: cover39,
        readingTime: '6 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-09',
        metaDescription: 'Laravel Rust vs Laravel Go compared: philosophy, syntax, learning curve, and when a Laravel PHP developer should pick each one.',
        excerpt: 'Two new Laravel frameworks and one question: which one do I start with? We compare them calmly and give you a decision framework.',
        content: `

## 🤔 Why two frameworks instead of one?

Taylor Otwell explained that Go and Rust both deliver a big jump in performance over Laravel PHP, but each language has its own personality, which is why Laravel Go takes a different balance than Laravel Rust.

---

## ⚖️ Quick comparison

| Aspect | Laravel Rust | Laravel Go |
|--------|--------------|------------|
| Status | Beta, open source | Beta |
| Philosophy | Designed from scratch, with some "magic" in the syntax | 100% idiomatic Go, no attempt to turn Go into something else |
| Foundation | Single binary, no interpreter | Standard net/http library and goroutines |
| Learning | Steeper curve (ownership and borrowing) | Gentler curve and simple syntax |
| Build time | Usually longer | Fast |

📌 Laravel describes the difference this way: Go gives up a bit of Rust’s "magic" in exchange for very fast compile times, low disk usage and simple syntax.

---

## 🧭 When to choose Laravel Go

✅ You want a working application quickly
✅ Your team is mixed and has no Rust experience
✅ You are building an app with a Vue or React frontend through Inertia
✅ You prefer straightforward syntax that is easy to read

## 🧭 When to choose Laravel Rust

✅ You want more guarantees at compile time
✅ You have real experience with, or interest in, Rust
✅ You are building a performance-sensitive or reliability-critical service

---

## 💡 My recommendation as a Laravel PHP developer

This is a personal opinion, not official information: if you are coming from PHP, start with **Laravel Go**. The syntax is simpler, the time to a first working app is shorter, and you will pick up the same concepts (routing, models, queues) faster. Leave Rust for later, when you actually need what it offers.

---

## ⚠️ Reminder

Both frameworks are in beta. Do not build a critical production system on them before testing thoroughly.

## 📚 Sources

- laravel.com/blog/introducing-laravel-for-go
- laravel.com/rust
`,
    },
    {
        id: 50,
        lang: 'en',
        title: 'Is Laravel PHP Dead? Why the Answer Is No',
        summary: 'With the launch of Laravel Rust and Laravel Go, many PHP developers are worried. We break down the concerns and clarify what Laravel actually said.',
        date: '2026-12-10',
        tags: [
            'Laravel',
            'PHP',
            'Future of PHP',
            'Laravel Rust',
            'Laravel Go',
        ],
        slug: 'is-laravel-php-dead-en',
        author: authorMostefaBoudjema,
        coverImage: cover40,
        readingTime: '5 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-10',
        metaDescription: 'Is Laravel PHP finished after Laravel Rust and Laravel Go? The facts, what Laravel said, and how to protect your career as a developer.',
        excerpt: 'The headlines suggest Laravel is leaving PHP. The truth is simpler. Here is what you should know before you worry.',
        content: `

## 😨 The common fears

After the Laravel Rust and Laravel Go announcements, a question started spreading among developers: will PHP be abandoned? Should I learn a new language right now?

Let’s separate impression from information.

---

## ✅ What Laravel said explicitly

📌 **Laravel PHP is fully maintained and supported.** On the very day of the announcement it also received two open-source tools, Agent Kit and Converse, for putting AI agents to work.

📌 The idea behind the announcement is that many teams, including Laravel’s own teams and its customers, now write Go and Rust next to PHP. The goal is to bring the **same philosophy** to those languages, not to replace PHP.

---

## 🧠 Why PHP still makes sense

- Most applications (dashboards, management systems, regular APIs) do not need multiplied performance
- The current Laravel ecosystem is mature: Filament, Livewire, Inertia and plenty of ready-made packages
- Development speed in PHP is very high for client projects

---

## 📈 Where the expansion helps you

Having Go and Rust inside the Laravel family means that in a single project you can keep PHP for the admin side and use a faster language for the sensitive parts. The concepts you already know (routing, middleware, models, queues) will feel familiar.

---

## 🎯 What to do now

1. Keep working in PHP, there is no reason to rush
2. Try Laravel Go on a side project to form your own opinion
3. Learn the basics of Go as a low-cost investment

---

## ✅ Conclusion

The announcement is an **expansion** of the Laravel family, not the end of PHP. Ask yourself a better question: which project would actually benefit from a faster language?

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
`,
    },
    {
        id: 51,
        lang: 'en',
        title: 'Reading the Laravel Rust Benchmarks Without the Hype: What Do They Really Mean?',
        summary: 'We analyze the published performance numbers for Laravel Rust against Rocket, Beego, Rails, Django and Laravel PHP, and explain the limits of those numbers.',
        date: '2026-12-11',
        tags: [
            'Laravel Rust',
            'Performance',
            'Benchmarks',
            'Rust',
            'PHP',
        ],
        slug: 'laravel-rust-benchmarks-explained-en',
        author: authorMostefaBoudjema,
        coverImage: cover41,
        readingTime: '6 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-11',
        metaDescription: 'Laravel Rust benchmark analysis: 1,774 requests per second versus Rocket, Beego, Rails and Django, and does it mean you should leave PHP?',
        excerpt: 'The numbers are eye-catching, but any number without context can mislead you. We explain how to read these results and which questions to ask.',
        content: `

## 📊 The published numbers

According to tests run by Laravel itself:

| Framework | Language | Peak requests per second | Wake time after scaling to zero (ms) |
|-----------|----------|--------------------------|--------------------------------------|
| Laravel Rust | Rust | 1,774 | 154 |
| Rocket | Rust | 1,623 | 156 |
| Beego | Go | 1,596 | 154 |
| Rails | Ruby | 253 | 259 |
| Django | Python | 183 | 350 |

Laravel also says Laravel Rust handled **18 times** the peak requests per second of Laravel PHP on the same app and instance.

---

## 🔍 What can we take from the table?

✅ Laravel Rust lands in the same neighborhood as established Rust and Go frameworks like Rocket and Beego, not far ahead of them
✅ The big gap is against Rails, Django and PHP, in other words the interpreted languages
✅ Wake time after scaling to zero is good, which matters for small apps that sleep when nobody is visiting

---

## ⚠️ Questions you should ask

🔴 **Who ran the test?** These are the company’s own numbers, not an independent study.
🔴 **What kind of app?** Testing a simple app does not necessarily represent yours.
🔴 **Where is your bottleneck?** In most business apps, the database or the network is the problem, not the backend language.

---

## 💡 A practical rule

Before switching languages for performance:

1. Measure your current app and find where the time goes
2. Optimize queries and caching first
3. If the problem remains in request handling itself, then consider Go or Rust

---

## ✅ Conclusion

The numbers are encouraging and worth trying, but they are a starting point for testing, not a sufficient reason to rewrite an app that works well. Re-measure on your own app.

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- phparch.com (coverage of the announcement)
`,
    },
    {
        id: 52,
        lang: 'en',
        title: 'Building an API with Laravel Go: First Steps and Project Structure',
        summary: 'A practical tour of a Laravel Go project: the Web and API route files, your first routes and the requirements, so you can start an API quickly.',
        date: '2026-12-12',
        tags: [
            'Laravel Go',
            'API',
            'Go',
            'Routing',
            'Tutorial',
        ],
        slug: 'building-api-with-laravel-go-getting-started-en',
        author: authorMostefaBoudjema,
        coverImage: cover42,
        readingTime: '7 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-12',
        metaDescription: 'Getting started guide for building an API with Laravel Go: requirements, route files, defining routes, middleware and database setup.',
        excerpt: 'What does a Laravel Go project look like, and where do your API routes go? This is your starting point.',
        content: `

## 🧰 Requirements

According to the official documentation you need:

- **Go** 1.27 or later
- **Node.js** and **Git**

📌 Reminder: Laravel Go is in beta, and breaking changes may occur before 1.0.

---

## 🗂️ The route files

Routes live in two functions in the routes package, **Web** and **API**, which are passed to Laravel from bootstrap/app.go:

\`\`\`go
package bootstrap

import (
    laravel "go.laravel.com"

    "app/routes"
)

func Options() laravel.Options {
    return laravel.Options{
        Routes: laravel.Routes{
            Web:    routes.Web,
            API:    routes.API,
            Health: "/up",
        },
    }
}
\`\`\`

Notice the Health route at /up: a ready-made endpoint for health monitoring behind a load balancer.

---

## 🛣️ Defining your first routes

A route pairs a path with a handler function. The following example comes from the documentation (for the Web function), and you can expect the same shape in the API function:

\`\`\`go
func Web(route *routing.Router, cfg *config.Config) {
    route.Get("/users", users.Index)
    route.Get("/users/{user}", users.Show)
    route.Post("/users", users.Store)
}
\`\`\`

A handler is a function that receives the request and returns a response:

\`\`\`go
route.Get("/greeting", func(r *web.Request) *web.Response {
    return web.Text("Hello World")
})
\`\`\`

📌 To return JSON, check the Responses section of the documentation for the right helper. I would rather not guess its name here.

---

## 🛡️ Middleware

You can attach middleware to a specific route, for example to verify a webhook signature:

\`\`\`go
route.Middleware(stripe.VerifySignature{}).Post("/webhooks/stripe", webhooks.Stripe)
\`\`\`

---

## 🗄️ Database

A new project is configured for PostgreSQL by default. You can switch to SQLite or MySQL by replacing the driver in bootstrap/app.go and importing the matching package (go.laravel.com/db/sqlite or go.laravel.com/db/mysql).

---

## ✅ Input validation

Laravel Go describes incoming data (forms and JSON) as ordinary **Go structs** with json tags and a Rules method, and provides validation.Sometimes to tell apart a field that was omitted from one explicitly sent as null in PATCH requests.

---

## 🚀 Build and run

\`\`\`bash
npm run build
go build -o app .
./app
\`\`\`

The result is a single executable ready to deploy.

---

## ✅ Next step

Start with one resource (such as users) and write its Index, Show and Store, then add validation and middleware. My advice is to build a small version of an existing API before deciding to migrate.

## 📚 Sources

- laravel.com/go/docs
- laravel.com/go/docs/routing
`,
    },
    {
        id: 53,
        lang: 'en',
        title: 'Laravel Go with Inertia: Vue and React Frontends on a Go Backend',
        summary: 'How Laravel Go supports Inertia with React, Vue and Svelte, what the default setup is, and how it works with SSR.',
        date: '2026-12-13',
        tags: [
            'Laravel Go',
            'Inertia',
            'Vue',
            'React',
            'Full-Stack',
        ],
        slug: 'laravel-go-inertia-vue-react-en',
        author: authorMostefaBoudjema,
        coverImage: cover43,
        readingTime: '6 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-13',
        metaDescription: 'Learn how Laravel Go works with Inertia, React and Vue: the default setup, defining Inertia pages in routes, and server-side rendering (SSR).',
        excerpt: 'Want a modern Vue or React frontend without building a separate API? Laravel Go supports Inertia out of the box.',
        content: `

## 🔌 What is Inertia and why does it matter?

Inertia lets you build a single-page app (SPA) with Vue or React without building a separate API: routing, authentication and data loading stay on the server, and the browser receives a complete app.

Laravel Go ships with Inertia **built in**, and supports React, Vue and Svelte.

---

## 🧱 The default setup

According to the documentation, a new app comes set up with:

- Inertia
- React with TypeScript
- Tailwind
- Vite Plus

📌 If you are on the Vue side, check the frontend selection section of the documentation to see how to enable Vue instead of React.

---

## 🛣️ An Inertia page straight from the route

When a page is static (needs no handler logic), the route can render an Inertia component by itself:

\`\`\`go
route.Inertia("/pricing", "Pricing")
\`\`\`

When you need data from the database, you can pass query results to an Inertia page from a handler. This is a real strength: Go models are plain structs and can be passed to the page.

---

## ⚡ Server-side rendering (SSR)

To enable SSR:

1. Set the INERTIA_SSR=true variable
2. Build the app with npm run build:ssr instead of npm run build
3. Run bootstrap/ssr/app.js with Node alongside your application

\`\`\`bash
npm run build:ssr
go build -o app .
node bootstrap/ssr/app.js
./app
\`\`\`

📌 This means deployment will involve two processes: the Go binary and a Node process for SSR.

---

## 🧠 Why is this combination attractive?

✅ A fast backend in a compiled language
✅ The same Inertia experience you know from Laravel PHP
✅ Your frontend team works as usual with Vue or React
✅ No extra API layer needed for frontend-driven apps

---

## ⚠️ Notes

- The framework is still in beta
- Check the Inertia section of the documentation for shared props and forms

## 📚 Sources

- laravel.com/go
- laravel.com/go/docs/0.x/installation
`,
    },
    {
        id: 54,
        lang: 'en',
        title: 'Laravel Rust for PHP Developers: A Concept Map and Learning Path',
        summary: 'What carries over from your Laravel experience, what you will learn from scratch in Rust, and a practical learning plan before trying Laravel Rust.',
        date: '2026-12-14',
        tags: [
            'Laravel Rust',
            'Rust',
            'Learn Rust',
            'PHP',
            'Learning Path',
        ],
        slug: 'laravel-rust-for-php-developers-en',
        author: authorMostefaBoudjema,
        coverImage: cover44,
        readingTime: '7 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-14',
        metaDescription: 'A guide for Laravel PHP developers moving to Laravel Rust: shared concepts, what to learn in Rust, and a practical plan from scratch.',
        excerpt: 'Rust is very different from PHP. This map helps you see what you already know and what you need to learn.',
        content: `

## 🎯 The idea

Laravel Rust is clearly aimed at Rust developers who want the Laravel experience, and at Laravel developers who moved to Rust and miss "the Laravel way". So how does a PHP developer get there?

---

## ✅ What you already know

The concepts you learned in Laravel will not go to waste:

- Routing, and the idea of controllers and middleware
- Models, databases and relationships
- Queues and scheduled tasks
- Authentication and authorization
- Project layout and the "start from the feature" philosophy

📌 Laravel says the Rust problem the framework solves is spending your first hours wiring together a router, an ORM, a queue and authentication yourself.

---

## 🦀 What you will learn from scratch

These are general Rust concepts you will inevitably meet:

1. **Ownership and borrowing:** who owns a value and who borrows it, the biggest difference from PHP
2. **Strict types:** everything has a type, checked at compile time
3. **Result and Option:** handling errors and empty values instead of exceptions and null
4. **Traits:** similar to interfaces but more powerful
5. **Asynchronous programming (async):** essential for web applications

---

## 🗺️ A 4-week learning plan

| Week | Goal |
|------|------|
| 1 | Rust basics: variables, types, functions, ownership |
| 2 | Result, Option, traits and error handling |
| 3 | async, and a small program that talks HTTP |
| 4 | Try Laravel Rust on a small project and read the docs |

---

## 🚀 How to start with the framework

- The package is published on crates.io as laravel-rust
- Documentation and information are at laravel.com/rust

📌 The framework is new and in beta, and Laravel itself says to expect some rough edges.

---

## ✅ Conclusion

You will not start from zero: the philosophy is familiar, and the new part is the language itself. Start with the basics, then try the framework.

## 📚 Sources

- laravel.com/rust
- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
`,
    },
    {
        id: 55,
        lang: 'en',
        title: 'Real-Time Apps with Laravel Go: Broadcasting, Reverb and Live Props',
        summary: 'How Laravel Go provides event broadcasting over WebSockets with a Reverb server written in Go, private and presence channels, and Inertia Live Props.',
        date: '2026-12-15',
        tags: [
            'Laravel Go',
            'Reverb',
            'WebSockets',
            'Real-Time',
            'Inertia',
        ],
        slug: 'laravel-go-realtime-reverb-live-props-en',
        author: authorMostefaBoudjema,
        coverImage: cover45,
        readingTime: '6 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-15',
        metaDescription: 'Learn the real-time features of Laravel Go: event broadcasting, public, private and presence channels, the Reverb server, and Live Props with Inertia.',
        excerpt: 'Instant notifications, chat, dashboards that update themselves... how Laravel Go handles real time without you building a WebSocket system yourself.',
        content: `

## ⚡ Real time without the pain

Building a WebSocket system from scratch is one of the most draining jobs for a developer. Laravel Go tries to remove that burden with three connected pieces.

---

## 📡 1. Event broadcasting

Any event can be broadcast over WebSockets. You implement the **BroadcastOn** method on the event struct to choose the channels, and the framework supports:

- **Public** channels
- **Private** channels
- **Presence** channels

Laravel handles channel authorization and Reverb delivery over your queue. Private and presence channels are authorized with the same request helpers used in HTTP handlers.

---

## 🖥️ 2. A Reverb server written in Go

The framework includes a **Reverb** server written in Go:

- Locally: you run it yourself during development
- In production: you switch to managed Reverb on Laravel Cloud

---

## 🌐 3. The frontend

In React you subscribe to the private channel and handle incoming events with the **useEcho** hook from Laravel Echo.

---

## 🔄 4. Live Props: pages that refresh themselves

One of the nicest features: you attach a broadcast event to a prop on an Inertia page using **inertia.Live**. When the event fires, connected browsers automatically refresh just that prop over WebSockets, with no manual WebSocket code.

---

## 💡 Practical ideas for your projects

| Idea | Use |
|------|-----|
| Orders dashboard | New orders appear instantly |
| In-app notifications | A private channel per user |
| Chat room | Presence channels to see who is online |
| Auction board | Highest bid updates live |

---

## ⚠️ Notes

- The framework is still in beta
- Check the Broadcasting and Live Props sections of the documentation for the exact syntax

## 📚 Sources

- laravel.com/go
- laravel.com/blog/introducing-laravel-for-go
`,
    },
    {
        id: 56,
        lang: 'en',
        title: 'Deploying Go, Rust, Rails and Django Apps on Laravel Cloud',
        summary: 'A guide to Laravel Cloud’s new multi-language support: automatic framework detection, queues, domains, and the steps to deploy a Go app.',
        date: '2026-12-16',
        tags: [
            'Laravel Cloud',
            'Deployment',
            'Go',
            'Rust',
            'DevOps',
        ],
        slug: 'deploy-go-rust-rails-django-laravel-cloud-en',
        author: authorMostefaBoudjema,
        coverImage: cover46,
        readingTime: '6 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-16',
        metaDescription: 'Learn about Laravel Cloud’s new support for Go, Rust, Rails and Django: automatic detection, queues, deployment and Cloud MCP.',
        excerpt: 'Laravel Cloud is no longer just a PHP platform. Which frameworks are supported, how does deployment work, and what should you watch out for?',
        content: `

## ☁️ Laravel Cloud goes beyond PHP

Laravel Cloud now runs: Laravel, Symfony, Rails, Django, FastAPI, Flask, Express, NestJS, Hono, Next.js, Nuxt, TanStack Start, Go and Rust.

📌 You push your repository, and the platform detects the framework and fills in the build and start commands automatically.

---

## 🧩 What does the platform offer?

✅ Managed resources, autoscaling and workers for each framework
✅ Domain registration from inside the platform, or bring a domain you own, with DNS and TLS handled
✅ Spending limits set per environment
✅ Scheduled jobs and queues keep running even while the app sleeps

---

## 📬 Queues: an important difference

| Framework | Queues |
|-----------|--------|
| Laravel, Symfony, Rails, Laravel Rust | Managed queues that scale with the backlog |
| Python, Go, Node | Background jobs run on worker clusters |

📌 This means a Laravel Go app needs a different background-job setup than a Laravel Rust app.

---

## 🐹 Deploying a Laravel Go app

The documentation describes the local build steps:

\`\`\`bash
npm run build
go build -o app .
./app
\`\`\`

Then point your monitoring service or load balancer at the /up health route. On Cloud, follow the deployment section of the documentation.

---

## 🤖 Cloud MCP

A new feature that lets coding agents such as Claude, Cursor and ChatGPT view your apps, environments and deployments and manage them on your behalf.

⚠️ Think carefully about the permissions you give any agent before connecting it to your deployments.

---

## 🏢 For sensitive teams

Laravel Private Cloud is still available for teams that need dedicated nodes and isolation for compliance.

---

## ✅ Conclusion

If you run more than one framework in a single product, this consolidation could save you a lot of DevOps work. But compare the cost and limits with your current options before moving.

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/go/docs
`,
    },
    {
        id: 57,
        lang: 'en',
        title: 'When to Stay on PHP and When to Move to Go or Rust: A Decision Framework',
        summary: 'A practical framework to help you choose the language for your next project, with hybrid options and questions to answer before switching.',
        date: '2026-12-17',
        tags: [
            'Laravel',
            'PHP',
            'Go',
            'Rust',
            'Software Architecture',
        ],
        slug: 'php-vs-go-vs-rust-decision-framework-en',
        author: authorMostefaBoudjema,
        coverImage: cover47,
        readingTime: '7 min read',
        published: true,
        category: 'Web Development',
        updatedAt: '2026-12-17',
        metaDescription: 'When to use Laravel PHP and when to move to Laravel Go or Laravel Rust? A practical decision framework and hybrid approaches for your projects.',
        excerpt: 'The right questions matter more than the faster language. A simple decision framework, plus the idea of combining PHP with Go or Rust.',
        content: `

## 🧭 Start from the problem, not the language

After the launch of Laravel Rust and Laravel Go, performance is tempting. But a language is a means, and the first question is always: what problem am I trying to solve?

This article is my personal opinion based on the published information, not an official Laravel recommendation.

---

## ❓ 6 questions before you decide

1. **Is performance really the bottleneck?** Measure first, it may be queries or caching
2. **What is your team’s experience?** Learning a new language costs time and mistakes
3. **What is your load?** Many apps will never reach PHP’s limits
4. **Do you need real time or heavy processing?** This is where Go and Rust shine
5. **How mature are the packages you depend on?** The PHP ecosystem is far more mature today
6. **Can you accept beta risk?** Both frameworks are new and may change before 1.0

---

## 📊 A simple decision table

| Situation | Suggestion |
|-----------|------------|
| Dashboards, management systems, CRUD apps | PHP with Laravel |
| High-load API or latency-sensitive service | Try Laravel Go |
| Critical service where you want more compile-time guarantees | Try Laravel Rust |
| An existing project that works well | Do not rewrite it without a strong reason |

---

## 🔀 The hybrid approach

You do not have to pick a single language. You can:

- Keep PHP for the admin panel and complex business logic
- Write performance-sensitive services in Go or Rust
- Deploy everything on one platform, which is what the new Laravel Cloud suggests

⚠️ But hybrid means more maintenance complexity, so only use it for a clear reason.

---

## 🧪 How to experiment safely

1. Pick a small, separate service (a webhook, for example)
2. Rewrite it with Laravel Go in a test project
3. Compare performance and complexity with the current version
4. Decide based on your own numbers

---

## ✅ Conclusion

There is no absolutely "best" framework. Choose the tool that solves your problem with the least complexity, and try the new one in small doses.

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/blog/introducing-laravel-for-go
`,
    },
    {
        id: 58,
        lang: 'fr',
        title: 'Laravel Rust et Laravel Go : tout ce qui a été annoncé et ce que cela change pour les développeurs PHP',
        summary: 'Un résumé clair de l’annonce de Laravel : deux nouveaux frameworks pour Rust et Go, l’extension de Laravel Cloud, et ce qui change (ou non) pour les développeurs Laravel PHP.',
        date: '2026-12-08',
        tags: [
            'Laravel',
            'Laravel Rust',
            'Laravel Go',
            'PHP',
            'Actualité tech',
        ],
        slug: 'laravel-rust-and-laravel-go-announcement-fr',
        author: authorMostefaBoudjema,
        coverImage: cover38,
        readingTime: '5 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-08',
        metaDescription: 'Découvrez les annonces bêta de Laravel Rust et Laravel Go, le nouveau support de Rails, Django, Go et Rust dans Laravel Cloud, et ce que cela implique pour les développeurs Laravel PHP.',
        excerpt: 'En quelques jours, Laravel a annoncé deux nouveaux frameworks hors de PHP. L’essentiel en bref : ce qu’ils sont, les nouveautés de Laravel Cloud, et si les développeurs PHP doivent s’inquiéter.',
        content: `

## 🚀 Que s’est-il passé exactement ?

Début décembre 2026, Laravel a fait un grand pas : sortir du monde PHP.

✅ **Laravel Rust :** un framework open source pour Rust, disponible dès maintenant en **bêta**.
✅ **Laravel Go :** un framework full-stack pour Go, dont la première bêta est sortie un jour après Laravel Rust.
✅ **Laravel Cloud :** la plateforme exécute désormais des applications Rails, Django, Go et Rust, en plus de Laravel, Symfony, Node et d’autres.

---

## 🦀 Qu’est-ce que Laravel Rust ?

C’est un framework qui offre aux développeurs Rust la même expérience « batteries incluses » que celle des développeurs Laravel. Au lieu de passer les premières heures d’un projet à assembler un routeur, un ORM, une file d’attente et l’authentification, vous démarrez directement sur votre première fonctionnalité.

📌 Laravel indique qu’il a été conçu de zéro, et non porté ligne par ligne depuis Laravel PHP, et qu’il produit **un seul binaire** qui s’exécute sans interpréteur ni cycle de démarrage.

---

## 🐹 Qu’est-ce que Laravel Go ?

Un framework full-stack construit directement sur le paquet standard net/http de Go et sur les goroutines, **sans framework web tiers** en dessous. Il inclut :

- Routage et middleware
- Sessions et authentification
- Modèles de base de données
- Files d’attente et e-mails
- Workflows
- Outils de test

Il prend aussi en charge Inertia.js avec React, Vue et Svelte.

---

## ☁️ Quoi de neuf dans Laravel Cloud ?

Laravel explique que les équipes mélangent désormais plusieurs frameworks dans un même produit : la plateforme détecte donc votre framework après le push du dépôt et renseigne les commandes de build et de démarrage. Un nouveau serveur **Cloud MCP** permet aussi à des agents de code de gérer vos applications et vos déploiements.

---

## 🐘 Et Laravel PHP ?

🔴 **Rien ne change.** Laravel PHP reste entièrement maintenu et supporté, et la même annonce lui a apporté deux nouveaux outils open source pour travailler avec des agents IA : Agent Kit et Converse.

---

## ⚠️ Un avertissement important

Les deux frameworks sont en **bêta**. Attendez-vous à des aspérités et à des changements incompatibles avant la 1.0. Essayez-les d’abord sur des projets secondaires.

---

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/blog/introducing-laravel-for-go
- laravel.com/go
`,
    },
    {
        id: 59,
        lang: 'fr',
        title: 'Laravel Rust ou Laravel Go : lequel apprendre en premier ?',
        summary: 'Une comparaison pratique des deux nouveaux frameworks Laravel : philosophie, syntaxe et courbe d’apprentissage, avec une recommandation selon votre profil.',
        date: '2026-12-09',
        tags: [
            'Laravel Rust',
            'Laravel Go',
            'Rust',
            'Go',
            'Comparatif',
        ],
        slug: 'laravel-rust-vs-laravel-go-which-to-learn-fr',
        author: authorMostefaBoudjema,
        coverImage: cover39,
        readingTime: '6 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-09',
        metaDescription: 'Laravel Rust contre Laravel Go : philosophie, syntaxe, courbe d’apprentissage, et quand un développeur Laravel PHP doit choisir l’un ou l’autre.',
        excerpt: 'Deux nouveaux frameworks Laravel et une question : par lequel commencer ? Nous les comparons calmement et vous proposons une grille de décision.',
        content: `

## 🤔 Pourquoi deux frameworks et pas un seul ?

Taylor Otwell a expliqué que Go et Rust apportent tous deux un gain de performance important par rapport à Laravel PHP, mais que chaque langage a sa personnalité, d’où un équilibre différent pour Laravel Go par rapport à Laravel Rust.

---

## ⚖️ Comparaison rapide

| Aspect | Laravel Rust | Laravel Go |
|--------|--------------|------------|
| Statut | Bêta, open source | Bêta |
| Philosophie | Conçu de zéro, avec une part de « magie » dans la syntaxe | Go idiomatique à 100 %, sans chercher à en faire autre chose |
| Fondation | Binaire unique, sans interpréteur | Paquet standard net/http et goroutines |
| Apprentissage | Courbe plus raide (propriété et emprunt) | Courbe plus douce, syntaxe simple |
| Temps de compilation | Généralement plus long | Rapide |

📌 Laravel décrit la différence ainsi : Go renonce à un peu de la « magie » de Rust en échange de compilations très rapides, d’un faible usage disque et d’une syntaxe simple.

---

## 🧭 Quand choisir Laravel Go

✅ Vous voulez une application fonctionnelle rapidement
✅ Votre équipe est mixte et n’a pas d’expérience Rust
✅ Vous construisez une application avec un frontend Vue ou React via Inertia
✅ Vous préférez une syntaxe directe et facile à lire

## 🧭 Quand choisir Laravel Rust

✅ Vous voulez davantage de garanties à la compilation
✅ Vous avez une vraie expérience de Rust, ou une vraie envie de l’apprendre
✅ Vous construisez un service sensible à la performance ou à la fiabilité

---

## 💡 Ma recommandation en tant que développeur Laravel PHP

C’est un avis personnel, pas une information officielle : si vous venez de PHP, commencez par **Laravel Go**. La syntaxe est plus simple, le temps jusqu’à une première application est plus court, et vous retrouverez plus vite les mêmes concepts (routage, modèles, files d’attente). Gardez Rust pour plus tard, quand vous aurez réellement besoin de ce qu’il offre.

---

## ⚠️ Rappel

Les deux frameworks sont en bêta. Ne construisez pas de système critique en production dessus avant de bien les tester.

## 📚 Sources

- laravel.com/blog/introducing-laravel-for-go
- laravel.com/rust
`,
    },
    {
        id: 60,
        lang: 'fr',
        title: 'Laravel PHP est-il mort ? Pourquoi la réponse est non',
        summary: 'Avec le lancement de Laravel Rust et Laravel Go, beaucoup de développeurs PHP s’inquiètent. Nous démêlons les craintes et rappelons ce que Laravel a réellement dit.',
        date: '2026-12-10',
        tags: [
            'Laravel',
            'PHP',
            'Avenir de PHP',
            'Laravel Rust',
            'Laravel Go',
        ],
        slug: 'is-laravel-php-dead-fr',
        author: authorMostefaBoudjema,
        coverImage: cover40,
        readingTime: '5 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-10',
        metaDescription: 'Laravel PHP est-il fini après Laravel Rust et Laravel Go ? Les faits, ce que Laravel a dit, et comment protéger votre carrière de développeur.',
        excerpt: 'Les gros titres laissent croire que Laravel quitte PHP. La vérité est plus simple. Voici ce qu’il faut savoir avant de s’inquiéter.',
        content: `

## 😨 Les craintes courantes

Après les annonces de Laravel Rust et Laravel Go, une question circule chez les développeurs : PHP va-t-il être abandonné ? Dois-je apprendre un nouveau langage maintenant ?

Séparons l’impression de l’information.

---

## ✅ Ce que Laravel a dit explicitement

📌 **Laravel PHP est entièrement maintenu et supporté.** Le jour même de l’annonce, il a aussi reçu deux outils open source, Agent Kit et Converse, pour mettre des agents IA au travail.

📌 L’idée de l’annonce est que de nombreuses équipes, dont celles de Laravel et ses clients, écrivent désormais du Go et du Rust à côté de PHP. Le but est d’apporter la **même philosophie** à ces langages, pas de remplacer PHP.

---

## 🧠 Pourquoi PHP reste pertinent

- La plupart des applications (tableaux de bord, systèmes de gestion, API classiques) n’ont pas besoin de performances décuplées
- L’écosystème Laravel actuel est mature : Filament, Livewire, Inertia et de nombreux paquets prêts à l’emploi
- La vitesse de développement en PHP est très élevée pour les projets clients

---

## 📈 En quoi cette extension vous sert

Avoir Go et Rust dans la famille Laravel signifie que, dans un même projet, vous pouvez garder PHP pour la partie administration et utiliser un langage plus rapide pour les parties sensibles. Les concepts que vous connaissez (routage, middleware, modèles, files d’attente) vous seront familiers.

---

## 🎯 Que faire maintenant

1. Continuez en PHP, rien ne presse
2. Essayez Laravel Go sur un projet secondaire pour vous forger votre propre avis
3. Apprenez les bases de Go, un investissement à faible coût

---

## ✅ Conclusion

L’annonce est une **extension** de la famille Laravel, pas la fin de PHP. Posez-vous plutôt cette question : quel projet profiterait réellement d’un langage plus rapide ?

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
`,
    },
    {
        id: 61,
        lang: 'fr',
        title: 'Lire les benchmarks de Laravel Rust sans le battage : que signifient-ils vraiment ?',
        summary: 'Nous analysons les chiffres de performance annoncés pour Laravel Rust face à Rocket, Beego, Rails, Django et Laravel PHP, et expliquons les limites de ces chiffres.',
        date: '2026-12-11',
        tags: [
            'Laravel Rust',
            'Performance',
            'Benchmarks',
            'Rust',
            'PHP',
        ],
        slug: 'laravel-rust-benchmarks-explained-fr',
        author: authorMostefaBoudjema,
        coverImage: cover41,
        readingTime: '6 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-11',
        metaDescription: 'Analyse des benchmarks de Laravel Rust : 1 774 requêtes par seconde face à Rocket, Beego, Rails et Django. Faut-il quitter PHP pour autant ?',
        excerpt: 'Les chiffres sont frappants, mais un chiffre sans contexte peut tromper. Nous expliquons comment lire ces résultats et quelles questions poser.',
        content: `

## 📊 Les chiffres annoncés

Selon des tests réalisés par Laravel lui-même :

| Framework | Langage | Requêtes par seconde (pic) | Temps de réveil après mise à zéro (ms) |
|-----------|---------|----------------------------|----------------------------------------|
| Laravel Rust | Rust | 1 774 | 154 |
| Rocket | Rust | 1 623 | 156 |
| Beego | Go | 1 596 | 154 |
| Rails | Ruby | 253 | 259 |
| Django | Python | 183 | 350 |

Laravel affirme aussi que Laravel Rust a traité **18 fois** le pic de requêtes par seconde de Laravel PHP sur la même application et la même instance.

---

## 🔍 Que retenir du tableau ?

✅ Laravel Rust se situe dans le même voisinage que des frameworks Rust et Go établis comme Rocket et Beego, sans les devancer de beaucoup
✅ Le grand écart se fait face à Rails, Django et PHP, c’est-à-dire les langages interprétés
✅ Le temps de réveil après mise à zéro est bon, ce qui compte pour les petites applications qui dorment quand personne ne les visite

---

## ⚠️ Les questions à poser

🔴 **Qui a fait le test ?** Ce sont les chiffres de l’entreprise elle-même, pas une étude indépendante.
🔴 **Quel type d’application ?** Tester une application simple ne représente pas forcément la vôtre.
🔴 **Où est votre goulot d’étranglement ?** Dans la plupart des applications métier, c’est la base de données ou le réseau, pas le langage du backend.

---

## 💡 Une règle pratique

Avant de changer de langage pour la performance :

1. Mesurez votre application actuelle et repérez où part le temps
2. Optimisez d’abord les requêtes et le cache
3. Si le problème reste dans le traitement des requêtes lui-même, envisagez alors Go ou Rust

---

## ✅ Conclusion

Les chiffres sont encourageants et méritent un essai, mais ils sont un point de départ pour tester, pas une raison suffisante de réécrire une application qui fonctionne bien. Refaites la mesure sur votre propre application.

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- phparch.com (couverture de l’annonce)
`,
    },
    {
        id: 62,
        lang: 'fr',
        title: 'Créer une API avec Laravel Go : premiers pas et structure du projet',
        summary: 'Une visite pratique d’un projet Laravel Go : fichiers de routes Web et API, premières routes et prérequis, pour démarrer une API rapidement.',
        date: '2026-12-12',
        tags: [
            'Laravel Go',
            'API',
            'Go',
            'Routage',
            'Tutoriel',
        ],
        slug: 'building-api-with-laravel-go-getting-started-fr',
        author: authorMostefaBoudjema,
        coverImage: cover42,
        readingTime: '7 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-12',
        metaDescription: 'Guide de démarrage pour créer une API avec Laravel Go : prérequis, fichiers de routes, définition des routes, middleware et base de données.',
        excerpt: 'À quoi ressemble un projet Laravel Go, et où placer vos routes d’API ? Voici votre point de départ.',
        content: `

## 🧰 Prérequis

D’après la documentation officielle, il vous faut :

- **Go** version 1.27 ou supérieure
- **Node.js** et **Git**

📌 Rappel : Laravel Go est en bêta, et des changements incompatibles peuvent survenir avant la 1.0.

---

## 🗂️ Les fichiers de routes

Les routes vivent dans deux fonctions du paquet routes, **Web** et **API**, transmises à Laravel depuis bootstrap/app.go :

\`\`\`go
package bootstrap

import (
    laravel "go.laravel.com"

    "app/routes"
)

func Options() laravel.Options {
    return laravel.Options{
        Routes: laravel.Routes{
            Web:    routes.Web,
            API:    routes.API,
            Health: "/up",
        },
    }
}
\`\`\`

Remarquez la route Health sur /up : un point d’accès prêt à l’emploi pour la supervision derrière un répartiteur de charge.

---

## 🛣️ Définir vos premières routes

Une route associe un chemin à une fonction de traitement (handler). L’exemple suivant vient de la documentation (pour la fonction Web), et vous pouvez vous attendre à la même forme dans la fonction API :

\`\`\`go
func Web(route *routing.Router, cfg *config.Config) {
    route.Get("/users", users.Index)
    route.Get("/users/{user}", users.Show)
    route.Post("/users", users.Store)
}
\`\`\`

Un handler est une fonction qui reçoit la requête et renvoie une réponse :

\`\`\`go
route.Get("/greeting", func(r *web.Request) *web.Response {
    return web.Text("Hello World")
})
\`\`\`

📌 Pour renvoyer du JSON, consultez la section Réponses de la documentation pour trouver la bonne fonction. Je préfère ne pas deviner son nom ici.

---

## 🛡️ Middleware

Vous pouvez attacher un middleware à une route précise, par exemple pour vérifier la signature d’un webhook :

\`\`\`go
route.Middleware(stripe.VerifySignature{}).Post("/webhooks/stripe", webhooks.Stripe)
\`\`\`

---

## 🗄️ Base de données

Un nouveau projet est configuré par défaut pour PostgreSQL. Vous pouvez passer à SQLite ou MySQL en remplaçant le pilote dans bootstrap/app.go et en important le paquet correspondant (go.laravel.com/db/sqlite ou go.laravel.com/db/mysql).

---

## ✅ Validation des entrées

Laravel Go décrit les données entrantes (formulaires et JSON) sous forme de **structs Go** ordinaires avec des balises json et une méthode Rules, et fournit validation.Sometimes pour distinguer un champ omis d’un champ envoyé explicitement à null dans les requêtes PATCH.

---

## 🚀 Compiler et lancer

\`\`\`bash
npm run build
go build -o app .
./app
\`\`\`

Le résultat est un exécutable unique prêt à être déployé.

---

## ✅ Étape suivante

Commencez par une seule ressource (par exemple users) et écrivez ses actions Index, Show et Store, puis ajoutez validation et middleware. Mon conseil : construisez une version réduite d’une API existante avant de décider de migrer.

## 📚 Sources

- laravel.com/go/docs
- laravel.com/go/docs/routing
`,
    },
    {
        id: 63,
        lang: 'fr',
        title: 'Laravel Go avec Inertia : des frontends Vue et React sur un backend Go',
        summary: 'Comment Laravel Go prend en charge Inertia avec React, Vue et Svelte, quelle est la configuration par défaut, et comment cela fonctionne avec le SSR.',
        date: '2026-12-13',
        tags: [
            'Laravel Go',
            'Inertia',
            'Vue',
            'React',
            'Full-Stack',
        ],
        slug: 'laravel-go-inertia-vue-react-fr',
        author: authorMostefaBoudjema,
        coverImage: cover43,
        readingTime: '6 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-13',
        metaDescription: 'Découvrez comment Laravel Go fonctionne avec Inertia, React et Vue : configuration par défaut, pages Inertia dans les routes et rendu côté serveur (SSR).',
        excerpt: 'Vous voulez un frontend Vue ou React moderne sans construire d’API séparée ? Laravel Go prend en charge Inertia nativement.',
        content: `

## 🔌 Qu’est-ce qu’Inertia et pourquoi est-ce important ?

Inertia permet de construire une application monopage (SPA) avec Vue ou React sans API séparée : le routage, l’authentification et le chargement des données restent côté serveur, et le navigateur reçoit une application complète.

Laravel Go est livré avec Inertia **intégré**, et prend en charge React, Vue et Svelte.

---

## 🧱 La configuration par défaut

D’après la documentation, une nouvelle application est préparée avec :

- Inertia
- React avec TypeScript
- Tailwind
- Vite Plus

📌 Si vous êtes plutôt Vue, consultez la section sur le choix du frontend dans la documentation pour savoir comment activer Vue à la place de React.

---

## 🛣️ Une page Inertia directement depuis la route

Quand la page est statique (aucune logique de traitement), la route peut afficher elle-même un composant Inertia :

\`\`\`go
route.Inertia("/pricing", "Pricing")
\`\`\`

Quand vous avez besoin de données de la base, vous pouvez transmettre les résultats d’une requête à une page Inertia depuis un handler. C’est un vrai point fort : les modèles Go sont de simples structs et peuvent être passés à la page.

---

## ⚡ Rendu côté serveur (SSR)

Pour activer le SSR :

1. Définissez la variable INERTIA_SSR=true
2. Compilez avec npm run build:ssr au lieu de npm run build
3. Lancez bootstrap/ssr/app.js avec Node à côté de votre application

\`\`\`bash
npm run build:ssr
go build -o app .
node bootstrap/ssr/app.js
./app
\`\`\`

📌 Cela signifie que le déploiement comprendra deux processus : le binaire Go et un processus Node pour le SSR.

---

## 🧠 Pourquoi cette combinaison séduit

✅ Un backend rapide dans un langage compilé
✅ La même expérience Inertia que vous connaissez avec Laravel PHP
✅ Votre équipe frontend travaille comme d’habitude avec Vue ou React
✅ Pas de couche d’API supplémentaire pour les applications pilotées par le frontend

---

## ⚠️ Remarques

- Le framework est toujours en bêta
- Consultez la section Inertia de la documentation pour les props partagées et les formulaires

## 📚 Sources

- laravel.com/go
- laravel.com/go/docs/0.x/installation
`,
    },
    {
        id: 64,
        lang: 'fr',
        title: 'Laravel Rust pour les développeurs PHP : carte des concepts et parcours d’apprentissage',
        summary: 'Ce qui se transpose de votre expérience Laravel, ce que vous apprendrez de zéro en Rust, et un plan d’apprentissage pratique avant d’essayer Laravel Rust.',
        date: '2026-12-14',
        tags: [
            'Laravel Rust',
            'Rust',
            'Apprendre Rust',
            'PHP',
            'Parcours d’apprentissage',
        ],
        slug: 'laravel-rust-for-php-developers-fr',
        author: authorMostefaBoudjema,
        coverImage: cover44,
        readingTime: '7 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-14',
        metaDescription: 'Guide pour les développeurs Laravel PHP qui passent à Laravel Rust : concepts communs, ce qu’il faut apprendre en Rust et plan pratique depuis zéro.',
        excerpt: 'Rust est très différent de PHP. Cette carte vous aide à voir ce que vous savez déjà et ce qu’il vous reste à apprendre.',
        content: `

## 🎯 L’idée

Laravel Rust s’adresse clairement aux développeurs Rust qui veulent l’expérience Laravel, et aux développeurs Laravel passés à Rust à qui « la manière Laravel » manque. Alors, comment un développeur PHP y arrive-t-il ?

---

## ✅ Ce que vous savez déjà

Les concepts appris avec Laravel ne seront pas perdus :

- Le routage, et l’idée de contrôleurs et de middleware
- Les modèles, les bases de données et les relations
- Les files d’attente et les tâches planifiées
- L’authentification et les autorisations
- L’organisation du projet et la philosophie « partir de la fonctionnalité »

📌 Laravel dit que le problème Rust que le framework résout, c’est de passer vos premières heures à assembler vous-même un routeur, un ORM, une file d’attente et l’authentification.

---

## 🦀 Ce que vous apprendrez de zéro

Ce sont des concepts généraux de Rust que vous rencontrerez forcément :

1. **Propriété (ownership) et emprunt (borrowing) :** qui possède une valeur et qui l’emprunte, la plus grande différence avec PHP
2. **Types stricts :** tout a un type, vérifié à la compilation
3. **Result et Option :** gérer les erreurs et les valeurs vides au lieu des exceptions et de null
4. **Traits :** proches des interfaces, mais plus puissants
5. **Programmation asynchrone (async) :** essentielle pour les applications web

---

## 🗺️ Un plan d’apprentissage sur 4 semaines

| Semaine | Objectif |
|---------|----------|
| 1 | Bases de Rust : variables, types, fonctions, propriété |
| 2 | Result, Option, traits et gestion des erreurs |
| 3 | async, et un petit programme qui parle HTTP |
| 4 | Essayer Laravel Rust sur un petit projet et lire la documentation |

---

## 🚀 Comment démarrer avec le framework

- Le paquet est publié sur crates.io sous le nom laravel-rust
- La documentation et les informations sont sur laravel.com/rust

📌 Le framework est nouveau et en bêta, et Laravel lui-même précise qu’il faut s’attendre à quelques aspérités.

---

## ✅ Conclusion

Vous ne partirez pas de zéro : la philosophie vous est familière, et la nouveauté, c’est le langage lui-même. Commencez par les bases, puis essayez le framework.

## 📚 Sources

- laravel.com/rust
- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
`,
    },
    {
        id: 65,
        lang: 'fr',
        title: 'Applications temps réel avec Laravel Go : diffusion, Reverb et Live Props',
        summary: 'Comment Laravel Go fournit la diffusion d’événements via WebSockets avec un serveur Reverb écrit en Go, des canaux privés et de présence, et les Live Props d’Inertia.',
        date: '2026-12-15',
        tags: [
            'Laravel Go',
            'Reverb',
            'WebSockets',
            'Temps réel',
            'Inertia',
        ],
        slug: 'laravel-go-realtime-reverb-live-props-fr',
        author: authorMostefaBoudjema,
        coverImage: cover45,
        readingTime: '6 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-15',
        metaDescription: 'Découvrez les fonctions temps réel de Laravel Go : diffusion d’événements, canaux publics, privés et de présence, serveur Reverb et Live Props avec Inertia.',
        excerpt: 'Notifications instantanées, chat, tableaux de bord qui se mettent à jour seuls... comment Laravel Go gère le temps réel sans que vous construisiez un système WebSocket vous-même.',
        content: `

## ⚡ Le temps réel sans la galère

Construire un système WebSocket de zéro est l’une des tâches les plus épuisantes pour un développeur. Laravel Go cherche à supprimer cette charge avec trois pièces reliées entre elles.

---

## 📡 1. Diffusion d’événements (Broadcasting)

N’importe quel événement peut être diffusé via WebSockets. Vous implémentez la méthode **BroadcastOn** sur le struct de l’événement pour choisir les canaux, et le framework prend en charge :

- Les canaux **publics**
- Les canaux **privés**
- Les canaux de **présence**

Laravel gère l’autorisation des canaux et la livraison via Reverb au travers de votre file d’attente. Les canaux privés et de présence sont autorisés avec les mêmes outils de requête que ceux des handlers HTTP.

---

## 🖥️ 2. Un serveur Reverb écrit en Go

Le framework inclut un serveur **Reverb** écrit en Go :

- En local : vous le lancez vous-même pendant le développement
- En production : vous passez à Reverb managé sur Laravel Cloud

---

## 🌐 3. Le frontend

En React, vous vous abonnez au canal privé et traitez les événements entrants avec le hook **useEcho** de Laravel Echo.

---

## 🔄 4. Live Props : des pages qui se rafraîchissent seules

L’une des plus belles fonctionnalités : vous rattachez un événement de diffusion à une prop d’une page Inertia avec **inertia.Live**. Quand l’événement se déclenche, les navigateurs connectés rafraîchissent automatiquement cette seule prop via WebSockets, sans code WebSocket manuel.

---

## 💡 Idées concrètes pour vos projets

| Idée | Usage |
|------|-------|
| Tableau de bord des commandes | Les nouvelles commandes apparaissent instantanément |
| Notifications dans l’application | Un canal privé par utilisateur |
| Salon de discussion | Canaux de présence pour voir qui est en ligne |
| Tableau d’enchères | La meilleure offre se met à jour en direct |

---

## ⚠️ Remarques

- Le framework est toujours en bêta
- Consultez les sections Broadcasting et Live Props de la documentation pour la syntaxe exacte

## 📚 Sources

- laravel.com/go
- laravel.com/blog/introducing-laravel-for-go
`,
    },
    {
        id: 66,
        lang: 'fr',
        title: 'Déployer des applications Go, Rust, Rails et Django sur Laravel Cloud',
        summary: 'Un guide du nouveau support multi-langages de Laravel Cloud : détection automatique du framework, files d’attente, domaines, et étapes pour déployer une application Go.',
        date: '2026-12-16',
        tags: [
            'Laravel Cloud',
            'Déploiement',
            'Go',
            'Rust',
            'DevOps',
        ],
        slug: 'deploy-go-rust-rails-django-laravel-cloud-fr',
        author: authorMostefaBoudjema,
        coverImage: cover46,
        readingTime: '6 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-16',
        metaDescription: 'Découvrez le nouveau support de Laravel Cloud pour Go, Rust, Rails et Django : détection automatique, files d’attente, déploiement et Cloud MCP.',
        excerpt: 'Laravel Cloud n’est plus une plateforme réservée à PHP. Quels frameworks sont pris en charge, comment se passe le déploiement, et à quoi faire attention ?',
        content: `

## ☁️ Laravel Cloud dépasse PHP

Laravel Cloud exécute désormais : Laravel, Symfony, Rails, Django, FastAPI, Flask, Express, NestJS, Hono, Next.js, Nuxt, TanStack Start, Go et Rust.

📌 Vous poussez votre dépôt, et la plateforme détecte le framework et renseigne automatiquement les commandes de build et de démarrage.

---

## 🧩 Que propose la plateforme ?

✅ Ressources managées, mise à l’échelle automatique et workers pour chaque framework
✅ Achat de domaine depuis la plateforme, ou domaine que vous possédez déjà, avec DNS et TLS gérés
✅ Limites de dépenses définies par environnement
✅ Les tâches planifiées et les files d’attente continuent de tourner même quand l’application dort

---

## 📬 Files d’attente : une différence importante

| Framework | Files d’attente |
|-----------|-----------------|
| Laravel, Symfony, Rails, Laravel Rust | Files managées qui s’adaptent au retard accumulé |
| Python, Go, Node | Les tâches en arrière-plan tournent sur des clusters de workers |

📌 Cela signifie qu’une application Laravel Go demande une configuration des tâches en arrière-plan différente d’une application Laravel Rust.

---

## 🐹 Déployer une application Laravel Go

La documentation décrit les étapes de build en local :

\`\`\`bash
npm run build
go build -o app .
./app
\`\`\`

Pointez ensuite votre service de supervision ou votre répartiteur de charge vers la route de santé /up. Sur Cloud, suivez la section déploiement de la documentation.

---

## 🤖 Cloud MCP

Une nouvelle fonctionnalité qui permet à des agents de code comme Claude, Cursor et ChatGPT de consulter vos applications, environnements et déploiements, et de les gérer en votre nom.

⚠️ Réfléchissez bien aux permissions que vous donnez à un agent avant de le connecter à vos déploiements.

---

## 🏢 Pour les équipes sensibles

Laravel Private Cloud reste disponible pour les équipes qui ont besoin de nœuds dédiés et d’une isolation pour la conformité.

---

## ✅ Conclusion

Si vous exploitez plusieurs frameworks dans un même produit, cette consolidation peut vous faire gagner beaucoup de travail DevOps. Mais comparez le coût et les limites avec vos solutions actuelles avant de migrer.

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/go/docs
`,
    },
    {
        id: 67,
        lang: 'fr',
        title: 'Rester sur PHP ou passer à Go ou Rust ? Une grille de décision',
        summary: 'Une grille pratique pour choisir le langage de votre prochain projet, avec des approches hybrides et les questions à se poser avant de changer.',
        date: '2026-12-17',
        tags: [
            'Laravel',
            'PHP',
            'Go',
            'Rust',
            'Architecture logicielle',
        ],
        slug: 'php-vs-go-vs-rust-decision-framework-fr',
        author: authorMostefaBoudjema,
        coverImage: cover47,
        readingTime: '7 min de lecture',
        published: true,
        category: 'Développement web',
        updatedAt: '2026-12-17',
        metaDescription: 'Quand utiliser Laravel PHP et quand passer à Laravel Go ou Laravel Rust ? Une grille de décision pratique et des approches hybrides pour vos projets.',
        excerpt: 'Les bonnes questions comptent plus que le langage le plus rapide. Une grille de décision simple, et l’idée de combiner PHP avec Go ou Rust.',
        content: `

## 🧭 Partez du problème, pas du langage

Après le lancement de Laravel Rust et Laravel Go, la performance est tentante. Mais un langage n’est qu’un moyen, et la première question reste toujours : quel problème suis-je en train de résoudre ?

Cet article est mon avis personnel, fondé sur les informations publiées, et non une recommandation officielle de Laravel.

---

## ❓ 6 questions avant de décider

1. **La performance est-elle vraiment le goulot d’étranglement ?** Mesurez d’abord, cela peut venir des requêtes ou du cache
2. **Quelle est l’expérience de votre équipe ?** Apprendre un nouveau langage coûte du temps et des erreurs
3. **Quelle est votre charge ?** Beaucoup d’applications n’atteindront jamais les limites de PHP
4. **Avez-vous besoin de temps réel ou de traitements lourds ?** C’est là que Go et Rust brillent
5. **Quelle est la maturité des paquets dont vous dépendez ?** L’écosystème PHP est aujourd’hui bien plus mature
6. **Pouvez-vous accepter le risque de la bêta ?** Les deux frameworks sont nouveaux et peuvent changer avant la 1.0

---

## 📊 Un tableau de décision simple

| Situation | Suggestion |
|-----------|------------|
| Tableaux de bord, systèmes de gestion, applications CRUD | PHP avec Laravel |
| API à forte charge ou service sensible à la latence | Essayez Laravel Go |
| Service critique avec davantage de garanties à la compilation | Essayez Laravel Rust |
| Projet existant qui fonctionne bien | Ne le réécrivez pas sans raison solide |

---

## 🔀 L’approche hybride

Vous n’avez pas à choisir un seul langage. Vous pouvez :

- Garder PHP pour le panneau d’administration et la logique métier complexe
- Écrire en Go ou Rust les services sensibles à la performance
- Tout déployer sur une seule plateforme, ce que propose le nouveau Laravel Cloud

⚠️ Mais l’hybride augmente la complexité de maintenance : ne l’utilisez que pour une raison claire.

---

## 🧪 Comment expérimenter sans risque

1. Choisissez un petit service séparé (un webhook, par exemple)
2. Réécrivez-le avec Laravel Go dans un projet de test
3. Comparez performance et complexité avec la version actuelle
4. Décidez sur la base de vos propres chiffres

---

## ✅ Conclusion

Il n’existe pas de « meilleur » framework dans l’absolu. Choisissez l’outil qui résout votre problème avec le moins de complexité, et essayez le nouveau par petites doses.

## 📚 Sources

- laravel.com/blog/laravel-rust-and-laravel-cloud-for-every-framework
- laravel.com/blog/introducing-laravel-for-go
`,
    },
];

// Sort by updatedAt (descending: newest first)

postsList = postsList
    .filter((post) => post.published === true)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

// Export only posts published on or before today (dynamic date)
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
const todayStr = `${yyyy}-${mm}-${dd}`;

// SSR-safe flag (works on Vercel/serverless too)
// Set NUXT_PUBLIC_USE_ALL_POSTS=true to display all posts even if scheduled for the future.
const useAllPosts = process.env.NUXT_PUBLIC_USE_ALL_POSTS === 'true';

const posts = useAllPosts ?
    postsList :
    postsList.filter(
        (post) => new Date(post.updatedAt) <= new Date(todayStr),
    );

const privates = postsList.filter(
    (post) => new Date(post.updatedAt) > new Date(todayStr),
);

export { postsList, posts, privates };