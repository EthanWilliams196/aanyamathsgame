// Game State
let currentLesson = [];
let currentQuestionIndex = 0;
let currentStepIndex = 0;
let currentQuestion = null;
let startTime = null;

// DOM Elements
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const completionScreen = document.getElementById('completionScreen');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const questionNumber = document.getElementById('questionNumber');
const initialEquation = document.getElementById('initialEquation');
const stepsContainer = document.getElementById('stepsContainer');
const feedback = document.getElementById('feedback');
const completionMessage = document.getElementById('completionMessage');
const stats = document.getElementById('stats');

// Event Listeners
startBtn.addEventListener('click', startLesson);
restartBtn.addEventListener('click', startLesson);

// Initialize
function startLesson() {
    // Select 5 random questions from the bank
    currentLesson = selectRandomQuestions(QUESTION_BANK, 5);
    currentQuestionIndex = 0;
    startTime = Date.now();
    
    // Show game screen
    showScreen('game');
    
    // Load first question
    loadQuestion();
}

function selectRandomQuestions(bank, count) {
    const shuffled = [...bank].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

function loadQuestion() {
    currentQuestion = currentLesson[currentQuestionIndex];
    currentStepIndex = 0;
    
    // Update progress
    updateProgress();
    
    // Update question number
    questionNumber.textContent = `Question ${currentQuestionIndex + 1}`;
    
    // Clear feedback
    feedback.textContent = '';
    feedback.className = 'feedback';
    
    // Display initial equation
    displayInitialEquation();
    
    // Clear steps container
    stepsContainer.innerHTML = '';
    
    // Show first step
    showNextStep();
}

function displayInitialEquation() {
    const { left, right } = currentQuestion.initial;
    initialEquation.innerHTML = `
        <span>${left}</span>
        <span>=</span>
        <span>${formatUnknown(right)}</span>
    `;
}

function formatUnknown(text) {
    return text.replace(/\?/g, '<span class="unknown">?</span>');
}

function showNextStep() {
    if (currentStepIndex >= currentQuestion.steps.length) {
        // Question complete
        onQuestionComplete();
        return;
    }
    
    const step = currentQuestion.steps[currentStepIndex];
    const stepElement = createStepElement(step, currentStepIndex);
    stepsContainer.appendChild(stepElement);
    
    // Focus on input
    setTimeout(() => {
        const input = stepElement.querySelector('.answer-input');
        if (input) input.focus();
    }, 100);
}

function createStepElement(step, index) {
    const stepDiv = document.createElement('div');
    stepDiv.className = 'step-row';
    stepDiv.id = `step-${index}`;
    
    const equationDiv = document.createElement('div');
    equationDiv.className = 'equation-row';
    
    // Add help icon for first and second steps
    if (index === 0) {
        const helpIcon = document.createElement('span');
        helpIcon.className = 'help-icon';
        helpIcon.innerHTML = '?';
        
        const tooltip = document.createElement('span');
        tooltip.className = 'help-tooltip';
        tooltip.textContent = 'Simplify the left hand side of the equation!';
        
        helpIcon.appendChild(tooltip);
        equationDiv.appendChild(helpIcon);
    } else if (index === 1) {
        const helpIcon = document.createElement('span');
        helpIcon.className = 'help-icon';
        helpIcon.innerHTML = '?';
        
        const tooltip = document.createElement('span');
        tooltip.className = 'help-tooltip';
        tooltip.textContent = 'Rearrange the right hand side to the left side';
        
        helpIcon.appendChild(tooltip);
        equationDiv.appendChild(helpIcon);
    }
    
    // Parse template and create elements
    const parts = step.template.split('{}');
    
    // Before input box
    if (parts[0]) {
        const span = document.createElement('span');
        span.innerHTML = formatUnknown(parts[0]);
        equationDiv.appendChild(span);
    }
    
    // Input box
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'answer-input';
    input.setAttribute('data-answer', step.answer);
    input.setAttribute('data-step-index', index);
    input.addEventListener('input', handleAnswerInput);
    input.addEventListener('keypress', handleKeyPress);
    equationDiv.appendChild(input);
    
    // After input box
    if (parts[1]) {
        const span = document.createElement('span');
        span.innerHTML = formatUnknown(parts[1]);
        equationDiv.appendChild(span);
    }
    
    stepDiv.appendChild(equationDiv);
    return stepDiv;
}

function handleKeyPress(e) {
    if (e.key === 'Enter') {
        checkAnswer(e.target);
    }
}

function handleAnswerInput(e) {
    const input = e.target;
    // Remove any error styling
    input.classList.remove('incorrect');
}

function checkAnswer(input) {
    const userAnswer = parseInt(input.value.trim());
    const correctAnswer = parseInt(input.getAttribute('data-answer'));
    const stepIndex = parseInt(input.getAttribute('data-step-index'));
    
    if (isNaN(userAnswer)) {
        showFeedback('Please enter a number!', 'error');
        return;
    }
    
    if (userAnswer === correctAnswer) {
        // Correct answer
        input.classList.add('correct');
        input.disabled = true;
        
        // Mark step as completed
        const stepElement = document.getElementById(`step-${stepIndex}`);
        stepElement.classList.add('completed');
        
        // Show success feedback
        if (stepIndex === currentQuestion.steps.length - 1) {
            showFeedback('🎉 Perfect! Question complete!', 'complete');
        } else {
            showFeedback('✓ Correct! Keep going...', 'success');
        }
        
        // Move to next step
        currentStepIndex++;
        setTimeout(() => {
            showNextStep();
        }, 800);
        
    } else {
        // Incorrect answer
        input.classList.add('incorrect');
        showFeedback('Not quite right. Try again!', 'error');
        
        // Clear the input after animation
        setTimeout(() => {
            input.value = '';
        }, 500);
    }
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
}

function onQuestionComplete() {
    // Move to next question or complete lesson
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentLesson.length) {
        // Load next question
        setTimeout(() => {
            loadQuestion();
        }, 1500);
    } else {
        // Lesson complete
        setTimeout(() => {
            showCompletionScreen();
        }, 1500);
    }
}

