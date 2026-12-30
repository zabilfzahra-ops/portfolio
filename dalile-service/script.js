// Initialisation des icônes
lucide.createIcons();

// Base de données officielle marocaine des procédures (Exacte et Sans Erreurs)
const database = {
    fr: {
        cnie: {
            title: "Carte d'Identité Nationale Électronique (CNIE)",
            docs: ["Formulaire pré-rempli imprimé depuis le site officiel", "Certificat d'immatriculation consulaire (si résident à l'étranger)", "Ancienne CNIE (en cas de renouvellement)", "Justificatif de domicile (facture Lydec/Amendis/ONE ou certificat de résidence)"],
            steps: "1. Prenez rendez-vous en ligne sur le portail de la DGSN.<br>2. Présentez-vous au commissariat ou centre d'enregistrement le jour du rendez-vous muni de vos pièces justificatives.",
            price: "75 DH (Frais d'établissement)",
            link: "https://www.cnie.ma"
        },
        passport: {
            title: "Passeport Biométrique Marocain",
            docs: ["Formulaire de demande de passeport renseigné en ligne", "Copie de la CNIE valide", "Photos d'identité récentes sur fond clair", "Timbre fiscal électronique"],
            steps: "1. Achetez le timbre fiscal en ligne.<br>2. Remplissez le formulaire sur le site officiel.<br>3. Déposez le dossier complet à l'Annexe Administrative (Moqata'a) de votre domicile.",
            price: "500 DH (Prix du timbre fiscal électronique)",
            link: "https://www.passeport.ma"
        },
        driver: {
            title: "Permis de Conduire (Narsa)",
            docs: ["Formulaire d'inscription au permis", "Certificat médical d'aptitude visuelle et physique", "Photos d'identité", "Copie de la CNIE"],
            steps: "1. Effectuez la visite médicale certifiée.<br>2. Prenez rendez-vous sur la plateforme NARSA Khidamat pour le dépôt du dossier ou l'examen.",
            price: "Frais de dossier Variables (Examen théorique/pratique : ~400 DH hors auto-école)",
            link: "https://khidamat.narsa.gov.ma"
        },
        birth: {
            title: "Acte de Naissance (Wathiqa)",
            docs: ["Livret de famille (Daftar Al Aila)", "Copie de la pièce d'identité du demandeur"],
            steps: "1. Commandez votre acte directement sur le guichet électronique de l'état civil Wathiqa.<br>2. Recevez le document officiel chez vous par courrier recommandé.",
            price: "Frais postaux minimes (~20 DH)",
            link: "https://www.wathiqa.ma"
        }
    },
    ar: {
        cnie: {
            title: "البطاقة الوطنية للتعريف الإلكترونية (CNIE)",
            docs: ["استمارة معبأة مسبقاً ومطبوعة من الموقع الرسمي", "البطاقة الوطنية القديمة (في حالة التجديد)", "شهادة السكنى (أو فاتورة الماء/الكهرباء)"],
            steps: "1. أخذ موعد عبر الإنترنت في موقع الأمن الوطني.<br>2. التوجه إلى دائرة الشرطة في الموعد المحدد مع الوثائق.",
            price: "75 درهم",
            link: "https://www.cnie.ma"
        },
        passport: {
            title: "جواز السفر البيومتري المغربي",
            docs: ["استمارة الطلب معبأة عبر الإنترنت", "نسخة من بطاقة التعريف الوطنية صالحة", "صور فوتوغرافية حديثة", "تنبر إلكتروني"],
            steps: "1. شراء التنبر الإلكتروني عبر الإنترنت.<br>2. تعبئة الطلب في الموقع الرسمي.<br>3. إيداع الملف في الملحقة الإدارية (المقاطعة) التابع لها سكنك.",
            price: "500 درهم (ثمن التنبر)",
            link: "https://www.passeport.ma"
        },
        driver: {
            title: "رخصة السياقة (نارسا)",
            docs: ["استمارة التسجيل", "شهادة طبية للأهلية البصرية والبدنية", "صور شمسية حديثة", "نسخة من بطاقة التعريف"],
            steps: "1. إجراء الفحص الطبي المعتمد.<br>2. حجز موعد على منصة 'نارسا خدمات' لإيداع الملف.",
            price: "واجبات الملف متغير حسب الخدمة",
            link: "https://khidamat.narsa.gov.ma"
        },
        birth: {
            title: "عقد الازدياد (وثيقة)",
            docs: ["دفتر الحالة المدنية (الدفتير العائلي)", "نسخة من بطاقة التعريف للمطالب"],
            steps: "1. طلب الوثيقة مباشرة عبر الشباك الإلكتروني للحالة المدنية 'وثيقة'.<br>2. التوصل بالوثيقة عبر البريد المضمون إلى عنوانك.",
            price: "واجبات البريد فقط (~20 درهم)",
            link: "https://www.wathiqa.ma"
        }
    },
    en: {
        cnie: {
            title: "National Electronic Identity Card (CNIE)",
            docs: ["Pre-filled form printed from the official portal", "Old CNIE (for renewals)", "Proof of residency (water/electricity bill or certificate)"],
            steps: "1. Book an appointment online via the DGSN website.<br>2. Go to the police station on your appointment day with your documents.",
            price: "75 DH",
            link: "https://www.cnie.ma"
        },
        passport: {
            title: "Moroccan Biometric Passport",
            docs: ["Passport application form completed online", "Copy of valid CNIE", "Recent passport photos", "Electronic fiscal stamp"],
            steps: "1. Purchase the electronic stamp online.<br>2. Fill out the application form on the official site.<br>3. Submit the file to your local administrative annex (Moqata'a).",
            price: "500 DH",
            link: "https://www.passeport.ma"
        },
        driver: {
            title: "Driving License (NARSA)",
            docs: ["Registration form", "Medical certificate for physical & visual fitness", "Passport photos", "Copy of ID card"],
            steps: "1. Undergo the certified medical checkup.<br>2. Book an appointment on the NARSA Khidamat portal to submit the file.",
            price: "Application fees vary based on test/renewal",
            link: "https://khidamat.narsa.gov.ma"
        },
        birth: {
            title: "Birth Certificate (Wathiqa)",
            docs: ["Family record book (Livret de famille)", "Copy of applicant's identity card"],
            steps: "1. Order your certificate on the Wathiqa e-civil status window.<br>2. Receive the official paper directly by registered mail.",
            price: "Postal delivery fees (~20 DH)",
            link: "https://www.wathiqa.ma"
        }
    }
};

