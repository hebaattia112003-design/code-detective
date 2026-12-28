// ═══ 1. بيانات القضايا الست مع التغذية الراجعة الدرامية ومسارات الفيديوهات ═══
const cases = [
  {
    title: "اختفاء نتيجة الحساب",
    icon: "🛒",
    difficulty: "سهل",
    story: "في متجر إلكتروني، يحسب البرنامج إجمالي المشتريات، لكن النتيجة لا تصل إلى الفاتورة. اكتشف المحقق أن الدالة لا تعيد ناتج الحساب.",
    task: "اكتب دالة باسم calculate_total تستقبل سعر المنتج وعدد القطع، وتحسب الإجمالي، ثم تستخدم return لإرجاع الناتج. استدعِ الدالة وخزّن النتيجة في متغير واطبعها.",
    skills: [
      "إنشاء الدوال باستخدام def",
      "استخدام parameters",
      "إجراء العمليات الحسابية",
      "إرجاع النتيجة باستخدام return",
      "استدعاء الدالة وتخزين الناتج"
    ],
    hint: "تذكّر أن الدالة يجب أن تعيد الناتج باستخدام return، وبعد استدعائها يمكنك تخزين القيمة في متغير وطباعتها.",
    starter: "",
    tests: [
      { args: [50, 3], expected: 150 },
      { args: [20, 4], expected: 80 },
      { args: [12, 1], expected: 12 }
    ],
    mode: "return",
    successTitle: "تم إنقاذ نظام الفواتير!",
    successIcon: "✅",
    successMessage: "أحسنت أيها المحقق! استعدت نتيجة الحساب، وعادت الفواتير للوصول إلى العملاء بدقة تامة.",
    successVideo: "videos/case1_win.mp4",
    failTitle: "الفاتورة ما زالت فارغة!",
    failIcon: "⚠️",
    failMessage: "النتيجة لم تصل بعد إلى الفاتورة، والعملاء ما زالوا ينتظرون إتمام مشترياتهم. راجع الكود وحاول مجدداً!",
    failVideo: "videos/case1_lose.mp4"
  },
  {
    title: "متوسط درجات الطلاب",
    icon: "📚",
    difficulty: "سهل",
    story: "تحتاج المدرسة إلى حساب متوسط درجات كل طالب. المطلوب إنشاء دالة تحسب متوسط ثلاث درجات.",
    task: "أنشئ دالة تستقبل ثلاث درجات، وتحسب مجموعها ثم تقسمه على 3، وتطبع المتوسط باستخدام print.",
    skills: [
      "إنشاء الدوال",
      "استقبال أكثر من parameter",
      "استخدام المتغيرات",
      "تنفيذ العمليات الحسابية",
      "طباعة الناتج باستخدام print"
    ],
    hint: "اجمع الدرجات الثلاث، ثم اقسم المجموع على 3.",
    starter: "",
    tests: [
      { args: [80, 90, 100], expected: 90 },
      { args: [60, 70, 80], expected: 70 },
      { args: [50, 50, 50], expected: 50 }
    ],
    mode: "print",
    successTitle: "نتائج الطلاب دقيقة!",
    successIcon: "✅",
    successMessage: "أحسنت أيها المحقق! تم حساب متوسط الدرجات بنجاح وصدرت الشهادات لجميع الطلاب دون أي خطأ.",
    successVideo: "videos/case2_win.mp4",
    failTitle: "خطأ في حساب المتوسط!",
    failIcon: "⚠️",
    failMessage: "لا تزال المدرسة غير قادرة على إصدار متوسط الدرجات الصحيح للطلاب. راجع المعادلة وحاول مرة أخرى.",
    failVideo: "videos/case2_lose.mp4"
  },
  {
    title: "قرار النجاح الغامض",
    icon: "🎓",
    difficulty: "متوسط",
    story: "تريد المدرسة تحديد حالة الطالب. الطالب ناجح إذا حصل على 50 درجة أو أكثر، وغير ناجح إذا كانت درجته أقل من 50.",
    task: "أنشئ دالة تستقبل درجة الطالب، وتستخدم المقارنة لتحديد هل الدرجة 50 أو أكثر، ثم تطبع نتيجة المقارنة True أو False.",
    skills: [
      "استخدام parameters",
      "إجراء المقارنات",
      "القيم المنطقية True و False",
      "اختبار حالات مختلفة"
    ],
    hint: "استخدم المقارنة >= للمقارنة بين الدرجة والعدد 50.",
    starter: "",
    tests: [
      { args: [75], expected: true },
      { args: [50], expected: true },
      { args: [49], expected: false }
    ],
    mode: "print",
    successTitle: "تم تحديد حالة الطلاب بنجاح!",
    successIcon: "✅",
    successMessage: "عمل رائع أيها المحقق! النظام الآن يفرز الناجحين بدقة، وعاد الاطمئنان إلى الطلاب وأولياء الأمور.",
    successVideo: "videos/case3_win.mp4",
    failTitle: "قرار النجاح غير دقيق!",
    failIcon: "⚠️",
    failMessage: "لا يزال هناك التباس في تحديد حالة الطلاب الناجحين. راجع شرط المقارنة وجرّب مرة أخرى.",
    failVideo: "videos/case3_lose.mp4"
  },
  {
    title: "اختراق نظام المكتبة",
    icon: "🏛️",
    difficulty: "متوسط",
    story: "تم اختراق نظام المكتبة الكبرى وتوقفت خدمة توزيع الكتب والموارد بالتساوي على الطلاب والباحثين. ساعد في إعادة تشغيل النظام بحساب نصيب كل طالب من تكلفة الحجز بالتساوي.",
    task: "أنشئ دالة تستقبل التكلفة الإجمالية وعدد الطلاب، وتحسب نصيب الفرد باستخدام القسمة، ثم تطبع الناتج.",
    skills: [
      "تمرير البيانات إلى الدالة",
      "استخدام parameters",
      "اختيار العملية الحسابية المناسبة",
      "طباعة الناتج باستخدام print"
    ],
    hint: "نصيب الفرد يساوي التكلفة الإجمالية مقسومة على عدد الطلاب.",
    starter: "",
    tests: [
      { args: [1200, 30], expected: 40 },
      { args: [900, 15], expected: 60 },
      { args: [500, 10], expected: 50 }
    ],
    mode: "print",
    successTitle: "تم القبض على مخترق المكتبة!",
    successIcon: "🎉",
    successMessage: "أنت كمحقق ناجح اكتشفت فين الغلط، وبالتالي تم القبض على مخترق المنصة! رجعت الكتب للناس تقرأ من جديد، لأن القراءة هي حياتنا وعاد النور للمعرفة والبحث.",
    successVideo: "videos/case4_win.mp4",
    failTitle: "المخترق ما زال طليقاً!",
    failIcon: "🚨",
    failMessage: "المخترق لسه مسيطر على النظام! الناس مش عارفة تقرأ، ومش عارفة تنمي مهاراتها ولا تتعلم، الباحثين مش عارفين يجيبوا معلومات، والطلبة مش عارفين يذاكروا. راجع الكود وأنقذ المكتبة!",
    failVideo: "videos/case4_lose.mp4"
  },
  {
    title: "أزمة خزنة البنك",
    icon: "🏦",
    difficulty: "متوسط",
    story: "تعطل نظام خزنة البنك وأصبح يضيف نسبة الخصم إلى الرصيد بدلاً من طرحها! هذا الخطأ المنطقي يهدد مدخرات الناس وحساباتهم. اكتشف الخطأ وصححه فوراً.",
    task: "افحص الكود المبدئي. يحسب البرنامج قيمة الخصم بصورة صحيحة، لكنه يضيفها إلى السعر بدلًا من طرحها. صحح الخطأ حتى يطبع السعر النهائي الصحيح.",
    skills: [
      "قراءة كود Python",
      "اكتشاف الخطأ المنطقي",
      "استخدام المتغيرات",
      "تنفيذ العمليات الحسابية",
      "اختبار الحل بقيم مختلفة"
    ],
    hint: "احسب قيمة الخصم أولًا، ثم اطرحها من السعر الأصلي بدلًا من جمعها.",
    starter:
`def discounted_price(price, discount_percent):
    discount = price * discount_percent / 100
    final_price = price + discount
    print(final_price)

discounted_price(200, 10)`,
    tests: [
      { args: [200, 10], expected: 180 },
      { args: [100, 25], expected: 75 },
      { args: [80, 0], expected: 80 }
    ],
    mode: "print",
    successTitle: "تم تأمين أموال الناس بنجاح!",
    successIcon: "🛡️",
    successMessage: "أنت كمحقق ناجح اكتشفت فين الغلطة، وبالتحقيق بتاعك قدرت ترجع فلوس الناس في الحسابات وما حصلش أي لخبطة، وأمنت مدخراتهم بالكامل!",
    successVideo: "videos/case5_win.mp4",
    failTitle: "كارثة في حسابات العملاء!",
    failIcon: "😭",
    failMessage: "العملاء في حالة انهيار وبيصرخوا: «فلوسي ضاعت! مستقبلي وشقا عمري كله راح!». الخطأ المنطقي لسه موجود في النظام، صحح الكود بسرعة وأنقذ الموقف!",
    failVideo: "videos/case5_lose.mp4"
  },
  {
    title: "المواجهة الكبرى في المدينة",
    icon: "⚡",
    difficulty: "تحدٍ نهائي",
    story: "القضية الأخيرة! يحاول المخترق تعطيل كل خدمات المدينة الرئيسية من كهرباء ومياه وغاز. اكتب دالة ذكية تحسب إجمالي الاستهلاك وتطبق خصم 10% إذا وصل إلى 500 أو أكثر لتستقر الشبكة وتعود الحياة للمدينة.",
    task: "أنشئ دالة تستقبل سعر الوحدة وعدد الوحدات. احسب الإجمالي، وإذا كان 500 أو أكثر فاطبع الإجمالي بعد خصم 10%. أما إذا كان أقل من 500 فاطبع الإجمالي كما هو.",
    skills: [
      "دمج أكثر من parameter",
      "تنظيم خطوات الحل",
      "إجراء العمليات الحسابية",
      "استخدام المقارنات",
      "توظيف المهارات في موقف جديد"
    ],
    hint: "احسب الإجمالي أولًا، ثم قارن الناتج بالعدد 500. إذا تحقق الشرط احسب الخصم واطرحه.",
    starter: "",
    tests: [
      { args: [100, 5], expected: 450 },
      { args: [100, 3], expected: 300 },
      { args: [50, 10], expected: 450 }
    ],
    mode: "print",
    successTitle: "المدينة عادت للحياة!",
    successIcon: "🌆",
    successMessage: "بطل المدينة! النور رجع والناس كلها مبسوطة، والعيال بتلعب في الشوارع، والكل بيشكرك على إنقاذك للمدينة من الانهيار!",
    successVideo: "videos/case6_win.mp4",
    failTitle: "ظلام شامل في المدينة!",
    failIcon: "🌑",
    failMessage: "النور قطع، والغاز والميه وكل خدمات المدينة انهارت بالكامل! لا تستسلم أيها المحقق، راجع الدالة وأعد الحياة إلى المدينة!",
    failVideo: "videos/case6_lose.mp4"
  }
];