function updateProgress() {
    const progress = ((currentQuestionIndex) / currentLesson.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${currentQuestionIndex} of ${currentLesson.length}`;
}

function showCompletionScreen() {
    const endTime = Date.now();
    const timeElapsed = Math.round((endTime - startTime) / 1000); // in seconds
    const minutes = Math.floor(timeElapsed / 60);
    const seconds = timeElapsed % 60;
    
    // Update progress to 100%
    progressFill.style.width = '100%';
    progressText.textContent = `Completed! 5 of 5`;
    
    // Encouragement messages
    const messages = [
        "You're a natural mathematician! Keep up the excellent work! 🌟",
        "Outstanding job! You solved all the problems like a true math wizard! ✨",
        "Brilliant work! Your problem-solving skills are amazing! 🎯",
        "Fantastic effort! You're getting better with every question! 🚀",
        "Superb! You conquered algebra like a champion! 🏆"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    completionMessage.textContent = randomMessage;
    
    // Show stats
    const timeString = minutes > 0 
        ? `${minutes} minute${minutes > 1 ? 's' : ''} and ${seconds} second${seconds !== 1 ? 's' : ''}`
        : `${seconds} second${seconds !== 1 ? 's' : ''}`;
    
    stats.innerHTML = `
        <div><strong>Questions Solved:</strong> 5 out of 5 ✓</div>
        <div><strong>Time Taken:</strong> ${timeString}</div>
    `;
    
    // Show completion screen
    showScreen('completion');
}

function showScreen(screen) {
    startScreen.classList.add('hidden');
    gameScreen.classList.add('hidden');
    completionScreen.classList.add('hidden');
    
    switch(screen) {
        case 'start':
            startScreen.classList.remove('hidden');
            // Reset progress
            progressFill.style.width = '0%';
            progressText.textContent = 'Question 0 of 5';
            break;
        case 'game':
            gameScreen.classList.remove('hidden');
            break;
        case 'completion':
            completionScreen.classList.remove('hidden');
            break;
    }
}

// Initialize app
showScreen('start');

