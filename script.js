const ATHAR_CONFIG = {
  whatsappPhone: "201043651364",
  whatsappBase: "https://wa.me",
  marqueeText: {
    ar: "أثر | ATHAR — نصنع تفاصيل تترك أثرًا • التوصيل للعنوان فقط والاتفاق على السعر والموعد عبر واتساب • صمّم بوكسك بنفسك خطوة بخطوة",
    en: "ATHAR — Crafting details that leave a trace • Delivery to address only; price & timing confirmed via WhatsApp • Design your gift step by step"
  },
  instagramUrl: "",
  categories: [
    {
      id: "classic-gift",
      order: 1,
      type: "standard",
      name: { ar: "هدايا وبوكسات مخصصة", en: "Custom Gift Boxes" },
      shortDesc: {
        ar: "بوكس متصمم لذوق شخص بتحبه أو مايستري بوكس لحد تاني.",
        en: "A tailored box for someone special, including mystery gifts for others."
      },
      image: "https://placehold.co"
    },
    {
      id: "self-mystery",
      order: 2,
      type: "mystery-self",
      name: { ar: "مايستري بوكس لنفسك", en: "Mystery Box for Yourself" },
      shortDesc: {
        ar: "اختار اهتماماتك وسيب علينا مفاجأة معمولة على مقاسك.",
        en: "Pick your interests and let us craft a surprise made just for you."
      },
      image: "https://placehold.co"
    },
    {
      id: "flowers-notes",
      order: 3,
      type: "standard",
      name: { ar: "ورد ولمسات دافية", en: "Florals & Warm Touches" },
      shortDesc: {
        ar: "تنسيقات باستيل ناعمة تكمل قيمة الهدية وتفرح القلب.",
        en: "Soft pastel floral touches that complete any thoughtful gift."
      },
      image: "https://placehold.co"
    }
  ],
  interests: [
    {
      id: "makeup",
      label: { ar: "الميكاب", en: "Makeup" },
      prompts: [
        {
          id: "products",
          label: { ar: "أنواع المنتجات المفضلة", en: "Preferred product types" },
          options: [
            { ar: "ليب جلوس وروج", en: "Lip gloss & lipstick" },
            { ar: "بلاشر وهايلايتر", en: "Blush & highlighter" },
            { ar: "ماسكارا وآيلاينر", en: "Mascara & eyeliner" },
            { ar: "أخرى", en: "Other" }
          ]
        },
        {
          id: "shades",
          label: { ar: "درجات الألوان المفضلة", en: "Preferred color shades" },
          options: [
            { ar: "نود وبيج هادي", en: "Soft nudes" },
            { ar: "بينك وروز باستيل", en: "Pastel pink & rose" },
            { ar: "درجات دافية وبرونز", en: "Warm bronze tones" },
            { ar: "أخرى", en: "Other" }
          ]
        }
      ]
    },
    {
      id: "skincare",
      label: { ar: "العناية بالبشرة", en: "Skincare" },
      prompts: [
        {
          id: "skinType",
          label: { ar: "نوع البشرة وتفضيلاتك", en: "Skin type & preference" },
          options: [
            { ar: "جافة", en: "Dry" },
            { ar: "دهنية", en: "Oily" },
            { ar: "مختلطة", en: "Combination" },
            { ar: "حساسة", en: "Sensitive" },
            { ar: "مش عارف", en: "Not sure" },
            { ar: "أخرى", en: "Other" }
          ]
        }
      ]
    },
    {
      id: "gaming",
      label: { ar: "الألعاب", en: "Gaming" },
      prompts: [
        {
          id: "games",
          label: { ar: "الألعاب المفضلة", en: "Favorite games" },
          options: [
            { ar: "PUBG", en: "PUBG" },
            { ar: "Free Fire", en: "Free Fire" },
            { ar: "Minecraft", en: "Minecraft" },
            { ar: "أخرى", en: "Other" }
          ]
        }
      ]
    },
    {
      id: "anime",
      label: { ar: "الكرتون والأنمي", en: "Cartoons & Anime" },
      prompts: [
        {
          id: "character",
          label: { ar: "الشخصيات أو الأعمال المفضلة", en: "Favorite characters or shows" },
          freeText: true
        }
      ]
    },
    {
      id: "football",
      label: { ar: "كرة القدم", en: "Football" },
      prompts: [
        {
          id: "teamPlayer",
          label: { ar: "اللاعب أو الفريق المفضل", en: "Favorite player or club" },
          freeText: true
        }
      ]
    },
    { id: "reading", label: { ar: "القراءة والكتابة", en: "Reading & Writing" } },
    { id: "perfumes", label: { ar: "الإكسسوارات والعطور", en: "Accessories & Perfumes" } },
    { id: "tech", label: { ar: "التكنولوجيا", en: "Technology" } },
    { id: "cooking", label: { ar: "الطبخ", en: "Cooking" } },
    { id: "pets", label: { ar: "الحيوانات الأليفة", en: "Pets" } },
    { id: "photography", label: { ar: "التصوير", en: "Photography" } },
    { id: "travel", label: { ar: "السفر", en: "Travel" } },
    { id: "crafts", label: { ar: "الحرف اليدوية", en: "Handmade Crafts" } },
    { id: "music", label: { ar: "الموسيقى والهوايات الأخرى", en: "Music & Other Hobbies" } }
  ],
  testimonials: [
    {
      quote: {
        ar: "كل تفصيلة في البوكس كانت معمولة بذوق هادي ومرتب، والرسالة وصلت بنفس الإحساس اللي كنت عايزاه.",
        en: "Every detail inside the box felt calm, neat, and genuinely personal."
      },
      meta: { ar: "عميلة بموافقة النشر — القاهرة", en: "Verified client (approved) — Cairo" }
    },
    {
      quote: {
        ar: "المايستري بوكس طلع مطابق لاهتماماتي بالظبط، وفكرة إني أرتب الطلب وأبعته على واتساب كانت مريحة جدًا.",
        en: "The mystery box matched my exact interests, and sending the brief via WhatsApp was effortless."
      },
      meta: { ar: "عميل بموافقة النشر — الإسكندرية", en: "Verified client (approved) — Alexandria" }
    }
  ],
  stories: [
    {
      id: "s1",
      title: { ar: "بوكس هادي لبداية جديدة", en: "A Calm Box for a New Chapter" },
      summary: {
        ar: "تنسيق بألوان باستيل وشمعة ودفتر ملاحظات بعد موافقة صاحبة القصة على النشر.",
        en: "Pastel tones, a soft candle, and a keepsake notebook shared with client permission."
      },
      image: "https://placehold.co"
    },
    {
      id: "s2",
      title: { ar: "مفاجأة مايستري لمحب القراءة الهادئة", en: "Mystery Surprise for a Reader" },
      summary: {
        ar: "اختيارات مستوحاة من اهتمامات القراءة والكتابة وتغليف بسيط يترك أثرًا.",
        en: "Curated around reading and journaling with understated pastel wrapping."
      },
      image: "https://placehold.co"
    }
  ]
};
const I18N = {
  ar: {
    navHome: "الرئيسية",
    navAbout: "من نحن",
    navReviews: "آراء العملاء",
    navContact: "تواصل معنا",
    heroTitle: "لكل هدية أثر، وعشان كده بنساعدك تصنع أثرك.",
    heroSub: "التصميم والطلب بيتمان خطوة بخطوة، وبعدها بتبعت تفاصيلك جاهزة لفريق أثر على واتساب.",
    heroCta: "ابدأ تصميم هديتك",
    categoriesTitle: "أقسام الهدايا",
    categoriesSub: "تقدر تختار قسم واحد أو أكتر في نفس الطلب.",
    next: "التالي",
    back: "رجوع",
    start: "ابدأ",
    skip: "تخطي",
    storyTitle: "حكايتنا مع أثر",
    storyText: "بدأنا أثر عشان نرجّع للهدية معناها الشخصي؛ بدل اختيار جاهز ومكرر، بنسمع ذوقك وتفاصيل الشخص ونجهز بوكس يعبر عنك.",
    whyTitle: "ليه تختار أثر؟",
    why: Array.of(
      { t: "تفاصيل على مقاسك", d: "كل سؤال بيساعدنا نفهم الذوق والاهتمامات قبل التجهيز." },
      { t: "تواصل مباشر ومرن", d: "السعر النهائي وموعد الاستلام والتغليف بيتحددوا معاك على واتساب." },
      { t: "خصوصية كاملة", d: "مفيش حسابات ولا تخزين لبياناتك أو طلباتك على الموقع." }
    ),
    reviewsTitle: "آراء العملاء",
    nextReview: "الرأي التالي",
    rateTitle: "قيّم تجربتك مع أثر",
    rateQuality: "جودة الهدية",
    rateService: "التعامل مع فريق أثر",
    rateNotePlaceholder: "اكتب رأيك أو اقتراحك...",
    rateSend: "إرسال التقييم عبر واتساب",
    storiesTitle: "حكايات أثر",
    storiesSub: "اضغط على أي صورة لقراءة تفاصيل القصة (تُنشر بموافقة أصحابها فقط).",
    floatingStart: "ابدأ طلبك",
    floatingWa: "واتساب",
    footer: "صُنع بكل حب بواسطة ATHAR",
    sectionDone: "ممتاز! خلصنا تفاصيل القسم ده",
    reviewTitle: "مراجعة الطلب قبل الإرسال",
    editCats: "تعديل الأقسام",
    editQty: "تعديل الكمية",
    readyMsg: "طلبك جاهز للمراجعة النهائية",
    confirmWa: "تأكيد وإرسال عبر واتساب",
    missingAlert: "في أسئلة إلزامية لسه ناقصة، اضغط عشان تكملها مباشرة:",
    goMissing: "الانتقال للسؤال الناقص",
    aboutTitle: "اتعرف علينا | About ATHAR",
    aboutCta: "خلينا نصنع أثرك",
    contactTitle: "تواصل معنا"
  },
  en: {
    navHome: "Home",
    navAbout: "About ATHAR",
    navReviews: "Reviews",
    navContact: "Contact",
    heroTitle: "Every gift leaves a trace, so we help you craft yours.",
    heroSub: "Design and build your request step by step, then send it ready to ATHAR on WhatsApp.",
    heroCta: "Start Designing Your Gift",
    categoriesTitle: "Gift Categories",
    categoriesSub: "You can select one or more categories in a single order.",
    next: "Next",
    back: "Back",
    start: "Start",
    skip: "Skip",
    storyTitle: "Our Story with ATHAR",
    storyText: "We started ATHAR to bring personal meaning back to gifting—listening to taste and details instead of repeating generic boxes.",
    whyTitle: "Why Choose ATHAR?",
    why: Array.of(
      { t: "Tailored details", d: "Every question helps us shape the box around real preferences." },
      { t: "Direct WhatsApp flow", d: "Final price, delivery timing, and wrapping are agreed directly on WhatsApp." },
      { t: "Privacy first", d: "No accounts, no database, and no customer data saved on the site." }
    ),
    reviewsTitle: "Client Reviews",
    nextReview: "Next Review",
    rateTitle: "Rate Your Experience",
    rateQuality: "Gift quality",
    rateService: "Communication with ATHAR",
    rateNotePlaceholder: "Write your feedback or suggestion...",
    rateSend: "Send Rating via WhatsApp",
    storiesTitle: "ATHAR Stories",
    storiesSub: "Tap any photo to read the gift story (published only with client consent).",
    floatingStart: "Start Order",
    floatingWa: "WhatsApp",
    footer: "Made with love by ATHAR",
    sectionDone: "Great! We finished this section's details",
    reviewTitle: "Review Your Order",
    editCats: "Edit Categories",
    editQty: "Edit Quantity",
    readyMsg: "Your order is ready for final review",
    confirmWa: "Confirm & Send via WhatsApp",
    missingAlert: "Some required questions are missing. Jump straight to them:",
    goMissing: "Go to missing question",
    aboutTitle: "Get to Know Us | About ATHAR",
    aboutCta: "Let's Craft Your Trace",
    contactTitle: "Contact Us"
  }
};

