// Helper function for shuffling an array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Function to map option index to letter
const indexToLetter = (index) => {
    return String.fromCharCode(65 + index); // A=0, B=1, C=2, D=3
};

// The original quiz data structure (Question, Options, and Correct Answer Index in the ORIGINAL list)
const originalQuizData = [
    // 1 to 10 A (Correct option is index 0 in the options array)
    { question: "Which viewpoint focuses on pleasure and avoidance of pain?", options: ["Hedonic", "Eudaemonic", "Pragmatic", "Cognitive"], correct: 0 },
    { question: "Authentic Happiness was popularized by:", options: ["Martin Seligman", "Abraham Maslow", "Sigmund Freud", "Carl Jung"], correct: 0 },
    { question: "Eudaemonic happiness emphasizes:", options: ["Meaning and self-realization", "Hedonism", "Material pleasure", "Sensory satisfaction"], correct: 0 },
    { question: "Which factor is most strongly linked to long-term well-being?", options: ["Relationships", "Wealth", "Fame", "Appearance"], correct: 0 },
    { question: "The study of happiness is a core component of:", options: ["Positive Psychology", "Behavioral Psychology", "Psychoanalysis", "Cognitive Psychology"], correct: 0 },
    { question: "The term 'Subjective Well-Being' was coined by:", options: ["Ed Diener", "Pavlov", "Csikszentmihalyi", "Seligman"], correct: 0 },
    { question: "Which of the following is NOT a factor of happiness?", options: ["Chronic stress", "Social connections", "Gratitude", "Purpose in life"], correct: 0 },
    { question: "According to positive psychology, happiness can be:", options: ["Developed and cultivated", "Purely genetic", "Only external", "Fixed at birth"], correct: 0 },
    { question: "Flow state is associated with:", options: ["Deep engagement and enjoyment", "Passive leisure", "Daydreaming", "Sleep"], correct: 0 },
    { question: "PERMA model does NOT include:", options: ["Money", "Engagement", "Relationships", "Positive Emotion"], correct: 0 },
    // 11 to 20 B (Correct option is index 1 in the options array)
    { question: "Which of the following is a cognitive factor influencing happiness?", options: ["Income", "Optimism", "Physical fitness", "Diet"], correct: 1 },
    { question: "Gratitude journaling enhances:", options: ["Negative affect", "Positive affect", "Isolation", "Anxiety"], correct: 1 },
    { question: "According to research, happiness plateaus after basic:", options: ["Luxury goods are bought", "Survival needs are met", "Power is gained", "Fame is achieved"], correct: 1 },
    { question: "Which of these is a behavioral factor for happiness?", options: ["Neurotransmitters", "Exercise", "Hormones", "Genetics"], correct: 1 },
    { question: "Which term describes overestimating future happiness from an event?", options: ["Cognitive Dissonance", "Impact Bias", "Negativity Bias", "Priming"], correct: 1 },
    { question: "'Authentic Happiness' approach focuses on:", options: ["Weakness correction", "Strengths and virtues", "Hedonic pleasure", "Avoidance behavior"], correct: 1 },
    { question: "Which neurotransmitter is called the “happiness hormone”?", options: ["Dopamine", "Serotonin", "Cortisol", "Adrenaline"], correct: 1 },
    { question: "Eudaemonia aligns closely with:", options: ["Behaviorism", "Virtue ethics of Aristotle", "Structuralism", "Psychoanalysis"], correct: 1 },
    { question: "Which is NOT part of subjective well-being?", options: ["Wealth index", "Life satisfaction", "Positive affect", "Negative affect"], correct: 1 },
    { question: "Resilience contributes to happiness by:", options: ["Eliminating stressors completely", "Helping recover from adversity", "Preventing emotions", "Creating avoidance"], correct: 1 },
    // 21 to 30 B
    { question: "Panch Kosh theory originates from:", options: ["Bhagavad Gita", "Taittiriya Upanishad", "Patanjali Yoga Sutra", "Charaka Samhita"], correct: 1 },
    { question: "How many sheaths are described in Panch Kosh theory?", options: ["Three", "Five", "Seven", "Nine"], correct: 1 },
    { question: "The first kosha, Annamaya, represents:", options: ["Bliss body", "Physical body", "Energy body", "Intellectual body"], correct: 1 },
    { question: "The term 'Pranamaya Kosha' refers to:", options: ["Mental sheath", "Breath and life-force sheath", "Bliss sheath", "Food sheath"], correct: 1 },
    { question: "Which kosha is responsible for intellect and decision-making?", options: ["Manomaya", "Vijnanamaya", "Anandamaya", "Pranamaya"], correct: 1 },
    { question: "Anandamaya Kosha is linked to:", options: ["Thoughts", "Pure consciousness and bliss", "Emotions", "Food"], correct: 1 },
    { question: "Panch Kosh theory emphasizes:", options: ["Hedonic pleasure", "Integration of body, mind, and spirit", "Only physical health", "External rewards"], correct: 1 },
    { question: "“Hierarchy and Stages of Happiness” suggest:", options: ["No sequence in happiness", "Progression from basic to spiritual happiness", "Sudden attainment of bliss", "Happiness is random"], correct: 1 },
    { question: "Self-realization in Vedanta leads to:", options: ["Hedonic adaptation", "Anandamaya Kosha experience", "Manomaya kosha strengthening", "Increased material desire"], correct: 1 },
    { question: "Panch Kosh model views well-being as:", options: ["Purely psychological", "Multi-layered and holistic", "Materialistic", "Hedonic only"], correct: 1 },
    // 31 to 40 C (Correct option is index 2 in the options array)
    { question: "Panch Kosh theory encourages:", options: ["Ignoring the mind", "Material acquisition", "Holistic spiritual growth", "Suppressing desires"], correct: 2 },
    { question: "Which kosha relates to mental processes?", options: ["Annamaya", "Anandamaya", "Manomaya", "Vijnanamaya"], correct: 2 },
    { question: "The final goal in Vedantic happiness is:", options: ["Sensory pleasure", "Fame", "Liberation (Moksha)", "Power"], correct: 2 },
    { question: "“Self and Other” concept promotes:", options: ["Competition", "Hedonism", "Compassion and interconnectedness", "Isolation"], correct: 2 },
    { question: "Which Indian text discusses self-knowledge as key to bliss?", options: ["Ramayana", "Arthashastra", "Upanishads", "Mahabharata"], correct: 2 },
    { question: "Stages of happiness move from:", options: ["Stress to power", "Fame to wealth", "Basic needs to self-transcendence", "Emotions to apathy"], correct: 2 },
    { question: "Meditation primarily helps with:", options: ["Hedonic adaptation", "Strengthening Annamaya", "Calming Manomaya Kosha", "Material gains"], correct: 2 },
    { question: "Panch Kosh theory considers happiness as:", options: ["External achievement", "Purely genetic", "A journey through inner layers", "Random outcome"], correct: 2 },
    { question: "Which kosha is beyond mind and intellect?", options: ["Annamaya", "Manomaya", "Anandamaya", "Vijnanamaya"], correct: 2 },
    { question: "“Idea of Self” in Indian philosophy is called:", options: ["Atman", "Mana", "Jiva", "Prakriti"], correct: 2 },
    // 41 to 50 D (Correct option is index 3 in the options array)
    { question: "Indian theories of happiness integrate:", options: ["Physical health only", "Materialism", "Cognitive science only", "Physical, mental, spiritual dimensions"], correct: 3 },
    { question: "Bliss body is experienced in:", options: ["Manomaya Kosha", "Pranamaya Kosha", "Vijnanamaya Kosha", "Anandamaya Kosha"], correct: 3 },
    { question: "Which kosha deals with life energy and prana?", options: ["Manomaya", "Annamaya", "Anandamaya", "Pranamaya"], correct: 3 },
    { question: "Ethical living enhances happiness by:", options: ["Weakening intellect", "Creating imbalance", "Ignoring consciousness", "Strengthening Vijnanamaya Kosha"], correct: 3 },
    { question: "Panch Kosh encourages balance between:", options: ["Wealth and fame", "Ego and desire", "Power and control", "Body, mind, and spirit"], correct: 3 },
    { question: "Indian psychology emphasizes:", options: ["Avoidance coping", "Hedonic pleasure", "Materialism", "Inner transformation"], correct: 3 },
    { question: "Which kosha is most subtle?", options: ["Pranamaya", "Annamaya", "Vijnanamaya", "Anandamaya"], correct: 3 },
    { question: "Happiness as per Vedanta is:", options: ["A temporary state", "Purely external", "Dependent only on others", "Our true nature"], correct: 3 },
    { question: "Stages of happiness align with:", options: ["Classical conditioning", "Behavior modification", "Psychoanalysis", "Maslow’s hierarchy of needs"], correct: 3 },
    { question: "Panch Kosh theory teaches that real joy is:", options: ["Bought externally", "Competitive", "Hedonic only", "Inner and self-discovered"], correct: 3 },
    // 51 to 60 A
    { question: "Meditation primarily improves:", options: ["Emotional regulation", "Sleep deprivation", "Anger outbursts", "Muscle growth"], correct: 0 },
    { question: "Dance as a well-being practice helps:", options: ["Release endorphins", "Suppress creativity", "Decrease social bonds", "Reduce flexibility"], correct: 0 },
    { question: "Games contribute to well-being by:", options: ["Promoting teamwork and joy", "Creating isolation", "Increasing stress", "Causing conflict"], correct: 0 },
    { question: "Regular meditation affects which part of brain positively?", options: ["Prefrontal cortex", "Amygdala enlargement", "Spinal cord only", "Occipital lobe only"], correct: 0 },
    { question: "Mind-body practices improve:", options: ["Parasympathetic activation", "Cortisol spike", "Chronic anxiety levels", "Insomnia severity"], correct: 0 },
    { question: "Physical movement like dance supports:", options: ["Emotional expression", "Suppressed feelings", "Increased rigidity", "Social withdrawal"], correct: 0 },
    { question: "Mindful breathing enhances:", options: ["Focus and presence", "Rumination", "Distracted thinking", "Avoidance behavior"], correct: 0 },
    { question: "Games in psychology sessions help:", options: ["Build group cohesion", "Break trust", "Cause competition only", "Encourage hostility"], correct: 0 },
    { question: "Meditation practices are linked with:", options: ["Reduced blood pressure", "Increased hypertension", "Increased stress hormones", "Sleep disorders"], correct: 0 },
    { question: "Regular dancing promotes:", options: ["Dopamine release", "Social isolation", "Fear response", "Boredom"], correct: 0 },
    // 61 to 70 B
    { question: "Meditation encourages:", options: ["Disconnection", "Self-awareness", "Ego inflation", "Anxiety"], correct: 1 },
    { question: "Dance therapy is used to:", options: ["Increase stress", "Improve mood", "Isolate participants", "Reduce self-esteem"], correct: 1 },
    { question: "Group games are effective because they:", options: ["Promote competition", "Improve social skills", "Cause disunity", "Increase aggression"], correct: 1 },
    { question: "Meditation is known to:", options: ["Distract from reality", "Reduce stress", "Raise cortisol", "Induce fear"], correct: 1 },
    { question: "Dance supports psychological health by:", options: ["Creating fatigue", "Boosting confidence", "Lowering self-image", "Increasing shame"], correct: 1 },
    { question: "Mindfulness practices strengthen:", options: ["Impulsivity", "Attention control", "Stress response", "Panic"], correct: 1 },
    { question: "Games in workshops encourage:", options: ["Social withdrawal", "Collaboration", "Negative attitudes", "Conflicts"], correct: 1 },
    { question: "Regular practice of meditation improves:", options: ["Distractibility", "Emotional stability", "Mood swings", "Aggression"], correct: 1 },
    { question: "Dance and movement therapy can:", options: ["Isolate emotions", "Release trauma", "Repress feelings", "Cause anxiety"], correct: 1 },
    { question: "Mindful games enhance:", options: ["Overthinking", "Positive interaction", "Peer conflict", "Disengagement"], correct: 1 },
    // 71 to 80 C
    { question: "Laughter yoga increases:", options: ["Stress hormones", "Sadness", "Endorphins", "Fatigue"], correct: 2 },
    { question: "Mindfulness helps:", options: ["Distraction", "Avoidance", "Present-moment awareness", "Emotional suppression"], correct: 2 },
    { question: "Guided visualization is used to:", options: ["Increase anxiety", "Reduce clarity", "Foster relaxation", "Create stress"], correct: 2 },
    { question: "Group myth-busting promotes:", options: ["Rumors", "Misinformation", "Critical thinking", "Ignorance"], correct: 2 },
    { question: "Anandamaya kosha reflection develops:", options: ["External focus", "Material desires", "Inner bliss awareness", "Stress"], correct: 2 },
    { question: "Dancing with existence symbolizes:", options: ["Chaos", "Disconnection", "Flow with life", "Resistance"], correct: 2 },
    { question: "Mindfulness-based stress reduction (MBSR) was developed by:", options: ["Freud", "Jung", "Jon Kabat-Zinn", "Skinner"], correct: 2 },
    { question: "Laughter yoga sessions are designed to:", options: ["Increase anger", "Cause sadness", "Reduce stress", "Decrease immunity"], correct: 2 },
    { question: "Guided imagery can help in:", options: ["Heightening fear", "Causing trauma", "Pain management", "Confusion"], correct: 2 },
    { question: "Mindfulness training improves:", options: ["Restlessness", "Emotional reactivity", "Self-regulation", "Panic"], correct: 2 },
    // 81 to 90 D
    { question: "Mindfulness develops:", options: ["Rumination", "Anxiety", "Stress", "Focus"], correct: 3 },
    { question: "Laughter yoga promotes:", options: ["Sadness", "Suppressed emotions", "Anger", "Joy"], correct: 3 },
    { question: "Group myth-busting eliminates:", options: ["Truth", "Insight", "Clarity", "False beliefs"], correct: 3 },
    { question: "Anandamaya kosha reflection leads to:", options: ["Ego inflation", "Discontent", "Distraction", "Self-realization"], correct: 3 },
    { question: "Dancing with existence helps:", options: ["Cause tension", "Increase rigidity", "Promote fear", "Encourage spontaneity"], correct: 3 },
    { question: "Guided visualization is commonly applied for:", options: ["Heightened stress", "Restlessness", "Panic", "Relaxation"], correct: 3 },
    { question: "Laughter therapy increases:", options: ["Cortisol", "Depression", "Fear", "Social bonding"], correct: 3 },
    { question: "Mindfulness reduces:", options: ["Happiness", "Gratitude", "Focus", "Anxiety"], correct: 3 },
    { question: "Group experiential sessions improve:", options: ["Isolation", "Suspicion", "Distrust", "Cohesion"], correct: 3 },
    { question: "Laughter yoga contributes to:", options: ["Fatigue", "Conflict", "Sadness", "Emotional release"], correct: 3 },
    // 91 to 100 A
    { question: "Mindfulness practices encourage:", options: ["Acceptance", "Judgment", "Resistance", "Avoidance"], correct: 0 },
    { question: "Visualization helps to:", options: ["Create mental imagery", "Destroy focus", "Increase fear", "Confuse mind"], correct: 0 },
    { question: "Laughter yoga lowers:", options: ["Cortisol", "Dopamine", "Oxytocin", "Serotonin"], correct: 0 },
    { question: "Mindful movement promotes:", options: ["Body awareness", "Disconnection", "Injury", "Stress"], correct: 0 },
    { question: "Games in workshops teach:", options: ["Cooperation", "Mistrust", "Anxiety", "Aggression"], correct: 0 },
    { question: "Regular mindfulness practice strengthens:", options: ["Emotional intelligence", "Anger", "Fear response", "Restlessness"], correct: 0 },
    { question: "Group reflection activities foster:", options: ["Empathy", "Judgment", "Conflict", "Misunderstanding"], correct: 0 },
    { question: "Dancing with existence encourages:", options: ["Creativity", "Stiffness", "Isolation", "Stress"], correct: 0 },
    { question: "Visualization exercises reduce:", options: ["Stress", "Anxiety levels", "Trust", "Resilience"], correct: 0 },
    { question: "Mindfulness sessions are aimed at:", options: ["Emotional balance", "Confusion", "Chaos", "Anger"], correct: 0 }
];

