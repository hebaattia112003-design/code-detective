// القضايا الست: Code Detective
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
    mode: "return"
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
    mode: "print"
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
    mode: "print"
  },

  {
    title: "تكلفة الرحلة المجهولة",
    icon: "🚌",
    difficulty: "متوسط",
    story: "تنظم المدرسة رحلة، وتريد حساب نصيب كل طالب من تكلفة الحافلة بالتساوي.",
    task: "أنشئ دالة تستقبل تكلفة الرحلة وعدد الطلاب، وتحسب نصيب الفرد باستخدام القسمة، ثم تطبع الناتج.",
    skills: [
      "تمرير البيانات إلى الدالة",
      "استخدام parameters",
      "اختيار العملية الحسابية المناسبة",
      "طباعة الناتج باستخدام print"
    ],
    hint: "نصيب الفرد يساوي تكلفة الرحلة مقسومة على عدد الطلاب.",
    starter: "",
    tests: [
      { args: [1200, 30], expected: 40 },
      { args: [900, 15], expected: 60 },
      { args: [500, 10], expected: 50 }
    ],
    mode: "print"
  },

  {
    title: "شفرة الخصم المعيوبة",
    icon: "🏷️",
    difficulty: "متوسط",
    story: "اكتشف المحقق أن برنامج المتجر يحسب السعر بعد الخصم بطريقة خاطئة. المطلوب اكتشاف الخطأ المنطقي وتصحيحه.",
    task: "افحص الكود المبدئي. يحسب البرنامج قيمة الخصم بصورة صحيحة، لكنه يضيفها إلى السعر بدلًا من طرحها. صحح الخطأ حتى يطبع السعر بعد الخصم.",
    skills: [
      "قراءة كود Python",
      "اكتشاف الخطأ المنطقي",
      "استخدام المتغيرات",
      "تنفيذ العمليات الحسابية",
      "اختبار الحل بقيم مختلفة"
    ],
    hint: "احسب قيمة الخصم أولًا، ثم اطرحها من السعر الأصلي.",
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
    mode: "print"
  },

  {
    title: "المتجر الذكي",
    icon: "🧾",
    difficulty: "تحدٍ نهائي",
    story: "وصل المحقق إلى القضية الأخيرة. يحتاج متجر إلى حساب إجمالي المشتريات، وتطبيق خصم إذا وصل الإجمالي إلى 500 أو أكثر.",
    task: "أنشئ دالة تستقبل سعر القطعة وعدد القطع. احسب الإجمالي، وإذا كان 500 أو أكثر فاطبع الإجمالي بعد خصم 10%. أما إذا كان أقل من 500 فاطبع الإجمالي كما هو.",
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
    mode: "print"
  }
];

// متغيرات اللعبة
let currentCase = 0;
let completed = new Set();
let score = 0;
let pyodideInstance = null;
let pythonLoading = null;

const $ = (id) => document.getElementById(id);

// --- نظام المؤثرات الصوتية الشامل (Web Audio API) ---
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

// صوت نقرة الزر
function playClickSound() {
  playTone(600, 0.06, "sine", 0, 0.07);
}

// صوت فتح التلميح
function playHintSound() {
  playTone(440, 0.1, "sine", 0, 0.08);
  playTone(660, 0.16, "sine", 0.07, 0.08);
}

// صوت بدء تشغيل الكود
function playRunSound() {
  playTone(350, 0.08, "triangle", 0, 0.07);
  playTone(480, 0.08, "triangle", 0.06, 0.07);
}

// صوت النجاح وحل القضية
function playSuccessSound() {
  playTone(523.25, 0.18, "triangle", 0, 0.12);     // C5
  playTone(659.25, 0.18, "triangle", 0.12, 0.12);  // E5
  playTone(783.99, 0.35, "triangle", 0.24, 0.12);  // G5
}

// صوت الخطأ في الحل
function playErrorSound() {
  playTone(220, 0.18, "sawtooth", 0, 0.05);
  playTone(170, 0.28, "sawtooth", 0.14, 0.05);
}

// صوت الفوز وإنهاء القضايا الست
function playWinSound() {
  playTone(523.25, 0.15, "triangle", 0, 0.13);     // C5
  playTone(659.25, 0.15, "triangle", 0.12, 0.13);  // E5
  playTone(783.99, 0.15, "triangle", 0.24, 0.13);  // G5
  playTone(1046.50, 0.55, "triangle", 0.36, 0.15); // C6
}

// التنقل بين الشاشات
function showScreen(screenId) {
  ["homeScreen", "casesScreen", "caseScreen", "finishScreen"]
    .forEach(id => $(id).classList.add("hidden"));

  $(screenId).classList.remove("hidden");
}

// تحديث النقاط والتقدم
function updateHeader() {
  $("progressText").textContent =
    `التقدم: ${completed.size} / ${cases.length}`;

  $("scoreText").textContent = `النقاط: ${score}`;
}

// بدء اللعبة
function startGame() {
  playClickSound();
  showScreen("casesScreen");
  renderCases();
}

// العودة للرئيسية
function goHome() {
  playClickSound();
  showScreen("homeScreen");
}

