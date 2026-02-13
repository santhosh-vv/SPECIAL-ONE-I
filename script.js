document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const mainCard = document.getElementById('main-card');
    const successScreen = document.getElementById('success-screen');
    const bgHearts = document.getElementById('bg-hearts');

    // Create floating hearts background
    function createHearts() {
        const heartCount = 20;
        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.classList.add('heart');
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animation = `float ${5 + Math.random() * 5}s linear infinite`;
                heart.style.fontSize = (1 + Math.random() * 2) + 'rem';
                heart.style.opacity = 0.1 + Math.random() * 0.4;
                bgHearts.appendChild(heart);
            }, i * 300);
        }
    }

    createHearts();

    let yesScale = 1;
    // Logic for moving the "No" button
    const moveNoButton = () => {
        // Increase Yes button size
        yesScale += 0.15;
        yesBtn.style.transform = `scale(${yesScale})`;

        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // Get viewport size
        const vWidth = window.innerWidth;
        const vHeight = window.innerHeight;

        // Define a restricted area (centered box)
        const areaWidth = vWidth * 0.6;
        const areaHeight = vHeight * 0.6;

        const minX = (vWidth - areaWidth) / 2;
        const maxX = minX + areaWidth - btnWidth;
        const minY = (vHeight - areaHeight) / 2;
        const maxY = minY + areaHeight - btnHeight;

        // Generate coordinates within the center area
        let randomX = Math.floor(Math.random() * (maxX - minX)) + minX;
        let randomY = Math.floor(Math.random() * (maxY - minY)) + minY;

        // Apply position
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.zIndex = '9999';
        noBtn.style.margin = '0';

        // Visual feedback for No button
        noBtn.style.transition = 'none';
        setTimeout(() => noBtn.style.transform = 'scale(1)', 100);
    };

    // Move on hover/touch
    noBtn.addEventListener('mouseover', moveNoButton);

    // Modern touch handling
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevents clicking the moving button on mobile
        moveNoButton();
    }, { passive: false });

    // Handle Yes click
    yesBtn.addEventListener('click', () => {
        mainCard.classList.add('hidden');
        successScreen.classList.remove('hidden');

        // Create extra celebration hearts
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = ['❤️', '💖', '💕', '✨', '💓'][Math.floor(Math.random() * 5)];
                heart.classList.add('heart');
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animation = `float ${2 + Math.random() * 2}s ease-out forwards`;
                heart.style.fontSize = (1 + Math.random() * 3) + 'rem';
                bgHearts.appendChild(heart);
                setTimeout(() => heart.remove(), 4000);
            }, i * 50);
        }
    });

    // --- Questions Logic ---
    const startQuestionsBtn = document.getElementById('start-questions');
    const questionsScreen = document.getElementById('questions-screen');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const progressBar = document.getElementById('progress');

    const quizData = [
        {
            question: "When did I first fall for you? 💌",
            options: ["Jan 29", "Beginning of November ", "Dec 6", "I Don't remember 🥴"],
            answer: 2
        },
        {
            question: "What's my favorite thing about you? 😊",
            options: ["Your Smile", "Your Kindness", "Everything", "Your Anger"],
            answer: 3
        },
        {
            question: "Which was that special day you spent with me? 🎁",
            type: "written",
            answer: "first anniversary" // You can change this to the correct date/day!
        },
        {
            question: "How much do I love you? ❤️",
            options: ["A Little", "A Lot", "To the Moon", "Infinite!"],
            answer: 4
        },
        {
            question: "Where did we click this photo? 📸",
            image: "couple.jpg",
            options: ["first meet", "palacode ", "kri", "dharmapuri"],
            answer: 3
        },
        {
            question: "What is one thing you want us to do together in the next 50 years? ✨",
            type: "written",
            answer: ""
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let userAnswers = []; // To store her responses

    startQuestionsBtn.addEventListener('click', () => {
        successScreen.classList.add('hidden');
        questionsScreen.classList.remove('hidden');
        document.getElementById('total-questions').innerText = quizData.length;
        userAnswers = []; // Reset for new attempt
        showQuestion();
    });

    // Gifts Screen Logic
    const laterBtn = document.getElementById('later-btn');
    const giftsScreen = document.getElementById('gifts-screen');
    const backFromGiftsBtn = document.getElementById('back-from-gifts');

    laterBtn.addEventListener('click', () => {
        successScreen.classList.add('hidden');
        giftsScreen.classList.remove('hidden');
    });

    backFromGiftsBtn.addEventListener('click', () => {
        giftsScreen.classList.add('hidden');
        successScreen.classList.remove('hidden');
    });

    // --- Gift 2: Rose Nexus Logic ---
    const letterModal = document.getElementById('letter-modal');
    const bouquetModal = document.getElementById('bouquet-modal');
    const closeLetterBtn = document.getElementById('close-letter');
    const closeBouquetBtn = document.getElementById('close-bouquet');
    const gift2Btn = document.querySelectorAll('.gift-card')[1];
    const bouquetHeart = document.getElementById('bouquet-heart');
    let fireflyInterval;

    const requestModal = document.getElementById('request-modal');
    const closeRequestBtn = document.getElementById('close-request');
    const acceptRequestBtn = document.getElementById('accept-request');

    gift2Btn.addEventListener('click', () => {
        bouquetModal.classList.remove('hidden');
        initFireflies();
    });

    closeLetterBtn.addEventListener('click', () => {
        letterModal.classList.add('hidden');
    });

    document.querySelectorAll('.gift-card')[0].addEventListener('click', () => {
        letterModal.classList.remove('hidden');
    });

    // Gift 3 (Request) Logic
    document.querySelectorAll('.gift-card')[2].addEventListener('click', () => {
        requestModal.classList.remove('hidden');
    });

    closeRequestBtn.addEventListener('click', () => {
        requestModal.classList.add('hidden');
    });

    acceptRequestBtn.addEventListener('click', () => {
        requestModal.classList.add('hidden');
        const finalScreen = document.getElementById('proposal-final');
        finalScreen.classList.remove('hidden');
        // Hide other screens just in case
        giftsScreen.classList.add('hidden');

        // Special floating hearts for the final screen
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '♡';
            heart.classList.add('heart');
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.fontSize = (2 + Math.random() * 3) + 'rem';
            heart.style.color = 'rgba(255, 255, 255, 0.4)';
            heart.style.animation = `pulse ${2 + Math.random() * 2}s infinite alternate`;
            heart.style.zIndex = '1';
            finalScreen.appendChild(heart);
        }
    });

    function initFireflies() {
        const canvas = document.getElementById('fireflies-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const fireflies = [];
        for (let i = 0; i < 50; i++) {
            fireflies.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                s: Math.random() * 2,
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1
            });
        }

        function animate() {
            if (bouquetModal.classList.contains('hidden')) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#ff4d6d';
            fireflies.forEach(f => {
                f.x += f.vx;
                f.y += f.vy;
                if (f.x < 0 || f.x > canvas.width) f.vx *= -1;
                if (f.y < 0 || f.y > canvas.height) f.vy *= -1;
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.s, 0, Math.PI * 2);
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ff4d6d';
                ctx.fill();
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // Parallax Effect
    document.addEventListener('mousemove', (e) => {
        if (bouquetModal.classList.contains('hidden')) return;
        const roseContainer = document.getElementById('rose-parallax');
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        roseContainer.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    bouquetHeart.addEventListener('click', () => {
        // Massive heart bloom
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = ['💖', '✨', '🌹', '💕'][Math.floor(Math.random() * 4)];
                heart.classList.add('heart');
                heart.style.left = (Math.random() * 80 + 10) + 'vw';
                heart.style.top = (Math.random() * 80 + 10) + 'vh';
                heart.style.animation = `pulse 1.5s ease-out forwards`;
                heart.style.fontSize = (1.5 + Math.random() * 2.5) + 'rem';
                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 1500);
            }, i * 30);
        }
    });

    closeBouquetBtn.addEventListener('click', () => {
        bouquetModal.classList.add('hidden');
    });

    // Close modals if clicking outside the card
    window.addEventListener('click', (e) => {
        if (e.target === letterModal) letterModal.classList.add('hidden');
        if (e.target === bouquetModal) bouquetModal.classList.add('hidden');
    });

    function showQuestion() {
        const data = quizData[currentQuestion];
        questionText.innerText = data.question;

        const questionImg = document.getElementById('question-image');
        if (data.image) {
            questionImg.src = data.image;
            questionImg.classList.remove('hidden');
        } else {
            questionImg.classList.add('hidden');
        }

        const optionsContainer = document.getElementById('options-container');
        const writtenContainer = document.getElementById('written-answer-container');
        const writtenInput = document.getElementById('written-answer-input');

        if (data.type === 'written') {
            optionsContainer.classList.add('hidden');
            writtenContainer.classList.remove('hidden');
            writtenInput.value = '';
            writtenInput.focus();
        } else {
            optionsContainer.classList.remove('hidden');
            writtenContainer.classList.add('hidden');
            optionsContainer.innerHTML = '';

            data.options.forEach((option, index) => {
                const btn = document.createElement('button');
                btn.classList.add('option-btn');
                btn.innerText = option;
                btn.addEventListener('click', () => handleOptionClick(index));
                optionsContainer.appendChild(btn);
            });
        }

        const progressPercent = ((currentQuestion) / quizData.length) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }

    // Handle written answer submission
    document.getElementById('submit-written-answer').addEventListener('click', () => {
        const writtenInput = document.getElementById('written-answer-input');
        const userAnswer = writtenInput.value.trim();

        // For opinion questions, any non-empty answer is correct and gives a mark!
        if (userAnswer.length > 0) {
            userAnswers.push({
                question: quizData[currentQuestion].question,
                answer: userAnswer
            });
            handleOptionClick(true);
        } else {
            alert("Please share your thoughts with me! ❤️");
        }
    });

    // Support Enter key for written answer
    document.getElementById('written-answer-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('submit-written-answer').click();
        }
    });

    function handleOptionClick(selectedIndex) {
        const heartPopup = document.getElementById('heart-popup');
        const isCorrect = (typeof selectedIndex === 'boolean')
            ? selectedIndex
            : (selectedIndex === (quizData[currentQuestion].answer - 1));

        // Record Multiple Choice Answer
        if (typeof selectedIndex !== 'boolean') {
            userAnswers.push({
                question: quizData[currentQuestion].question,
                answer: quizData[currentQuestion].options[selectedIndex]
            });
        }

        // Check if correct
        if (isCorrect) {
            score++;
            document.getElementById('current-score').innerText = score;

            // Show big heart popup
            heartPopup.classList.remove('hidden');
            setTimeout(() => heartPopup.classList.add('show'), 10);

            // Hide after a delay and continue
            setTimeout(() => {
                heartPopup.classList.remove('show');
                setTimeout(() => {
                    heartPopup.classList.add('hidden');
                    proceedToNext();
                }, 400);
            }, 800);
        } else {
            // Case: Wrong Answer
            const wrongPopup = document.getElementById('wrong-popup');

            // Show wrong popup
            wrongPopup.classList.remove('hidden');
            setTimeout(() => wrongPopup.classList.add('show'), 10);

            // Hide after a delay and continue
            setTimeout(() => {
                wrongPopup.classList.remove('show');
                setTimeout(() => {
                    wrongPopup.classList.add('hidden');
                    proceedToNext();
                }, 400);
            }, 1200); // Slightly longer delay for the message to be read
        }
    }

    function proceedToNext() {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            showQuestion();
        } else {
            progressBar.style.width = `100%`;
            // Hide the question container and score pill
            document.querySelector('.score-display').classList.add('hidden');
            document.getElementById('question-box').classList.add('hidden');
            document.querySelector('.progress-bar-container').classList.add('hidden');

            const finalScreen = document.getElementById('proposal-final');
            finalScreen.classList.remove('hidden');
            questionsScreen.classList.add('hidden');

            // Find the message box in the final screen to inject the summary
            const messageBox = finalScreen.querySelector('.final-message-box');

            // Create a summary of her answers
            let answersHTML = userAnswers.map(ua => `
                <div style="text-align: left; margin-bottom: 12px; background: rgba(255,255,255,0.5); padding: 12px; border-radius: 15px; border-left: 5px solid var(--primary-pink); font-family: 'Poppins', sans-serif;">
                    <p style="font-size: 0.8rem; font-weight: 600; margin-bottom: 2px; color: #5d4037;">Q: ${ua.question}</p>
                    <p style="font-size: 0.95rem; color: var(--primary-pink); font-weight: 600;">A: ${ua.answer}</p>
                </div>
            `).join('');

            messageBox.innerHTML = `
                <h3 class="message-title" style="font-family: 'Playfair Display', serif; font-size: 1.8rem;">You got ${score}/${quizData.length} right! ❤️</h3>
                <div class="responses-summary" style="max-height: 200px; overflow-y: auto; margin: 15px 0; padding-right: 5px; custom-scrollbar: true;">
                    ${answersHTML}
                </div>
                <p class="message-content" style="font-style: italic; margin-bottom: 15px;">"In your smile, I see something more beautiful than the stars."</p>
                <div class="final-btns" style="display: flex; gap: 10px; justify-content: center;">
                    <button class="btn btn-secondary" id="final-to-gifts" style="padding: 10px 25px; font-size: 1rem;">See my gifts ✨</button>
                </div>
            `;

            document.getElementById('final-to-gifts').addEventListener('click', () => {
                finalScreen.classList.add('hidden');
                giftsScreen.classList.remove('hidden');
            });

        }
    }
});