const state = {
  lang: "ar",
  dark: false,
  page: "home",
  reviewIdx: 0,
  selectedCategoryIds: Array.of(),
  activeCategoryQueue: Array.of(),
  activeCategoryId: null,
  showCategoryIntro: false,
  questionIdx: 0,
  showSectionDone: false,
  answersByCategory: {},
  orderDetails: {
    quantity: 1,
    budgetChoice: "",
    budgetCustom: "",
    cardMode: "named",
    giftMessage: "",
    notes: "",
    customerName: ""
  },
  orderStepIdx: 0,
  rating: { quality: 5, service: 5, comment: "" }
};

let audioCtx = null;
function playClickSound() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = 540;
    gain.gain.value = 0.03;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.045);
  } catch (_) {}
}

document.addEventListener("click", (e) => {
  if (e.target.closest("button, a")) playClickSound();
});

function t(obj) {
  if (typeof obj === "string") return obj;
  return obj?.[state.lang] || obj?.ar || "";
}

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sortedCategories() {
  return Array.from(ATHAR_CONFIG.categories).sort((a, b) => a.order - b.order);
}

function getCategoryById(id) {
  return ATHAR_CONFIG.categories.find((c) => c.id === id);
}

function formatSavedAnswer(saved, q) {
  const val = saved[q.id];
  if (Array.isArray(val)) return val.join(state.lang === "ar" ? "، " : ", ");
  if (val === "أخرى" || val === "Other") {
    const custom = (saved[`${q.id}_other`] || "").trim();
    return custom ? `${val} (${custom})` : val;
  }
  return val || "";
}
function buildQuestionsForCategory(catId) {
  const cat = getCategoryById(catId);
  if (!cat) return Array.of();
  const saved = state.answersByCategory[catId] || {};

  if (cat.type === "mystery-self") {
    const qs = Array.of(
      {
        id: "gender",
        required: true,
        type: "choice",
        label: { ar: "المايستري بوكس لبنت ولا ولد؟", en: "Is the mystery box for a girl or a boy?" },
        options: Array.of(
          { ar: "بنت", en: "Girl" },
          { ar: "ولد", en: "Boy" }
        )
      },
      {
        id: "age",
        required: true,
        type: "text",
        label: { ar: "العمر كام؟", en: "Age?" },
        placeholder: { ar: "مثلاً: 21 سنة", en: "e.g., 21" }
      },
      {
        id: "budget",
        required: true,
        type: "choice-or-other",
        label: { ar: "الميزانية بالجنيه المصري", en: "Budget in EGP" },
        options: Array.of(
          { ar: "أقل من 500 جنيه", en: "Under 500 EGP" },
          { ar: "500 - 1000 جنيه", en: "500 - 1000 EGP" },
          { ar: "1000 - 2000 جنيه", en: "1000 - 2000 EGP" },
          { ar: "أخرى", en: "Other" }
        )
      },
      {
        id: "interests",
        required: true,
        type: "multi",
        label: {
          ar: "اختار الاهتمامات (تقدر تختار أكتر من اهتمام)",
          en: "Select interests (multiple allowed)"
        },
        options: ATHAR_CONFIG.interests.map((item) => item.label)
      }
    );

    const chosenLabels = Array.isArray(saved.interests) ? saved.interests : Array.of();
    if (chosenLabels.length > 0) {
      qs.push({
        id: "primaryInterest",
        required: true,
        type: "choice",
        label: {
          ar: "حدد الاهتمام الأساسي (وباقي الاختيارات هتكون ثانوية)",
          en: "Choose the primary interest (rest are secondary)"
        },
        options: chosenLabels.map((lbl) => ({ ar: lbl, en: lbl }))
      });

      ATHAR_CONFIG.interests.forEach((interest) => {
        const match =
          chosenLabels.includes(interest.label.ar) ||
          chosenLabels.includes(interest.label.en);
        if (!match) return;

        if (interest.prompts && interest.prompts.length > 0) {
          interest.prompts.forEach((p) => {
            qs.push({
              id: `int_${interest.id}_${p.id}`,
              required: false,
              type: p.freeText ? "text" : "choice-or-other",
              label: {
                ar: `${interest.label.ar} — ${p.label.ar}`,
                en: `${interest.label.en} — ${p.label.en}`
              },
              options: p.options || Array.of(),
              placeholder: { ar: "اكتب التفاصيل المفضلة...", en: "Write preferred details..." }
            });
          });
        } else {
          qs.push({
            id: `int_${interest.id}_detail`,
            required: false,
            type: "text",
            label: {
              ar: `تفاصيل تحبها في ${interest.label.ar}`,
              en: `Details you enjoy in ${interest.label.en}`
            },
            placeholder: { ar: "اكتب تفضيلاتك أو اختيار خاص...", en: "Share your preferences..." }
          });
        }
      });
    }
    return qs;
  }

  return Array.of(
    {
      id: "recipientStyle",
      required: true,
      type: "choice-or-other",
      label: { ar: "الهدية دي لمين؟", en: "Who is this gift for?" },
      options: Array.of(
        { ar: "شريك الحياة / خطوبة / زواج", en: "Partner / Fiancé / Spouse" },
        { ar: "الأم أو الأب", en: "Mother or Father" },
        { ar: "أخ / أخت / صديق", en: "Sibling or Friend" },
        { ar: "مايستري بوكس لشخص آخر", en: "Mystery box for someone else" },
        { ar: "أخرى", en: "Other" }
      )
    },
    {
      id: "recipientInterests",
      required: true,
      type: "text",
      label: {
        ar: "إيه أكتر اهتمامات أو ألوان بيحبها الشخص؟",
        en: "What interests or colors do they love?"
      },
      placeholder: {
        ar: "مثلاً: قراءة، عطور هادية، ألوان باستيل...",
        en: "e.g., reading, soft scents, pastel shades..."
      }
    },
    {
      id: "sectionNote",
      required: false,
      type: "text",
      label: { ar: "أي تفصيلة إضافية تخص القسم ده؟", en: "Any extra detail for this category?" },
      placeholder: { ar: "اختياري", en: "Optional" }
    }
  );
}