// ═══ 2. متغيرات حالة اللعبة ═══
let currentCase = 0;
let completed = new Set();
let score = 0;
let studentName = "زائر";
let classCode = "";
let hintUsedInCurrentCase = false;
let errorHistoryInCurrentCase = [];
let fontScale = 1;
let pyodideInstance = null;
let pythonLoading = null;

const $ = (id) => document.getElementById(id);

// ═══ 3. حفظ واسترجاع التقدم في المتصفح (localStorage) ═══
function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem("cd_state") || "{}");
    if (saved.studentName) studentName = saved.studentName;
    if (saved.classCode) classCode = saved.classCode;
    if (Array.isArray(saved.completed)) completed = new Set(saved.completed);
    if (typeof saved.score === "number") score = saved.score;
    if (typeof saved.fontScale === "number") {
      fontScale = saved.fontScale;
      document.documentElement.style.setProperty("--font-scale", fontScale);
    }
    if (saved.theme === "light") {
      document.body.classList.add("light-mode");
      $("themeBtn").textContent = "🌙";
    }
    $("studentNameInput").value = studentName === "زائر" ? "" : studentName;
    $("classCodeInput").value = classCode;
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem("cd_state", JSON.stringify({
      studentName,
      classCode,
      completed: Array.from(completed),
      score,
      fontScale,
      theme: document.body.classList.contains("light-mode") ? "light" : "dark"
    }));
  } catch (e) {}
}

