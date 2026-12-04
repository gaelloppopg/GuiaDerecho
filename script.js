document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LÓGICA DEL MENÚ LATERAL (SIDEBAR) ---
    const sidebar = document.getElementById('sidebar');
    const openBtn = document.getElementById('open-sidebar');
    const closeBtn = document.getElementById('close-sidebar');
    const overlay = document.getElementById('overlay');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');

    function toggleMenu() {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    }

    openBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Navegación entre secciones
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remover clases activas
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active-section'));
            
            // Añadir clase activa al clickeado
            item.classList.add('active');
            const targetId = item.getAttribute('href').substring(1);
            document.getElementById(targetId).classList.add('active-section');
            
            // Cerrar menú en móvil al seleccionar
            if (window.innerWidth < 992) {
                toggleMenu();
            }
            
            // Resetear scroll al inicio de la sección
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // --- 2. MODO OSCURO ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // --- 3. BARRA DE PROGRESO DE LECTURA ---
    window.onscroll = function() {
        var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        var scrolled = (winScroll / height) * 100;
        document.getElementById("myBar").style.width = scrolled + "%";
    };

    // --- 4. ACORDEONES ---
    const accordions = document.querySelectorAll(".accordion");
    accordions.forEach(acc => {
        acc.addEventListener("click", function() {
            this.classList.toggle("active-acc");
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });

    // --- 5. TARJETAS FLIP (Para Móviles) ---
    // En PC funciona con :hover (CSS), pero en móvil necesitamos un click
    const flipCards = document.querySelectorAll('.flip-card');
    flipCards.forEach(card => {
        card.addEventListener('click', function() {
            // Solo activar en pantallas táctiles/pequeñas
            if (window.innerWidth < 992) {
                this.classList.toggle('flipped');
            }
        });
    });

    // --- 6. LÓGICA DEL QUIZ ---
    const quizData = [
        {
            question: "¿Cuál es el elemento de existencia que, si falta, provoca que el contrato 'no nazca' (Inexistencia)?",
            options: ["La Capacidad", "La Solemnidad", "La Licitud", "La Forma"],
            correct: 1 // Índice de la respuesta correcta (0-based)
        },
        {
            question: "¿Qué vicio del consentimiento se define como 'Engaño para inducir al error'?",
            options: ["Error", "Mala Fe", "Dolo", "Violencia"],
            correct: 2
        },
        {
            question: "El 'Domicilio Voluntario' se adquiere generalmente tras residir en un lugar por:",
            options: ["1 año", "6 meses", "2 años", "3 meses"],
            correct: 1
        },
        {
            question: "¿Qué tipo de capacidad se tiene desde el nacimiento hasta los 18 años?",
            options: ["Capacidad de Ejercicio", "Capacidad de Goce", "Capacidad Legal", "Capacidad Volitiva"],
            correct: 1
        },
        {
            question: "Si un contrato tiene un objeto ilícito (ej. cometer un delito), ¿qué ocurre?",
            options: ["Es válido si hay consentimiento", "Es anulable por error", "Tiene Nulidad Absoluta", "Es inexistente por falta de forma"],
            correct: 2
        }
    ];

    const quizContainer = document.getElementById('quiz-container');
    const progressBar = document.getElementById('quiz-progress-bar');
    const scoreElement = document.getElementById('quiz-score');
    
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function loadQuestion() {
        answered = false;
        if (currentQuestion >= quizData.length) {
            showResults();
            return;
        }

        const q = quizData[currentQuestion];
        quizContainer.innerHTML = `
            <div class="quiz-question">${currentQuestion + 1}. ${q.question}</div>
            <div class="quiz-options">
                ${q.options.map((opt, index) => `
                    <div class="quiz-option" onclick="selectOption(${index}, ${q.correct}, this)">${opt}</div>
                `).join('')}
            </div>
        `;
        
        // Actualizar barra de progreso del quiz
        const progressPercent = (currentQuestion / quizData.length) * 100;
        progressBar.style.width = progressPercent + "%";
    }

    // Función global para que el HTML pueda llamarla
    window.selectOption = function(selectedIndex, correctIndex, element) {
        if (answered) return; // Evitar doble clic
        answered = true;

        const options = document.querySelectorAll('.quiz-option');
        
        if (selectedIndex === correctIndex) {
            element.classList.add('correct');
            score++;
            scoreElement.innerText = `Puntuación: ${score} / ${quizData.length}`;
        } else {
            element.classList.add('incorrect');
            // Mostrar la correcta
            options[correctIndex].classList.add('correct');
        }

        // Deshabilitar clics visualmente
        options.forEach(opt => opt.style.cursor = 'default');

        // Pasar a la siguiente pregunta después de 1.5 segundos
        setTimeout(() => {
            currentQuestion++;
            loadQuestion();
        }, 1500);
    };

    function showResults() {
        progressBar.style.width = "100%";
        quizContainer.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <h3 style="color: var(--secondary); font-size: 1.5rem; margin-bottom: 10px;">¡Quiz Completado!</h3>
                <p style="font-size: 1.2rem;">Tu puntuación final es: <strong>${score} de ${quizData.length}</strong></p>
                <button class="quiz-btn" onclick="resetQuiz()">Volver a Intentar</button>
            </div>
        `;
    }

    window.resetQuiz = function() {
        currentQuestion = 0;
        score = 0;
        scoreElement.innerText = `Puntuación: 0 / ${quizData.length}`;
        loadQuestion();
    };

    // Iniciar el quiz
    if(quizContainer) {
        loadQuestion();
    }
});