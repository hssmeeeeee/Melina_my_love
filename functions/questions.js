

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>گوشه‌ی سؤال‌های ما ♡</title>
<link rel="stylesheet" href="assets/style.css">

<style>
* { box-sizing: border-box; }

body {
  min-height: 100vh;
  padding: 25px 16px 50px;
  overflow-x: hidden;
}

.qa-wrapper {
  width: 100%;
  max-width: 680px;
  margin: 35px auto;
  position: relative;
  z-index: 2;
}

.qa-header {
  text-align: center;
  margin-bottom: 35px;
}

.qa-header .heart {
  font-size: 55px;
  color: #ff9acb;
  text-shadow: 0 0 25px #ff5ca8;
  animation: pulse 2s infinite;
}

.qa-header h1 {
  font-size: clamp(25px, 6vw, 36px);
  margin: 12px 0;
  color: #ffd5eb;
}

.qa-header p {
  color: #d7d2ef;
  line-height: 2;
}

.qa-card {
  position: relative;
  padding: 23px;
  margin: 22px 0;
  border-radius: 23px;
  background: linear-gradient(
    135deg,
    rgba(255,255,255,.12),
    rgba(160,120,255,.07)
  );
  border: 1px solid rgba(255,190,230,.3);
  box-shadow: 0 8px 35px rgba(0,0,0,.2),
              0 0 18px rgba(200,130,255,.08);
  backdrop-filter: blur(15px);
}

.question-label {
  color: #ffafd8;
  font-size: 13px;
  margin-bottom: 12px;
}

.question-text {
  color: #fff;
  font-size: 18px;
  line-height: 2;
  margin: 0 0 18px;
  overflow-wrap: anywhere;
}

.qa-card textarea {
  display: block;
  width: 100%;
  min-height: 115px;
  padding: 15px;
  border-radius: 16px;
  outline: none;
  resize: vertical;
  background: rgba(10,12,35,.55);
  color: white;
  border: 1px solid rgba(255,170,220,.35);
  font: inherit;
  line-height: 1.9;
  transition: .3s;
}

.qa-card textarea:focus {
  border-color: #ff9bce;
  box-shadow: 0 0 15px rgba(255,120,190,.2);
}

.qa-card textarea::placeholder {
  color: #aaa4c6;
}

.send-answer {
  display: block;
  margin-top: 15px;
  padding: 11px 22px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 30px;
  background: linear-gradient(110deg,#d76cae,#9276df);
  color: white;
  font: inherit;
  cursor: pointer;
  transition: .25s;
}

.send-answer:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 20px rgba(255,130,210,.35);
}

.send-answer:disabled {
  opacity: .6;
  cursor: wait;
}

.saved-answer {
  padding: 15px;
  border-radius: 15px;
  background: rgba(255,150,210,.09);
  border: 1px solid rgba(255,170,220,.2);
  color: #ffd4eb;
  line-height: 2;
  overflow-wrap: anywhere;
}

.status {
  text-align: center;
  color: #ffd1e8;
  margin: 20px 0;
  min-height: 30px;
}

.empty-state {
  text-align: center;
  padding: 35px 20px;
  color: #e8d7f8;
  line-height: 2;
}

.back-link {
  display: block;
  width: fit-content;
  margin: 30px auto;
}

@keyframes pulse {
  0%,100% { transform: scale(1); }
  50% { transform: scale(1.13); }
}

@media(max-width:480px) {
  .qa-card { padding: 18px; }
}
</style>
</head>

<body>
<div class="stars"></div>
<div class="candles" aria-hidden="true">🕯️　🕯️　🕯️</div>

<main class="qa-wrapper">

  <header class="qa-header">
    <div class="heart">♡</div>
    <h1>گوشه‌ی سؤال‌های ما</h1>
    <p>
      چند سؤال کوچک از طرف من...<br>
      و جواب‌هایی که فقط از تو قشنگ‌تر می‌شن ✨
    </p>
  </header>

  <section id="questions">
    <div class="empty-state">داریم سؤال‌ها رو پیدا می‌کنیم... ♡</div>
  </section>

  <div class="status" id="status"></div>

  <a class="button ghost back-link" href="index.html">
    برگشت به دنیای کوچکمون ♡
  </a>

</main>

<script src="assets/app.js"></script>

<script>
const list = document.getElementById("questions");
const statusBox = document.getElementById("status");

async function loadQuestions() {
  try {
    const response = await fetch("/api/questions");
    if (!response.ok) throw new Error();

    const questions = await response.json();
    list.replaceChildren();

    if (!questions.length) {
      const empty = document.createElement("div");
      empty.className = "qa-card empty-state";
      empty.textContent = "هنوز سؤالی اینجا نیست... ♡";
      list.appendChild(empty);
      return;
    }

    questions.forEach(q => {
      const card = document.createElement("article");
      card.className = "qa-card";

      const label = document.createElement("div");
      label.className = "question-label";
      label.textContent = "یک سؤال برای تو ♡";

      const question = document.createElement("h2");
      question.className = "question-text";
      question.textContent = q.text;

      card.append(label, question);

      if (q.answer) {
        const answer = document.createElement("div");
        answer.className = "saved-answer";
        answer.textContent = "💗 جواب تو: " + q.answer;
        card.appendChild(answer);
      } else {
        const textarea = document.createElement("textarea");
        textarea.placeholder = "جوابت رو اینجا بنویس... 💌";
        textarea.maxLength = 2000;

        const button = document.createElement("button");
        button.className = "send-answer";
        button.textContent = "فرستادن جواب ♡";

        button.addEventListener("click", async () => {
          const value = textarea.value.trim();

          if (!value) {
            statusBox.textContent = "اول جوابت رو بنویس ♡";
            textarea.focus();
            return;
          }

          button.disabled = true;
          button.textContent = "در حال ارسال...";

          try {
            const result = await fetch("/api/questions", {
              method: "POST",
              headers: {"Content-Type": "application/json"},
              body: JSON.stringify({
                action: "answer",
                question_id: q.id,
                answer: value
              })
            });

            if (!result.ok) throw new Error();

            statusBox.textContent = "جوابت با موفقیت ثبت شد 💗";
            await loadQuestions();
          } catch {
            statusBox.textContent = "ارسال انجام نشد؛ دوباره امتحان کن.";
            button.disabled = false;
            button.textContent = "فرستادن جواب ♡";
          }
        });

        card.append(textarea, button);
      }

      list.appendChild(card);
    });
  } catch {
    list.textContent = "مشکلی در بارگذاری پیش اومد؛ دوباره امتحان کن.";
  }
}

loadQuestions();
</script>
</body>
</html>