function getOrderQuestions() {
  return Array.of(
    { id: "quantity", required: true, label: { ar: "إجمالي الكمية للطلب كله", en: "Total quantity for the entire order" } },
    { id: "budget", required: true, label: { ar: "الميزانية بالجنيه المصري (فئة أو مبلغ محدد)", en: "Budget in EGP (tier or custom amount)" } },
    { id: "cardMode", required: true, label: { ar: "شكل بطاقة الإهداء للمستلم", en: "Gift card sender visibility" } },
    { id: "extras", required: false, label: { ar: "رسالة الإهداء والملاحظات واسمك (كلها اختيارية)", en: "Gift note, extra notes & your name (optional)" } }
  );
}

function computeCompletion() {
  let total = 0;
  let done = 0;
  let firstMissing = null;

  state.selectedCategoryIds.forEach((catId) => {
    const qs = buildQuestionsForCategory(catId);
    const saved = state.answersByCategory[catId] || {};
    qs.forEach((q, idx) => {
      if (!q.required) return;
      total++;
      const val = saved[q.id];
      const ok = Array.isArray(val) ? val.length > 0 : Boolean(String(val || "").trim());
      if (ok) done++;
      else if (!firstMissing) firstMissing = { scope: "category", catId, idx, label: t(q.label) };
    });
  });

  const d = state.orderDetails;
  const orderChecks = Array.of(
    { idx: 0, ok: Number(d.quantity) >= 1, label: state.lang === "ar" ? "الكمية" : "Quantity" },
    {
      idx: 1,
      ok: Boolean(
        (d.budgetChoice && d.budgetChoice !== "أخرى" && d.budgetChoice !== "Other") ||
        d.budgetCustom.trim()
      ),
      label: state.lang === "ar" ? "الميزانية" : "Budget"
    },
    { idx: 2, ok: Boolean(d.cardMode), label: state.lang === "ar" ? "بطاقة الإهداء" : "Gift card mode" }
  );

  orderChecks.forEach((c) => {
    total++;
    if (c.ok) done++;
    else if (!firstMissing) firstMissing = { scope: "order", idx: c.idx, label: c.label };
  });

  return { percent: total === 0 ? 0 : Math.round((done / total) * 100), firstMissing };
}
function syncChrome() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("dark", state.dark);
  document.getElementById("marqueeTrack").textContent = t(ATHAR_CONFIG.marqueeText);
  document.getElementById("langToggleBtn").textContent = state.lang === "ar" ? "EN" : "عربي";
  document.getElementById("themeToggleBtn").textContent = state.dark ? "☀️" : "🌙";
  document.getElementById("floatingStartBtn").textContent = dict.floatingStart;
  document.getElementById("floatingWaBtn").textContent = dict.floatingWa;
  document.getElementById("floatingWaBtn").href = ATHAR_CONFIG.whatsappBase;
  document.getElementById("siteFooter").textContent = dict.footer;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