// ═══ 4. التحكم في حجم الخط (A+ / A-) ═══
function changeFontSize(delta) {
  playClickSound();
  fontScale = Math.min(1.4, Math.max(0.85, +(fontScale + delta * 0.1).toFixed(2)));
  document.documentElement.style.setProperty("--font-scale", fontScale);
  saveState();
}

// ═══ 5. التبديل بين الوضع الليلي والنهاري ═══
function toggleTheme() {
  playClickSound();
  const isLight = document.body.classList.toggle("light-mode");
  $("themeBtn").textContent = isLight ? "🌙" : "☀️";
  saveState();
}

// ═══ 6. لوحة المعلم وحفظ التقارير التشخيصية ═══
function saveDiagnosticReport(caseIndex, passed) {
  try {
    const reports = JSON.parse(localStorage.getItem("cd_reports") || "[]");
    const item = cases[caseIndex];
    const recommendation = errorHistoryInCurrentCase.length === 0
      ? "أداء ممتاز دون أخطاء، مستعد للتحدي التالي."
      : `يُنصح بمراجعة: ${Array.from(new Set(errorHistoryInCurrentCase)).join("، ")}.`;

    reports.unshift({
      student: studentName,
      classCode: classCode || "عام",
      caseTitle: item.title,
      passed,
      hintUsed: hintUsedInCurrentCase,
      errorsCount: errorHistoryInCurrentCase.length,
      recommendation,
      time: new Date().toLocaleString("ar-EG")
    });
    localStorage.setItem("cd_reports", JSON.stringify(reports.slice(0, 100)));
  } catch (e) {}
}

