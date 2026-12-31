const whatsappNumber = "201042575928";

const romanticRelations = ["خطيبتي", "زوجتي", "خطيبي", "زوجي"];
const workRelations = ["زميلتي في الشغل", "زميلي في الشغل"];

const steps = [
  {
    key: "الهدية رايحة لمين",
    type: "choice",
    title: () => "الهدية رايحة لمين؟",
    options: () => ["ولد", "بنت"]
  },
  {
    key: "الشخصية دي تقربلك إيه",
    type: "choice",
    title: (ans) =>
      ans["الهدية رايحة لمين"] === "بنت"
        ? "البنت دي تقربلك إيه؟"
        : "الولد ده يقربلك إيه؟",
    options: (ans) =>
      ans["الهدية رايحة لمين"] === "بنت"
        ? ["خطيبتي", "زوجتي", "أختي", "والدتي", "صاحبتي", "زميلتي في الشغل"]
        : ["خطيبي", "زوجي", "أخويا", "والدي", "صاحبي", "زميلي في الشغل"]
  },
  {
    key: "المناسبة",
    type: "choice",
    title: () => "المناسبة إيه؟",
    options: (ans) => {
      const rel = ans["الشخصية دي تقربلك إيه"];
      if (romanticRelations.includes(rel)) {
        return ["عيد ميلاد", "ذكرى خطوبة أو جواز", "مصالحة", "مفاجأة من غير مناسبة"];
      }
      if (workRelations.includes(rel)) {
        return ["عيد ميلاد", "ترقية أو شغل جديد", "شكر وتقدير"];
      }
      if (rel === "والدتي" || rel === "والدي") {
        return ["عيد ميلاد", "عيد الأم / عيد الأب", "شكر وفرحة بيهم"];
      }
      return ["عيد ميلاد", "تخرج أو نجاح", "فرح أو خطوبة", "مفاجأة من غير مناسبة"];
    }
  },
  {
    key: "الميزانية",
    type: "number",
    title: () => "ناوي تصرف في حدود كام؟"
  },
  {
    key: "رسالة الكارت",
    type: "textarea",
    optional: true,
    title: () => "تحب نكتب رسالة على الكارت؟ (اختياري)"
  }
];

let currentStep = 0;
const answers = {};

const sparkles = document.getElementById("sparkles");
const progressBar = document.getElementById("progressBar");
const stepText = document.getElementById("stepText");
const questionView = document.getElementById("questionView");
const summaryView = document.getElementById("summaryView");
const questionTitle = document.getElementById("questionTitle");
const answerArea = document.getElementById("answerArea");
const errorText = document.getElementById("errorText");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const editBtn = document.getElementById("editBtn");
const sendBtn = document.getElementById("sendBtn");
const summaryBox = document.getElementById("summaryBox");