const quizContainer = document.getElementById('quiz');
const resultsContainer = document.getElementById('results');
const submitButton = document.getElementById('submit');

// Create a new array to store the shuffled quiz data
let shuffledQuizData = [];

function setupQuiz() {
    // 1. Shuffle the order of all questions
    shuffledQuizData = shuffleArray([...originalQuizData]);

    // 2. Shuffle the options within each question and store the new correct index
    shuffledQuizData = shuffledQuizData.map(q => {
        const correctOptionValue = q.options[q.correct];
        const shuffledOptions = shuffleArray([...q.options]);
        
        // Find the new index of the correct option after shuffling
        const newCorrectIndex = shuffledOptions.findIndex(option => option === correctOptionValue);
        
        return {
            question: q.question,
            options: shuffledOptions,
            correct: newCorrectIndex, // Store the new index
            originalCorrect: q.correct // Keep the original for reference (optional)
        };
    });
}

function buildQuiz() {
    quizContainer.innerHTML = ''; // Clear previous content
    shuffledQuizData.forEach((q, index) => {
        const questionNumber = index + 1;
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('question');
        questionDiv.innerHTML = `<h3>${questionNumber}. ${q.question}</h3><div class="options"></div>`;
        
        const optionsDiv = questionDiv.querySelector('.options');
        q.options.forEach((option, optionIndex) => {
            const letter = indexToLetter(optionIndex);
            const inputId = `q${questionNumber}-o${optionIndex}`;

            optionsDiv.innerHTML += `
                <label for="${inputId}">
                    <input type="radio" name="question${questionNumber}" id="${inputId}" value="${optionIndex}">
                    ${letter}) ${option}
                </label>
            `;
        });

        quizContainer.appendChild(questionDiv);
    });
}