function openTeacherDashboard() {
  playClickSound();
  renderTeacherReports();
  showScreen("teacherScreen");
}

function closeTeacherDashboard() {
  playClickSound();
  showScreen("casesScreen");
  renderCases();
}

function renderTeacherReports() {
  const container = $("teacherReportsContainer");
  const filter = ($("filterClassInput").value || "").trim().toLowerCase();
  const reports = JSON.parse(localStorage.getItem("cd_reports") || "[]");
  const filtered = filter
    ? reports.filter(r => r.classCode.toLowerCase().includes(filter))
    : reports;

  if (filtered.length === 0) {
    container.innerHTML = `<p class="intro">لا توجد تقارير مسجلة حالياً.</p>`;
    return;
  }

  container.innerHTML = filtered.map(r => `
    <div class="report-card">
      <div><strong>الطالب:</strong> ${r.student} | <strong>المجموعة:</strong> ${r.classCode} | <strong>الوقت:</strong> ${r.time}</div>
      <div><strong>القضية:</strong> ${r.caseTitle} — ${r.passed ? "✅ تم الحل" : "❌ محاولة غير مكتملة"}</div>
      <div><strong>استخدام التلميح:</strong> ${r.hintUsed ? "نعم" : "لا"} | <strong>عدد الأخطاء:</strong> ${r.errorsCount}</div>
      <div><strong>التوصية التشخيصية:</strong> ${r.recommendation}</div>
    </div>
  `).join("");
}

function clearAllReports() {
  playClickSound();
  localStorage.removeItem("cd_reports");
  renderTeacherReports();
}

// ═══ 7. نظام المؤثرات الصوتية ═══
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", delay = 0, volume = 0.1) {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
  gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

