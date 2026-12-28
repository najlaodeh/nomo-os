/* ============================================================================
   NOMO OS – ملف بيانات نظام نجلاء الرقمي | NOMO OS Data File
   ============================================================================
   هذا هو الملف الوحيد الذي تحتاجين تعديله لتحديث محتوى الموقع كله:
   النصوص، التطبيقات، التعليم، البحث، الخبرة، المهارات، المشاريع،
   الأعمال الإبداعية والروابط الخارجية.
   ملف التصميم index.html يقرأ هذا الملف تلقائيًا.
   This is the ONLY file you need to edit to update the whole website:
   texts, apps, education, research, experience, skills, projects,
   creative works, and external links.
   The design file index.html reads it automatically.

   طريقة الاستخدام | How to use:
   1) عدّلي القيم بين علامتي التنصيص "..." فقط، ولا تغيّري أسماء الحقول
      (الكلمات الإنجليزية قبل النقطتين) ولا تحذفي الفواصل أو الأقواس،
      ولا تضيفي تعليقات داخل كتلة البيانات نفسها.
      Edit only the values inside "..." — do not rename fields, remove
      commas or brackets, or add comments inside the data block itself.
   2) كل نص له نسختان: "ar" للعربية و "en" للإنجليزية.
      Every text has two versions: "ar" (Arabic) and "en" (English).
   3) لإضافة عنصر جديد (مشروع، وظيفة، منشور، عمل إبداعي...)
      انسخي كتلة كاملة { ... } والصقيها بعد فاصلة، ثم عدّلي قيمها.
      To add an item (project, job, publication, creative work...),
      copy a whole { ... } block, paste it after a comma, then edit it.
   4) الروابط: ضعي الرابط الكامل داخل "url" أو "link"، واتركيه فارغًا ""
      إذا لم يكن هناك رابط، ولن يظهر أي سطر أو زر رابط في الموقع.
      Links: put the full URL in "url"/"link", or leave "" when there
      is no link; the site then shows no link line or button at all.
   5) عند النشر على GitHub Pages: ضعي index.html وبجانبه مجلد assets
      الذي يحتوي هذا الملف (assets/portfolio-data.js) بنفس المسار النسبي،
      وعدّلي هذا الملف فقط دون لمس ملف التصميم.
      For GitHub Pages: keep index.html next to the assets folder holding
      this file (assets/portfolio-data.js) at the same relative path, and
      edit only this file — never the design file.

   الإعدادات الافتراضية | Default settings (config.defaults):
   - defaultLanguage: "en" — الواجهة الافتراضية هي الإنجليزية (LTR)
     عند أول زيارة، مهما كانت لغة المتصفح. من يبدّل يدويًا إلى العربية
     تبقى العربية محفوظة له في الزيارات التالية، والعكس صحيح.
     The default interface language is English (LTR) on first visit,
     regardless of browser language. A visitor who manually switches to
     Arabic keeps Arabic on later visits, and vice versa.
   - defaultTheme: "system" — المظهر الافتراضي يتبع نظام جهاز الزائر
     (فاتح/داكن حسب إعداد جهازه، ويتحدث مباشرة إذا غيّره). يمكن للزائر
     اختيار فاتح أو داكن يدويًا من الإعدادات فيبقى اختياره محفوظًا،
     وإعادة ضبط الإعدادات تعود إلى الإنجليزية ومظهر النظام.
     The default appearance follows the visitor's device system
     (light/dark per their device setting, updating live if it changes).
     Visitors may pick Light or Dark manually in Settings and it persists;
     resetting settings returns to English + System appearance.

   - intro: true — تظهر مقدمة الاسم والحاسوب عند فتح الموقع،
     ويمكن للزائر إيقافها من إعدادات النظام داخل الموقع.
     The name-and-computer intro shows on load; visitors can turn
     it off in the in-site System Settings.

   أقسام الملف | File sections:
   - meta: الاسم والمسمى والصورة | name, role, photo
   - config: الروابط الخارجية والإعدادات الافتراضية
     external links & default settings (defaultLanguage, defaultTheme)
   - ui: نصوص الواجهة | interface texts
   - apps: أسماء التطبيقات وأوصافها | app names & descriptions
   - about / resume / expertise / projects / creative / contact:
     محتوى التطبيقات | app contents
   - education / research / experience / skills: بياناتك الحقيقية
     your real data (education, research, experience, skills)
   - terminal: نصوص الطرفية ورسالة الترحيب ووصف الأوامر
     terminal texts, welcome message and command descriptions
   - explorer: نصوص مستكشف الملفات (File Explorer) وأسماء مجلداته
     File Explorer texts and folder names
   - notes / recycle / sysinfo: ملاحظات وسلة ومعلومات النظام
     quick notes, recycle bin, system information

   الحقول الفارغة بانتظار بياناتك: شعار Dros4U والصورة الشخصية
   (ودورك وتاريخ مشروع Dros4U إن أردت إضافتهما). وصف Dros4U
   القصير في description والطويل في longDescription ووسومه في
   tags. الأعمال الإبداعية نماذج من معرضك على
   Behance وصورها في assets/creative. البريد وGitHub وLinkedIn
   وDros4U وBehance مضافة بروابطها الحقيقية في قسم config.
   Empty fields awaiting your data: the Dros4U logo and the
   personal photo (plus your Dros4U role/date if you wish to add
   them). The Dros4U short description is in description, the
   long one in longDescription, its tags in tags. Creative works
   are samples from your Behance portfolio, covers in
   assets/creative.
   Email, GitHub, LinkedIn, Dros4U and Behance carry their real
   links in config.
   ============================================================================ */

