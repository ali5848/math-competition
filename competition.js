function startCompetition() {


    let studentName =
        document.getElementById("studentName").value;


    let studentClass =
        document.getElementById("studentClass").value;


    if (studentName.trim() === "") {
        alert("يرجى إدخال اسم الطالب");
        return;
    }


    alert(
        "أهلاً " + studentName +
        " من الشعبة " + studentClass
    );


    document.getElementById("quizSection").hidden = false;
    showQuestion();
}
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questions = [
        {
            question: "جد ناتج:  ٠,٠٢ × ١٠ = ؟",
            answer: 0.2
        },
        {
            question: "جد ناتج: ٠,٠٦ ÷ ١٠٠٠ = ؟",
            answer: 0.00006
        },
        {
            question: "جد ناتج: ٤٨ ÷  ٦ - ٣٢ ÷ ٨ = ؟",
            answer: 4
        },
        {
            question: "جد ناتج: ٤٩ ÷ ٧ - ١٦ = ؟",
            answer: - 9
        },
        {
            question: "ش ÷ ١٠٠ = ٧٠٠، أوجد قيمة ش؟",
            answer: 70000
        }
    ];

    function showQuestion() {
        answered = false;

        const q = questions[currentQuestion];

        document.getElementById("questionNumber").textContent =
            "السؤال " + (currentQuestion + 1) + " من 5";

        document.getElementById("questionText").textContent =
            q.question;

        const answersDiv = document.getElementById("answers");
        answersDiv.innerHTML = "";

        const input = document.createElement("input");
        input.type = "text";
        input.id = "studentAnswer";
        input.placeholder = "اكتب الناتج هنا";

        const checkButton = document.createElement("button");
        checkButton.textContent = "تحقق من الإجابة";
        checkButton.onclick = checkAnswer;

        answersDiv.appendChild(input);
        answersDiv.appendChild(checkButton);

        document.getElementById("nextButton").textContent =
            currentQuestion === 4 ? "عرض النتيجة" : "السؤال التالي";
    }

    function checkAnswer() {
        if (answered) return;

        const input = document.getElementById("studentAnswer");
        const result = input.value.trim();

        if (result === "") {
            alert("يرجى كتابة الإجابة أولاً");
            return;
        }

        let normalized = result
    .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/,/g, ".")
    .replace(/٫/g, ".")
    .replace(/−/g, "-")
    .replace(/\s/g, "");

// قبول إشارة السالب في بداية العدد أو نهايته
if (normalized.endsWith("-")) {
    normalized = "-" + normalized.slice(0, -1);
}

const studentNumber = Number(normalized);
        const correctNumber = questions[currentQuestion].answer;

        if (!Number.isFinite(studentNumber)) {
            alert("يرجى إدخال رقم صحيح");
            return;
        }

        answered = true;

        if (Math.abs(studentNumber - correctNumber) <
            Math.max(0.000000001, Math.abs(correctNumber) * 0.000001)) {
            score += 20;
            alert("إجابة صحيحة! أحسنت، حصلت على 20 درجة.");
        } else {
            alert("الإجابة غير صحيحة. حاول في السؤال التالي.");
        }

        input.disabled = true;
    }

    function nextQuestion() {
        if (!answered) {
            alert("يرجى الإجابة والتحقق أولاً");
            return;
        }

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            document.getElementById("quizSection").hidden = true;
            document.getElementById("resultSection").hidden = false;

            document.getElementById("studentResult").textContent =
                "انتهت المسابقة! درجتك هي " + score + " من 100.";
        document.getElementById("studentResult").textContent =
    "انتهت المسابقة! درجتك هي " + score + " من 100.";

let results = JSON.parse(
    localStorage.getItem("competitionResults") || "[]"
);

results.push({
    name: studentName,
    studentClass: studentClass,
    score: score
});

localStorage.setItem(
    "competitionResults",
    JSON.stringify(results)
);
            }
        


    }