function playClickSound() { playTone(600, 0.06, "sine", 0, 0.07); }
function playHintSound() { playTone(440, 0.1, "sine", 0, 0.08); playTone(660, 0.16, "sine", 0.07, 0.08); }
function playRunSound() { playTone(350, 0.08, "triangle", 0, 0.07); playTone(480, 0.08, "triangle", 0.06, 0.07); }
function playSuccessSound() {
  playTone(523.25, 0.18, "triangle", 0, 0.12);
  playTone(659.25, 0.18, "triangle", 0.12, 0.12);
  playTone(783.99, 0.35, "triangle", 0.24, 0.12);
}
function playErrorSound() {
  playTone(220, 0.18, "sawtooth", 0, 0.05);
  playTone(170, 0.28, "sawtooth", 0.14, 0.05);
}
function playWinSound() {
  playTone(523.25, 0.15, "triangle", 0, 0.13);
  playTone(659.25, 0.15, "triangle", 0.12, 0.13);
  playTone(783.99, 0.15, "triangle", 0.24, 0.13);
  playTone(1046.50, 0.55, "triangle", 0.36, 0.15);
}

function playApplauseSound() {
  const applause = new Audio("تصفبق.mp3");
  applause.volume = 0.7;
  applause.play().catch(() => {});
}

// ═══ 8. نافذة التغذية الراجعة الدرامية ═══
function showFeedbackOverlay(isSuccess, techNote) {
  const item = cases[currentCase];
  const overlay = $("feedbackOverlay");
  const card = $("feedbackCard");
  const video = $("feedbackVideo");

  card.className = "feedback-card " + (isSuccess ? "win" : "lose");
  $("feedbackIcon").textContent = isSuccess ? item.successIcon : item.failIcon;
  $("feedbackTitle").textContent = isSuccess ? item.successTitle : item.failTitle;
  $("feedbackMessage").textContent = isSuccess ? item.successMessage : item.failMessage;
  $("feedbackTechNote").textContent = techNote;

  const videoSrc = isSuccess ? item.successVideo : item.failVideo;
  if (videoSrc) {
    video.src = videoSrc;
    video.classList.remove("hidden");
    video.play().catch(() => {});
  } else {
    video.pause();
    video.removeAttribute("src");
    video.classList.add("hidden");
  }

  $("feedbackNextBtn").classList.toggle("hidden", !isSuccess);
  $("feedbackNextBtn").textContent = currentCase === cases.length - 1
    ? "استلام شارة المحقق الناجح 🛡️"
    : "القضية التالية ←";

  overlay.classList.remove("hidden");
}

function closeFeedbackOverlay() {
  playClickSound();
  const video = $("feedbackVideo");
  video.pause();
  $("feedbackOverlay").classList.add("hidden");
}

function proceedFromFeedback() {
  closeFeedbackOverlay();
  nextCase();
}

// ═══ 9. التنقل بين الشاشات وتحديث الشريط العلوي ═══
function showScreen(screenId) {
  ["homeScreen", "casesScreen", "caseScreen", "finishScreen", "teacherScreen"]
    .forEach(id => $(id).classList.add("hidden"));
  $(screenId).classList.remove("hidden");
}

function updateHeader() {
  $("studentBadge").textContent = `المحقق: ${studentName}`;
  $("progressText").textContent = `التقدم: ${completed.size} / ${cases.length}`;
  $("scoreText").textContent = `النقاط: ${score}`;
}

function startGame() {
  playClickSound();
  const enteredName = $("studentNameInput").value.trim();
  const enteredClass = $("classCodeInput").value.trim();
  if (enteredName) studentName = enteredName;
  classCode = enteredClass;
  saveState();
  updateHeader();
  showScreen("casesScreen");
  renderCases();
}

function goHome() {
  playClickSound();
  showScreen("homeScreen");
}