window.NOMO_DATA = {
  "meta": {
    "osName": { "ar": "NOMO OS", "en": "NOMO OS" },
    "osVersion": "1.1",
    "name": { "ar": "نجلاء عودة", "en": "Najla Odeh" },
    "role": {
      "ar": "رئيسة قسم المكتبة الإلكترونية · باحثة في علم الحاسوب",
      "en": "Head of the E-Library Department · Computer Science Researcher"
    },
    "tagline": {
      "ar": "عالمي الرقمي: أنظمة تعلّم، أمن ويب، وبحث بالتعلّم الآلي",
      "en": "My digital world: learning systems, web security, and machine-learning research"
    },
    "photoUrl": ""
  },
  "config": {
    "email": "najlaa.odeh@ptuk.edu.ps",
    "linkedinUrl": "https://www.linkedin.com/in/najlaodeh/",
    "githubUrl": "https://github.com/najlaodeh",
    "behanceUrl": "https://www.behance.net/inajla",
    "dros4uUrl": "https://www.dros4u.xyz",
    "dros4uLogoUrl": "",
    "defaults": {
      "defaultLanguage": "en",
      "defaultTheme": "system",
      "motion": true,
      "sound": true,
      "intro": true,
      "scrollExplore": true
    }
  },
  "ui": {
    "online": { "ar": "متصل", "en": "Online" },
    "offline": { "ar": "غير متصل", "en": "Offline" },
    "start": { "ar": "قائمة NOMO", "en": "NOMO Menu" },
    "searchApps": { "ar": "ابحث في التطبيقات والمحتوى…", "en": "Search apps and content…" },
    "searchHint": { "ar": "جرّب: Moodle، تصيّد، مكتبة، PHP…", "en": "Try: Moodle, phishing, library, PHP…" },
    "noResults": { "ar": "لا توجد نتائج مطابقة. جرّب كلمة أخرى.", "en": "No matching results. Try another word." },
    "allApps": { "ar": "كل التطبيقات", "en": "All Apps" },
    "featuredProject": { "ar": "مشروع مميز", "en": "Featured Project" },
    "openProject": { "ar": "افتح المشروع", "en": "Open Project" },
    "quickNote": { "ar": "ملاحظة سريعة", "en": "Quick Note" },
    "nextNote": { "ar": "ملاحظة أخرى", "en": "Another note" },
    "close": { "ar": "إغلاق", "en": "Close" },
    "minimize": { "ar": "تصغير", "en": "Minimize" },
    "maximize": { "ar": "تكبير", "en": "Maximize" },
    "restore": { "ar": "استعادة الحجم", "en": "Restore size" },
    "home": { "ar": "الرئيسية", "en": "Home" },
    "apps": { "ar": "التطبيقات", "en": "Apps" },
    "settings": { "ar": "الإعدادات", "en": "Settings" },
    "language": { "ar": "اللغة", "en": "Language" },
    "theme": { "ar": "المظهر", "en": "Appearance" },
    "dark": { "ar": "داكن", "en": "Dark" },
    "light": { "ar": "فاتح", "en": "Light" },
    "system": { "ar": "حسب النظام", "en": "System" },
    "themeHint": { "ar": "الافتراضي: حسب نظام جهازك، ويتحدث مباشرة إذا غيّرته", "en": "Default: follows your device system, updating live if it changes" },
    "motion": { "ar": "الحركات والمؤثرات", "en": "Motion & effects" },
    "sound": { "ar": "المؤثرات الصوتية", "en": "Sound effects" },
    "resetSettings": { "ar": "إعادة ضبط إعدادات النظام", "en": "Reset system settings" },
    "settingsResetDone": { "ar": "أُعيد ضبط الإعدادات إلى الافتراضية.", "en": "Settings were reset to defaults." },
    "placeholder": { "ar": "يُضاف لاحقًا", "en": "To be added" },
    "visitLink": { "ar": "زيارة الرابط", "en": "Visit Link" },
    "viewOnBehance": { "ar": "عرض على Behance", "en": "View on Behance" },
    "moreOnBehance": { "ar": "المزيد على Behance", "en": "More on Behance" },
    "openExternal": { "ar": "يفتح في تبويب جديد", "en": "Opens in a new tab" },
    "linkPlaceholder": {
      "ar": "هذا الرابط لم يُضف بعد.",
      "en": "This link is not added yet."
    },
    "responsibilities": { "ar": "المهام والمسؤوليات", "en": "Key Responsibilities" },
    "average": { "ar": "المعدل", "en": "Average" },
    "languages": { "ar": "اللغات", "en": "Languages" },
    "education": { "ar": "التعليم والمؤهلات", "en": "Education & Qualifications" },
    "experience": { "ar": "الخبرات العملية", "en": "Professional Experience" },
    "publications": { "ar": "المنشورات في مجلات محكّمة", "en": "Publications in Refereed Journals" },
    "conference": { "ar": "المشاركة في المؤتمرات", "en": "Conference Participation" },
    "theses": { "ar": "الرسائل والمشاريع الأكاديمية", "en": "Theses & Academic Projects" },
    "skills": { "ar": "المهارات التقنية", "en": "Technical Skills" },
    "printResume": { "ar": "طباعة السيرة", "en": "Print Resume" },
    "printHint": {
      "ar": "معاينة طباعة: استخدم طباعة المتصفح أو الجهاز (Ctrl+P) لطباعة السيرة، ثم أغلق المعاينة.",
      "en": "Print preview: use your browser or device print (Ctrl+P) to print the resume, then close the preview."
    },
    "closePreview": { "ar": "إغلاق المعاينة", "en": "Close preview" },
    "roleInProject": { "ar": "دوري", "en": "My role" },
    "technologies": { "ar": "التقنيات", "en": "Technologies" },
    "tags": { "ar": "الوسوم", "en": "Tags" },
    "allProjects": { "ar": "الكل", "en": "All" },
    "sendMessage": { "ar": "فتح في تطبيق البريد", "en": "Open in email app" },
    "yourName": { "ar": "اسمك", "en": "Your name" },
    "subject": { "ar": "الموضوع", "en": "Subject" },
    "message": { "ar": "رسالتك", "en": "Your message" },
    "copyEmail": { "ar": "نسخ البريد", "en": "Copy email" },
    "emailCopied": { "ar": "نُسخ البريد الإلكتروني.", "en": "Email address copied." },
    "contactFormNote": {
      "ar": "لا يوجد خادم خلفي هنا: الزر يفتح تطبيق بريدك لترسل الرسالة مباشرة، ولا تُحفظ أي بيانات.",
      "en": "There is no backend here: the button opens your email app to send directly, and nothing is stored."
    },
    "quickOptions": { "ar": "خيارات سريعة", "en": "Quick Options" },
    "contactMe": { "ar": "اتصل بي", "en": "Contact Me" },
    "soundOn": { "ar": "الصوت مفعّل — اضغط للكتم", "en": "Sound on — tap to mute" },
    "soundOff": { "ar": "الصوت مكتوم — اضغط للتشغيل", "en": "Sound muted — tap to unmute" },
    "introHint": { "ar": "اضغط على الحاسوب للدخول", "en": "Click the computer to enter" },
    "introSkip": { "ar": "تخطي المقدمة", "en": "Skip intro" },
    "introEnter": { "ar": "اضغط على الحاسوب للدخول إلى NOMO OS", "en": "Click the computer to enter NOMO OS" },
    "introToggle": { "ar": "إظهار المقدمة عند الفتح", "en": "Show intro on load" },
    "introToggleSub": { "ar": "شعار الاسم ثم الحاسوب عند فتح الموقع", "en": "Name logo, then the computer, when the site opens" },
    "viewLinkedIn": { "ar": "عرض ملف LinkedIn", "en": "View LinkedIn Profile" },
    "scrollExplore": { "ar": "التمرير إلى الواجهة الجديدة", "en": "Scroll to the new interface" },
    "scrollExploreSub": { "ar": "مرّر لأسفل فوق سطح المكتب لمغادرة واجهة الأيقونات إلى واجهة جديدة بألوان مختلفة، وزر العودة يعيدك الى الواجهة الرئيسية", "en": "Scroll down over the desktop to leave the icons interface for a new interface in different colours; the return button brings you back to the main interface" },
    "scrollHint": { "ar": "مرّر لأسفل لواجهة جديدة", "en": "Scroll down for a new interface" },
    "closeWidget": { "ar": "إغلاق الودجت", "en": "Close widget" },
    "showWidgets": { "ar": "إظهار الودجت", "en": "Show widgets" },
    "widgetsToggle": { "ar": "ودجت سطح المكتب", "en": "Desktop widgets" },
    "widgetsToggleSub": { "ar": "NOMO OS والساعة والملاحظات السريعة والمشروع المميز — لكل ودجت زر إغلاق صغير في زاويته", "en": "NOMO OS clock, Quick Note and Featured Project — each widget has a small close button in its corner" }
  },
  "scrollPage": {
    "title": { "ar": "واجهة NOMO الجديدة", "en": "The new NOMO interface" },
    "cue": { "ar": "مرّر لأسفل لاستكشاف الأقسام", "en": "Scroll down to explore the sections" },
    "hintTap": { "ar": "اضغط لاكتشاف واجهة جديدة", "en": "Tap to discover a new interface" },
    "open": { "ar": "افتح", "en": "Open" },
    "back": { "ar": "العودة الى الواجهة الرئيسية", "en": "Back to main interface" },
    "close": { "ar": "إغلاق والعودة الى الواجهة الرئيسية", "en": "Close and return to the main interface" },
    "leads": {
      "about": {
        "ar": "متخصصة في علم الحاسوب، ورئيسة قسم المكتبة الإلكترونية في جامعة فلسطين التقنية – خضوري (PTUK)، حيث أدير قواعد بيانات المكتبة وأساند الباحثين وطلبة الدراسات العليا وأطوّر نظام جولة افتراضية للمكتبة.",
        "en": "A computer science specialist and Head of the E-Library Department at Palestine Technical University – Kadoorie (PTUK), managing the library databases, assisting researchers and postgraduate students, and developing a virtual tour system for the library."
      },
      "resume": {
        "ar": "مسيرة في PTUK منذ 2016: من الدعم الفني وتشغيل أنظمة التعلم الإلكتروني، إلى إدارة خوادم Moodle، ثم رئاسة قسم المكتبة الإلكترونية — مع ماجستير علم حاسوب من PTUK عام 2024.",
        "en": "A career at PTUK since 2016: from technical support and e-learning operations, to Moodle server management, then Head of the E-Library Department — with an M.Sc. in Computer Science from PTUK in 2024."
      },
      "expertise": {
        "ar": "ثماني فئات تقنية تجمع بين إدارة الأنظمة والخوادم وقواعد البيانات وتطوير الويب وأمنه، من Moodle والمكتبات الرقمية إلى كشف التصيّد بالتعلّم الآلي.",
        "en": "Eight technical categories spanning system and server administration, databases, web development and web security — from Moodle and digital libraries to machine-learning phishing detection."
      },
      "projects": {
        "ar": "من Dros4U، المشروع المميز، إلى نظام كشف روابط التصيّد القصيرة والجولة الافتراضية للمكتبة وإضافات Moodle، وصولًا إلى مشروعي الريادي TawleenStore لدفاتر وأنشطة وتلوين الأطفال.",
        "en": "From Dros4U, the featured project, to the phishing short URL detection system, the library virtual tour and Moodle plugins — and my entrepreneurial project TawleenStore, educational notebooks, activities and coloring for children."
      },
      "creative": {
        "ar": "الجانب الإبداعي والتصميمي: نماذج من أعمالي على Behance — كتب تلوين ودفاتر تعليمية للأطفال، وتصاميم مواقع وتطبيقات وبطاقات أعمال.",
        "en": "The creative and design side: samples from my Behance portfolio — coloring books and educational notebooks for children, website and app designs, and business cards."
      },
      "explorer": {
        "ar": "الرسائل والمنشورات المحكّمة والمشاريع كملفات قابلة للبحث والتصفية، مع روابط DOI ونسخ الاستشهاد وتنزيل BibTeX.",
        "en": "Theses, refereed publications and projects as searchable, filterable files, with DOI links, citation copying and BibTeX downloads."
      },
      "terminal": {
        "ar": "طرفية NOMO OS بأوامر حقيقية: اكتب help لاستكشاف الأوامر، وresearch لعرض الأبحاث، وopen explorer لفتح مستكشف الملفات.",
        "en": "The NOMO OS terminal with real commands: type help to explore, research to list the papers, and open explorer to launch File Explorer."
      },
      "contact": {
        "ar": "لنبنِ شيئًا معًا — البريد الجامعي وLinkedIn وGitHub وموقع Dros4U.",
        "en": "Let's build something together — university email, LinkedIn, GitHub and the Dros4U site."
      }
    }
  },
  "apps": {
    "about": {
      "label": { "ar": "من أنا", "en": "About Me" },
      "desc": { "ar": "الهوية المهنية والرؤية", "en": "Professional identity & vision" }
    },
    "resume": {
      "label": { "ar": "سيرتي الذاتية", "en": "My Resume" },
      "desc": { "ar": "التعليم والخبرة والمنشورات", "en": "Education, experience & publications" }
    },
    "expertise": {
      "label": { "ar": "خبراتي التقنية", "en": "Technical Expertise" },
      "desc": { "ar": "ثماني فئات تقنية", "en": "Eight technical categories" }
    },
    "projects": {
      "label": { "ar": "مشاريعي", "en": "My Projects" },
      "desc": { "ar": "Dros4U وأنظمة أكاديمية", "en": "Dros4U & academic systems" }
    },
    "terminal": {
      "label": { "ar": "الطرفية", "en": "Terminal" },
      "desc": { "ar": "أوامر NOMO OS — اكتب help", "en": "NOMO OS commands — type help" }
    },
    "explorer": {
      "label": { "ar": "مستكشف الملفات", "en": "File Explorer" },
      "desc": { "ar": "الرسائل والمنشورات والمشاريع كملفات", "en": "Theses, publications & projects as files" }
    },
    "creative": {
      "label": { "ar": "الأعمال الإبداعية", "en": "Creative Works" },
      "desc": { "ar": "معرض التصميم والوسائط", "en": "Design & media gallery" }
    },
    "linkedin": {
      "label": { "ar": "LinkedIn", "en": "LinkedIn" },
      "desc": { "ar": "الملف المهني الخارجي", "en": "External professional profile" }
    },
    "dros4u": {
      "label": { "ar": "Dros4U", "en": "Dros4U" },
      "desc": { "ar": "دروس فور يو · www.dros4u.xyz", "en": "Dros4U learning site · www.dros4u.xyz" }
    },
    "contact": {
      "label": { "ar": "مركز التواصل", "en": "Contact Center" },
      "desc": { "ar": "لنبنِ شيئًا معًا", "en": "Let's build something together" }
    },
    "settings": {
      "label": { "ar": "إعدادات النظام", "en": "System Settings" },
      "desc": { "ar": "اللغة والمظهر والمقدمة", "en": "Language, appearance & intro" }
    },
    "sysinfo": {
      "label": { "ar": "معلومات النظام", "en": "System Information" },
      "desc": { "ar": "حول NOMO OS", "en": "About NOMO OS" }
    },
    "notes": {
      "label": { "ar": "ملاحظات سريعة", "en": "Quick Notes" },
      "desc": { "ar": "عبارات من عالم نجلاء", "en": "Notes from Najla's world" }
    },
    "recycle": {
      "label": { "ar": "سلة المحذوفات", "en": "Recycle Bin" },
      "desc": { "ar": "مسودات الأمس", "en": "Yesterday's drafts" }
    }
  },
  "about": {
    "paragraphs": [
      {
        "ar": "أنا نجلاء عودة، متخصصة في علم الحاسوب، وأعمل حاليًا رئيسةً لقسم المكتبة الإلكترونية في جامعة فلسطين التقنية – خضوري (PTUK) في طولكرم، حيث أدير قواعد بيانات المكتبة المشتركة بها الجامعة، وأقدّم ورشًا للتعريف بها، وأساند الباحثين وطلبة الدراسات العليا، وأطوّر نظام جولة افتراضية للمكتبة.",
        "en": "I am Najla Odeh, a computer science specialist, currently Head of the E-Library Department at Palestine Technical University – Kadoorie (PTUK) in Tulkarm, where I manage the library databases the university subscribes to, run workshops introducing them, assist researchers and postgraduate students, and develop a virtual tour system for the library."
      },
      {
        "ar": "قبل ذلك أدرت خوادم Moodle في الجامعة، وعملت سنوات في الدعم الفني وتشغيل أنظمة التعلم الإلكتروني، وطوّرت مواقع وأنظمة ويب. وفي البحث، أركّز على أمن الويب والتعلّم الآلي: رسالتي في الماجستير وأبحاثي المحكّمة تدور حول كشف روابط التصيّد القصيرة والوقاية منها.",
        "en": "Before that I managed PTUK's Moodle servers, spent years in technical support and e-learning operations, and designed and developed websites and web systems. In research I focus on web security and machine learning: my master's thesis and refereed papers centre on detecting and preventing phishing short URLs."
      },
      {
        "ar": "هذا النظام هو ملفي المهني: كل تطبيق فيه فصل من المسيرة — تعليم، بحث، خبرة، مهارات ومشاريع — بنيته كما أبني الأنظمة: مرتبًا، واضحًا، وسهل الاستكشاف.",
        "en": "This system is my professional portfolio: every app is a chapter of the journey — education, research, experience, skills and projects — built the way I build systems: organized, clear, and easy to explore."
      }
    ],
    "interests": [
      { "ar": "أمن الويب وكشف التصيّد", "en": "Web security & phishing detection" },
      { "ar": "التعلّم الآلي", "en": "Machine learning" },
      { "ar": "أنظمة التعلم الإلكتروني وMoodle", "en": "E-learning systems & Moodle" },
      { "ar": "المكتبات الرقمية وقواعد البيانات", "en": "Digital libraries & databases" },
      { "ar": "تطوير الويب وتجربة المستخدم", "en": "Web development & user experience" }
    ],
    "vision": {
      "ar": "رؤيتي أن تكون التقنية جسرًا للمعرفة: أنظمة تعلّم ومكتبات رقمية آمنة وموثوقة، تصل الباحث والطالب إلى المعلومة بسهولة، وتحميه من مخاطر الويب في الوقت نفسه.",
      "en": "My vision is technology as a bridge to knowledge: safe, trustworthy learning systems and digital libraries that bring researchers and students to information easily, while protecting them from web threats at the same time."
    },
    "facts": [
      { "label": { "ar": "المنصب الحالي", "en": "Current Role" }, "value": { "ar": "رئيسة قسم المكتبة الإلكترونية — PTUK", "en": "Head of the E-Library Department — PTUK" } },
      { "label": { "ar": "التخصص", "en": "Specialty" }, "value": { "ar": "علم الحاسوب", "en": "Computer Science" } },
      { "label": { "ar": "المؤهل الأعلى", "en": "Highest Qualification" }, "value": { "ar": "ماجستير علم الحاسوب — PTUK، 2024", "en": "M.Sc. in Computer Science — PTUK, 2024" } },
      { "label": { "ar": "الاهتمام البحثي", "en": "Research Focus" }, "value": { "ar": "أمن الويب وكشف التصيّد بالتعلّم الآلي", "en": "Web security & ML-based phishing detection" } },
      { "label": { "ar": "الموقع", "en": "Location" }, "value": { "ar": "طولكرم — فلسطين", "en": "Tulkarm — Palestine" } },
      { "label": { "ar": "اللغات", "en": "Languages" }, "value": { "ar": "العربية (لغة أم) · الإنجليزية (جيدة جدًا)", "en": "Arabic (native) · English (very good)" } }
    ]
  },
  "expertise": {
    "intro": {
      "ar": "ثماني فئات تقنية من الخبرة الفعلية في الجامعة والبحث وتطوير الويب — دون مستويات خبرة مخترعة؛ كل أداة هنا مدعومة بعمل حقيقي موثّق في السيرة.",
      "en": "Eight technical categories from real work in the university, research and web development — with no invented proficiency levels; every tool here is backed by documented work in the resume."
    },
    "categories": [
      {
        "title": { "ar": "الدعم الفني وإدارة الأنظمة", "en": "IT Support & System Administration" },
        "text": { "ar": "سنوات من الدعم الفني في PTUK: تشغيل الحواسيب والشبكات، الصيانة الدورية، تثبيت الأنظمة والصلاحيات، والإشراف التقني على الامتحانات الإلكترونية.", "en": "Years of technical support at PTUK: keeping computers and networks operational, periodic maintenance, system installation and permissions, and technical oversight of electronic examinations." },
        "items": [
          { "ar": "الدعم الفني للطلبة والهيئة التدريسية", "en": "Technical support for students & faculty" },
          { "ar": "تثبيت أنظمة التشغيل والتطبيقات", "en": "Operating system & application installation" },
          { "ar": "صلاحيات الوصول إلى الملفات والبرمجيات", "en": "File & software access permissions" },
          { "ar": "الصيانة الدورية وإعادة التهيئة", "en": "Periodic maintenance & reformatting" },
          { "ar": "الامتحانات الإلكترونية", "en": "Electronic examinations" }
        ]
      },
      {
        "title": { "ar": "الخوادم والبنية التحتية", "en": "Servers & Infrastructure" },
        "text": { "ar": "إدارة ومراقبة الخوادم التي يعمل عليها Moodle وقواعد البيانات، مع النسخ الاحتياطي الفصلي وتنظيف الفصول القديمة.", "en": "Managing and monitoring the servers running Moodle and its databases, with semester backups and old-semester cleanup." },
        "items": [
          { "ar": "خوادم Moodle", "en": "Moodle servers" },
          { "ar": "مراقبة الخوادم وقواعد البيانات", "en": "Server & database monitoring" },
          { "ar": "النسخ الاحتياطي للبيانات", "en": "Data backups" },
          { "ar": "تتبّع ملفات السجل وحل المشكلات", "en": "Log tracking & problem resolution" }
        ]
      },
      {
        "title": { "ar": "Moodle وأنظمة التعلم الإلكتروني", "en": "Moodle & E-Learning Systems" },
        "text": { "ar": "إدارة منصة وخوادم Moodle وتطوير إضافاتها، وتنسيق التعلم عبر الإنترنت ودعمه، وأنظمة المكتبة الإلكترونية.", "en": "Moodle platform and server management and plugin development, online learning coordination and support, and e-library systems." },
        "items": [
          { "ar": "إدارة Moodle وخوادمه", "en": "Moodle administration & server management" },
          { "ar": "تطوير إضافات Moodle", "en": "Moodle plugin development" },
          { "ar": "أنظمة المكتبة الإلكترونية", "en": "E-Library systems" },
          { "ar": "دعم وتنسيق التعلم عبر الإنترنت", "en": "Online learning support & coordination" }
        ]
      },
      {
        "title": { "ar": "قواعد البيانات وإدارتها", "en": "Databases & Database Management" },
        "text": { "ar": "تصميم وإدارة قواعد البيانات في مشاريع الويب، وإدارة قواعد بيانات المكتبة المشتركة بها الجامعة وورش التعريف بها.", "en": "Database design and management in web projects, and managing the library databases the university subscribes to, with workshops introducing them." },
        "items": [
          { "ar": "MySQL", "en": "MySQL" },
          { "ar": "SQL Server", "en": "SQL Server" },
          { "ar": "تصميم وإدارة قواعد البيانات", "en": "Database design & management" },
          { "ar": "قواعد بيانات المكتبة الأكاديمية", "en": "Academic library databases" }
        ]
      },
      {
        "title": { "ar": "تطوير الويب", "en": "Web Development" },
        "text": { "ar": "تصميم وتطوير واجهات وأنظمة ويب وهويات بصرية وقوالب وأنظمة إدارة محتوى، مع تجربة مستخدم متجاوبة وتحسين محركات البحث.", "en": "Designing and developing web interfaces and systems, visual identities, templates and content management systems, with responsive UX and SEO." },
        "items": [
          { "ar": "PHP", "en": "PHP" },
          { "ar": "تصميم الواجهات الأمامية", "en": "Front-end interface design" },
          { "ar": "أنظمة إدارة المحتوى CMS", "en": "Content management systems (CMS)" },
          { "ar": "التصميم المتجاوب وUX/UI", "en": "Responsive design & UX/UI" },
          { "ar": "تحسين محركات البحث SEO", "en": "Search engine optimization (SEO)" }
        ]
      },
      {
        "title": { "ar": "الشبكات والأمن", "en": "Networking & Security" },
        "text": { "ar": "التأكد من عمل اتصالات الشبكة، وبحث محكّم في أمن تطبيقات الويب وكشف التصيّد وروابطه القصيرة بالتعلّم الآلي والقوائم السوداء.", "en": "Keeping network connections operational, plus refereed research in web application security and detecting phishing and its short URLs with machine learning and blacklists." },
        "items": [
          { "ar": "اتصالات الشبكة وتشغيلها", "en": "Network connections & operations" },
          { "ar": "أمن تطبيقات الويب", "en": "Web application security" },
          { "ar": "كشف التصيّد والوقاية منه", "en": "Phishing detection & prevention" },
          { "ar": "التعلّم الآلي ومنهجيات القوائم السوداء", "en": "Machine learning & blacklist approaches" }
        ]
      },
      {
        "title": { "ar": "البرمجة والأتمتة", "en": "Programming & Automation" },
        "text": { "ar": "تطوير أنظمة خلفية بلغات متعددة في عمل تطوير الويب، وإضافات وامتدادات Moodle حسب الحاجة.", "en": "Back-end system development in several languages during web-development work, and Moodle plugins and extensions as required." },
        "items": [
          { "ar": "PHP", "en": "PHP" },
          { "ar": "Python", "en": "Python" },
          { "ar": "C#", "en": "C#" },
          { "ar": "VB.NET", "en": "VB.NET" },
          { "ar": "إضافات وامتدادات Moodle", "en": "Moodle plugins & extensions" }
        ]
      },
      {
        "title": { "ar": "المراقبة والأداء", "en": "Monitoring & Performance" },
        "text": { "ar": "مراقبة الأنظمة والخوادم عبر الواجهات وملفات السجل، واستكشاف الأخطاء وتحسين سرعة المواقع وأمنها.", "en": "Monitoring systems and servers through interfaces and log files, troubleshooting, and optimizing website speed and security." },
        "items": [
          { "ar": "مراقبة الأنظمة والخوادم", "en": "System & server monitoring" },
          { "ar": "تحليل ملفات السجل", "en": "Log-file analysis" },
          { "ar": "استكشاف الأخطاء وإصلاحها", "en": "Troubleshooting" },
          { "ar": "تحسين سرعة المواقع وأمنها", "en": "Website speed & security optimization" }
        ]
      }
    ]
  },
  "education": [
    {
      "institution": { "ar": "جامعة فلسطين التقنية – خضوري (PTUK)", "en": "Palestine Technical University – Kadoorie (PTUK)" },
      "degree": { "ar": "ماجستير في علم الحاسوب", "en": "M.Sc. in Computer Science" },
      "year": "2024",
      "average": { "ar": "89.2% (جيد جدًا)", "en": "89.2% (Very Good)" }
    },
    {
      "institution": { "ar": "جامعة القدس المفتوحة", "en": "Al-Quds Open University" },
      "degree": { "ar": "بكالوريوس في نظم المعلومات الحاسوبية", "en": "B.Sc. in Computer Information Systems" },
      "year": "2011",
      "average": { "ar": "84.5% (جيد جدًا)", "en": "84.5% (Very Good)" }
    },
    {
      "institution": { "ar": "مدرسة البنات الثانوية، باقة الشرقية", "en": "Secondary School for Girls, Baqa Alsharqia" },
      "degree": { "ar": "شهادة الثانوية العامة (الفرع العلمي)", "en": "General Secondary Certificate (Scientific Branch)" },
      "year": "2007",
      "average": { "ar": "92.4% (ممتاز)", "en": "92.4% (Excellent)" }
    }
  ],
  "research": {
    "theses": [
      {
        "kind": { "ar": "رسالة ماجستير — علم الحاسوب", "en": "M.Sc. Thesis — Computer Science" },
        "title": { "ar": "نظام كشف روابط التصيّد القصيرة والوقاية منها باستخدام التعلّم الآلي", "en": "Phishing Short URL Detection and Prevention System Using Machine Learning" }
      },
      {
        "kind": { "ar": "مشروع تخرج بكالوريوس — نظم المعلومات الحاسوبية", "en": "B.Sc. Graduation Project — Computer Information Systems" },
        "title": { "ar": "متجر إلكتروني (PHP وMySQL)", "en": "Online Store (PHP & MySQL)" }
      }
    ],
    "publications": [
      {
        "authors": "Najla Odeh, Derar Eleyan",
        "title": "Responsive Web Design Trend in Official Ministries and Government Institutions Websites in Palestine",
        "titleAr": "اتجاه التصميم المتجاوب للويب في مواقع الوزارات والمؤسسات الحكومية الرسمية في فلسطين",
        "journal": { "ar": "مجلة جامعة فلسطين التقنية للأبحاث، المجلد 10، العدد 5، 2022", "en": "Palestine Technical University Research Journal, Vol. 10, No. 5, 2022" },
        "year": "2022",
        "doi": "https://doi.org/10.53671/pturj.v11i1.236"
      },
      {
        "authors": "Najla Odeh, Sherin Hijazi",
        "title": "Detecting and Preventing Common Web Application Vulnerabilities: A Comprehensive Approach",
        "titleAr": "كشف ثغرات تطبيقات الويب الشائعة والوقاية منها: منهجية شاملة",
        "journal": { "ar": "المجلة الدولية لتقنية المعلومات وعلوم الحاسوب (IJITCS)، المجلد 15، العدد 3، 2023", "en": "International Journal of Information Technology and Computer Science (IJITCS), Vol. 15, No. 3, 2023" },
        "year": "2023",
        "doi": "https://doi.org/10.5815/ijitcs.2023.03.03"
      },
      {
        "authors": "Najla Odeh, Derar Eleyan, Amna Eleyan",
        "title": "Enhancing Web Security through Machine Learning-Based Detection of Phishing Websites",
        "titleAr": "تعزيز أمن الويب عبر كشف مواقع التصيّد القائم على التعلّم الآلي",
        "journal": { "ar": "المجلة الدولية لأمن شبكات الحاسوب والمعلومات (IJCNIS)، المجلد 17، العدد 1، 2025", "en": "International Journal of Computer Network and Information Security (IJCNIS), Vol. 17, No. 1, 2025" },
        "year": "2025",
        "doi": "https://doi.org/10.5815/ijcnis.2025.01.04"
      },
      {
        "authors": "Najla Odeh, Sherin Hijazi",
        "title": "Detection and Prevention of Phishing Short URLs Using Machine Learning and Blacklist Approaches",
        "titleAr": "كشف روابط التصيّد القصيرة والوقاية منها باستخدام التعلّم الآلي ومنهجيات القوائم السوداء",
        "journal": { "ar": "المجلة الدولية لتقنيات اللاسلكي والموجات الدقيقة (IJWMT)، المجلد 15، العدد 3، 2025", "en": "International Journal of Wireless and Microwave Technologies (IJWMT), Vol. 15, No. 3, 2025" },
        "year": "2025",
        "doi": "https://doi.org/10.5815/ijwmt.2025.03.03"
      }
    ],
    "conference": [
      {
        "title": { "ar": "نظام كشف روابط التصيّد القصيرة والوقاية منها باستخدام التعلّم الآلي", "en": "Phishing Short URL Detection and Prevention System Using Machine Learning" },
        "detail": {
          "ar": "عرض شفوي في المؤتمر الثاني لأبحاث الدراسات العليا في جامعة فلسطين التقنية – خضوري (PTUK)، طولكرم، 15 تشرين الأول 2024 (ونُشرت الورقة كاملة لاحقًا في مجلة محكّمة).",
          "en": "Oral Presentation at PTUK's Second Graduate Research Conference, Palestine Technical University – Kadoorie (PTUK), Tulkarm, 15 October 2024 (full paper published separately in a refereed journal)."
        },
        "year": "2024"
      }
    ]
  },
  "experience": [
    {
      "role": { "ar": "رئيسة قسم المكتبة الإلكترونية", "en": "Head of the E-Library Department" },
      "org": { "ar": "جامعة فلسطين التقنية – خضوري (PTUK)، طولكرم — فلسطين", "en": "Palestine Technical University – Kadoorie (PTUK), Tulkarm — Palestine" },
      "period": { "ar": "2026 – حتى الآن", "en": "2026 – Present" },
      "responsibilities": [
        { "ar": "إدارة قواعد بيانات المكتبة المشتركة بها الجامعة.", "en": "Managing the library databases subscribed to by the university." },
        { "ar": "تقديم ورش للتعريف بهذه القواعد وتشجيع استخدامها.", "en": "Conducting workshops to introduce these databases and encourage their use." },
        { "ar": "مساندة الباحثين وطلبة الدراسات العليا.", "en": "Assisting researchers and postgraduate students." },
        { "ar": "تطوير نظام جولة افتراضية للمكتبة.", "en": "Developing a virtual tour system for the library." }
      ]
    },
    {
      "role": { "ar": "إدارة خوادم Moodle", "en": "Moodle Server Management" },
      "org": { "ar": "جامعة فلسطين التقنية – خضوري (PTUK)، طولكرم — فلسطين", "en": "Palestine Technical University – Kadoorie (PTUK), Tulkarm — Palestine" },
      "period": { "ar": "2025 – 2026", "en": "2025 – 2026" },
      "responsibilities": [
        { "ar": "مراقبة الخوادم المستخدمة لنظام Moodle وقواعد البيانات.", "en": "Monitoring the servers used for Moodle and the databases." },
        { "ar": "مراقبة نظام Moodle عبر الواجهة والموقع، وتتبّع ملفات السجل، والعمل على حل المشكلات التقنية عند ظهورها.", "en": "Monitoring the Moodle system through the interface and website, tracking log files, and working to resolve technical problems if they arise." },
        { "ar": "إجراء النسخ الاحتياطي للبيانات في نهاية كل فصل أكاديمي وإزالة الفصول القديمة من نظام Moodle عند الحاجة.", "en": "Performing data backups at the end of each academic semester and removing old semesters from the Moodle system as needed." },
        { "ar": "تطوير إضافات وامتدادات Moodle حسب الحاجة.", "en": "Developing Moodle plugins and extensions as required." }
      ]
    },
    {
      "role": { "ar": "مسؤولة حاسوب — دعم فني", "en": "Computer Officer – Technical Support" },
      "org": { "ar": "جامعة فلسطين التقنية – خضوري (PTUK)، طولكرم — فلسطين", "en": "Palestine Technical University – Kadoorie (PTUK), Tulkarm — Palestine" },
      "period": { "ar": "2016 – 2025", "en": "2016 – 2025" },
      "responsibilities": [
        { "ar": "التأكد من عمل الحواسيب واتصالات الشبكة بكامل كفاءتها.", "en": "Ensuring that computers and network connections are fully operational." },
        { "ar": "إجراء فحوص دورية وصيانة روتينية وإعادة تهيئة الأنظمة.", "en": "Conducting periodic checks, performing routine maintenance, and reformatting systems." },
        { "ar": "تثبيت أنظمة التشغيل والتطبيقات المطلوبة وتحديد صلاحيات الوصول إلى الملفات والبرمجيات.", "en": "Installing operating systems and required applications, and defining access permissions for files and software." },
        { "ar": "إنشاء نسخ احتياطية للأنظمة والبرمجيات الفعّالة.", "en": "Creating backups for active systems and software." },
        { "ar": "تقديم الدعم الفني للطلبة وأعضاء هيئة التدريس أثناء المحاضرات.", "en": "Providing technical support to students and faculty members during classes." },
        { "ar": "الإشراف التقني على الامتحانات الإلكترونية ومعالجة أي طارئ تقني فورًا.", "en": "Providing technical oversight for electronic examinations and promptly addressing any technical emergencies." }
      ]
    },
    {
      "role": { "ar": "مصممة ومطوّرة ويب", "en": "Web Designer and Developer" },
      "org": { "ar": "شركة IDEX 4 IT، طولكرم — فلسطين", "en": "IDEX 4 IT Company, Tulkarm — Palestine" },
      "period": { "ar": "2013 – 2016", "en": "2013 – 2016" },
      "responsibilities": [
        { "ar": "تطوير وتصميم واجهات الاستخدام الأمامية.", "en": "Developing and designing front-end interfaces." },
        { "ar": "إنشاء هويات بصرية وقوالب متوافقة مع متطلبات المشروع.", "en": "Creating visual identities and templates aligned with the project requirements." },
        { "ar": "تطوير أنظمة خلفية بلغات مثل PHP وPython وC# وVB.NET.", "en": "Developing back-end systems using languages such as PHP, Python, C#, and VB.NET." },
        { "ar": "تصميم وإدارة قواعد البيانات (مثل MySQL أو SQL Server).", "en": "Designing and managing databases (e.g., MySQL or SQL Server)." },
        { "ar": "استكشاف الأخطاء وإصلاحها، وتحسين سرعة المواقع وأمنها، ودعم متطلبات تحسين محركات البحث (SEO).", "en": "Troubleshooting, optimizing website speed and security, and supporting search engine optimization (SEO) requirements." },
        { "ar": "مراجعة تخطيطات الصفحات عبر مقاسات شاشات مختلفة مع التركيز على تجربة المستخدم (UX) وواجهة المستخدم (UI)، وتصميم أنظمة إدارة المحتوى (CMS).", "en": "Reviewing page layouts across various screen sizes, with a focus on user experience (UX) and user interface (UI) design. Designing content management systems (CMS)." }
      ]
    },
    {
      "role": { "ar": "مساعدة إدارية", "en": "Administrative Assistant" },
      "org": { "ar": "المركز الثقافي الأمريكي، طولكرم — فلسطين", "en": "American Cultural Center, Tulkarm — Palestine" },
      "period": { "ar": "2011 – 2013", "en": "2011 – 2013" },
      "responsibilities": [
        { "ar": "إدارة المواعيد والاجتماعات.", "en": "Managing appointments and meetings." },
        { "ar": "معالجة المراسلات والاتصالات.", "en": "Handling correspondence and communications." },
        { "ar": "تنسيق الدورات والإشراف على التسجيل.", "en": "Coordinating courses and overseeing registration." },
        { "ar": "إدارة الملفات والبيانات وأرشفة الوثائق الورقية والرقمية.", "en": "Managing files and data, and archiving both physical and digital documents." },
        { "ar": "إعداد تقارير المصروفات وتتبّع الفواتير والحسابات وجمع الإحصاءات اللازمة لاتخاذ القرار.", "en": "Preparing expense reports, tracking invoices or accounts, and gathering statistics necessary for decision-making." }
      ]
    },
    {
      "role": { "ar": "متطوعة", "en": "Volunteer" },
      "org": { "ar": "أكاديمية الدارين، عبر الإنترنت", "en": "Aldarayn Academy, Online" },
      "period": { "ar": "2012 – 2015", "en": "2012 – 2015" },
      "responsibilities": [
        { "ar": "تقديم الدعم الفني أثناء المحاضرات عبر الإنترنت.", "en": "Providing technical support during online lectures." },
        { "ar": "الرد على استفسارات الطلبة وأسئلتهم وتقديم الإرشاد لهم.", "en": "Responding to inquiries and questions, and offering guidance to students." },
        { "ar": "تنسيق الدورات وجدولة الجلسات والإعلان عن المواعيد القادمة.", "en": "Coordinating courses, scheduling sessions, and announcing upcoming dates." },
        { "ar": "إدارة منصة Moodle والإشراف على فريق تقنية المعلومات.", "en": "Managing the Moodle platform and supervising the IT team." }
      ]
    }
  ],
  "skills": {
    "groups": [
      {
        "title": { "ar": "البحث والأمن", "en": "Research & Security" },
        "items": [
          { "ar": "التعلّم الآلي", "en": "Machine Learning" },
          { "ar": "كشف التصيّد والوقاية منه", "en": "Phishing Detection & Prevention" },
          { "ar": "أمن تطبيقات الويب", "en": "Web Application Security" },
          { "ar": "نظم المعلومات", "en": "Information Systems" }
        ]
      },
      {
        "title": { "ar": "أنظمة التعلم الرقمية", "en": "Learning & Digital Systems" },
        "items": [
          { "ar": "إدارة Moodle وخوادمه", "en": "Moodle Administration & Server Management" },
          { "ar": "أنظمة المكتبة الإلكترونية", "en": "E-Library Systems" },
          { "ar": "دعم وتنسيق التعلم عبر الإنترنت", "en": "Online Learning Support & Coordination" }
        ]
      },
      {
        "title": { "ar": "الويب وتشغيل تقنية المعلومات", "en": "Web & IT Operations" },
        "items": [
          { "ar": "تصميم وتطوير الويب", "en": "Web Design & Development" },
          { "ar": "PHP", "en": "PHP" },
          { "ar": "MySQL", "en": "MySQL" },
          { "ar": "الدعم الفني", "en": "Technical Support" },
          { "ar": "تشغيل وإدارة تقنية المعلومات", "en": "IT Operations & Administration" }
        ]
      }
    ],
    "languages": [
      { "name": { "ar": "العربية", "en": "Arabic" }, "level": { "ar": "لغة أم", "en": "Native" } },
      { "name": { "ar": "الإنجليزية", "en": "English" }, "level": { "ar": "جيدة جدًا", "en": "Very Good" } }
    ]
  },
  "projectCategories": [
    { "key": "web", "label": { "ar": "تطوير الويب", "en": "Web Development" } },
    { "key": "edu", "label": { "ar": "تقنية التعليم", "en": "Educational Technology" } },
    { "key": "library", "label": { "ar": "المكتبة الرقمية", "en": "Digital Library" } },
    { "key": "interactive", "label": { "ar": "تطبيقات تفاعلية وأمنية", "en": "Interactive & Security Applications" } },
    { "key": "entrepreneurial", "label": { "ar": "مشاريع ريادية", "en": "Entrepreneurial Projects" } }
  ],
  "projects": [
    {
      "name": { "ar": "Dros4U – دروس فور يو", "en": "Dros4U" },
      "featured": true,
      "categoryKey": "edu",
      "category": { "ar": "تقنية التعليم", "en": "Educational Technology" },
      "description": {
        "ar": "موقع تعليمي بالعربية يقدّم شروحات ودورات ومقالات في البرمجة والذكاء الاصطناعي والتصميم والفوتوشوب، مع مواقع تعليمية وكتب وأدوات تساعد الطلاب والباحثين على التعلّم والعمل.",
        "en": "An Arabic educational website offering tutorials, courses and articles on programming, artificial intelligence, design and Photoshop, along with educational sites, books and tools that help students and researchers learn and work."
      },
      "longDescription": {
        "ar": "Dros4U (دروس4يو) منصّة محتوى تعليمي بالعربية تجمع الشروحات والدورات والمقالات في البرمجة والذكاء الاصطناعي والتصميم والفوتوشوب والأفكار الإبداعية. يضم الموقع أقسامًا للمواقع التعليمية والكتب والبرامج والإضافات، ومواضيع حديثة حول أدوات الذكاء الاصطناعي للطلاب وطلبة الدراسات العليا والأمن السيبراني، ليكون مرجعًا عمليًا للطلاب والمهتمين بالتكنولوجيا.",
        "en": "Dros4U is an Arabic educational content platform bringing together tutorials, courses and articles on programming, artificial intelligence, design, Photoshop and creative ideas. It includes sections for educational websites, books, software and browser extensions, with recent topics on AI tools for students and postgraduate researchers and on cybersecurity — a practical reference for students and technology enthusiasts."
      },
      "role": { "ar": "", "en": "" },
      "date": { "ar": "", "en": "" },
      "technologies": [],
      "tags": [
        { "ar": "شروحات", "en": "Tutorials" },
        { "ar": "دورات", "en": "Courses" },
        { "ar": "برمجة وتصميم", "en": "Programming & Design" },
        { "ar": "ذكاء اصطناعي", "en": "AI" },
        { "ar": "فوتوشوب", "en": "Photoshop" },
        { "ar": "مواقع تعليمية", "en": "Educational Sites" },
        { "ar": "كتب", "en": "Books" }
      ],
      "imageUrl": "",
      "link": "https://www.dros4u.xyz"
    },
    {
      "name": { "ar": "نظام كشف روابط التصيّد القصيرة والوقاية منها", "en": "Phishing Short URL Detection & Prevention System" },
      "featured": false,
      "categoryKey": "interactive",
      "category": { "ar": "تطبيقات تفاعلية وأمنية", "en": "Interactive & Security Applications" },
      "description": {
        "ar": "نظام يستخدم التعلّم الآلي ومنهجيات القوائم السوداء لكشف روابط التصيّد القصيرة والوقاية منها، وهو موضوع رسالة الماجستير وورقة محكّمة وعرض في مؤتمر أبحاث الدراسات العليا.",
        "en": "A system using machine learning and blacklist approaches to detect and prevent phishing short URLs — the subject of the master's thesis, a refereed paper, and a graduate research conference presentation."
      },
      "role": { "ar": "باحثة — رسالة ماجستير في علم الحاسوب", "en": "Researcher — M.Sc. thesis in Computer Science" },
      "date": { "ar": "2024", "en": "2024" },
      "technologies": [
        { "ar": "التعلّم الآلي", "en": "Machine Learning" },
        { "ar": "أمن الويب", "en": "Web Security" }
      ],
      "imageUrl": "",
      "link": "https://doi.org/10.5815/ijwmt.2025.03.03"
    },
    {
      "name": { "ar": "نظام الجولة الافتراضية للمكتبة", "en": "Library Virtual Tour System" },
      "featured": false,
      "categoryKey": "library",
      "category": { "ar": "المكتبة الرقمية", "en": "Digital Library" },
      "description": {
        "ar": "نظام جولة افتراضية للمكتبة يجري تطويره ضمن مهام رئاسة قسم المكتبة الإلكترونية في PTUK، لتعريف الباحثين والطلبة بخدمات المكتبة وقواعد بياناتها.",
        "en": "A virtual tour system for the library, being developed within the Head of E-Library Department role at PTUK, introducing researchers and students to library services and databases."
      },
      "role": { "ar": "رئيسة قسم المكتبة الإلكترونية — تطوير النظام", "en": "Head of the E-Library Department — system development" },
      "date": { "ar": "2026 – حتى الآن", "en": "2026 – Present" },
      "technologies": [
        { "ar": "أنظمة المكتبة الإلكترونية", "en": "E-Library Systems" },
        { "ar": "قواعد بيانات المكتبة", "en": "Library Databases" }
      ],
      "imageUrl": "",
      "link": ""
    },
    {
      "name": { "ar": "إضافات وامتدادات Moodle", "en": "Moodle Plugins & Extensions" },
      "featured": false,
      "categoryKey": "edu",
      "category": { "ar": "تقنية التعليم", "en": "Educational Technology" },
      "description": {
        "ar": "تطوير إضافات وامتدادات لمنصة Moodle حسب حاجة الجامعة، ضمن إدارة خوادم Moodle ومراقبتها والنسخ الاحتياطي الفصلي.",
        "en": "Developing Moodle plugins and extensions as the university requires, within Moodle server management, monitoring and semester backups."
      },
      "role": { "ar": "إدارة خوادم Moodle وتطوير الإضافات", "en": "Moodle server management & plugin development" },
      "date": { "ar": "2025 – 2026", "en": "2025 – 2026" },
      "technologies": [
        { "ar": "Moodle", "en": "Moodle" },
        { "ar": "خوادم وقواعد بيانات", "en": "Servers & Databases" }
      ],
      "imageUrl": "",
      "link": "https://github.com/najlaodeh/imageoptimizer"
    },
    {
      "name": { "ar": "متجر إلكتروني", "en": "Online Store" },
      "featured": false,
      "categoryKey": "web",
      "category": { "ar": "تطوير الويب", "en": "Web Development" },
      "description": {
        "ar": "مشروع التخرج في البكالوريوس بنظم المعلومات الحاسوبية: متجر إلكتروني بُني بـ PHP وقاعدة بيانات MySQL.",
        "en": "The bachelor's graduation project in Computer Information Systems: an online store built with PHP and a MySQL database."
      },
      "role": { "ar": "مشروع تخرج بكالوريوس", "en": "B.Sc. graduation project" },
      "date": { "ar": "2011", "en": "2011" },
      "technologies": [
        { "ar": "PHP", "en": "PHP" },
        { "ar": "MySQL", "en": "MySQL" }
      ],
      "imageUrl": "",
      "link": ""
    },
    {
      "name": { "ar": "TawleenStore", "en": "TawleenStore" },
      "featured": false,
      "categoryKey": "entrepreneurial",
      "category": { "ar": "مشاريع ريادية", "en": "Entrepreneurial Projects" },
      "description": {
        "ar": "مشروع أونلاين قائم على تنفيذ دفاتر تعليمية وأنشطة وتلوين للأطفال.",
        "en": "An online project creating educational notebooks, activities and coloring books for children."
      },
      "role": { "ar": "", "en": "" },
      "date": { "ar": "", "en": "" },
      "technologies": [],
      "imageUrl": "",
      "link": "https://www.instagram.com/talween_store/"
    }
  ],
  "creative": {
    "intro": {
      "ar": "نماذج من أعمالي الإبداعية والتصميمية على Behance: كتب تلوين ودفاتر تعليمية للأطفال، وتصاميم مواقع وتطبيقات وبطاقات أعمال. اضغط أي عمل لتكبيره، أو تابع المزيد على Behance.",
      "en": "Samples of my creative and design work on Behance: coloring books and educational notebooks for children, website and app designs, and business cards. Tap any work to enlarge it, or see more on Behance."
    },
    "items": [
      {
        "title": { "ar": "Brave Child Notebook: Symbol of Resilience and Hope", "en": "Brave Child Notebook: Symbol of Resilience and Hope" },
        "category": { "ar": "دفتر تعليمي", "en": "Educational Notebook" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/brave-child.jpg",
        "link": "https://www.behance.net/inajla"
      },
      {
        "title": { "ar": "Eid Magic: Coloring Book for Little Hands", "en": "Eid Magic: Coloring Book for Little Hands" },
        "category": { "ar": "كتاب تلوين", "en": "Coloring Book" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/eid-magic.jpg",
        "link": "https://www.behance.net/inajla"
      },
      {
        "title": { "ar": "Galaxy Dreams: Coloring Adventures in Space", "en": "Galaxy Dreams: Coloring Adventures in Space" },
        "category": { "ar": "كتاب تلوين", "en": "Coloring Book" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/galaxy-dreams.jpg",
        "link": "https://www.behance.net/inajla"
      },
      {
        "title": { "ar": "كتاب تلوين أنشطة رمضان للأطفال - النسخة العربية", "en": "Ramadan Activity Coloring Book for Children – Arabic Edition" },
        "category": { "ar": "كتاب تلوين", "en": "Coloring Book" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/ramadan-arabic.jpg",
        "link": "https://www.behance.net/inajla"
      },
      {
        "title": { "ar": "UC Project", "en": "UC Project" },
        "category": { "ar": "مشروع تصميم", "en": "Design Project" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/uc-project.jpg",
        "link": "https://www.behance.net/inajla"
      },
      {
        "title": { "ar": "IDEX Website", "en": "IDEX Website" },
        "category": { "ar": "تصميم موقع", "en": "Website Design" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/idex-website.jpg",
        "link": "https://www.behance.net/inajla"
      },
      {
        "title": { "ar": "Android App", "en": "Android App" },
        "category": { "ar": "تصميم تطبيق", "en": "App Design" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/android-app.jpg",
        "link": "https://www.behance.net/inajla"
      },
      {
        "title": { "ar": "Business Card", "en": "Business Card" },
        "category": { "ar": "تصميم بطاقة أعمال", "en": "Business Card Design" },
        "description": { "ar": "من معرض أعمالي على Behance.", "en": "From my Behance portfolio." },
        "imageUrl": "assets/creative/business-card.jpg",
        "link": "https://www.behance.net/inajla"
      }
    ]
  },
  "contact": {
    "note": {
      "ar": "يسعدني تواصلك عبر البريد الإلكتروني أو LinkedIn أو GitHub، ويمكنك أيضًا زيارة موقعي Dros4U.",
      "en": "Reach me by email, on LinkedIn or GitHub, or visit my Dros4U site."
    }
  },
  "terminal": {
    "prompt": "najla@nomo:~$",
    "welcome": {
      "ar": "مرحبًا بك في طرفية NOMO OS — نظام نجلاء الرقمي.",
      "en": "Welcome to the NOMO OS terminal — Najla's digital system."
    },
    "hint": {
      "ar": "اكتب help لعرض الأوامر، أو جرّب: about · research · ls research · open explorer",
      "en": "Type help to list commands, or try: about · research · ls research · open explorer"
    },
    "inputLabel": { "ar": "سطر أوامر الطرفية", "en": "Terminal command line" },
    "helpTitle": { "ar": "الأوامر المتاحة (الأسهم ↑↓ للسجل، Tab للإكمال، Ctrl+L للمسح):", "en": "Available commands (↑↓ for history, Tab to complete, Ctrl+L to clear):" },
    "unknown": {
      "ar": "أمر غير معروف. اكتب help لعرض الأوامر المتاحة.",
      "en": "Unknown command. Type help to see the available commands."
    },
    "didYouMean": { "ar": "هل تقصد", "en": "Did you mean" },
    "opening": { "ar": "جارٍ فتح", "en": "Opening" },
    "bye": { "ar": "إلى اللقاء — أُغلقت الطرفية.", "en": "Goodbye — terminal closed." },
    "hire": {
      "ar": "تم منح الصلاحية. نجلاء جاهزة للبحث والتطوير وإدارة الأنظمة — اكتب contact للتواصل، أو open resume لعرض السيرة كاملة.",
      "en": "Permission granted. Najla is ready for research, development and systems work — type contact to get in touch, or open resume for the full resume."
    },
    "coffee": {
      "ar": "جارٍ تحضير القهوة… تم. الآن اكتب research وتصفّح الأبحاث على مهل.",
      "en": "Brewing coffee… done. Now type research and browse the papers at leisure."
    },
    "sudoDenied": {
      "ar": "هذا النظام لا يمنح صلاحيات الجذر بهذه السهولة. جرّب: sudo hire najla",
      "en": "This system does not hand out root that easily. Try: sudo hire najla"
    },
    "chips": ["help", "about", "research", "projects", "ls research", "open explorer", "contact", "clear"],
    "help": [
      { "cmd": "help", "ar": "عرض هذه القائمة", "en": "Show this list" },
      { "cmd": "about / whoami", "ar": "من هي نجلاء؟", "en": "Who is Najla?" },
      { "cmd": "resume / cv", "ar": "ملخص السيرة الذاتية", "en": "Resume summary" },
      { "cmd": "education", "ar": "التعليم والمؤهلات", "en": "Education & qualifications" },
      { "cmd": "experience", "ar": "الخبرات العملية", "en": "Professional experience" },
      { "cmd": "skills", "ar": "المهارات واللغات", "en": "Skills & languages" },
      { "cmd": "research", "ar": "الرسائل والمنشورات والمؤتمرات", "en": "Theses, publications & conferences" },
      { "cmd": "publications", "ar": "المنشورات المحكّمة مع روابط DOI", "en": "Refereed publications with DOI links" },
      { "cmd": "projects", "ar": "المشاريع، ومنها Dros4U", "en": "Projects, including Dros4U" },
      { "cmd": "creative / behance", "ar": "الأعمال الإبداعية على Behance", "en": "Creative works on Behance" },
      { "cmd": "contact", "ar": "كل روابط التواصل", "en": "All contact links" },
      { "cmd": "email / linkedin / github / dros4u", "ar": "رابط مباشر واحد", "en": "One direct link" },
      { "cmd": "ls", "ar": "قائمة التطبيقات والمجلدات", "en": "List apps and folders" },
      { "cmd": "ls research", "ar": "ملفات البحث", "en": "Research files" },
      { "cmd": "open <app>", "ar": "فتح تطبيق: about, resume, expertise, projects, creative, contact, settings, explorer (مستكشف الملفات), terminal — وopen files يعمل أيضًا", "en": "Open an app: about, resume, expertise, projects, creative, contact, settings, explorer (File Explorer), terminal — open files works too" },
      { "cmd": "theme system|dark|light", "ar": "المظهر: حسب النظام أو داكن أو فاتح", "en": "Appearance: System, Dark or Light" },
      { "cmd": "lang ar|en", "ar": "تبديل اللغة", "en": "Switch language" },
      { "cmd": "sound on|off", "ar": "تشغيل الصوت أو كتمه", "en": "Turn sound on or off" },
      { "cmd": "date", "ar": "التاريخ والوقت الآن", "en": "Current date and time" },
      { "cmd": "echo <text>", "ar": "طباعة نص", "en": "Print text" },
      { "cmd": "clear", "ar": "مسح الشاشة (Ctrl+L أيضًا)", "en": "Clear the screen (Ctrl+L too)" },
      { "cmd": "exit / close", "ar": "إغلاق الطرفية", "en": "Close the terminal" }
    ]
  },
  "explorer": {
    "searchPlaceholder": { "ar": "ابحث في الملفات: عنوان، مؤلف، مجلة…", "en": "Search files: title, author, journal…" },
    "allYears": { "ar": "كل السنوات", "en": "All years" },
    "allTypes": { "ar": "كل الأنواع", "en": "All types" },
    "sortYearNew": { "ar": "السنة: الأحدث أولًا", "en": "Year: newest first" },
    "sortYearOld": { "ar": "السنة: الأقدم أولًا", "en": "Year: oldest first" },
    "sortTitle": { "ar": "العنوان: أ–ي / A–Z", "en": "Title: A–Z" },
    "gridView": { "ar": "عرض شبكي", "en": "Grid view" },
    "listView": { "ar": "عرض قائمة", "en": "List view" },
    "filesWord": { "ar": "ملف", "en": "files" },
    "empty": {
      "ar": "لا ملفات مطابقة هنا. جرّب كلمة بحث أخرى أو أعد ضبط المرشحات.",
      "en": "No matching files here. Try another search word or reset the filters."
    },
    "resetFilters": { "ar": "إعادة ضبط المرشحات", "en": "Reset filters" },
    "selectHint": {
      "ar": "اختر ملفًا لمعاينة تفاصيله هنا، واضغط مرتين أو Enter لفتح رابطه.",
      "en": "Select a file to preview its details here; double-click or press Enter to open its link."
    },
    "openLink": { "ar": "فتح الرابط", "en": "Open Link" },
    "openDoi": { "ar": "فتح DOI", "en": "Open DOI" },
    "copyCitation": { "ar": "نسخ الاستشهاد", "en": "Copy Citation" },
    "citationCopied": { "ar": "نُسخ الاستشهاد.", "en": "Citation copied." },
    "downloadBibtex": { "ar": "تنزيل BibTeX", "en": "Download BibTeX" },
    "bibtexDone": { "ar": "تم تنزيل ملف BibTeX.", "en": "BibTeX file downloaded." },
    "authors": { "ar": "المؤلفون", "en": "Authors" },
    "venue": { "ar": "جهة النشر / المكان", "en": "Venue / Publisher" },
    "year": { "ar": "السنة", "en": "Year" },
    "type": { "ar": "النوع", "en": "Type" },
    "link": { "ar": "الرابط", "en": "Link" },
    "back": { "ar": "عودة إلى الملفات", "en": "Back to files" },
    "folders": {
      "theses": { "ar": "الرسائل والمشاريع الأكاديمية", "en": "Theses & Academic Projects" },
      "publications": { "ar": "المنشورات المحكّمة", "en": "Refereed Publications" },
      "conferences": { "ar": "المؤتمرات", "en": "Conferences" },
      "projects": { "ar": "المشاريع", "en": "Projects" }
    },
    "types": {
      "thesis": { "ar": "رسالة / مشروع أكاديمي", "en": "Thesis / Academic Project" },
      "publication": { "ar": "منشور في مجلة محكّمة", "en": "Refereed Journal Paper" },
      "conference": { "ar": "عرض في مؤتمر", "en": "Conference Presentation" },
      "project": { "ar": "مشروع", "en": "Project" },
      "placeholder": { "ar": "مكان مخصص", "en": "Placeholder" }
    }
  },
  "notes": [
    { "ar": "ابنِ أنظمة يثق بها الناس، واجعل المعرفة في متناول الجميع.", "en": "Build systems people can trust, and put knowledge within everyone's reach." },
    { "ar": "الأمن ليس ميزة إضافية؛ إنه أساس كل نظام تعلّم ناجح.", "en": "Security is not an extra feature; it is the foundation of every successful learning system." },
    { "ar": "كل رابط مشبوه يُفحص اليوم، يحمي باحثًا غدًا.", "en": "Every suspicious link checked today protects a researcher tomorrow." },
    { "ar": "المكتبة الرقمية الجيدة تصل بالباحث إلى المعلومة قبل أن يبحث عنها طويلًا.", "en": "A good digital library brings the researcher to the information before the search grows long." }
  ],
  "recycle": {
    "title": { "ar": "سلة محذوفات NOMO OS", "en": "NOMO OS Recycle Bin" },
    "text": {
      "ar": "لا شيء ثمين هنا — مجرد مسودات وأفكار قديمة أفسحت الطريق لهذا النظام. في NOMO OS لا يُحذف شيء مهم: الخبرة والبحث والمشاريع كلها محفوظة في تطبيقاتها، والسلة للابتسامة فقط.",
      "en": "Nothing valuable here — just old drafts and ideas that made room for this system. In NOMO OS nothing important is deleted: experience, research and projects all live safely in their apps, and this bin is only for a smile."
    },
    "items": [
      { "ar": "مسودة تصميم قديمة", "en": "An old design draft" },
      { "ar": "فكرة لم تكتمل بعد", "en": "An idea not yet finished" },
      { "ar": "رابط تصيّد تم حجبه", "en": "A blocked phishing link" }
    ]
  },
  "sysinfo": {
    "aboutSystem": {
      "ar": "NOMO OS نظام تشغيل شخصي صُمم ليكون ملف نجلاء عودة المهني: سطح مكتب وتطبيقات ونوافذ، بهوية بصرية أصلية لا تشبه أي نظام آخر، ومحتوى كامل بالعربية والإنجليزية.",
      "en": "NOMO OS is a personal operating system designed as Najla Odeh's professional portfolio: a desktop, apps and windows, with an original visual identity unlike any other system, and full Arabic and English content."
    },
    "fields": [
      { "label": { "ar": "النظام", "en": "System" }, "value": { "ar": "NOMO OS — نظام نجلاء الرقمي", "en": "NOMO OS — Najla's Digital System" } },
      { "label": { "ar": "صاحبة النظام", "en": "System Owner" }, "value": { "ar": "نجلاء عودة — علم الحاسوب", "en": "Najla Odeh — Computer Science" } },
      { "label": { "ar": "مجالات العمل", "en": "Fields of Work" }, "value": { "ar": "المكتبة الإلكترونية، Moodle، أمن الويب، التعلّم الآلي، تطوير الويب", "en": "E-Library, Moodle, web security, machine learning, web development" } },
      { "label": { "ar": "الاستضافة", "en": "Hosting" }, "value": { "ar": "موقع ثابت جاهز لـ GitHub Pages دون خادم خلفي", "en": "A static site ready for GitHub Pages with no backend" } }
    ]
  }
};
