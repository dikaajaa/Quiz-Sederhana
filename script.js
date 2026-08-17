// Data array berisi pertanyaan, pilihan jawaban, dan status kebenarannya
const questions = [
    {
        questions: "What animal says “meow”?",
        answers: [
            { text: "Bird", correct: false},
            { text: "Cat", correct: true},
            { text: "Cow", correct: false},
            { text: "Dog", correct: false},
        ]
    },
    {
        questions: "What is the English word for “meja”?",
        answers: [
            { text: "Table", correct: true},
            { text: "Chair", correct: false},
            { text: "Floor", correct: false},
            { text: "Window", correct: false},
        ]
    },
    {
        questions: "The opposite of “big” is...",
        answers: [
            { text: "Short", correct: false},
            { text: "Tall", correct: false},
            { text: "Long", correct: false},
            { text: "Small", correct: true},
        ]
    },
    {
        questions: "Bahasa Inggris dari hari “Selasa” adalah...",
        answers: [
            { text: "Tuesday", correct: true},
            { text: "Sunday", correct: false},
            { text: "Friday", correct: false},
            { text: "Thursday", correct: false},
        ]
    }
]

// Mengambil elemen-elemen HTML yang akan diubah kontennya
const questionElement = document.querySelector('.question')
const answersButtons = document.querySelector('.answer')
const nextButton = document.querySelector('.next-btn')

// Variabel pelacak status kuis
let currentQuestionIndex = 0; // Indeks pertanyaan yang sedang aktif
let score = 0; // Jumlah jawaban benar

// Fungsi untuk memulai kuis dari awal
function startquiz() {
    resetState()
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next"; // Mengubah teks tombol menjadi "Next"
    showQuestion()
}

// Fungsi untuk menampilkan pertanyaan dan pilihan jawaban
function showQuestion() {
    resetState() // Bersihkan tampilan sebelumnya

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.questions;

    // Membuat tombol HTML baru untuk setap pilihan jawaban
    currentQuestion.answers.forEach(answers => {
        const button = document.createElement("button");
        button.innerHTML = answers.text;
        button.classList.add("btn");
        answersButtons.appendChild(button);

        // Simpan info jika jawaban ini benar pada atribut data tombol
        if (answers.correct) {
            button.dataset.correct = answers.correct;
        }

        // Menambahkan listener klik untuk memproses jawaban yang dipilih
        button.addEventListener("click", selectAnswer);
    });
}

// Fungsi untuk membersihkan tombol dari saol sebelumya dan menyembunyikan tombol next
function resetState() {
    nextButton.style.display = "none";
    while(answersButtons.firstChild) {
        answersButtons.removeChild(answersButtons.firstChild);
    }
}

// Fungsi yang dijalankan ketika pengguna memilih salah satu jawaban
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    // Memberikan class CSS sesuai status jawaban
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    // Menunjukkan jawaban yang benar dan menonaktifkan semua tombol pilihan
    Array.from(answersButtons.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true; // Kunci pilihan agar tidak bisa diklik lagi
    })
    nextButton.style.display = "block"; // Tampilkan tombol next
}

// Fungsi untuk menampilkan skor akhir kuis
function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again" // Mengubah teks tombol untuk memulai ulang kuis
    nextButton.style.display = "block"
}

// Fungsi untuk menangabi akur perpindahan soal
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore(); // Tampilkan skor jika semua pertanyaan selesai
    }
}

//  Event listener untuk tombol Next / Play Again
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startquiz(); // Mulai ulang kuis jika sudah selesai
    }
})

startquiz()