function showResults() {
    const questions = quizContainer.querySelectorAll('.question');
    let score = 0;

    questions.forEach((questionDiv, index) => {
        const q = shuffledQuizData[index];
        const questionNumber = index + 1;
        const optionsDiv = questionDiv.querySelector('.options');
        const selector = `input[name=question${questionNumber}]:checked`;
        const userAnswerElement = optionsDiv.querySelector(selector);
        
        // Clear previous feedback
        optionsDiv.querySelectorAll('.feedback-correct, .feedback-incorrect').forEach(el => el.remove());

        // Get the correct answer letter (based on the *shuffled* options)
        const correctAnswerLetter = indexToLetter(q.correct);
        
        // Highlight the correct answer label
        const correctAnswerLabel = optionsDiv.querySelectorAll('label')[q.correct];
        
        if (userAnswerElement) {
            const userAnswerIndex = parseInt(userAnswerElement.value);
            const userAnswerLetter = indexToLetter(userAnswerIndex);
            
            // Disable all radio buttons
            optionsDiv.querySelectorAll(`input[name=question${questionNumber}]`).forEach(input => input.disabled = true);
            
            if (userAnswerIndex === q.correct) {
                score++;
                // Add a plus mark and highlight the user's correct choice
                correctAnswerLabel.innerHTML += `<span class="feedback-correct"> (Correct! ✅)</span>`;
            } else {
                // Highlight user's incorrect choice and the correct answer
                const incorrectAnswerLabel = optionsDiv.querySelectorAll('label')[userAnswerIndex];
                
                incorrectAnswerLabel.innerHTML += `<span class="feedback-incorrect"> (Your Answer: ${userAnswerLetter})</span>`;
                correctAnswerLabel.innerHTML += `<span class="feedback-correct"> (Correct Answer: ${correctAnswerLetter} ✅)</span>`;
            }
        } else {
            // No answer selected, just show the correct answer
            correctAnswerLabel.innerHTML += `<span class="feedback-correct"> (Correct Answer: ${correctAnswerLetter} ✅)</span>`;
        }
    });

    // Display the final score
    resultsContainer.innerHTML = `You scored ${score} out of ${shuffledQuizData.length}.`;
    resultsContainer.style.display = 'block';

    // Disable the submit button after showing results
    submitButton.disabled = true;
}

// 1. Setup the quiz (shuffle questions and options)
setupQuiz();

// 2. Build and display the quiz
buildQuiz();

// 3. Event listener for the submit button
submitButton.addEventListener('click', showResults);