// عرض القضايا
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
        ${done ? "✓ تم حل القضية" :
          unlocked ? "متاحة للتحقيق" :
          "🔒 أكمل القضية السابقة أولًا"}
      </span>
      <button class="${unlocked ? "primary" : "secondary"}"
        ${unlocked ? "" : "disabled"}>
        ${done ? "مراجعة القضية" : "فتح القضية"}
      </button>
    `;

    card.querySelector("button")
      .addEventListener("click", () => {
        playClickSound();
        openCase(index);
      });

    grid.appendChild(card);
  });

  updateHeader();
}

// فتح القضية
function openCase(index) {
  if (index > 0 && !completed.has(index - 1)) return;

  currentCase = index;

  const item = cases[index];

  $("caseNumber").textContent =
    `القضية ${String(index + 1).padStart(3, "0")}`;

  $("caseTitle").textContent = item.title;
  $("caseDifficulty").textContent = item.difficulty;
  $("caseStory").textContent = item.story;
  $("caseTask").textContent = item.task;

  $("caseHint").textContent = item.hint;
  $("caseHint").classList.remove("visible");

  $("skillsList").innerHTML =
    item.skills.map(skill => `<li>${skill}</li>`).join("");

  $("testInfo").textContent =
    "سيختبر النظام الحل باستخدام ثلاث حالات مختلفة.";

  $("pythonCode").value = item.starter;

  $("output").textContent =
    "اكتب الحل ثم اضغط تشغيل واختبار.";

  $("output").className = "output";

  $("nextButton").classList.toggle(
    "hidden",
    !completed.has(index)
  );

  $("runButton").disabled = false;

  showScreen("caseScreen");
}

// إظهار التلميح
function toggleHint() {
  playHintSound();
  $("caseHint").classList.toggle("visible");
}

// استعادة الكود المبدئي
function resetCode() {
  playClickSound();
  $("pythonCode").value = cases[currentCase].starter;

  $("output").textContent = "تمت استعادة الكود المبدئي.";
  $("output").className = "output";
}

// العودة لقائمة القضايا
function backToCases() {
  playClickSound();
  showScreen("casesScreen");
  renderCases();
}

// تحميل Python داخل المتصفح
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

// تشغيل الكود واختبار الحل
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

    functions = [
        node for node in tree.body
        if isinstance(node, ast.FunctionDef)
    ]

    if len(functions) != 1:
        test_result = "FUNCTION_ERROR"

    else:
        function_node = functions[0]
        function_name = function_node.name

        has_return = any(
            isinstance(node, ast.Return)
            for node in ast.walk(function_node)
        )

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
                    lines = [
                        line.strip()
                        for line in captured.getvalue().splitlines()
                        if line.strip()
                    ]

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
                    correct = (
                        isinstance(actual, (int, float))
                        and not isinstance(actual, bool)
                        and actual == expected
                    )
                else:
                    correct = actual == expected

                if not correct:
                    all_passed = False
                    break

            if mode == "return":
                printed_values = [
                    line.strip()
                    for line in student_output.getvalue().splitlines()
                    if line.strip()
                ]

                if not any(
                    line == str(test_cases[0]["expected"])
                    for line in printed_values
                ):
                    all_passed = False

            test_result = (
                "ALL_TESTS_PASSED" if all_passed else "TEST_FAILED"
            )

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
      }

      $("nextButton").classList.remove("hidden");
      updateHeader();

    } else {
      playErrorSound();
      const messages = {
        "FUNCTION_ERROR":
          "تأكد من كتابة الكود",

        "RETURN_REQUIRED":
          "   return لإرجاع الناتج في هذه القضية تأكد من استخدام",

        "RETURN_NOT_ALLOWED":
          "printفي هذه القضية لطباعة الناتج،استخدم .",

        "TEST_FAILED":
          "الناتج غير صحيح في إحدى حالات الاختبار. راجع الحل وحاول مرة أخرى.",

        "SYNTAX_ERROR":
          "يوجد خطأ في كتابة الكود. راجع المسافات والأقواس وعلامات الكتابة.",

        "RUNTIME_ERROR":
          "حدث خطأ أثناء تشغيل الكود. راجع أسماء المتغيرات وطريقة استدعاء الدالة."
      };

      output.textContent =
        "!لم تُحل القضية بعد" +
        (messages[message] || "راجع الكود وحاول مرة أخرى.");

      output.classList.add("error");
    }

  } catch (error) {
    playErrorSound();
    output.textContent =
      "حدث خطأ أثناء التشغيل" + error;

    output.classList.add("error");

  } finally {
    runButton.disabled = false;
  }
}

// الانتقال إلى القضية التالية
function nextCase() {
  if (currentCase === cases.length - 1) {
    playWinSound();
    $("finalScore").textContent =
      `نتيجتك: ${score} من ${cases.length * 100} نقطة`;

    showScreen("finishScreen");
    updateHeader();
    return;
  }

  playClickSound();
  openCase(currentCase + 1);
}

// إعادة تشغيل اللعبة من البداية
function restartGame() {
  playClickSound();
  currentCase = 0;
  completed = new Set();
  score = 0;

  updateHeader();
  showScreen("homeScreen");
}

// تحديث البيانات عند فتح اللعبة
updateHeader();