function initSparkles() {
  if (!sparkles) return;
  const symbols = ["✦", "❄", "•", "✧"];
  for (let i = 0; i < 20; i++) {
    const el = document.createElement("span");
    el.className = "flake";
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${(i * 5.2) % 100}%`;
    el.style.fontSize = `${10 + (i % 4) * 4}px`;
    el.style.animationDuration = `${7 + (i % 6) * 2}s`;
    el.style.animationDelay = `${(i % 7) * -1.4}s`;
    sparkles.appendChild(el);
  }
}

function animateSection(section) {
  section.classList.remove("fade-in");
  void section.offsetWidth;
  section.classList.add("fade-in");
}

function updateWhatsappLink() {
  const lines = steps
    .filter((s) => !s.optional || answers[s.key])
    .map((s) => `- ${s.key}: ${answers[s.key] || ""}`);
  const message = `أهلاً، عايز ترشيح هدية:\n${lines.join("\n")}`;
  const params = new URLSearchParams({
    phone: whatsappNumber,
    text: message
  });
  sendBtn.href = `https://whatsapp.com{params.toString()}`;
}

function submitPrice(step, input) {
  const val = input.value.trim();
  const num = Number(val);
  if (!val || !Number.isFinite(num) || num <= 0) {
    errorText.classList.remove("hidden");
    input.focus();
    return;
  }
  errorText.classList.add("hidden");
  answers[step.key] = `${num} جنيه`;
  currentStep++;
  renderStep();
}

function submitCardMessage(step, textarea) {
  const val = textarea.value.trim();
  if (val) {
    answers[step.key] = val;
  } else {
    delete answers[step.key];
  }
  currentStep++;
  renderStep();
}

function renderSummary() {
  summaryBox.innerHTML = "";
  steps
    .filter((s) => !s.optional || answers[s.key])
    .forEach((s) => {
      const row = document.createElement("div");
      row.className = "summary-row";

      const label = document.createElement("span");
      label.className = "summary-label";
      label.textContent = s.key;

      const value = document.createElement("span");
      value.className = "summary-value";
      value.textContent = answers[s.key] || "";

      row.appendChild(label);
      row.appendChild(value);
      summaryBox.appendChild(row);
    });
}

function renderStep() {
  const total = steps.length;
  errorText.classList.add("hidden");

  if (currentStep < total) {
    questionView.classList.remove("hidden");
    summaryView.classList.add("hidden");
    animateSection(questionView);

    const step = steps[currentStep];
    progressBar.style.width = `${(currentStep / total) * 100}%`;
    stepText.textContent = `سؤال ${currentStep + 1} من ${total}`;
    questionTitle.textContent = step.title(answers);
    answerArea.innerHTML = "";
    nextBtn.textContent = "التالي";

    if (step.type === "choice") {
      nextBtn.classList.add("hidden");
      const wrap = document.createElement("div");
      wrap.className = "options";

      step.options(answers).forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        if (answers[step.key] === opt) btn.classList.add("selected");
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          if (answers[step.key] !== opt) {
            for (let i = currentStep + 1; i < steps.length; i++) {
              delete answers[steps[i].key];
            }
          }
          answers[step.key] = opt;
          currentStep++;
          renderStep();
        });
        wrap.appendChild(btn);
      });

      answerArea.appendChild(wrap);
    } else if (step.type === "number") {
      nextBtn.classList.remove("hidden");
      const wrap = document.createElement("div");
      wrap.className = "input-wrap";

      const input = document.createElement("input");
      input.type = "number";
      input.min = "1";
      input.step = "any";
      input.inputMode = "numeric";
      input.placeholder = "مثلاً: 850";
      input.className = "price-input";
      input.value = (answers[step.key] || "").replace(" جنيه", "");

      const unit = document.createElement("span");
      unit.className = "currency";
      unit.textContent = "جنيه";

      wrap.appendChild(input);
      wrap.appendChild(unit);
      answerArea.appendChild(wrap);

      nextBtn.onclick = () => submitPrice(step, input);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") submitPrice(step, input);
      });
      setTimeout(() => input.focus(), 50);
    } else if (step.type === "textarea") {
      nextBtn.classList.remove("hidden");
      const wrap = document.createElement("div");
      wrap.className = "input-wrap";

      const textarea = document.createElement("textarea");
      textarea.className = "note-input";
      textarea.maxLength = 250;
      textarea.placeholder = "مثلاً: كل سنة وإنت طيب ودايماً منور حياتي";
      textarea.value = answers[step.key] || "";

      const hint = document.createElement("div");
      hint.className = "helper-hint";
      hint.textContent = "تقدر تسيب الخانة فاضية وتضغط تخطي (بحد أقصى 250 حرف)";

      const updateBtnLabel = () => {
        nextBtn.textContent = textarea.value.trim() ? "عرض الملخص" : "تخطي";
      };
      textarea.addEventListener("input", updateBtnLabel);
      updateBtnLabel();

      wrap.appendChild(textarea);
      answerArea.appendChild(wrap);
      answerArea.appendChild(hint);

      nextBtn.onclick = () => submitCardMessage(step, textarea);
      setTimeout(() => textarea.focus(), 50);
    }

    backBtn.classList.toggle("hidden", currentStep === 0);
  } else {
    questionView.classList.add("hidden");
    summaryView.classList.remove("hidden");
    animateSection(summaryView);
    progressBar.style.width = "100%";
    stepText.textContent = "الخطوة الأخيرة";

    renderSummary();
    updateWhatsappLink();
  }
}

backBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    renderStep();
  }
});

editBtn.addEventListener("click", () => {
  currentStep = steps.length - 1;
  renderStep();
});

initSparkles();
renderStep();
