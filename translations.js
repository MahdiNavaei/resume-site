// Translations object
const translations = {
    fa: {
        // Navigation
        nav: {
            home: "خانه",
            about: "درباره من",
            skills: "مهارت‌ها",
            projects: "پروژه‌ها",
            experience: "تجربیات",
            education: "تحصیلات",
            publications: "انتشارات",
            contact: "تماس"
        },
        // Hero Section
        hero: {
            name: "مهدی نوایی",
            title: "Senior AI/ML Engineer",
            subtitle: "مهندس هوش مصنوعی و یادگیری ماشین با ۷+ سال تجربه",
            location: "تهران، ایران",
            downloadCV: "دانلود رزومه",
            greeting: "سلام، من",
            status: "آماده همکاری"
        },
        // Stats
        stats: {
            years: "سال تجربه",
            projects: "پروژه",
            publications: "مقاله",
            satisfaction: "% رضایت",
            repos: "ریپازیتوری"
        },
        // Featured Projects
        featured: {
            badge: "پروژه‌های برجسته",
            title: "پروژه‌های شاخص",
            subtitle: "پروژه‌های تولیدی با تاثیر واقعی در کسب‌وکار",
            aria: {
                tagline: "Adaptive Reasoning & Intelligent Automation",
                description: "فریم‌ورک AI تولیدی با معماری شناختی الهام‌گرفته از مغز انسان (Brain/Eye/Hand/Memory)",
                h1: "Event Sourcing با Kafka",
                h2: "Vision-first با VLM",
                h3: "Human-in-the-Loop Safety",
                h4: "پشتیبانی فارسی/انگلیسی",
                viewArchitecture: "مشاهده معماری"
            },
            driveshield: {
                tagline: "Real-time Collision Risk Intelligence",
                description: "پلتفرم پیش‌بینی تصادف با V-JEPA2 Vision Model",
                m1: "Local Inference",
                m2: "دوزبانه"
            },
            recommender: {
                tagline: "Production-ready Recommender System",
                description: "سیستم پیشنهاددهنده هیبریدی با Matrix Factorization",
                m1: "بهبود Precision"
            },
            flowcast: {
                tagline: "Surge Pricing & ETA Optimization",
                description: "موتور بهینه‌سازی قیمت‌گذاری پویا و ETA",
                m1: "دقت ETA",
                m2: "هزینه لجستیک"
            },
            pharma: {
                tagline: "Multi-Agent Supply Chain AI",
                description: "سیستم هوشمند مدیریت زنجیره تامین با 4 Agent",
                m1: "Stockout",
                m2: "MAPE"
            }
        },
        // Loading
        loading: {
            text: "در حال بارگذاری..."
        },
        // About Section
        about: {
            title: "درباره من",
            text1: "مهندس ارشد هوش مصنوعی و یادگیری ماشین با بیش از ۷ سال تجربه در طراحی و تولید سیستم‌های هوشمند در مقیاس بزرگ. تخصص در هوش مصنوعی تولیدی، موتورهای پیشنهاددهنده بلادرنگ، کاربردهای NLP/LLM و پلتفرم‌های RAG/جستجوی سازمانی. توانایی اثبات‌شده در رهبری چرخه کامل ML از مهندسی داده تا استقرار، نظارت و بهینه‌سازی مداوم.",
            text2: "سابقه قوی در ارائه اتوماسیون با تأثیر بالا که هزینه‌های عملیاتی را کاهش می‌دهد، تصمیم‌گیری را تسریع می‌کند و تعامل مشتری را بهبود می‌بخشد. متخصص در Python، SQL/NoSQL، جستجوی برداری و خطوط استنتاج بهینه‌شده برای GPU، با تجربه عملی کار در محیط‌های چندعملکردی و محصول‌محور."
        },
        // Skills Section
        skills: {
            badge: "تخصص‌ها",
            title: "مهارت‌ها و توانایی‌ها",
            categories: {
                programming: {
                    title: "برنامه‌نویسی و داده",
                    items: [
                        "Python (NumPy, Pandas, SciPy, scikit-learn)",
                        "SQL (Postgres, MySQL)",
                        "NoSQL (MongoDB)"
                    ]
                },
                ml: {
                    title: "یادگیری ماشین",
                    items: [
                        "یادگیری نظارت‌شده و بدون نظارت",
                        "یادگیری عمیق (Keras, TensorFlow, PyTorch)",
                        "سیستم‌های پیشنهاددهنده (Hybrid & Collaborative)",
                        "پیش‌بینی سری زمانی",
                        "استنتاج علّی و مدل‌سازی بیزی",
                        "قابلیت توضیح‌پذیری مدل"
                    ]
                },
                nlp: {
                    title: "پردازش زبان طبیعی",
                    items: [
                        "Transformers و LLMs (GPT, LLaMA; fine-tuning)",
                        "مهندسی پرامپت",
                        "معماری RAG",
                        "جستجوی معنایی",
                        "تحلیل احساسات مبتنی بر جنبه",
                        "تبدیل گفتار به متن (STT) و متن به گفتار (TTS)"
                    ]
                },
                analytics: {
                    title: "تحلیل و آزمایش",
                    items: [
                        "A/B testing",
                        "تحلیل کوهورت",
                        "مدل‌سازی Retention & LTV",
                        "تحلیل محصول"
                    ]
                },
                visualization: {
                    title: "تجسم و BI",
                    items: [
                        "Power BI",
                        "Tableau (داشبوردهای سفارشی)"
                    ]
                },
                leadership: {
                    title: "رهبری و روش‌ها",
                    items: [
                        "Agile/Scrum",
                        "همکاری چندعملکردی",
                        "رهبری و مدیریت تیم"
                    ]
                }
            }
        },
        // Projects Section
        projects: {
            title: "پروژه‌های AI و ML",
            badge: "پورتفولیو",
            filterAll: "همه",
            filterRAG: "RAG",
            filterRecommender: "Recommender",
            filterMedical: "Medical",
            filterFinance: "Finance",
            filterMLOps: "MLOps",
            filterNLP: "NLP",
            filterCV: "Computer Vision",
            noResults: "هیچ پروژه‌ای یافت نشد",
            driveshield: {
                title: "DriveShield - Real-time Collision Risk Intelligence",
                year: "۲۰۲۵",
                features: [
                    "طراحی و ساخت پلتفرم پیش‌بینی برخورد ADAS با استفاده از BADAS-Open (V-JEPA2)",
                    "استنتاج GPU آفلاین با خطوط FastAPI async در سطح تولید",
                    "معماری end-to-end: دریافت داده، مدل‌سازی بینایی زمانی، داشبورد React/TS دوزبانه",
                    "خط ارزیابی جامع (AUC-ROC, AP, Precision/Recall, mTTA)",
                    "کامپوننت‌های مدرن MLOps: نظارت runtime، مدیریت استثنا"
                ]
            },
            recommender: {
                title: "Hybrid Retail Recommender System",
                year: "۲۰۲۴",
                features: [
                    "سیستم پیشنهاددهنده ترکیبی آماده تولید (CF + Content-based + popularity fallback)",
                    "بهبود ۲.۴ برابری در معیارهای رتبه‌بندی نسبت به baseline",
                    "استقرار میکروسرویس FastAPI Dockerized با UI React دوزبانه",
                    "سرویس پیشنهادات بلادرنگ و جستجوی شباهت محتوا",
                    "مجموعه ارزیابی آفلاین (Precision/Recall@10, MAP, NDCG)",
                    "معماری ماژولار و تمیز برای استقرار مقیاس‌پذیر"
                ]
            },
            scraper: {
                title: "Agentic AI Scraper Pro - اسکرپر هوشمند عامل‌محور",
                year: "۲۰۲۴",
                description: "یک ربات هوشمند که با دستورات ساده فارسی یا انگلیسی (مثل «قیمت‌های دیجی‌کالا را استخراج کن») و لینک سایت، به صورت خودکار صفحات وب را می‌خواند، داده‌ها را استخراج و مرتب می‌کند و به صورت PDF، CSV یا JSON ذخیره می‌کند.",
                features: [
                    "دریافت دستورات ساده فارسی/انگلیسی و استخراج خودکار داده‌ها از صفحات وب",
                    "قابلیت خواندن صفحات پیچیده JavaScript با استفاده از Firecrawl",
                    "استفاده از پروکسی‌های چرخشی برای دور زدن محدودیت‌های سایت‌ها (موفقیت ۹۸٪)",
                    "خلاصه‌سازی و دسته‌بندی خودکار داده‌های استخراج شده",
                    "خروجی در فرمت‌های PDF، CSV، JSON یا ذخیره مستقیم در پایگاه داده",
                    "کاربرد: بازاریابی دیجیتال، تحلیل رقبا، جمع‌آوری داده‌های قیمت"
                ]
            },
            ragMedical: {
                title: "RAG Medical Assistant - دستیار پزشکی هوشمند",
                year: "۲۰۲۴",
                description: "یک دستیار پزشکی هوشمند که با استفاده از ۳ میلیون مقاله پزشکی، به سوالات طبیعی (مثل «علائم تالاسمی چیست؟») پاسخ می‌دهد و تشخیص و راهنمای درمانی ارائه می‌کند.",
                features: [
                    "دسترسی به ۳ میلیون مقاله پزشکی از PubMed برای پاسخ‌دهی دقیق",
                    "پشتیبانی از پرسش‌های فارسی و انگلیسی به زبان طبیعی",
                    "تبدیل خودکار پرسش‌ها به تشخیص و خلاصه درمانی",
                    "دقت ۹۵٪ در پاسخ‌دهی با استفاده از re-ranking پیشرفته",
                    "مطابق با استانداردهای HIPAA برای حفظ حریم خصوصی بیماران",
                    "کاهش ۴۰٪ زمان مشاوره پزشکان با پاسخ‌دهی سریع و دقیق"
                ]
            },
            voiceScreener: {
                title: "Voice Disease Screener - غربالگر بیماری صوتی",
                year: "۲۰۲۴",
                description: "یک اپلیکیشن موبایل که با تحلیل صدای کاربر، بیماری‌هایی مثل آسم و افسردگی را تشخیص می‌دهد. کاربر فقط صحبت می‌کند و سیستم به صورت خودکار وضعیت سلامت را ارزیابی می‌کند.",
                features: [
                    "تشخیص real-time بیماری‌های آسم و افسردگی از طریق تحلیل صدا",
                    "استفاده از ۱۹ هزار نمونه صوتی برای آموزش مدل",
                    "پشتیبانی از گفتار فارسی و انگلیسی (STT/TTS)",
                    "اتصال به پرونده الکترونیک سلامت برای ذخیره نتایج",
                    "دقت ۹۲٪ در تشخیص بیماری‌ها",
                    "اپلیکیشن React Native برای استفاده در پزشکی از راه دور"
                ]
            },
            pollutionPredictor: {
                title: "Pollution Health Predictor - پیش‌بینی‌کننده سلامت آلودگی",
                year: "۲۰۲۴",
                description: "یک سیستم پیش‌بینی که با استفاده از داده‌های آلودگی هوا از ۲۲۹ ایستگاه در ایران و آمار بیمارستان‌ها، بیماری‌های ریوی را ۷ روز جلوتر پیش‌بینی می‌کند.",
                features: [
                    "پیش‌بینی بیماری‌های ریوی ۷ روز جلوتر با دقت ۸۵٪",
                    "استفاده از داده‌های ۲۲۹ ایستگاه سنجش آلودگی هوا در ایران",
                    "تحلیل داده‌های بیمارستان اصفهان برای بهبود دقت",
                    "داشبورد React برای نمایش پیش‌بینی‌ها و هشدارها",
                    "کاربرد: کمک به سیاست‌گذاران بهداشت عمومی برای تصمیم‌گیری",
                    "استفاده از استنتاج علّی برای شناسایی عوامل مؤثر"
                ]
            },
            forexTrader: {
                title: "Forex Auto-Trader Agent - عامل معامله‌گر خودکار فارکس",
                year: "۲۰۲۴",
                description: "یک ربات معامله‌گر هوشمند که اخبار و توییت‌ها را تحلیل می‌کند، احساسات بازار را می‌سنجد و به صورت خودکار معاملات فارکس را انجام می‌دهد.",
                features: [
                    "تحلیل احساسات real-time از اخبار و توییتر برای پیش‌بینی بازار",
                    "پیش‌بینی قیمت با استفاده از LSTM و استنتاج علّی",
                    "اجرای خودکار معاملات بر اساس تحلیل‌های انجام شده",
                    "داشبورد مدیریت ریسک برای نظارت بر معاملات",
                    "بهبود ۲۲٪ بازده در تست‌های بک‌تست",
                    "مستقر با FastAPI و Docker برای معامله‌گران حرفه‌ای"
                ]
            },
            cryptoSentiment: {
                title: "Crypto Sentiment Recommender - توصیه‌گر احساسات کریپتو",
                year: "۲۰۲۴",
                description: "یک سیستم توصیه‌گر که احساسات مردم درباره ارزهای دیجیتال را از توییتر و ردیت تحلیل می‌کند و بهترین ترکیب سرمایه‌گذاری را پیشنهاد می‌دهد.",
                features: [
                    "اسکرپینگ real-time از توییتر و ردیت برای تحلیل احساسات",
                    "تحلیل احساسات مردم درباره ارزهای دیجیتال مختلف",
                    "بهینه‌سازی پرتفولیو با NDCG 0.85",
                    "افزایش ۲۵٪ دقت در هدف‌گذاری سرمایه‌گذاری",
                    "رابط کاربری دو زبانه React برای استفاده آسان",
                    "میکروسرویس FastAPI برای صندوق‌های سرمایه‌گذاری کریپتو"
                ]
            },
            enterpriseRAG: {
                title: "Enterprise RAG Support Agent - عامل پشتیبانی RAG سازمانی",
                year: "۲۰۲۴",
                description: "یک سیستم پشتیبانی هوشمند که به سوالات مشتریان پاسخ می‌دهد و تیکت‌های پشتیبانی را به صورت خودکار حل می‌کند، بدون نیاز به دخالت انسان.",
                features: [
                    "پاسخ‌دهی خودکار به تیکت‌های پشتیبانی با NL-to-SQL",
                    "جستجوی هوشمند در پایگاه دانش فارسی/انگلیسی",
                    "کاهش ۳۰٪ زمان حل مسائل پشتیبانی",
                    "استفاده از learning-to-rank برای بهبود دقت پاسخ‌ها",
                    "مستقر با FAISS/Pinecone برای جستجوی سریع",
                    "Dockerized برای استقرار آسان در شرکت‌های SaaS"
                ]
            },
            mlopsOrchestrator: {
                title: "Agentic MLOps Orchestrator - هماهنگ‌کننده MLOps عامل‌محور",
                year: "۲۰۲۴",
                description: "یک سیستم خودکار که تمام مراحل آموزش و استقرار مدل‌های هوش مصنوعی را مدیریت می‌کند: از کد تا استقرار در سرور.",
                features: [
                    "خط لوله ZenML برای مدیریت کامل چرخه ML",
                    "اتصال با GitHub Actions برای CI/CD خودکار",
                    "آموزش مجدد خودکار مدل‌ها با داده‌های جدید",
                    "تست A/B خودکار برای مقایسه مدل‌ها",
                    "نظارت GPU و بهینه‌سازی منابع",
                    "کاهش ۴۰٪ زمان استقرار برای تیم‌های ML"
                ]
            },
            personalizedLearning: {
                title: "Personalized E-Learning Recommender - توصیه‌گر یادگیری شخصی‌سازی‌شده",
                year: "۲۰۲۴",
                description: "یک سیستم توصیه‌گر که برای هر دانش‌آموز محتوای آموزشی مناسب را پیشنهاد می‌دهد و مسیر یادگیری شخصی‌سازی شده ایجاد می‌کند.",
                features: [
                    "ارزیابی خودکار سطح دانش دانش‌آموز",
                    "پیشنهاد محتوای شخصی‌سازی شده (ویدیو/کوییز) بر اساس سطح",
                    "استفاده از RAG برای جستجو در کتاب‌های درسی",
                    "مدل‌سازی RFM برای تحلیل رفتار یادگیری",
                    "بهبود ۳۵٪ نرخ تکمیل دوره‌ها",
                    "داشبورد React برای پلتفرم‌های آموزش آنلاین"
                ]
            },
            adaptiveLearning: {
                title: "Adaptive Learning Path Agent - عامل مسیر یادگیری تطبیقی",
                year: "۲۰۲۴",
                description: "یک ربات آموزشی که سطح دانش دانش‌آموز را می‌سنجد و مسیر یادگیری مناسب را به صورت خودکار طراحی می‌کند.",
                features: [
                    "ارزیابی هوشمند سطح دانش دانش‌آموز",
                    "طراحی خودکار مسیر یادگیری بر اساس نقاط قوت و ضعف",
                    "پیشنهاد محتوای ویدیویی و کوییزهای شخصی‌سازی شده",
                    "استفاده از RAG برای جستجو در منابع درسی",
                    "بهبود ۳۵٪ نرخ تکمیل دوره‌ها",
                    "داشبورد React برای نمایش پیشرفت دانش‌آموز"
                ]
            },
            environmentalForecaster: {
                title: "Environmental Impact Forecaster - پیش‌بینی‌کننده تأثیرات زیست‌محیطی",
                year: "۲۰۲۴",
                description: "یک سیستم پیش‌بینی که با استفاده از داده‌های اقلیمی و تصاویر ماهواره‌ای، خشکسالی و سیل را ۱۴ روز جلوتر پیش‌بینی می‌کند.",
                features: [
                    "پیش‌بینی خشکسالی و سیل ۱۴ روز جلوتر با دقت ۸۸٪",
                    "استفاده از داده‌های اقلیمی ایران و تصاویر ماهواره‌ای",
                    "تحلیل چندعاملی برای بهبود دقت پیش‌بینی",
                    "داشبورد سیاستی برای کمک به تصمیم‌گیری",
                    "کاربرد: سازمان حفاظت محیط زیست برای مدیریت بحران",
                    "استفاده از استنتاج علّی برای شناسایی عوامل مؤثر"
                ]
            },
            dynamicPricing: {
                title: "E-commerce Dynamic Pricing Agent - عامل قیمت‌گذاری پویا فروشگاه آنلاین",
                year: "۲۰۲۴",
                description: "یک سیستم هوشمند که قیمت محصولات را بر اساس رقبا، تقاضا و شرایط بازار به صورت خودکار تنظیم می‌کند.",
                features: [
                    "تحلیل خودکار قیمت‌های رقبا با اسکرپینگ",
                    "پیش‌بینی تقاضا با LSTM برای تنظیم قیمت",
                    "قیمت‌گذاری خودکار برای بهینه‌سازی سود",
                    "افزایش ۱۸٪ حاشیه سود با قیمت‌گذاری هوشمند",
                    "تست A/B خودکار برای بررسی تأثیر قیمت‌ها",
                    "میکروسرویس FastAPI برای فروشگاه‌های WooCommerce/Shopify"
                ]
            },
            hrMatching: {
                title: "HR Talent Matching Agent - عامل تطبیق استعداد منابع انسانی",
                year: "۲۰۲۴",
                description: "یک سیستم هوشمند که رزومه‌های متقاضیان را با نیازمندی‌های شغلی تطبیق می‌دهد و بهترین کاندیداها را پیدا می‌کند.",
                features: [
                    "جستجوی معنایی در رزومه‌ها و شرح شغل",
                    "تطبیق خودکار رزومه با نیازمندی‌های شغلی",
                    "پشتیبانی از فارسی و انگلیسی",
                    "دقت ۹۲٪ در پیدا کردن کاندیداهای مناسب",
                    "کاهش ۴۵٪ زمان استخدام",
                    "کاربرد: شرکت‌های HR tech برای جذب استعداد"
                ]
            },
            networkAnomaly: {
                title: "Network Anomaly Detection Agent - عامل تشخیص ناهنجاری شبکه",
                year: "۲۰۲۴",
                description: "یک سیستم امنیتی که ترافیک شبکه را زیر نظر می‌گیرد و تهدیدات امنیتی را قبل از وقوع شناسایی می‌کند.",
                features: [
                    "نظارت real-time بر ترافیک شبکه",
                    "تشخیص خودکار تهدیدات امنیتی با autoencoders",
                    "تحلیل log files برای شناسایی الگوهای مشکوک",
                    "دقت ۹۶٪ در تشخیص تهدیدات",
                    "داشبورد Dockerized برای نظارت آسان",
                    "کاربرد: شرکت‌های IT security برای محافظت از شبکه"
                ]
            },
            fraudDetection: {
                title: "Fraud Detection System - Real-time Transaction Monitoring",
                year: "۲۰۲۴",
                description: "سیستم تشخیص کلاهبرداری پیشرفته با قابلیت نظارت بلادرنگ بر تراکنش‌های مالی و شناسایی الگوهای مشکوک با استفاده از یادگیری ماشین و تحلیل رفتاری.",
                features: [
                    "معماری end-to-end برای پردازش میلیون‌ها تراکنش در ثانیه با latency کمتر از ۱۰۰ms",
                    "استفاده از مدل‌های Ensemble (XGBoost, LightGBM, Neural Networks) برای دقت ۹۸.۵٪ در تشخیص کلاهبرداری",
                    "سیستم Feature Engineering خودکار با Feature Store برای مدیریت و versioning ویژگی‌ها",
                    "Real-time streaming pipeline با Apache Kafka و Spark Streaming برای پردازش بلادرنگ",
                    "Agentic monitoring system که به صورت خودکار مدل‌ها را retrain می‌کند و concept drift را شناسایی می‌کند",
                    "داشبورد تعاملی با Grafana و MLflow برای نظارت بر performance و false positive rate",
                    "کاهش ۷۰٪ false positive rate و بهبود ۴۵٪ در recall نسبت به سیستم‌های سنتی"
                ]
            },
            supplyChain: {
                title: "Supply Chain Optimization - AI-Powered Logistics Intelligence",
                year: "۲۰۲۴",
                description: "سیستم بهینه‌سازی زنجیره تأمین با استفاده از الگوریتم‌های پیشرفته یادگیری ماشین برای پیش‌بینی تقاضا، بهینه‌سازی مسیرها و مدیریت موجودی.",
                features: [
                    "مدل پیش‌بینی تقاضا با LSTM و Transformer برای دقت ۹۲٪ در پیش‌بینی ۳۰ روز آینده",
                    "سیستم بهینه‌سازی مسیر با الگوریتم‌های Genetic Algorithm و Reinforcement Learning",
                    "مدیریت موجودی هوشمند با Multi-echelon Inventory Optimization",
                    "سیستم توصیه‌گر برای پیشنهاد بهترین تامین‌کنندگان بر اساس کیفیت، قیمت و زمان تحویل",
                    "Real-time tracking و visibility در تمام مراحل زنجیره تأمین",
                    "کاهش ۳۵٪ هزینه‌های لجستیک و بهبود ۴۰٪ در رضایت مشتری",
                    "استقرار با microservices architecture و API Gateway برای مقیاس‌پذیری"
                ]
            },
            churnPrediction: {
                title: "Customer Churn Prediction - Retention Analytics Platform",
                year: "۲۰۲۴",
                description: "پلتفرم پیش‌بینی ترک مشتری با قابلیت شناسایی زودهنگام مشتریان در معرض خطر و ارائه توصیه‌های شخصی‌سازی شده برای retention.",
                features: [
                    "مدل‌سازی پیشرفته با Gradient Boosting و Deep Learning برای دقت ۹۴٪ در پیش‌بینی churn",
                    "Feature engineering خودکار با بیش از ۲۰۰ ویژگی رفتاری و transactional",
                    "سیستم scoring real-time برای رتبه‌بندی مشتریان بر اساس احتمال ترک",
                    "داشبورد تحلیلی با segmentation و cohort analysis برای درک بهتر رفتار مشتری",
                    "اتصال با CRM systems برای اجرای خودکار کمپین‌های retention",
                    "A/B testing framework برای تست استراتژی‌های مختلف retention",
                    "کاهش ۳۰٪ churn rate و بهبود ۲۵٪ در Customer Lifetime Value (CLV)"
                ]
            },
            anomalyDetection: {
                title: "Anomaly Detection System - Multi-domain Outlier Detection",
                year: "۲۰۲۴",
                description: "سیستم جامع تشخیص ناهنجاری برای شناسایی الگوهای غیرعادی در داده‌های چندبعدی با استفاده از تکنیک‌های پیشرفته unsupervised learning.",
                features: [
                    "معماری چندمدلی با Isolation Forest, Autoencoders, و One-Class SVM برای دقت بالا",
                    "پشتیبانی از داده‌های time-series, tabular, و image برای کاربردهای مختلف",
                    "سیستم adaptive thresholding که به صورت خودکار threshold را تنظیم می‌کند",
                    "Real-time anomaly scoring با latency کمتر از ۵۰ms",
                    "Visualization dashboard با t-SNE و UMAP برای نمایش anomalies در فضای ۲D",
                    "Integration با alerting systems برای اعلان فوری ناهنجاری‌ها",
                    "دقت ۹۷٪ در تشخیص anomalies با false positive rate کمتر از ۲٪"
                ]
            },
            automl: {
                title: "Agentic AutoML Pipeline - Intelligent Model Generation",
                year: "۲۰۲۴",
                description: "خط لوله AutoML عامل‌محور که به صورت خودکار تمام مراحل ML pipeline را انجام می‌دهد: از data preprocessing تا model deployment با استفاده از Agentic AI.",
                features: [
                    "سیستم Agentic AI که به صورت خودکار data quality را بررسی می‌کند و ETL pipeline را طراحی می‌کند",
                    "Auto feature engineering با استفاده از Genetic Programming و Featuretools",
                    "Hyperparameter optimization خودکار با Optuna و Bayesian Optimization",
                    "Auto model selection از بین ۲۰+ algorithm (XGBoost, LightGBM, Neural Networks, etc.)",
                    "Ensemble learning خودکار برای ترکیب بهترین مدل‌ها",
                    "Model validation و cross-validation خودکار با multiple metrics",
                    "کاهش ۸۰٪ زمان توسعه مدل از هفته‌ها به ساعات",
                    "استقرار خودکار مدل‌های انتخاب شده با MLOps pipeline"
                ]
            },
            modelMonitoring: {
                title: "Agentic Model Monitoring Dashboard - Self-Healing ML System",
                year: "۲۰۲۴",
                description: "سیستم نظارت عامل‌محور که به صورت مداوم متریک‌های مدل را بررسی می‌کند و در صورت کاهش دقت، به صورت خودکار علت را پیدا کرده و مدل را retrain می‌کند.",
                features: [
                    "Agentic monitoring system که به صورت مداوم accuracy, precision, recall, F1-score و latency را بررسی می‌کند",
                    "تشخیص خودکار concept drift و data drift با statistical tests و distribution comparison",
                    "سیستم root cause analysis که با Agentic AI علت کاهش دقت را پیدا می‌کند",
                    "اجرای خودکار ETL pipeline برای جمع‌آوری داده‌های جدید و feature engineering",
                    "Hyperparameter tuning خودکار با AutoML و Bayesian Optimization",
                    "Retraining خودکار مدل‌های جدید با داده‌های به‌روز و validation",
                    "A/B testing خودکار برای مقایسه مدل قدیم و جدید قبل از deployment",
                    "کاهش ۶۰٪ زمان response به model degradation از روزها به ساعات",
                    "داشبورد real-time با Grafana و Prometheus برای visualization متریک‌ها"
                ]
            },
            featureStore: {
                title: "Enterprise Feature Store - Centralized Feature Management",
                year: "۲۰۲۴",
                description: "سیستم مدیریت متمرکز ویژگی‌ها برای ذخیره‌سازی، versioning و serving ویژگی‌های ML در scale enterprise با قابلیت real-time و batch serving.",
                features: [
                    "معماری dual-mode برای batch و real-time feature serving با latency کمتر از ۱۰ms",
                    "Feature versioning و lineage tracking برای traceability کامل",
                    "Feature discovery و catalog برای جستجوی آسان ویژگی‌های موجود",
                    "Transformations pipeline خودکار برای feature engineering و preprocessing",
                    "Integration با data sources مختلف (databases, data lakes, streaming)",
                    "Feature monitoring و quality checks برای اطمینان از consistency",
                    "API RESTful و SDK برای دسترسی آسان از مدل‌های مختلف",
                    "کاهش ۵۰٪ زمان feature development و بهبود collaboration بین تیم‌ها"
                ]
            },
            translation: {
                title: "Multi-language Translation System - Neural MT Pipeline",
                year: "۲۰۲۴",
                description: "سیستم ترجمه چندزبانه با استفاده از مدل‌های Transformer پیشرفته برای ترجمه با کیفیت بالا بین زبان‌های مختلف با پشتیبانی از domain-specific terminology.",
                features: [
                    "مدل‌های Transformer-based (mBART, T5) fine-tuned برای جفت‌زبان‌های مختلف",
                    "پشتیبانی از ۲۰+ زبان شامل فارسی، انگلیسی، آلمانی، فرانسوی و ...",
                    "Domain adaptation برای ترجمه تخصصی (پزشکی، حقوقی، فنی)",
                    "Real-time translation API با latency کمتر از ۲۰۰ms",
                    "Post-editing و quality estimation برای بهبود کیفیت ترجمه",
                    "Batch processing برای ترجمه حجم بالای متن",
                    "BLEU score ۳۵+ برای جفت‌زبان‌های اصلی",
                    "استقرار با ONNX Runtime برای بهینه‌سازی inference speed"
                ]
            },
            summarization: {
                title: "Text Summarization API - Abstractive & Extractive Summarization",
                year: "۲۰۲۴",
                description: "API خلاصه‌سازی متن با پشتیبانی از هر دو روش extractive و abstractive برای تولید خلاصه‌های با کیفیت از متون طولانی.",
                features: [
                    "مدل‌های abstractive با T5 و BART برای تولید خلاصه‌های طبیعی",
                    "روش extractive با BERT-based models برای استخراج جملات کلیدی",
                    "پشتیبانی از خلاصه‌سازی چندزبانه (فارسی، انگلیسی و ...)",
                    "قابلیت تنظیم طول خلاصه (short, medium, long)",
                    "Multi-document summarization برای خلاصه‌سازی چندین سند",
                    "ROUGE score ۴۰+ برای خلاصه‌های abstractive",
                    "API RESTful با rate limiting و caching برای performance",
                    "استقرار با FastAPI و async processing برای throughput بالا"
                ]
            },
            ner: {
                title: "Named Entity Recognition (NER) - Multi-domain Entity Extraction",
                year: "۲۰۲۴",
                description: "سیستم استخراج موجودیت‌های نام‌گذاری شده برای شناسایی و دسته‌بندی موجودیت‌ها (اشخاص، مکان‌ها، سازمان‌ها و ...) در متن با دقت بالا.",
                features: [
                    "مدل‌های BERT-based fine-tuned برای دقت ۹۵٪+ در شناسایی موجودیت‌ها",
                    "پشتیبانی از ۱۰+ نوع موجودیت (Person, Location, Organization, Date, Money, etc.)",
                    "Multi-domain support برای دامنه‌های مختلف (پزشکی، حقوقی، مالی)",
                    "Real-time entity extraction با latency کمتر از ۱۰۰ms",
                    "Batch processing برای پردازش حجم بالای متن",
                    "Export به فرمت‌های مختلف (JSON, XML, CoNLL)",
                    "Integration با RAG systems برای بهبود retrieval",
                    "استقرار با spaCy و Transformers برای performance بهینه"
                ]
            },
            sentiment: {
                title: "Sentiment Analysis Dashboard - Real-time Social Media Analytics",
                year: "۲۰۲۴",
                description: "داشبورد تحلیل احساسات برای نظارت بلادرنگ بر نظرات و پست‌های شبکه‌های اجتماعی با قابلیت visualization و reporting پیشرفته.",
                features: [
                    "مدل‌های sentiment classification با BERT و RoBERTa برای دقت ۹۳٪",
                    "پشتیبانی از تحلیل احساسات چندسطحی (positive, negative, neutral) و fine-grained (joy, anger, sadness, etc.)",
                    "Real-time streaming از Twitter, Reddit, Instagram و سایر پلتفرم‌ها",
                    "Trend analysis و time-series visualization برای درک تغییرات احساسات",
                    "Brand monitoring و competitor analysis",
                    "Alert system برای اعلان فوری تغییرات شدید احساسات",
                    "Export reports به PDF و Excel",
                    "کاهش ۵۰٪ زمان تحلیل manual و بهبود decision-making"
                ]
            },
            qa: {
                title: "Question Answering System - Context-aware Q&A Engine",
                year: "۲۰۲۴",
                description: "سیستم پرسش و پاسخ پیشرفته که با استفاده از RAG و مدل‌های LLM به سوالات کاربران بر اساس context ارائه شده پاسخ می‌دهد.",
                features: [
                    "معماری RAG با vector database (Pinecone/FAISS) برای retrieval دقیق",
                    "استفاده از LLM های پیشرفته (GPT-4, Claude, Llama) برای generation",
                    "Multi-hop reasoning برای پاسخ به سوالات پیچیده",
                    "Citation و source attribution برای شفافیت پاسخ‌ها",
                    "پشتیبانی از سوالات چندزبانه (فارسی و انگلیسی)",
                    "Context window management برای پردازش متون طولانی",
                    "Accuracy ۸۸٪+ در benchmark datasets (SQuAD, Natural Questions)",
                    "API با streaming response برای UX بهتر"
                ]
            },
            objectDetection: {
                title: "Object Detection System - Real-time Multi-object Recognition",
                year: "۲۰۲۴",
                description: "سیستم تشخیص اشیا برای شناسایی و localization چندین شیء در تصاویر و ویدیوها با دقت بالا و سرعت real-time.",
                features: [
                    "مدل‌های YOLOv8 و EfficientDet برای دقت و سرعت بهینه",
                    "پشتیبانی از ۸۰+ کلاس از COCO dataset و custom classes",
                    "Real-time inference با FPS ۳۰+ روی GPU",
                    "Multi-scale detection برای شناسایی اشیا در اندازه‌های مختلف",
                    "Tracking objects در ویدیو با DeepSORT",
                    "Export به فرمت‌های مختلف (JSON, XML, YOLO format)",
                    "mAP ۷۵+ در COCO validation set",
                    "استقرار با TensorRT و ONNX برای بهینه‌سازی inference"
                ]
            },
            segmentation: {
                title: "Image Segmentation Pipeline - Medical & Satellite Image Analysis",
                year: "۲۰۲۴",
                description: "خط لوله تقسیم‌بندی تصاویر برای کاربردهای پزشکی و ماهواره‌ای با استفاده از مدل‌های Deep Learning پیشرفته.",
                features: [
                    "مدل‌های U-Net, DeepLabV3+ و SegFormer برای دقت بالا",
                    "Medical image segmentation برای organ و lesion detection",
                    "Satellite image segmentation برای land cover classification",
                    "Transfer learning از مدل‌های pre-trained برای بهبود performance",
                    "Data augmentation پیشرفته برای افزایش robustness",
                    "Post-processing با CRF و morphological operations",
                    "Dice score ۹۰+ برای medical images و mIoU ۸۵+ برای satellite images",
                    "Batch processing pipeline برای پردازش حجم بالای تصاویر"
                ]
            },
            faceRecognition: {
                title: "Face Recognition/Verification - Biometric Authentication System",
                year: "۲۰۲۴",
                description: "سیستم احراز هویت بیومتریک با استفاده از face recognition برای شناسایی و verification افراد با دقت بالا.",
                features: [
                    "مدل‌های ArcFace و FaceNet برای feature extraction با دقت ۹۹.۵٪",
                    "Real-time face detection و recognition با MTCNN و RetinaFace",
                    "Face verification و identification برای کاربردهای امنیتی",
                    "Anti-spoofing detection برای جلوگیری از attacks",
                    "Age و gender estimation",
                    "Database management برای ذخیره‌سازی و جستجوی چهره‌ها",
                    "API RESTful برای integration با سیستم‌های مختلف",
                    "استقرار با ONNX و TensorRT برای performance بهینه"
                ]
            },
            github: "GitHub"
        },
        // Experience Section
        experience: {
            badge: "سابقه کار",
            title: "تجربیات کاری",
            daria: {
                title: "Senior AI/ML Engineer",
                company: "داریا هم‌راه پایتخت",
                period: "تمام‌وقت | تیر ۱۴۰۳ – اکنون",
                details: [
                    "طراحی و استقرار عامل تحلیلی NL-to-SQL با استفاده از LLM برای تبدیل پرس‌وجوهای فارسی به SQL معتبر + تجسم خودکار BI، کاهش زمان تحلیلی ۴۰٪",
                    "ساخت و تولید سیستم پیشنهاددهنده ترکیبی بلادرنگ (CB + CF + ویژگی‌های RFM) بهبود دقت هدف‌گذاری و ROI بازاریابی ۲۰٪+",
                    "طراحی موتور دانش RAG سازمانی با استفاده از بازیابی برداری ترکیبی و reranking یادگیری به رتبه، کاهش زمان حل مسائل پشتیبانی ~۳۰٪",
                    "طراحی جریان‌های کاری عامل AI برای تحلیل خودکار چندمرحله‌ای علت ریشه‌ای شکایات مشتری، کاهش تلاش بررسی دستی ۵۰٪"
                ]
            },
            educational: {
                title: "AI/ML Engineer",
                company: "شرکت پژوهش و نوآوری صنایع آموزشی",
                period: "تمام‌وقت | آبان ۱۴۰۲ – تیر ۱۴۰۳",
                details: [
                    "طراحی راه‌حل‌های ML/DL برای خودکارسازی عملیات خدمات مشتری، بهبود کارایی گردش کار و رعایت SLA",
                    "بهینه‌سازی تجربه کاربری و توان عملیاتی با معرفی تحلیل‌های مبتنی بر AI و سیستم‌های تصمیم‌گیری تطبیقی",
                    "مشارکت در طراحی ماژول‌های سرویس ML قابل استفاده مجدد برای چرخه‌های استقرار سریع‌تر"
                ]
            },
            vaamiran: {
                title: "Machine Learning Consultant",
                company: "وام‌ایران",
                period: "پروژه فریلنس | خرداد ۱۴۰۱ – شهریور ۱۴۰۱",
                details: [
                    "ساخت مدل تشخیص رفتار مشتری و پیش‌بینی تقاضا با دقت ~۷۹٪، افزایش ۱۲٪ فروش بیمه در سه استان",
                    "خودکارسازی تقسیم‌بندی و هدف‌گذاری در شعب منطقه‌ای از طریق تحلیل پیش‌بینی مقیاس‌پذیر",
                    "ارائه راهنمایی استقرار و نظارت اولیه برای بهبود مداوم مدل"
                ]
            },
            diar: {
                title: "Data Science Team Lead",
                company: "دیار کهن",
                period: "تمام‌وقت | شهریور ۱۳۹۷ – اردیبهشت ۱۴۰۱",
                details: [
                    "رهبری تیم ۷ نفره دانشمندان داده و تحلیل‌گران، ارائه راهنمایی فنی و گردش‌های کار ساختاریافته",
                    "نظارت بر پروژه‌های ML end-to-end برای پیش‌بینی فروش کتاب و مدل‌سازی علاقه مشتری در استان‌ها",
                    "هدایت نقشه راه پروژه و تخصیص وظایف، تضمین تحویل به موقع راه‌حل‌های مقیاس‌پذیر",
                    "اجرای استراتژی‌های مبتنی بر داده که فروش کتابفروشی را ۵٪ افزایش داد"
                ]
            },
            bookcity: {
                title: "Data Scientist",
                company: "بوک‌سیتی آنلاین",
                period: "پروژه فریلنس | فروردین ۱۳۹۷ – شهریور ۱۳۹۷",
                details: [
                    "توسعه مدل یادگیری ماشین پیشنهاددهنده فیلترینگ مشارکتی بر اساس رفتارهای مشترک کاربران",
                    "پس از بررسی آمار فروش ماه‌های قبل و بعد از پیاده‌سازی مدل، فروش تقریباً ۸ درصد افزایش یافت"
                ]
            },
            fullTime: "تمام‌وقت",
            freelance: "پروژه فریلنس",
            present: "اکنون"
        },
        // Education Section
        education: {
            title: "تحصیلات",
            masters: {
                degree: "کارشناسی ارشد هوش مصنوعی",
                school: "دانشگاه آزاد اسلامی",
                period: "خرداد ۱۴۰۳ – اکنون",
                location: "تهران، ایران"
            },
            bachelors: {
                degree: "کارشناسی فناوری اطلاعات",
                school: "دانشگاه علوم و فناوری کاربردی",
                period: "بهمن ۱۴۰۲",
                location: "تهران، ایران"
            }
        },
        // Languages Section
        languages: {
            title: "زبان‌ها",
            persian: "فارسی",
            persianLevel: "زبان مادری",
            english: "انگلیسی",
            englishLevel: "Duolingo English Test: 120",
            german: "آلمانی",
            germanLevel: "A2"
        },
        // Publications Section
        publications: {
            title: "انتشارات",
            pub1: {
                title: "Leveraging Machine Learning for Pediatric Appendicitis Diagnosis: A Retrospective Study Integrating Clinical, Laboratory, and Imaging Data",
                authors: "M. Navaei, Z. Doogchi, F. Gholami, M. Kermanizadeh Tavakoli",
                journal: "Health Science Reports (Wiley)",
                link: "مشاهده مقاله"
            },
            pub2: {
                title: "Machine Learning Models for Predicting Heart Failure: Unveiling Patterns and Enhancing Precision in Cardiac Risk Assessment",
                authors: "M. Navaei, Z. Doogchi",
                journal: "Insights of Cardiovascular Pharmacology Research (ICVPR)",
                link: "مشاهده مقاله"
            },
            pub3: {
                title: "Forecasting Next-Time-Step Forex Market Stock Prices Using Neural Networks",
                authors: "M. Navaei, M. Pahlevanzadeh",
                journal: "Advances in Machine Learning & Artificial Intelligence (AMLAI)",
                link: "مشاهده مقاله"
            }
        },
        // Achievements Section
        achievements: {
            title: "دستاوردها",
            competition: "رتبه دوم مسابقه استانی هوش مصنوعی تهران",
            competitionYear: "۲۰۲۲",
            elite: "عضو بنیاد ملی نخبگان ایران",
            kaggle: "Kaggle Notebooks Master"
        },
        // Testimonials Section
        testimonials: {
            badge: "نظرات",
            title: "نظرات همکاران",
            githubStats: "آمار GitHub",
            repos: "ریپازیتوری",
            commits: "کامیت",
            stars: "ستاره",
            years: "سال تجربه",
            items: [
                {
                    text: "مهدی یکی از باهوش‌ترین مهندسین AI است که باهاشون کار کردم. توانایی او در تبدیل مسائل پیچیده کسب‌وکار به راه‌حل‌های ML عملی، بی‌نظیر است.",
                    name: "مدیر فنی",
                    role: "داریا هم‌راه پایتخت"
                },
                {
                    text: "همکاری با مهدی در پروژه‌های Computer Vision تجربه فوق‌العاده‌ای بود. دقت و کیفیت کارش همیشه بالاتر از انتظار است.",
                    name: "مدیر پروژه",
                    role: "شرکت پژوهش صنایع آموزشی"
                },
                {
                    text: "مهدی به عنوان Team Lead، علاوه بر تخصص فنی، مهارت‌های رهبری قوی و توانایی انتقال دانش به تیم را دارد.",
                    name: "همکار تیم",
                    role: "دیار کهن"
                }
            ]
        },
        // Contact Section
        contact: {
            badge: "ارتباط",
            title: "تماس با من",
            ctaBadge: "آماده همکاری",
            ctaTitle: "بیایید با هم پروژه بعدی شما را بسازیم",
            ctaSubtitle: "به دنبال متخصص AI/ML برای تیم خود هستید؟ من آماده‌ام تا با تجربه ۷+ ساله، راه‌حل‌های هوشمند و مقیاس‌پذیر برای کسب‌وکار شما طراحی کنم.",
            hireCta: "استخدام من",
            emailTitle: "ایمیل",
            locationTitle: "موقعیت",
            availabilityTitle: "دسترسی",
            availabilityValue: "آماده فرصت‌های جدید",
            location: "تهران، ایران",
            send: "ارسال پیام",
            sending: "در حال ارسال...",
            success: "پیام شما با موفقیت ارسال شد!",
            error: "خطا در ارسال پیام. لطفاً دوباره تلاش کنید.",
            placeholders: {
                name: "نام شما",
                email: "ایمیل شما",
                subject: "موضوع",
                message: "پیام شما"
            }
        },
        // Footer
        footer: {
            copyright: "© ۱۴۰۴ مهدی نوایی. تمامی حقوق محفوظ است.",
            tagline: "آماده همکاری در پروژه‌های AI/ML و یادگیری ماشین"
        }
    },
    en: {
        // Navigation
        nav: {
            home: "Home",
            about: "About",
            skills: "Skills",
            projects: "Projects",
            experience: "Experience",
            education: "Education",
            publications: "Publications",
            contact: "Contact"
        },
        // Hero Section
        hero: {
            name: "Mahdi Navaei",
            title: "Senior AI/ML Engineer",
            subtitle: "AI/ML Engineer with 7+ years of experience",
            location: "Tehran, Iran",
            downloadCV: "Download CV",
            greeting: "Hi, I'm",
            status: "Open to Opportunities"
        },
        // Stats
        stats: {
            years: "Years Experience",
            projects: "Projects",
            publications: "Publications",
            satisfaction: "% Satisfaction",
            repos: "Repositories"
        },
        // Featured Projects
        featured: {
            badge: "Featured Projects",
            title: "Flagship Projects",
            subtitle: "Production-grade projects with real business impact",
            aria: {
                tagline: "Adaptive Reasoning & Intelligent Automation",
                description: "Production AI framework with human-inspired cognitive architecture (Brain/Eye/Hand/Memory)",
                h1: "Event Sourcing with Kafka",
                h2: "Vision-first with VLM",
                h3: "Human-in-the-Loop Safety",
                h4: "Bilingual EN/FA Support",
                viewArchitecture: "View Architecture"
            },
            driveshield: {
                tagline: "Real-time Collision Risk Intelligence",
                description: "ADAS collision prediction platform powered by V-JEPA2 Vision Model",
                m1: "Local Inference",
                m2: "Bilingual"
            },
            recommender: {
                tagline: "Production-ready Recommender System",
                description: "Hybrid recommender system with Matrix Factorization",
                m1: "Precision Improvement"
            },
            flowcast: {
                tagline: "Surge Pricing & ETA Optimization",
                description: "Dynamic pricing and ETA optimization engine",
                m1: "ETA Accuracy",
                m2: "Logistics Cost"
            },
            pharma: {
                tagline: "Multi-Agent Supply Chain AI",
                description: "Intelligent supply chain management with 4 specialized Agents",
                m1: "Stockout",
                m2: "MAPE"
            }
        },
        // Loading
        loading: {
            text: "Loading..."
        },
        // About Section
        about: {
            title: "About Me",
            text1: "Senior AI/ML Engineer with 7+ years of experience architecting and productionizing intelligent systems at scale. Specialized in Generative AI, real-time recommendation engines, NLP/LLM applications, and enterprise RAG/search platforms. Proven ability to lead end-to-end ML lifecycle from data engineering to deployment, monitoring, and continuous optimization.",
            text2: "Strong track record of delivering high-impact automation that reduces operational costs, accelerates decision-making, and improves customer engagement. Expert in Python, SQL/NoSQL, vector search, and GPU-optimized inference pipelines, with hands-on experience working in cross-functional, product-driven environments."
        },
        // Skills Section
        skills: {
            badge: "Expertise",
            title: "Skills & Abilities",
            categories: {
                programming: {
                    title: "Programming & Data",
                    items: [
                        "Python (NumPy, Pandas, SciPy, scikit-learn)",
                        "SQL (Postgres, MySQL)",
                        "NoSQL (MongoDB)"
                    ]
                },
                ml: {
                    title: "Machine Learning",
                    items: [
                        "Supervised & Unsupervised Learning",
                        "Deep Learning (Keras, TensorFlow, PyTorch)",
                        "Recommender Systems (Hybrid & Collaborative)",
                        "Time-Series Forecasting",
                        "Causal Inference & Bayesian Modeling",
                        "Model Explainability"
                    ]
                },
                nlp: {
                    title: "Natural Language Processing",
                    items: [
                        "Transformers, LLMs (GPT, LLaMA; fine-tuning)",
                        "Prompt Engineering",
                        "RAG Architectures",
                        "Semantic Search",
                        "Aspect-based Sentiment Analysis",
                        "Speech-to-Text (STT) & Text-to-Speech (TTS)"
                    ]
                },
                analytics: {
                    title: "Analytics & Experimentation",
                    items: [
                        "A/B testing",
                        "Cohort analysis",
                        "Retention & LTV modeling",
                        "Product analytics"
                    ]
                },
                visualization: {
                    title: "Visualization & BI",
                    items: [
                        "Power BI",
                        "Tableau (Custom dashboards)"
                    ]
                },
                leadership: {
                    title: "Leadership & Methods",
                    items: [
                        "Agile/Scrum",
                        "Cross-functional collaboration",
                        "Mentorship & team management"
                    ]
                }
            }
        },
        // Projects Section
        projects: {
            title: "AI Product & ML Engineering Projects",
            badge: "Portfolio",
            filterAll: "All",
            filterRAG: "RAG",
            filterRecommender: "Recommender",
            filterMedical: "Medical",
            filterFinance: "Finance",
            filterMLOps: "MLOps",
            filterNLP: "NLP",
            filterCV: "Computer Vision",
            noResults: "No projects found",
            driveshield: {
                title: "DriveShield - Real-time Collision Risk Intelligence",
                year: "2025",
                features: [
                    "Designed and built a full-stack ADAS collision prediction platform powered by BADAS-Open (V-JEPA2), delivering offline GPU inference with production-grade FastAPI async pipelines.",
                    "Implemented end-to-end architecture: data ingestion, temporal vision modeling, bilingual React/TS dashboard, and real-time risk timeline analytics.",
                    "Developed a comprehensive evaluation pipeline (AUC-ROC, AP, Precision/Recall, mTTA), enabling deployment-readiness benchmarking for safety-related scenarios.",
                    "Engineered modern MLOps components: runtime monitoring, exception handling, and packaged services suitable for fleet-level deployment."
                ]
            },
            recommender: {
                title: "Hybrid Retail Recommender System",
                year: "2024",
                features: [
                    "Built a production-ready hybrid recommender (CF + Content-based + popularity fallback) with strong performance on large-scale sparse data, achieving 2.4× improvement in ranking metrics over baseline.",
                    "Improved ranking metrics by 2.4× compared to baseline.",
                    "Deployed a Dockerized FastAPI microservice consumed by a bilingual React UI with real-time recommendation serving and content similarity search.",
                    "Real-time recommendation serving and content similarity search.",
                    "Delivered offline evaluation suite (Precision/Recall@10, MAP, NDCG) with temporal train/test splits and model monitoring to ensure robustness in e-commerce use cases.",
                    "Designed clean, modular architecture enabling efficient retraining and scalable deployment across retail applications."
                ]
            },
            scraper: {
                title: "Agentic AI Scraper Pro - Intelligent Agent-Based Web Scraper",
                year: "2024",
                description: "An intelligent bot that takes simple commands in Persian or English (like 'extract prices from Digikala') and a website link, automatically reads web pages, extracts and organizes data, and saves it as PDF, CSV, or JSON.",
                features: [
                    "Accepts simple Persian/English commands and automatically extracts data from web pages",
                    "Can read complex JavaScript pages using Firecrawl",
                    "Uses rotating proxies to bypass website restrictions (98% success rate)",
                    "Automatically summarizes and categorizes extracted data",
                    "Output in PDF, CSV, JSON formats or direct database storage",
                    "Use cases: Digital marketing, competitor analysis, price data collection"
                ]
            },
            ragMedical: {
                title: "RAG Medical Assistant - Intelligent Medical Assistant",
                year: "2024",
                description: "An intelligent medical assistant that uses 3 million medical articles to answer natural language questions (like 'What are the symptoms of thalassemia?') and provides diagnosis and treatment guidance.",
                features: [
                    "Access to 3 million medical articles from PubMed for accurate responses",
                    "Supports Persian and English questions in natural language",
                    "Automatically converts questions into diagnosis and treatment summaries",
                    "95% accuracy in responses using advanced re-ranking",
                    "HIPAA-compliant for patient privacy protection",
                    "Reduces doctors' consultation time by 40% with fast and accurate responses"
                ]
            },
            voiceScreener: {
                title: "Voice Disease Screener - Voice-Based Disease Screening",
                year: "2024",
                description: "A mobile app that analyzes user's voice to detect diseases like asthma and depression. Users simply speak, and the system automatically assesses their health status.",
                features: [
                    "Real-time detection of asthma and depression through voice analysis",
                    "Uses 19,000 voice samples to train the model",
                    "Supports Persian and English speech (STT/TTS)",
                    "Connects to electronic health records to save results",
                    "92% accuracy in disease detection",
                    "React Native app for use in telemedicine"
                ]
            },
            pollutionPredictor: {
                title: "Pollution Health Predictor - Air Pollution Health Predictor",
                year: "2024",
                description: "A prediction system that uses air pollution data from 229 stations in Iran and hospital statistics to predict lung diseases 7 days in advance.",
                features: [
                    "Predicts lung diseases 7 days ahead with 85% accuracy",
                    "Uses data from 229 air quality monitoring stations in Iran",
                    "Analyzes Isfahan hospital data to improve accuracy",
                    "React dashboard to display predictions and alerts",
                    "Use case: Help public health policymakers make decisions",
                    "Uses causal inference to identify contributing factors"
                ]
            },
            forexTrader: {
                title: "Forex Auto-Trader Agent - Automated Forex Trading Agent",
                year: "2024",
                description: "An intelligent trading bot that analyzes news and tweets, gauges market sentiment, and automatically executes forex trades.",
                features: [
                    "Real-time sentiment analysis from news and Twitter for market prediction",
                    "Price prediction using LSTM and causal inference",
                    "Automatic trade execution based on analysis",
                    "Risk management dashboard to monitor trades",
                    "22% return improvement in backtest results",
                    "Deployed with FastAPI and Docker for professional traders"
                ]
            },
            cryptoSentiment: {
                title: "Crypto Sentiment Recommender - Cryptocurrency Sentiment Recommender",
                year: "2024",
                description: "A recommendation system that analyzes public sentiment about cryptocurrencies from Twitter and Reddit and suggests the best investment portfolio.",
                features: [
                    "Real-time scraping from Twitter and Reddit for sentiment analysis",
                    "Analyzes public sentiment about various cryptocurrencies",
                    "Portfolio optimization with NDCG 0.85",
                    "25% increase in investment targeting accuracy",
                    "Bilingual React UI for easy use",
                    "FastAPI microservice for crypto investment funds"
                ]
            },
            enterpriseRAG: {
                title: "Enterprise RAG Support Agent - Enterprise RAG Support Agent",
                year: "2024",
                description: "An intelligent support system that answers customer questions and automatically resolves support tickets without human intervention.",
                features: [
                    "Automatic response to support tickets with NL-to-SQL",
                    "Intelligent search in Persian/English knowledge base",
                    "30% reduction in support resolution time",
                    "Uses learning-to-rank to improve response accuracy",
                    "Deployed with FAISS/Pinecone for fast search",
                    "Dockerized for easy deployment in SaaS companies"
                ]
            },
            mlopsOrchestrator: {
                title: "Agentic MLOps Orchestrator - Agent-Based MLOps Orchestrator",
                year: "2024",
                description: "An automated system that manages all stages of AI model training and deployment: from code to server deployment.",
                features: [
                    "ZenML pipeline for complete ML lifecycle management",
                    "Integration with GitHub Actions for automated CI/CD",
                    "Automatic model retraining with new data",
                    "Automatic A/B testing to compare models",
                    "GPU monitoring and resource optimization",
                    "40% reduction in deployment time for ML teams"
                ]
            },
            personalizedLearning: {
                title: "Personalized E-Learning Recommender - Personalized Learning Recommender",
                year: "2024",
                description: "A recommendation system that suggests appropriate educational content for each student and creates a personalized learning path.",
                features: [
                    "Automatic assessment of student's knowledge level",
                    "Suggests personalized content (video/quiz) based on level",
                    "Uses RAG to search in textbooks",
                    "RFM modeling to analyze learning behavior",
                    "35% improvement in course completion rates",
                    "React dashboard for online learning platforms"
                ]
            },
            adaptiveLearning: {
                title: "Adaptive Learning Path Agent - Adaptive Learning Path Agent",
                year: "2024",
                description: "An educational bot that assesses student's knowledge level and automatically designs an appropriate learning path.",
                features: [
                    "Intelligent assessment of student's knowledge level",
                    "Automatic learning path design based on strengths and weaknesses",
                    "Suggests personalized video content and quizzes",
                    "Uses RAG to search in educational resources",
                    "35% improvement in course completion rates",
                    "React dashboard to display student progress"
                ]
            },
            environmentalForecaster: {
                title: "Environmental Impact Forecaster - Environmental Impact Forecaster",
                year: "2024",
                description: "A prediction system that uses climate data and satellite imagery to predict droughts and floods 14 days in advance.",
                features: [
                    "Predicts droughts and floods 14 days ahead with 88% accuracy",
                    "Uses climate data from Iran and satellite imagery",
                    "Multi-agent analysis to improve prediction accuracy",
                    "Policy dashboard to aid decision-making",
                    "Use case: Environmental Protection Organization for crisis management",
                    "Uses causal inference to identify contributing factors"
                ]
            },
            dynamicPricing: {
                title: "E-commerce Dynamic Pricing Agent - Dynamic Pricing Agent for Online Stores",
                year: "2024",
                description: "An intelligent system that automatically adjusts product prices based on competitors, demand, and market conditions.",
                features: [
                    "Automatic competitor price analysis through scraping",
                    "Demand forecasting with LSTM for price adjustment",
                    "Automatic pricing to optimize profit",
                    "18% increase in profit margin with intelligent pricing",
                    "Automatic A/B testing to examine price impact",
                    "FastAPI microservice for WooCommerce/Shopify stores"
                ]
            },
            hrMatching: {
                title: "HR Talent Matching Agent - HR Talent Matching Agent",
                year: "2024",
                description: "An intelligent system that matches candidate resumes with job requirements and finds the best candidates.",
                features: [
                    "Semantic search in resumes and job descriptions",
                    "Automatic resume matching with job requirements",
                    "Supports Persian and English",
                    "92% accuracy in finding suitable candidates",
                    "45% reduction in hiring time",
                    "Use case: HR tech companies for talent acquisition"
                ]
            },
            networkAnomaly: {
                title: "Network Anomaly Detection Agent - Network Anomaly Detection Agent",
                year: "2024",
                description: "A security system that monitors network traffic and identifies security threats before they occur.",
                features: [
                    "Real-time monitoring of network traffic",
                    "Automatic security threat detection with autoencoders",
                    "Log file analysis to identify suspicious patterns",
                    "96% accuracy in threat detection",
                    "Dockerized dashboard for easy monitoring",
                    "Use case: IT security companies for network protection"
                ]
            },
            fraudDetection: {
                title: "Fraud Detection System - Real-time Transaction Monitoring",
                year: "2024",
                description: "Advanced fraud detection system with real-time transaction monitoring capabilities, identifying suspicious patterns using machine learning and behavioral analysis.",
                features: [
                    "End-to-end architecture processing millions of transactions per second with latency under 100ms",
                    "Ensemble models (XGBoost, LightGBM, Neural Networks) achieving 98.5% accuracy in fraud detection",
                    "Automated feature engineering system with Feature Store for feature management and versioning",
                    "Real-time streaming pipeline with Apache Kafka and Spark Streaming for live processing",
                    "Agentic monitoring system that automatically retrains models and detects concept drift",
                    "Interactive dashboard with Grafana and MLflow for monitoring performance and false positive rate",
                    "70% reduction in false positive rate and 45% improvement in recall compared to traditional systems"
                ]
            },
            supplyChain: {
                title: "Supply Chain Optimization - AI-Powered Logistics Intelligence",
                year: "2024",
                description: "Supply chain optimization system using advanced machine learning algorithms for demand forecasting, route optimization, and inventory management.",
                features: [
                    "Demand forecasting model with LSTM and Transformer achieving 92% accuracy for 30-day predictions",
                    "Route optimization system with Genetic Algorithm and Reinforcement Learning",
                    "Intelligent inventory management with Multi-echelon Inventory Optimization",
                    "Recommender system for suggesting best suppliers based on quality, price, and delivery time",
                    "Real-time tracking and visibility across all supply chain stages",
                    "35% reduction in logistics costs and 40% improvement in customer satisfaction",
                    "Deployment with microservices architecture and API Gateway for scalability"
                ]
            },
            churnPrediction: {
                title: "Customer Churn Prediction - Retention Analytics Platform",
                year: "2024",
                description: "Customer churn prediction platform with early identification of at-risk customers and personalized retention recommendations.",
                features: [
                    "Advanced modeling with Gradient Boosting and Deep Learning achieving 94% accuracy in churn prediction",
                    "Automated feature engineering with 200+ behavioral and transactional features",
                    "Real-time scoring system for ranking customers based on churn probability",
                    "Analytical dashboard with segmentation and cohort analysis for better customer behavior understanding",
                    "Integration with CRM systems for automated retention campaign execution",
                    "A/B testing framework for testing different retention strategies",
                    "30% reduction in churn rate and 25% improvement in Customer Lifetime Value (CLV)"
                ]
            },
            anomalyDetection: {
                title: "Anomaly Detection System - Multi-domain Outlier Detection",
                year: "2024",
                description: "Comprehensive anomaly detection system for identifying unusual patterns in multi-dimensional data using advanced unsupervised learning techniques.",
                features: [
                    "Multi-model architecture with Isolation Forest, Autoencoders, and One-Class SVM for high accuracy",
                    "Support for time-series, tabular, and image data for various applications",
                    "Adaptive thresholding system that automatically adjusts thresholds",
                    "Real-time anomaly scoring with latency under 50ms",
                    "Visualization dashboard with t-SNE and UMAP for displaying anomalies in 2D space",
                    "Integration with alerting systems for immediate anomaly notifications",
                    "97% accuracy in anomaly detection with false positive rate under 2%"
                ]
            },
            automl: {
                title: "Agentic AutoML Pipeline - Intelligent Model Generation",
                year: "2024",
                description: "Agentic AutoML pipeline that automatically performs all ML pipeline stages: from data preprocessing to model deployment using Agentic AI.",
                features: [
                    "Agentic AI system that automatically checks data quality and designs ETL pipeline",
                    "Auto feature engineering using Genetic Programming and Featuretools",
                    "Automated hyperparameter optimization with Optuna and Bayesian Optimization",
                    "Auto model selection from 20+ algorithms (XGBoost, LightGBM, Neural Networks, etc.)",
                    "Automated ensemble learning for combining best models",
                    "Automated model validation and cross-validation with multiple metrics",
                    "80% reduction in model development time from weeks to hours",
                    "Automated deployment of selected models with MLOps pipeline"
                ]
            },
            modelMonitoring: {
                title: "Agentic Model Monitoring Dashboard - Self-Healing ML System",
                year: "2024",
                description: "Agentic monitoring system that continuously checks model metrics and automatically identifies root causes and retrains models when accuracy decreases.",
                features: [
                    "Agentic monitoring system continuously checking accuracy, precision, recall, F1-score, and latency",
                    "Automatic detection of concept drift and data drift with statistical tests and distribution comparison",
                    "Root cause analysis system that uses Agentic AI to find causes of accuracy degradation",
                    "Automated ETL pipeline execution for collecting new data and feature engineering",
                    "Automated hyperparameter tuning with AutoML and Bayesian Optimization",
                    "Automated retraining of new models with updated data and validation",
                    "Automated A/B testing for comparing old and new models before deployment",
                    "60% reduction in response time to model degradation from days to hours",
                    "Real-time dashboard with Grafana and Prometheus for metric visualization"
                ]
            },
            featureStore: {
                title: "Enterprise Feature Store - Centralized Feature Management",
                year: "2024",
                description: "Centralized feature management system for storing, versioning, and serving ML features at enterprise scale with real-time and batch serving capabilities.",
                features: [
                    "Dual-mode architecture for batch and real-time feature serving with latency under 10ms",
                    "Feature versioning and lineage tracking for complete traceability",
                    "Feature discovery and catalog for easy search of existing features",
                    "Automated transformations pipeline for feature engineering and preprocessing",
                    "Integration with various data sources (databases, data lakes, streaming)",
                    "Feature monitoring and quality checks for consistency assurance",
                    "RESTful API and SDK for easy access from various models",
                    "50% reduction in feature development time and improved team collaboration"
                ]
            },
            translation: {
                title: "Multi-language Translation System - Neural MT Pipeline",
                year: "2024",
                description: "Multi-language translation system using advanced Transformer models for high-quality translation between different languages with domain-specific terminology support.",
                features: [
                    "Transformer-based models (mBART, T5) fine-tuned for different language pairs",
                    "Support for 20+ languages including Persian, English, German, French, etc.",
                    "Domain adaptation for specialized translation (medical, legal, technical)",
                    "Real-time translation API with latency under 200ms",
                    "Post-editing and quality estimation for improving translation quality",
                    "Batch processing for high-volume text translation",
                    "BLEU score 35+ for main language pairs",
                    "Deployment with ONNX Runtime for optimized inference speed"
                ]
            },
            summarization: {
                title: "Text Summarization API - Abstractive & Extractive Summarization",
                year: "2024",
                description: "Text summarization API supporting both extractive and abstractive methods for generating high-quality summaries from long texts.",
                features: [
                    "Abstractive models with T5 and BART for generating natural summaries",
                    "Extractive method with BERT-based models for extracting key sentences",
                    "Support for multilingual summarization (Persian, English, etc.)",
                    "Adjustable summary length (short, medium, long)",
                    "Multi-document summarization for summarizing multiple documents",
                    "ROUGE score 40+ for abstractive summaries",
                    "RESTful API with rate limiting and caching for performance",
                    "Deployment with FastAPI and async processing for high throughput"
                ]
            },
            ner: {
                title: "Named Entity Recognition (NER) - Multi-domain Entity Extraction",
                year: "2024",
                description: "Named Entity Recognition system for identifying and categorizing entities (persons, locations, organizations, etc.) in text with high accuracy.",
                features: [
                    "BERT-based models fine-tuned achieving 95%+ accuracy in entity identification",
                    "Support for 10+ entity types (Person, Location, Organization, Date, Money, etc.)",
                    "Multi-domain support for different domains (medical, legal, financial)",
                    "Real-time entity extraction with latency under 100ms",
                    "Batch processing for high-volume text processing",
                    "Export to various formats (JSON, XML, CoNLL)",
                    "Integration with RAG systems for improved retrieval",
                    "Deployment with spaCy and Transformers for optimal performance"
                ]
            },
            sentiment: {
                title: "Sentiment Analysis Dashboard - Real-time Social Media Analytics",
                year: "2024",
                description: "Sentiment analysis dashboard for real-time monitoring of comments and posts on social media with advanced visualization and reporting capabilities.",
                features: [
                    "Sentiment classification models with BERT and RoBERTa achieving 93% accuracy",
                    "Support for multi-level sentiment analysis (positive, negative, neutral) and fine-grained (joy, anger, sadness, etc.)",
                    "Real-time streaming from Twitter, Reddit, Instagram, and other platforms",
                    "Trend analysis and time-series visualization for understanding sentiment changes",
                    "Brand monitoring and competitor analysis",
                    "Alert system for immediate notification of severe sentiment changes",
                    "Export reports to PDF and Excel",
                    "50% reduction in manual analysis time and improved decision-making"
                ]
            },
            qa: {
                title: "Question Answering System - Context-aware Q&A Engine",
                year: "2024",
                description: "Advanced question answering system using RAG and LLM models to answer user questions based on provided context.",
                features: [
                    "RAG architecture with vector database (Pinecone/FAISS) for accurate retrieval",
                    "Use of advanced LLMs (GPT-4, Claude, Llama) for generation",
                    "Multi-hop reasoning for answering complex questions",
                    "Citation and source attribution for answer transparency",
                    "Support for multilingual questions (Persian and English)",
                    "Context window management for processing long texts",
                    "88%+ accuracy on benchmark datasets (SQuAD, Natural Questions)",
                    "API with streaming response for better UX"
                ]
            },
            objectDetection: {
                title: "Object Detection System - Real-time Multi-object Recognition",
                year: "2024",
                description: "Object detection system for identifying and localizing multiple objects in images and videos with high accuracy and real-time speed.",
                features: [
                    "YOLOv8 and EfficientDet models for optimal accuracy and speed",
                    "Support for 80+ classes from COCO dataset and custom classes",
                    "Real-time inference with 30+ FPS on GPU",
                    "Multi-scale detection for identifying objects of various sizes",
                    "Object tracking in video with DeepSORT",
                    "Export to various formats (JSON, XML, YOLO format)",
                    "mAP 75+ on COCO validation set",
                    "Deployment with TensorRT and ONNX for optimized inference"
                ]
            },
            segmentation: {
                title: "Image Segmentation Pipeline - Medical & Satellite Image Analysis",
                year: "2024",
                description: "Image segmentation pipeline for medical and satellite applications using advanced Deep Learning models.",
                features: [
                    "U-Net, DeepLabV3+, and SegFormer models for high accuracy",
                    "Medical image segmentation for organ and lesion detection",
                    "Satellite image segmentation for land cover classification",
                    "Transfer learning from pre-trained models for improved performance",
                    "Advanced data augmentation for increased robustness",
                    "Post-processing with CRF and morphological operations",
                    "Dice score 90+ for medical images and mIoU 85+ for satellite images",
                    "Batch processing pipeline for processing large volumes of images"
                ]
            },
            faceRecognition: {
                title: "Face Recognition/Verification - Biometric Authentication System",
                year: "2024",
                description: "Biometric authentication system using face recognition for identifying and verifying individuals with high accuracy.",
                features: [
                    "ArcFace and FaceNet models for feature extraction with 99.5% accuracy",
                    "Real-time face detection and recognition with MTCNN and RetinaFace",
                    "Face verification and identification for security applications",
                    "Anti-spoofing detection for preventing attacks",
                    "Age and gender estimation",
                    "Database management for storing and searching faces",
                    "RESTful API for integration with various systems",
                    "Deployment with ONNX and TensorRT for optimal performance"
                ]
            },
            github: "GitHub"
        },
        // Experience Section
        experience: {
            badge: "Work History",
            title: "Experience",
            daria: {
                title: "Senior AI/ML Engineer",
                company: "Daria Hamrah Paytakht",
                period: "Full Time | Jul 2024 – Present",
                details: [
                    "Architected and deployed an LLM-powered NL-to-SQL analytics agent converting Persian natural-language queries into validated SQL + automated BI visualizations, reducing analytical turnaround time by 40% across internal teams.",
                    "Built and productionized a real-time hybrid recommender system (CB + CF + RFM features) improving targeting precision and marketing ROI by 20%+, with streaming updates for user behavior freshness.",
                    "Designed an enterprise-grade RAG knowledge engine using hybrid vector retrieval and learning-to-rank reranking, cutting support resolution time by ~30% via accurate and context-grounded responses.",
                    "Engineered agentic AI workflows enabling autonomous multi-step root-cause analysis of customer complaints, reducing manual investigation effort by 50% and improving escalation prioritization."
                ]
            },
            educational: {
                title: "AI/ML Engineer",
                company: "Educational Industries Research & Innovation Co.",
                period: "Full Time | Nov 2023 – Jul 2024",
                details: [
                    "Designed ML/DL solutions to automate client service operations, enhancing workflow efficiency and improving SLA compliance.",
                    "Optimized user experience and operational throughput by introducing AI-driven analytics and adaptive decision systems.",
                    "Contributed to design of reusable ML service modules enabling faster deployment cycles for new automations."
                ]
            },
            vaamiran: {
                title: "Machine Learning Consultant",
                company: "VaamIran CO.",
                period: "Freelance Project | Jun 2022 – Sep 2022",
                details: [
                    "Built a customer-behavior recognition and demand-forecasting model with ~79% accuracy, driving 12% uplift in insurance sales across three provinces.",
                    "Automated segmentation and targeting across regional branches through scalable predictive analytics.",
                    "Provided early-stage deployment and monitoring guidance for continued model improvement."
                ]
            },
            diar: {
                title: "Data Science Team Lead",
                company: "Diar-e Kohan CO.",
                period: "Full Time | Sep 2018 – May 2022",
                details: [
                    "Led a team of 7 data scientists and analysts, providing mentorship, technical guidance, and structured workflows.",
                    "Oversaw end-to-end ML projects for book sales prediction and customer interest modeling across provinces.",
                    "Directed project roadmaps and task allocation, ensuring timely delivery of scalable solutions.",
                    "Implemented data-driven strategies that increased bookstore sales by 5%."
                ]
            },
            bookcity: {
                title: "Data Scientist",
                company: "BookCityOnline",
                period: "Freelance Project | Apr 2018 – Sep 2018",
                details: [
                    "Developing a collaborative filtering recommendation machine learning model based on users' shared behaviors to suggest books of interest to them.",
                    "After examining the sales figures from the months before and after implementing the model, sales increased by approximately 8 percent."
                ]
            },
            fullTime: "Full Time",
            freelance: "Freelance Project",
            present: "Present"
        },
        // Education Section
        education: {
            title: "Education",
            masters: {
                degree: "Master's degree in Artificial Intelligence",
                school: "Islamic Azad University",
                period: "Jun 2024 – Present",
                location: "Tehran, Iran"
            },
            bachelors: {
                degree: "Bachelor's degree in Information technology",
                school: "University of Applied Science and Technology",
                period: "Feb 2024",
                location: "Tehran, Iran"
            }
        },
        // Languages Section
        languages: {
            title: "Languages",
            persian: "Persian",
            persianLevel: "Native",
            english: "English",
            englishLevel: "Duolingo English Test: 120",
            german: "German",
            germanLevel: "A2"
        },
        // Publications Section
        publications: {
            title: "Publications",
            pub1: {
                title: "Leveraging Machine Learning for Pediatric Appendicitis Diagnosis: A Retrospective Study Integrating Clinical, Laboratory, and Imaging Data",
                authors: "M. Navaei, Z. Doogchi, F. Gholami, M. Kermanizadeh Tavakoli",
                journal: "Health Science Reports (Wiley)",
                link: "View Article"
            },
            pub2: {
                title: "Machine Learning Models for Predicting Heart Failure: Unveiling Patterns and Enhancing Precision in Cardiac Risk Assessment",
                authors: "M. Navaei, Z. Doogchi",
                journal: "Insights of Cardiovascular Pharmacology Research (ICVPR)",
                link: "View Article"
            },
            pub3: {
                title: "Forecasting Next-Time-Step Forex Market Stock Prices Using Neural Networks",
                authors: "M. Navaei, M. Pahlevanzadeh",
                journal: "Advances in Machine Learning & Artificial Intelligence (AMLAI)",
                link: "View Article"
            }
        },
        // Achievements Section
        achievements: {
            title: "Achievements",
            competition: "2nd place in the Tehran Provincial AI Competition",
            competitionYear: "2022",
            elite: "Membership in Iran's National Elites Foundation",
            kaggle: "Kaggle Notebooks Master"
        },
        // Testimonials Section
        testimonials: {
            badge: "Testimonials",
            title: "What Colleagues Say",
            githubStats: "GitHub Stats",
            repos: "Repositories",
            commits: "Commits",
            stars: "Stars",
            years: "Years Experience",
            items: [
                {
                    text: "Mahdi is one of the smartest AI engineers I've worked with. His ability to transform complex business problems into practical ML solutions is unparalleled.",
                    name: "Technical Director",
                    role: "Daria Hamrah Paytakht"
                },
                {
                    text: "Working with Mahdi on Computer Vision projects was an outstanding experience. The precision and quality of his work always exceeds expectations.",
                    name: "Project Manager",
                    role: "Educational Industries R&I Co."
                },
                {
                    text: "As a Team Lead, Mahdi combines strong technical expertise with excellent leadership skills and the ability to mentor and transfer knowledge to the team.",
                    name: "Team Member",
                    role: "Diar Kohan"
                }
            ]
        },
        // Contact Section
        contact: {
            badge: "Connect",
            title: "Contact Me",
            ctaBadge: "Available for Hire",
            ctaTitle: "Let's Build Your Next Project Together",
            ctaSubtitle: "Looking for an AI/ML expert for your team? With 7+ years of experience, I'm ready to design intelligent and scalable solutions for your business.",
            hireCta: "Hire Me",
            emailTitle: "Email",
            locationTitle: "Location",
            availabilityTitle: "Availability",
            availabilityValue: "Open to New Opportunities",
            location: "Tehran, Iran",
            send: "Send Message",
            sending: "Sending...",
            success: "Your message has been sent successfully!",
            error: "Error sending message. Please try again.",
            placeholders: {
                name: "Your Name",
                email: "Your Email",
                subject: "Subject",
                message: "Your Message"
            }
        },
        // Footer
        footer: {
            copyright: "© 2025 Mahdi Navaei. All rights reserved.",
            tagline: "Available for AI/ML and Machine Learning projects"
        }
    }
};

