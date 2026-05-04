// Data Store

let timelineData = [];
let flashcardData = [];
let quizData = [];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const [timelineRes, flashcardsRes, quizRes] = await Promise.all([
            fetch('/api/timeline'),
            fetch('/api/flashcards'),
            fetch('/api/quiz')
        ]);
        
        timelineData = await timelineRes.json();
        flashcardData = await flashcardsRes.json();
        quizData = await quizRes.json();
        
        renderTimeline();
        renderFlashcards();
        setupQuiz();
    } catch (error) {
        console.error("Failed to fetch data from backend:", error);
        alert("Failed to load application data. Please make sure the backend server is running.");
    }
});


// --- Render Timeline ---
function renderTimeline() {
    const container = document.getElementById('timeline-events');
    if (!container) return;

    timelineData.forEach((item, index) => {
        const eventEl = document.createElement('div');
        eventEl.className = 'timeline-event';
        // Add a slight delay for staggered animation
        eventEl.style.animationDelay = `${index * 0.2}s`;

        eventEl.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <span class="timeline-step">${item.step}</span>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        container.appendChild(eventEl);
    });
}


// --- Render Flashcards ---
function renderFlashcards() {
    const container = document.getElementById('flashcard-grid');
    if (!container) return;

    flashcardData.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'flashcard';
        
        card.innerHTML = `
            <div class="flashcard-inner">
                <div class="flashcard-front">
                    <i class="fa-solid ${item.icon}"></i>
                    <h3>${item.term}</h3>
                </div>
                <div class="flashcard-back">
                    <h4>${item.term}</h4>
                    <p>${item.definition}</p>
                </div>
            </div>
        `;

        // Flip logic
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });

        container.appendChild(card);
    });
}


// --- Quiz Logic ---
let currentQuestionIndex = 0;
let score = 0;

const domEls = {
    startContainer: null,
    activeContainer: null,
    resultContainer: null,
    startBtn: null,
    questionText: null,
    optionsContainer: null,
    progressText: null,
    progressFill: null,
    scoreDisplay: null,
    finalScore: null,
    restartBtn: null
};

function setupQuiz() {
    domEls.startContainer = document.getElementById('quiz-start');
    domEls.activeContainer = document.getElementById('quiz-active');
    domEls.resultContainer = document.getElementById('quiz-result');
    domEls.startBtn = document.getElementById('start-quiz-btn');
    domEls.questionText = document.getElementById('question-text');
    domEls.optionsContainer = document.getElementById('options-container');
    domEls.progressText = document.getElementById('question-progress');
    domEls.progressFill = document.getElementById('progress-fill');
    domEls.scoreDisplay = document.getElementById('score-display');
    domEls.finalScore = document.getElementById('final-score');
    domEls.restartBtn = document.getElementById('restart-quiz-btn');

    if (domEls.startBtn) {
        domEls.startBtn.addEventListener('click', startQuiz);
    }
    if (domEls.restartBtn) {
        domEls.restartBtn.addEventListener('click', resetQuiz);
    }
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    
    domEls.startContainer.classList.add('hidden');
    domEls.resultContainer.classList.add('hidden');
    domEls.activeContainer.classList.remove('hidden');
    
    updateScoreDisplay();
    loadQuestion();
}

function loadQuestion() {
    const q = quizData[currentQuestionIndex];
    
    // Update Progress
    domEls.progressText.textContent = `Question ${currentQuestionIndex + 1}/${quizData.length}`;
    domEls.progressFill.style.width = `${((currentQuestionIndex) / quizData.length) * 100}%`;
    
    // Set Question
    domEls.questionText.textContent = q.question;
    
    // Clear old options
    domEls.optionsContainer.innerHTML = '';
    
    // Create new options
    q.options.forEach((optionText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = optionText;
        
        btn.addEventListener('click', () => handleAnswer(index, btn));
        domEls.optionsContainer.appendChild(btn);
    });
}

function handleAnswer(selectedIndex, btnElement) {
    // Disable all buttons to prevent double clicking
    const allBtns = domEls.optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');

    const correctIndex = quizData[currentQuestionIndex].answer;

    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        score++;
        updateScoreDisplay();
    } else {
        btnElement.classList.add('wrong');
        // Highlight correct answer
        allBtns[correctIndex].classList.add('correct');
    }

    // Wait 1.5 seconds then load next question or show results
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function updateScoreDisplay() {
    domEls.scoreDisplay.textContent = `Score: ${score}`;
}

function showResults() {
    domEls.activeContainer.classList.add('hidden');
    domEls.resultContainer.classList.remove('hidden');
    
    domEls.finalScore.textContent = score;
    document.querySelector('.score-circle .total').textContent = `/ ${quizData.length}`;
    
    const resultMsg = document.getElementById('result-message');
    if (score === quizData.length) {
        resultMsg.textContent = "Perfect! You know your stuff!";
    } else if (score >= quizData.length / 2) {
        resultMsg.textContent = "Good job! You have a solid understanding.";
    } else {
        resultMsg.textContent = "Keep learning! Review the timeline and flashcards.";
    }
}

function resetQuiz() {
    startQuiz();
}