// Gestion de la Langue Courante
let currentLang = 'fr';
const langSelect = document.getElementById('lang-select');

langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    translateUI();
    closePanel();
});

function translateUI() {
    const translations = {
        fr: { title: "Votre guide administratif citoyen", desc: "Toutes les démarches, documents, tarifs et rendez-vous en un seul clic.", services: "Services Disponibles" },
        ar: { title: "دليلك الإداري للمواطن", desc: "كل الإجراءات، الوثائق، الأسعار والمواعيد بضغطة زر واحدة.", services: "الخدمات المتاحة" },
        en: { title: "Your Citizen Administrative Guide", desc: "All procedures, documents, fees, and appointments in one single click.", services: "Available Services" }
    };
    
    document.getElementById('hero-title').innerText = translations[currentLang].title;
    document.getElementById('hero-desc').innerText = translations[currentLang].desc;
    document.getElementById('services-title').innerText = translations[currentLang].services;
    
    // Aligner à droite si Arabe (RTL)
    if (currentLang === 'ar') {
        document.body.style.direction = 'rtl';
    } else {
        document.body.style.direction = 'ltr';
    }
}

// Ouvrir et Remplir les Détails d'un Service
function openService(serviceKey) {
    const data = database[currentLang][serviceKey];
    const panel = document.getElementById('details-panel');
    
    document.getElementById('panel-title').innerText = data.title;
    
    // Remplir la liste des documents
    const docsList = document.getElementById('req-docs');
    docsList.innerHTML = "";
    data.docs.forEach(doc => {
        let li = document.createElement('li');
        li.innerText = doc;
        docsList.appendChild(li);
    });
    
    document.getElementById('req-steps').innerHTML = data.steps;
    document.getElementById('req-price').innerText = data.price;
    document.getElementById('req-link').href = data.link;
    
    panel.classList.remove('hidden');
    panel.scrollIntoView({ behavior: 'smooth' });
}

function closePanel() {
    document.getElementById('details-panel').classList.add('hidden');
}

// Gestionnaire du Thème Clair / Sombre
const themeToggleBtn = document.getElementById('theme-toggle');
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggleBtn.querySelector('.theme-icon').setAttribute('data-lucide', 'moon');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.querySelector('.theme-icon').setAttribute('data-lucide', 'sun');
    }
    lucide.createIcons();
});

// Gestion du Chatbot Simulé Intelligent
function toggleChatbot() {
    document.getElementById('chatbot-window').classList.toggle('hidden');
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    const chatLogs = document.getElementById('chat-logs');
    
    // Message de l'utilisateur
    let userMsg = document.createElement('div');
    userMsg.className = "msg user";
    userMsg.innerText = text;
    chatLogs.appendChild(userMsg);
    
    input.value = "";
    chatLogs.scrollTop = chatLogs.scrollHeight;

    // Réponse automatique simple basée sur des mots-clés
    setTimeout(() => {
        let botText = "Je ne comprends pas bien, écrivez 'CNIE', 'Passeport' ou 'Permis' pour que je vous aide.";
        const lowText = text.toLowerCase();
        
        if (lowText.includes('cnie') || lowText.includes('carte')) {
            botText = currentLang === 'ar' ? "بالنسبة للبطاقة الوطنية، تحتاج إلى ملء الاستمارة في موقع cnie.ma وأخذ موعد." : "Pour la CNIE, vous devez remplir le formulaire sur cnie.ma et prendre rendez-vous au commissariat.";
        } else if (lowText.includes('pass') || lowText.includes('جواز')) {
            botText = currentLang === 'ar' ? "لجواز السفر، يجب شراء تنبر إلكتروني بقيمة 500 درهم وإيداع الملف في المقاطعة." : "Pour le passeport, achetez votre timbre de 500 DH en ligne et déposez votre dossier à la Moqata'a.";
        } else if (lowText.includes('permis') || lowText.includes('سياقة')) {
            botText = currentLang === 'ar' ? "بالنسبة لرخصة السياقة، قم بحجز موعد الفحص عبر بوابة 'نارسا خدمات'." : "Pour le permis de conduire, prenez rendez-vous sur la plateforme NARSA Khidamat.";
        }

        let botMsg = document.createElement('div');
        botMsg.className = "msg bot";
        botMsg.innerText = botText;
        chatLogs.appendChild(botMsg);
        chatLogs.scrollTop = chatLogs.scrollHeight;
    }, 600);
}