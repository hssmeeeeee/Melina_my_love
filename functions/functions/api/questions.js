
<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>سؤال‌هایی برای تو ♡</title>
<link rel="stylesheet" href="assets/style.css">

<style>
.qa-intro {
  text-align: center;
  color: #c6c8df;
  line-height: 2;
}

.question-card {
  margin: 22px auto;
  padding: 24px;
  max-width: 720px;
  border-radius: 22px;
  background: #080b1b80;
  border: 1px solid #ff9acb44;
  box-shadow: 0 0 25px #9bdcff0c;
  text-align: right;
}

.question-card h2 {
  color: #ffb5d8;
  font-size: 19px;
  line-height: 2;
  margin-top: 0;
}

.question-card textarea {
  display: block;
  width: 100%;
  min-height: 110px;
  padding: 15px;
  margin-top: 18px;
  border: 1px solid #9bdcff55;
  border-radius: 15px;
  background: #101329;
  color: #f8f5ff;
  font: inherit;
  line-height: 2;
  resize: vertical;
  outline: none;
}

.question-card textarea:focus {
  border-color: #ff8fc8;
  box-shadow: 0 0 15px #ff8fc833;
}

.question-card textarea::placeholder {
  color: #aaaac5;
}

.answer-text {
  color: #f8d7eb;
  background: #ff8fc811;
  border-right: 3px solid #ff8fc8;
  padding: 12px 15px;
  line-height: 2;
  overflow-wrap: anywhere;
}

.qa-status {
  text-align: center;
  color: #ffb5d8;
  margin: 20px;
}
</style>
</head>

<body>
<div class="stars"></div>
<div class="candles">🕯️　🕯️　🕯️</div>

<main class="page">

<a class="back" href="index.html">← صفحه‌ی اول</a>

<div class="eyebrow">A LITTLE SPACE FOR US</div>

<h1>چند سؤال برای تو <span>♡</span></h1>

<p class="qa-intro">
گاهی دلم می‌خواد چیزهایی ازت بپرسم؛
<br>
اینجا می‌تونی جوابشون رو برام بنویسی. ✨
</p>

<section id="questions">
  <article class="letter">در حال بارگذاری سؤال‌ها... ♡</article>
</section>

<div class="qa-status" id="status"></div>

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
      const empty = document.createElement("article");
      empty.className = "letter";
      empty.textContent = "هنوز سؤالی اینجا نوشته نشده... ♡";
      list.appendChild(empty);
      return;
    }

    questions.forEach(q => {
      const card = document.createElement("article");
      card.className = "question-card";

      const heading = document.createElement("h2");
      heading.textContent = "♡ " + q.text;
      card.appendChild(heading);

      if (q.answer) {
        const answer = document.createElement("p");
        answer.className = "answer-text";
        answer.textContent = q.answer;
        card.appendChild(answer);
      } else {
        const input = document.createElement("textarea");
        input.placeholder = "جوابت رو اینجا بنویس...";
        input.maxLength = 2000;

        const send = document.createElement("button");
        send.className = "button";
        send.type = "button";
        send.textContent = "ارسال جواب ♡";

        send.addEventListener("click", async () => {
          if (!input.value.trim()) {
            statusBox.textContent = "اول جوابت رو بنویس ♡";
            input.focus();
            return;
          }

          send.disabled = true;
          send.textContent = "در حال ارسال...";

          try {
            const result = await fetch("/api/questions", {
              method: "POST",
              headers: {"Content-Type": "application/json"},
              body: JSON.stringify({
                action: "answer",
                question_id: q.id,
                answer: input.value.trim()
              })
            });

            if (!result.ok) throw new Error();

            statusBox.textContent = "جوابت ثبت شد ♡";
            await loadQuestions();
          } catch {
            statusBox.textContent = "ارسال انجام نشد. دوباره تلاش کن.";
            send.disabled = false;
            send.textContent = "ارسال جواب ♡";
          }
        });

        card.append(input, send);
      }

      list.appendChild(card);
    });
  } catch {
    list.textContent = "مشکلی در بارگذاری سؤال‌ها پیش آمد.";
  }
}

loadQuestions();
</script>
</body>
</html>