// ═══ 10. بناء وعرض بطاقات القضايا الست ═══
function renderCases() {
  const grid = $("caseGrid");
  grid.innerHTML = "";
  cases.forEach((item, index) => {
    const unlocked = index === 0 || completed.has(index - 1);
    const done = completed.has(index);
    const card = document.createElement("article");
    card.className = "case-card" + (unlocked ? "" : " locked");
    card.innerHTML = `
      <div class="case-icon">${item.icon}</div>
      <h3>القضية ${String(index + 1).padStart(3, "0")}</h3>
      <strong>${item.title}</strong>
      <p>${item.story}</p>
      <span class="status">
        ${done ? "✓ تم حل القضية" : unlocked ? "متاحة للتحقيق" : "🔒 أكمل القضية السابقة أولًا"}
      </span>
      <button class="${unlocked ? "primary" : "secondary"}" ${unlocked ? "" : "disabled"}>
        ${done ? "مراجعة القضية" : "فتح القضية"}
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      playClickSound();
      openCase(index);
    });
    grid.appendChild(card);
  });
  updateHeader();
}

// ═══ 11. فتح قضية معينة وملء بياناتها ═══
function openCase(index) {
  if (index > 0 && !completed.has(index - 1)) return;
  currentCase = index;
  hintUsedInCurrentCase = false;
  errorHistoryInCurrentCase = [];
  const item = cases[index];

  $("caseNumber").textContent = `القضية ${String(index + 1).padStart(3, "0")}`;
  $("caseTitle").textContent = item.title;
  $("caseDifficulty").textContent = item.difficulty;
  $("caseStory").textContent = item.story;
  $("caseTask").textContent = item.task;
  $("caseHint").textContent = item.hint;
  $("caseHint").classList.remove("visible");
  $("skillsList").innerHTML = item.skills.map(skill => `<li>${skill}</li>`).join("");
  $("testInfo").textContent = "سيختبر النظام الحل باستخدام ثلاث حالات مختلفة.";
  $("pythonCode").value = item.starter;
  $("output").textContent = "اكتب الحل ثم اضغط تشغيل واختبار.";
  $("output").className = "output";
  $("nextButton").classList.toggle("hidden", !completed.has(index));
  $("runButton").disabled = false;
  showScreen("caseScreen");
}

function toggleHint() {
  playHintSound();
  hintUsedInCurrentCase = true;
  $("caseHint").classList.toggle("visible");
}

function resetCode() {
  playClickSound();
  $("pythonCode").value = cases[currentCase].starter;
  $("output").textContent = "تمت استعادة الكود المبدئي.";
  $("output").className = "output";
}

function backToCases() {
  playClickSound();
  showScreen("casesScreen");
  renderCases();
}

// ═══ 12. تحميل مشغل Python (Pyodide) ═══
async function getPython() {
  if (pyodideInstance) return pyodideInstance;
  if (!pythonLoading) {
    pythonLoading = loadPyodide().then(instance => {
      pyodideInstance = instance;
      return instance;
    });
  }
  return pythonLoading;
}

// ═══ 13. محرك تشغيل واختبار كود الطالب ═══
async function runCode() {
  playRunSound();
  const code = $("pythonCode").value;
  const output = $("output");
  const runButton = $("runButton");
  const item = cases[currentCase];

  output.className = "output";
  output.textContent = "⏳ جاري تحميل وتشغيل الاختبارات...";
  runButton.disabled = true;

  try {
    const py = await getPython();
    const userCode = JSON.stringify(code);
    const testData = JSON.stringify(JSON.stringify(item.tests));
    const mode = JSON.stringify(item.mode);

    const testCode = `
import ast
import io
import json
import contextlib

user_code = ${userCode}
test_cases = json.loads(${testData})
mode = ${mode}

try:
    tree = ast.parse(user_code)
    functions = [node for node in tree.body if isinstance(node, ast.FunctionDef)]

    if len(functions) != 1:
        test_result = "FUNCTION_ERROR"
    else:
        function_node = functions[0]
        function_name = function_node.name
        has_return = any(isinstance(node, ast.Return) for node in ast.walk(function_node))

        if mode == "return" and not has_return:
            test_result = "RETURN_REQUIRED"
        elif mode == "print" and has_return:
            test_result = "RETURN_NOT_ALLOWED"
        else:
            namespace = {}
            student_output = io.StringIO()
            with contextlib.redirect_stdout(student_output):
                exec(compile(tree, "<student>", "exec"), namespace)
            student_function = namespace[function_name]
            all_passed = True

            for test in test_cases:
                captured = io.StringIO()
                with contextlib.redirect_stdout(captured):
                    result = student_function(*test["args"])
                expected = test["expected"]

                if mode == "return":
                    actual = result
                else:
                    lines = [line.strip() for line in captured.getvalue().splitlines() if line.strip()]
                    if not lines:
                        all_passed = False
                        break
                    try:
                        actual = ast.literal_eval(lines[-1])
                    except Exception:
                        all_passed = False
                        break

                if isinstance(expected, bool):
                    correct = isinstance(actual, bool) and actual == expected
                elif isinstance(expected, (int, float)):
                    correct = isinstance(actual, (int, float)) and not isinstance(actual, bool) and actual == expected
                else:
                    correct = actual == expected

                if not correct:
                    all_passed = False
                    break

            if mode == "return":
                printed_values = [line.strip() for line in student_output.getvalue().splitlines() if line.strip()]
                if not any(line == str(test_cases[0]["expected"]) for line in printed_values):
                    all_passed = False

            test_result = "ALL_TESTS_PASSED" if all_passed else "TEST_FAILED"

except SyntaxError:
    test_result = "SYNTAX_ERROR"
except Exception:
    test_result = "RUNTIME_ERROR"

test_result
`;

    const result = await py.runPythonAsync(testCode);
    const message = String(result ?? "");

    if (message === "ALL_TESTS_PASSED") {
      playSuccessSound();
      output.textContent = "أحسنت! تم حل القضية بنجاح.";
      output.classList.add("success");

      if (!completed.has(currentCase)) {
        completed.add(currentCase);
        score += 100;
        saveState();
      }
      saveDiagnosticReport(currentCase, true);

      $("nextButton").classList.remove("hidden");
      updateHeader();
      showFeedbackOverlay(true, "✓ نجحت جميع اختبارات Python الثلاثة بنجاح (+100 نقطة).");
    } else {
      playErrorSound();
      const messages = {
        "FUNCTION_ERROR": "تأكد من كتابة دالة واحدة بشكل صحيح.",
        "RETURN_REQUIRED": "تأكد من استخدام return لإرجاع الناتج في هذه القضية.",
        "RETURN_NOT_ALLOWED": "في هذه القضية استخدم print لطباعة الناتج بدلاً من return.",
        "TEST_FAILED": "الناتج غير صحيح في إحدى حالات الاختبار. راجع الحل وحاول مرة أخرى.",
        "SYNTAX_ERROR": "يوجد خطأ في كتابة الكود. راجع المسافات والأقواس وعلامات الكتابة.",
        "RUNTIME_ERROR": "حدث خطأ أثناء تشغيل الكود. راجع أسماء المتغيرات وطريقة استدعاء الدالة."
      };
      const errorLabels = {
        "FUNCTION_ERROR": "بناء الدوال (def)",
        "RETURN_REQUIRED": "استخدام return",
        "RETURN_NOT_ALLOWED": "التمييز بين print و return",
        "TEST_FAILED": "المنطق الحسابي / الشرطي",
        "SYNTAX_ERROR": "قواعد الكتابة (Syntax)",
        "RUNTIME_ERROR": "أسماء المتغيرات أو الاستدعاء"
      };
      errorHistoryInCurrentCase.push(errorLabels[message] || "مراجعة الكود");
      const techMsg = messages[message] || "راجع الكود وحاول مرة أخرى.";
      output.textContent = "لم تُحل القضية بعد! " + techMsg;
      output.classList.add("error");
      showFeedbackOverlay(false, "ملاحظة فنية: " + techMsg);
    }
  } catch (error) {
    playErrorSound();
    output.textContent = "حدث خطأ أثناء التشغيل: " + error;
    output.classList.add("error");
  } finally {
    runButton.disabled = false;
  }
}

// ═══ 14. الانتقال للقضية التالية أو شاشة النهاية ═══
function nextCase() {
  if (currentCase === cases.length - 1) {
    playWinSound();
    playApplauseSound();
    $("finalScore").textContent = `نتيجتك: ${score} من ${cases.length * 100} نقطة`;
    showScreen("finishScreen");
    updateHeader();
    return;
  }
  playClickSound();
  openCase(currentCase + 1);
}

// ═══ 15. إعادة اللعبة من البداية ═══
function restartGame() {
  playClickSound();
  currentCase = 0;
  completed = new Set();
  score = 0;
  saveState();
  updateHeader();
  showScreen("homeScreen");
}

// تشغيل التهيئة عند فتح الصفحة
loadSavedState();
updateHeader();