function triggerPastelConfetti() {
  const layer = document.getElementById("confettiLayer");
  layer.innerHTML = "";
  const colors = Array.of("#e8b7c0", "#b9d2c5", "#cec4e3", "#e7d2b5");
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${(i * 3.7) % 100}%`;
    piece.style.background = colors.at(i % colors.length);
    piece.style.animationDelay = `${(i % 6) * 0.06}s`;
    layer.appendChild(piece);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 1600);
}

function buildWhatsappOrderMessage() {
  const orderCode = String(Math.floor(10000 + Math.random() * 90000));
  const d = state.orderDetails;
  const isAr = state.lang === "ar";
  const budgetText = d.budgetCustom.trim() || d.budgetChoice;
  const catNames = state.selectedCategoryIds
    .map((id) => t(getCategoryById(id)?.name))
    .join(isAr ? "، " : ", ");

  const details = state.selectedCategoryIds
    .map((id) => {
      const cat = getCategoryById(id);
      const saved = state.answersByCategory[id] || {};
      const lines = buildQuestionsForCategory(id)
        .map((q) => {
          const text = formatSavedAnswer(saved, q);
          return text ? `  - ${t(q.label)}: ${text}` : "";
        })
        .filter(Boolean);
      return `• ${t(cat.name)}\n${lines.join("\n")}`;
    })
    .join("\n\n");

  const cardText = d.cardMode === "anonymous"
    ? (isAr ? "هدية مجهولة (إخفاء اسم المرسل عن المستلم)" : "Anonymous gift (hide sender name)")
    : (isAr ? "هدية باسم المرسل (إظهار اسم المرسل للمستلم)" : "Show sender name to recipient");

  return Array.of(
    isAr ? "مرحبًا فريق أثر، حابب أطلب هدية جديدة" : "Hello ATHAR team, I would like to order a new gift",
    `${isAr ? "رقم الطلب" : "Order #"}: ${orderCode}`,
    `${isAr ? "الأقسام المختارة" : "Selected Categories"}: ${catNames}`,
    "",
    isAr ? "تفاصيل كل قسم:" : "Category Details:",
    details,
    "",
    `${isAr ? "الكمية" : "Quantity"}: ${d.quantity}`,
    `${isAr ? "الميزانية" : "Budget (EGP)"}: ${budgetText}`,
    `${isAr ? "بطاقة الإهداء للمستلم" : "Card Sender Display"}: ${cardText}`,
    d.giftMessage.trim() ? `${isAr ? "الرسالة الإهدائية" : "Gift Message"}: ${d.giftMessage.trim()}` : null,
    d.notes.trim() ? `${isAr ? "الملاحظات الإضافية" : "Additional Notes"}: ${d.notes.trim()}` : null,
    d.customerName.trim() ? `${isAr ? "اسم العميل" : "Customer Name"}: ${d.customerName.trim()}` : null,
    "",
    isAr ? "شكرًا ليكم، متحمس أشوف أثري معاكم" : "Thank you, excited to see my trace with you"
  ).filter((line) => line !== null).join("\n");
}

function renderCategoryPickerHTML(withNextButton) {
  const dict = I18N[state.lang];
  const cards = sortedCategories().map((cat) => {
    const selected = state.selectedCategoryIds.includes(cat.id);
    return `<button type="button" class="cat-card ${selected ? "selected" : ""}" data-toggle-cat="${cat.id}">
      <div class="cat-circle-wrap">
        <img class="cat-circle" src="${cat.image}" alt="${escapeHtml(t(cat.name))}" />
        <span class="cat-check">✓</span>
      </div>
      <div class="cat-title">${escapeHtml(t(cat.name))}</div>
      <div class="cat-desc">${escapeHtml(t(cat.shortDesc))}</div>
    </button>`;
  }).join("");

  return `<div class="cat-grid">${cards}</div>
    <div id="catError"></div>
    ${withNextButton ? `<div class="center-actions"><button type="button" id="proceedCatsBtn" class="btn btn-primary">${dict.next}</button></div>` : ""}`;
}
function bindCommonEvents() {
  const heroStart = document.getElementById("heroStartBtn");
  if (heroStart) heroStart.onclick = () => document.getElementById("catsSection")?.scrollIntoView({ behavior: "smooth" });
  document.querySelectorAll("[data-toggle-cat]").forEach((card) => {
    card.onclick = () => {
      const id = card.getAttribute("data-toggle-cat");
      const idx = state.selectedCategoryIds.indexOf(id);
      if (idx >= 0) {
        state.selectedCategoryIds.splice(idx, 1);
        delete state.answersByCategory[id];
      } else {
        state.selectedCategoryIds.push(id);
      }
      render();
    };
  });
  const proceedBtn = document.getElementById("proceedCatsBtn");
  if (proceedBtn) {
    proceedBtn.onclick = () => {
      if (state.selectedCategoryIds.length === 0) {
        const err = document.getElementById("catError");
        if (err) err.innerHTML = `<div class="alert-box">${state.lang === "ar" ? "اختار قسم واحد على الأقل عشان تبدأ." : "Select at least one category."}</div>`;
        return;
      }
      const unstarted = state.selectedCategoryIds.filter((id) => !state.answersByCategory[id] || Object.keys(state.answersByCategory[id]).length === 0);
      const queue = unstarted.length > 0 ? Array.from(unstarted) : Array.from(state.selectedCategoryIds);
      state.activeCategoryId = queue.shift();
      state.activeCategoryQueue = queue;
      state.showCategoryIntro = true;
      state.showSectionDone = false;
      state.questionIdx = 0;
      state.page = "category-flow";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }
  const nextRev = document.getElementById("nextReviewBtn");
  if (nextRev) nextRev.onclick = () => { state.reviewIdx = (state.reviewIdx + 1) % ATHAR_CONFIG.testimonials.length; render(); };
  document.querySelectorAll("[data-open-story]").forEach((btn) => {
    btn.onclick = () => {
      const s = ATHAR_CONFIG.stories.find((item) => item.id === btn.getAttribute("data-open-story"));
      if (!s) return;
      document.getElementById("storyModalImg").src = s.image;
      document.getElementById("storyModalImg").alt = t(s.title);
      document.getElementById("storyModalTitle").textContent = t(s.title);
      document.getElementById("storyModalBody").textContent = t(s.summary);
      document.getElementById("storyModal").classList.remove("hidden");
    };
  });
}

function render() {
  syncChrome();
  const app = document.getElementById("app");
  const dict = I18N[state.lang];
  const isAr = state.lang === "ar";
  if (state.page === "home") {
    const rev = ATHAR_CONFIG.testimonials.at(state.reviewIdx % ATHAR_CONFIG.testimonials.length);
    app.innerHTML = `<div class="view-anim">
      <section class="hero"><h1>${dict.heroTitle}</h1><p>${dict.heroSub}</p><button type="button" id="heroStartBtn" class="btn btn-primary">${dict.heroCta}</button></section>
      <section id="catsSection" class="section-block"><div class="section-head"><h2>${dict.categoriesTitle}</h2><p>${dict.categoriesSub}</p></div>${renderCategoryPickerHTML(true)}</section>
      <section class="section-block panel"><div class="section-head"><h2>${dict.storyTitle}</h2><p>${dict.storyText}</p></div></section>
      <section class="section-block"><div class="section-head"><h2>${dict.whyTitle}</h2></div><div class="why-grid">${dict.why.map((w) => `<div class="why-card"><h3>${w.t}</h3><p>${w.d}</p></div>`).join("")}</div></section>
      <section class="section-block"><div class="section-head"><h2>${dict.reviewsTitle}</h2></div><div class="review-slider"><p class="review-quote">"${escapeHtml(t(rev.quote))}"</p><div class="review-meta">${escapeHtml(t(rev.meta))}</div><button type="button" id="nextReviewBtn" class="btn btn-soft">${dict.nextReview}</button></div></section>
      <section class="section-block"><div class="section-head"><h2>${dict.storiesTitle}</h2><p>${dict.storiesSub}</p></div><div class="stories-grid">${ATHAR_CONFIG.stories.map((s) => `<button type="button" class="story-card" data-open-story="${s.id}"><img class="ratio-4-5" src="${s.image}" alt="${escapeHtml(t(s.title))}" /><div class="story-body"><h3>${escapeHtml(t(s.title))}</h3></div></button>`).join("")}</div></section>
    </div>`;
    bindCommonEvents();
    return;
  }
  if (state.page === "about") {
    app.innerHTML = `<section class="panel view-anim"><h1>${dict.aboutTitle}</h1><div class="why-grid" style="margin-top: 14px;"><div class="why-card"><h3>${isAr ? "قصة أثر" : "Our Story"}</h3><p>${isAr ? "نص مؤقت يحكي كيف تتحول التفاصيل الصغيرة لذكرى تدوم." : "Placeholder text on how small details last."}</p></div><div class="why-card"><h3>${isAr ? "بداية المشروع" : "How It Started"}</h3><p>${isAr ? "بدأنا بفكرة بسيطة: كل شخص يستاهل هدية تشبهه فعلًا." : "Everyone deserves a gift that reflects them."}</p></div><div class="why-card"><h3>${isAr ? "الرؤية والرسالة" : "Vision & Mission"}</h3><p>${isAr ? "تجهيز هدايا شخصية راقية بهوية هادئة واهتمام صادق بالتفاصيل." : "Refined personal gifts with calm pastel identity."}</p></div></div><div class="center-actions"><button type="button" id="aboutStartBtn" class="btn btn-primary">${dict.aboutCta}</button></div></section>`;
    document.getElementById("aboutStartBtn").onclick = () => { state.page = "select-categories"; render(); };
    return;
  }
  if (state.page === "contact") {
    app.innerHTML = `<section class="panel view-anim" style="text-align: center;"><h1>${dict.contactTitle}</h1><p style="color: var(--muted); margin: 10px 0 20px;">${isAr ? "تواصل مع فريق أثر مباشرة عبر واتساب، وقريبًا عبر إنستجرام." : "Reach ATHAR on WhatsApp, and soon on Instagram."}</p><div class="center-actions"><a class="btn btn-primary" href="${ATHAR_CONFIG.whatsappBase}" target="_blank" rel="noopener noreferrer">WhatsApp: 01043651364</a><span class="btn btn-soft">Instagram (${isAr ? "قريبًا" : "Coming soon"})</span></div></section>`;
    return;
  }
  if (state.page === "reviews") {
    const rev = ATHAR_CONFIG.testimonials.at(state.reviewIdx % ATHAR_CONFIG.testimonials.length);
    const stars = Array.from({ length: 5 }, (_, i) => i + 1);
    app.innerHTML = `<div class="view-anim"><section class="review-slider" style="margin-bottom: 24px;"><h2>${dict.reviewsTitle}</h2><p class="review-quote">"${escapeHtml(t(rev.quote))}"</p><div class="review-meta">${escapeHtml(t(rev.meta))}</div><button type="button" id="nextReviewBtn" class="btn btn-soft">${dict.nextReview}</button></section><section class="panel"><h2>${dict.rateTitle}</h2><label><strong>${dict.rateQuality}</strong></label><div class="stars-row" data-rate-group="quality">${stars.map((n) => `<button type="button" class="star-btn ${state.rating.quality >= n ? "lit" : ""}" data-star="${n}">★</button>`).join("")}</div><label><strong>${dict.rateService}</strong></label><div class="stars-row" data-rate-group="service">${stars.map((n) => `<button type="button" class="star-btn ${state.rating.service >= n ? "lit" : ""}" data-star="${n}">★</button>`).join("")}</div><textarea id="rateComment" class="field-textarea" rows="3" placeholder="${dict.rateNotePlaceholder}">${escapeHtml(state.rating.comment)}</textarea><div class="center-actions"><button type="button" id="sendRatingBtn" class="btn btn-primary">${dict.rateSend}</button></div></section></div>`;
    bindCommonEvents();
    app.querySelectorAll("[data-rate-group] [data-star]").forEach((btn) => { btn.onclick = () => { state.rating[btn.closest("[data-rate-group]").getAttribute("data-rate-group")] = Number(btn.getAttribute("data-star")); render(); }; });
    document.getElementById("rateComment").oninput = (e) => { state.rating.comment = e.target.value; };
    document.getElementById("sendRatingBtn").onclick = () => {
      const msg = isAr ? `تقييم تجربة أثر\n- جودة الهدية: ${state.rating.quality}/5\n- التعامل مع فريق أثر: ${state.rating.service}/5\n- الرأي أو الاقتراح: ${state.rating.comment || "-"}` : `ATHAR Feedback\n- Gift quality: ${state.rating.quality}/5\n- Team communication: ${state.rating.service}/5\n- Comment: ${state.rating.comment || "-"}`;
      window.open(`${ATHAR_CONFIG.whatsappBase}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    };
    return;
  }
  if (state.page === "select-categories") {
    app.innerHTML = `<section class="panel view-anim"><div class="section-head"><h2>${dict.categoriesTitle}</h2><p>${dict.categoriesSub}</p></div>${renderCategoryPickerHTML(true)}</section>`;
    bindCommonEvents();
    return;
  }
  if (state.page === "category-flow") {
    const cat = getCategoryById(state.activeCategoryId);
    if (!cat) { state.page = "order-flow"; render(); return; }
    if (state.showCategoryIntro) {
      app.innerHTML = `<section class="panel view-anim" style="text-align: center; max-width: 560px; margin: 0 auto;"><img class="ratio-4-5" style="max-width: 280px; border-radius: 22px; margin: 0 auto 16px;" src="${cat.image}" alt="${escapeHtml(t(cat.name))}" /><h2>${escapeHtml(t(cat.name))}</h2><p style="color: var(--muted); margin: 8px 0 20px;">${escapeHtml(t(cat.shortDesc))}</p><div class="center-actions"><button type="button" id="catIntroBack" class="btn btn-soft">${dict.back}</button><button type="button" id="catIntroStart" class="btn btn-primary">${dict.start}</button></div></section>`;
      document.getElementById("catIntroBack").onclick = () => { state.page = "select-categories"; render(); };
      document.getElementById("catIntroStart").onclick = () => { state.showCategoryIntro = false; state.questionIdx = 0; render(); };
      return;
    }
    if (state.showSectionDone) {
      app.innerHTML = `<section class="panel view-anim" style="text-align: center; max-width: 560px; margin: 0 auto;"><div class="success-box">${dict.sectionDone}</div><button type="button" id="afterSectionBtn" class="btn btn-primary">${dict.next}</button></section>`;
      document.getElementById("afterSectionBtn").onclick = () => {
        state.showSectionDone = false;
        const nextId = state.activeCategoryQueue.shift();
                if (nextId) {
          state.activeCategoryId = nextId;
          state.showCategoryIntro = true;
          state.questionIdx = 0;
        } else {
          state.page = "order-flow";
          state.orderStepIdx = 0;
        }
        render();
      };
      return;
    }

    const qs = buildQuestionsForCategory(cat.id);
    const q = qs.at(state.questionIdx);
    const pct = Math.round(((state.questionIdx + 1) / qs.length) * 100);
    if (!state.answersByCategory[cat.id]) state.answersByCategory[cat.id] = {};
    const saved = state.answersByCategory[cat.id];
    const currentVal = saved[q.id];
    const isOther =
      q.type === "choice-or-other" && (currentVal === "أخرى" || currentVal === "Other");
    let inputHTML = "";

    if (q.type === "text") {
      inputHTML = `<input id="qTextInput" class="field-input" type="text" value="${escapeHtml(currentVal || "")}" placeholder="${escapeHtml(t(q.placeholder || ""))}" />`;
    } else if (q.type === "multi") {
      const list = Array.isArray(currentVal) ? currentVal : Array.of();
      inputHTML = `<div class="choices-grid">${q.options
        .map((opt) => {
          const lbl = t(opt);
          return `<button type="button" class="choice-btn ${list.includes(lbl) ? "active" : ""}" data-multi="${escapeHtml(lbl)}">${escapeHtml(lbl)}</button>`;
        })
        .join("")}</div>`;
    } else {
      inputHTML = `<div class="choices-grid">${q.options
        .map((opt) => {
          const lbl = t(opt);
          return `<button type="button" class="choice-btn ${currentVal === lbl ? "active" : ""}" data-choice="${escapeHtml(lbl)}">${escapeHtml(lbl)}</button>`;
        })
        .join("")}</div>${
        isOther
          ? `<input id="qOtherInput" class="field-input" type="text" value="${escapeHtml(saved[`${q.id}_other`] || "")}" placeholder="${isAr ? "اكتب اختيارك الخاص..." : "Write your custom answer..."}" />`
          : ""
      }`;
    }

    app.innerHTML = `<section class="panel view-anim" style="max-width: 640px; margin: 0 auto;">
      <div class="progress-track"><div class="progress-fill" style="width: ${pct}%;"></div></div>
      <p style="font-size: 13px; color: var(--muted); margin-bottom: 12px;">${pct}%</p>
      <h2 style="margin-bottom: 10px;">${escapeHtml(t(q.label))}</h2>
      ${inputHTML}
      <div id="qAlert"></div>
      <div class="center-actions">
        <button type="button" id="qBackBtn" class="btn btn-soft">${dict.back}</button>
        <button type="button" id="qNextBtn" class="btn btn-primary">${dict.next}</button>
      </div>
    </section>`;

    app.querySelectorAll("[data-choice]").forEach((b) => {
      b.onclick = () => {
        saved[q.id] = b.getAttribute("data-choice");
        render();
      };
    });
    app.querySelectorAll("[data-multi]").forEach((b) => {
      b.onclick = () => {
        const lbl = b.getAttribute("data-multi");
        const arr = Array.isArray(saved[q.id]) ? Array.from(saved[q.id]) : Array.of();
        const i = arr.indexOf(lbl);
        if (i >= 0) arr.splice(i, 1);
        else arr.push(lbl);
        saved[q.id] = arr;
        render();
      };
    });
    const txt = document.getElementById("qTextInput");
    if (txt) {
      txt.oninput = (e) => {
        saved[q.id] = e.target.value;
      };
    }
    const oth = document.getElementById("qOtherInput");
    if (oth) {
      oth.oninput = (e) => {
        saved[`${q.id}_other`] = e.target.value;
      };
    }
    document.getElementById("qBackBtn").onclick = () => {
      if (state.questionIdx > 0) state.questionIdx--;
      else state.showCategoryIntro = true;
      render();
    };
    document.getElementById("qNextBtn").onclick = () => {
      const val = saved[q.id];
      const empty = Array.isArray(val) ? val.length === 0 : !String(val || "").trim();
      if (q.required && empty) {
        document.getElementById("qAlert").innerHTML = `<div class="alert-box">${isAr ? "السؤال ده إلزامي، اختار أو اكتب إجابة عشان تكمل." : "This question is required."}</div>`;
        return;
      }
      if (state.questionIdx < buildQuestionsForCategory(cat.id).length - 1) state.questionIdx++;
      else state.showSectionDone = true;
      render();
    };
    return;
  }
}
  if (state.page === "order-flow") {
    const oqs = getOrderQuestions();
    const oq = oqs.at(state.orderStepIdx);
    const pct = Math.round(((state.orderStepIdx + 1) / oqs.length) * 100);
    const d = state.orderDetails;
    let bodyHTML = "";

    if (oq.id === "quantity") {
      bodyHTML = `<input id="orderQtyInput" class="field-input" type="number" min="1" value="${d.quantity}" />`;
    } else if (oq.id === "budget") {
      const tiers = isAr
        ? Array.of("أقل من 500 جنيه", "500 - 1000 جنيه", "1000 - 2000 جنيه", "أخرى")
        : Array.of("Under 500 EGP", "500 - 1000 EGP", "1000 - 2000 EGP", "Other");
      bodyHTML = `<div class="choices-grid">${tiers
        .map(
          (tier) =>
            `<button type="button" class="choice-btn ${d.budgetChoice === tier ? "active" : ""}" data-budget="${escapeHtml(tier)}">${escapeHtml(tier)}</button>`
        )
        .join("")}</div>
        <input id="orderBudgetCustom" class="field-input" type="text" value="${escapeHtml(d.budgetCustom)}" placeholder="${isAr ? "أو اكتب مبلغ محدد بالجنيه المصري" : "Or enter a custom EGP amount"}" />`;
    } else if (oq.id === "cardMode") {
      bodyHTML = `<div class="choices-grid">
        <button type="button" class="choice-btn ${d.cardMode === "anonymous" ? "active" : ""}" data-card="anonymous">${isAr ? "هدية مجهولة (المستلم لا يعرف اسم المرسل)" : "Anonymous gift"}</button>
        <button type="button" class="choice-btn ${d.cardMode === "named" ? "active" : ""}" data-card="named">${isAr ? "هدية باسم المرسل (يظهر الاسم للمستلم)" : "Show sender name"}</button>
      </div>`;
    } else {
      bodyHTML = `<textarea id="orderGiftMsg" class="field-textarea" rows="3" placeholder="${isAr ? "رسالة إهداء (اختياري)" : "Gift message (optional)"}">${escapeHtml(d.giftMessage)}</textarea>
        <textarea id="orderNotes" class="field-textarea" rows="2" placeholder="${isAr ? "ملاحظات إضافية (اختياري)" : "Additional notes (optional)"}">${escapeHtml(d.notes)}</textarea>
        <input id="orderCustName" class="field-input" type="text" value="${escapeHtml(d.customerName)}" placeholder="${isAr ? "اسمك (اختياري — بدون رقم هاتف)" : "Your name (optional)"}" />`;
    }

    app.innerHTML = `<section class="panel view-anim" style="max-width: 640px; margin: 0 auto;">
      <div class="progress-track"><div class="progress-fill" style="width: ${pct}%;"></div></div>
      <p style="font-size: 13px; color: var(--muted); margin-bottom: 12px;">${pct}%</p>
      <h2 style="margin-bottom: 10px;">${escapeHtml(t(oq.label))}</h2>
      ${bodyHTML}
      <div id="orderAlert"></div>
      <div class="center-actions">
        <button type="button" id="oBackBtn" class="btn btn-soft">${dict.back}</button>
        <button type="button" id="oNextBtn" class="btn btn-primary">${dict.next}</button>
      </div>
    </section>`;

    app.querySelectorAll("[data-budget]").forEach((b) => {
      b.onclick = () => {
        d.budgetChoice = b.getAttribute("data-budget");
        render();
      };
    });
    app.querySelectorAll("[data-card]").forEach((b) => {
      b.onclick = () => {
        d.cardMode = b.getAttribute("data-card");
        render();
      };
    });
    const qtyEl = document.getElementById("orderQtyInput");
    if (qtyEl) qtyEl.oninput = (e) => { d.quantity = Number(e.target.value) || 0; };
    const bcEl = document.getElementById("orderBudgetCustom");
    if (bcEl) bcEl.oninput = (e) => { d.budgetCustom = e.target.value; };
    const gmEl = document.getElementById("orderGiftMsg");
    if (gmEl) gmEl.oninput = (e) => { d.giftMessage = e.target.value; };
    const ntEl = document.getElementById("orderNotes");
    if (ntEl) ntEl.oninput = (e) => { d.notes = e.target.value; };
    const cnEl = document.getElementById("orderCustName");
    if (cnEl) cnEl.oninput = (e) => { d.customerName = e.target.value; };

    document.getElementById("oBackBtn").onclick = () => {
      if (state.orderStepIdx > 0) state.orderStepIdx--;
      else state.page = "select-categories";
      render();
    };
    document.getElementById("oNextBtn").onclick = () => {
      if (oq.id === "quantity" && Number(d.quantity) < 1) {
        document.getElementById("orderAlert").innerHTML = `<div class="alert-box">${isAr ? "اكتب كمية صحيحة (1 أو أكتر)." : "Enter quantity >= 1."}</div>`;
        return;
      }
      if (
        oq.id === "budget" &&
        (!d.budgetChoice || d.budgetChoice === "أخرى" || d.budgetChoice === "Other") &&
        !d.budgetCustom.trim()
      ) {
        document.getElementById("orderAlert").innerHTML = `<div class="alert-box">${isAr ? "اختار فئة ميزانية أو اكتب مبلغ." : "Choose or enter a budget."}</div>`;
        return;
      }
      if (state.questionIdx < buildQuestionsForCategory(cat.id).length - 1) state.questionIdx++;
      else state.showSectionDone = true;
      render();
    };
    return;
  }

  if (state.page === "order-flow") {

  if (state.page === "review") {
    const { percent, firstMissing } = computeCompletion();
    const d = state.orderDetails;
    const statusBox = percent === 100 && !firstMissing
      ? `<div class="success-box">${dict.readyMsg}</div>`
      : `<div class="alert-box">${dict.missingAlert} ${firstMissing ? escapeHtml(firstMissing.label) : ""}<div style="margin-top: 8px;"><button type="button" id="jumpMissingBtn" class="btn btn-soft">${dict.goMissing}</button></div></div>`;

    const categoriesSummary = state.selectedCategoryIds
      .map((id) => {
        const cat = getCategoryById(id);
        const saved = state.answersByCategory[id] || {};
        const summary = buildQuestionsForCategory(id)
          .map((q) => {
            const text = formatSavedAnswer(saved, q);
            return text ? `<div><strong>${escapeHtml(t(q.label))}:</strong> ${escapeHtml(text)}</div>` : "";
          })
          .filter(Boolean)
          .join("");
        return `<div class="review-item"><div class="review-item-head"><button type="button" class="nav-link" style="padding: 0; font-size: 16px;" data-edit-cat="${id}">${escapeHtml(t(cat.name))}</button><span class="badge-ok">✓</span></div><div style="font-size: 13.5px; color: var(--muted);">${summary || "-"}</div></div>`;
      })
      .join("");

    app.innerHTML = `<section class="panel view-anim" style="max-width: 720px; margin: 0 auto;">
      <h2 style="margin-bottom: 10px;">${dict.reviewTitle}</h2>
      <div class="progress-track"><div class="progress-fill" style="width: ${percent}%;"></div></div>
      <p style="font-size: 13.5px; font-weight: 700; margin-bottom: 12px;">${percent}%</p>
      ${statusBox}
      ${categoriesSummary}
      <div class="review-item">
        <div><strong>${isAr ? "الكمية" : "Quantity"}:</strong> ${d.quantity}</div>
        <div><strong>${isAr ? "الميزانية" : "Budget"}:</strong> ${escapeHtml(d.budgetCustom.trim() || d.budgetChoice)}</div>
        <div><strong>${isAr ? "بطاقة الإهداء" : "Card Mode"}:</strong> ${d.cardMode === "anonymous" ? (isAr ? "هدية مجهولة" : "Anonymous") : (isAr ? "باسم المرسل" : "Named")}</div>
        ${d.giftMessage.trim() ? `<div><strong>${isAr ? "رسالة الإهداء" : "Gift Message"}:</strong> ${escapeHtml(d.giftMessage.trim())}</div>` : ""}
        ${d.notes.trim() ? `<div><strong>${isAr ? "ملاحظات" : "Notes"}:</strong> ${escapeHtml(d.notes.trim())}</div>` : ""}
        ${d.customerName.trim() ? `<div><strong>${isAr ? "الاسم" : "Name"}:</strong> ${escapeHtml(d.customerName.trim())}</div>` : ""}
      </div>
      <div class="center-actions">
        <button type="button" id="editCatsBtn" class="btn btn-soft">${dict.editCats}</button>
        <button type="button" id="editQtyBtn" class="btn btn-soft">${dict.editQty}</button>
        <button type="button" id="confirmWaBtn" class="btn btn-primary">${dict.confirmWa}</button>
      </div>
    </section>`;

    const jumpBtn = document.getElementById("jumpMissingBtn");
    if (jumpBtn && firstMissing) {
      jumpBtn.onclick = () => {
        if (firstMissing.scope === "category") {
          state.activeCategoryId = firstMissing.catId;
          state.activeCategoryQueue = Array.of();
          state.showCategoryIntro = false;
          state.questionIdx = firstMissing.idx;
          state.page = "category-flow";
        } else {
          state.orderStepIdx = firstMissing.idx;
          state.page = "order-flow";
        }
        render();
      };
    }

    app.querySelectorAll("[data-edit-cat]").forEach((btn) => {
      btn.onclick = () => {
        state.activeCategoryId = btn.getAttribute("data-edit-cat");
        state.activeCategoryQueue = Array.of();
        state.showCategoryIntro = false;
        state.questionIdx = 0;
        state.page = "category-flow";
        render();
      };
    });

    document.getElementById("editCatsBtn").onclick = () => {
      state.page = "select-categories";
      render();
    };
    document.getElementById("editQtyBtn").onclick = () => {
      state.orderStepIdx = 0;
      state.page = "order-flow";
      render();
    };
    document.getElementById("confirmWaBtn").onclick = () => {
      if (firstMissing) return;
      triggerPastelConfetti();
      const url = `${ATHAR_CONFIG.whatsappBase}?text=${encodeURIComponent(buildWhatsappOrderMessage())}`;
      setTimeout(() => {
        window.open(url, "_blank", "noopener,noreferrer");
        state.page = "home";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 320);
    };
  }

document.querySelectorAll("[data-nav]").forEach((el) => {
  el.onclick = () => {
    state.page = el.getAttribute("data-nav");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
});
document.getElementById("langToggleBtn").onclick = () => {
  state.lang = state.lang === "ar" ? "en" : "ar";
  render();
};
document.getElementById("themeToggleBtn").onclick = () => {
  state.dark = !state.dark;
  syncChrome();
};
document.getElementById("floatingStartBtn").onclick = () => {
  state.page = "select-categories";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
};
document.getElementById("closeStoryModalBtn").onclick = () => {
  document.getElementById("storyModal").classList.add("hidden");
};
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("hidden", window.scrollY < 260);
});
scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
window.addEventListener("load", () => {
  document.getElementById("loader").classList.add("done");
  try {
    if (!sessionStorage.getItem("athar_welcome_seen")) {
      sessionStorage.setItem("athar_welcome_seen", "1");
      document.getElementById("welcomeOverlay").classList.remove("hidden");
    }
  } catch (_) {}
});
document.getElementById("welcomeStartBtn").onclick = () => {
  document.getElementById("welcomeOverlay").classList.add("hidden");
  state.page = "select-categories";
  render();
};
document.getElementById("welcomeSkipBtn").onclick = () => {
  document.getElementById("welcomeOverlay").classList.add("hidden");
};
render();
