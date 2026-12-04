document.addEventListener('DOMContentLoaded', () => {
    const quizData = [
        { question: "¿Cuál es la diferencia principal entre Acto y Hecho Jurídico?", options: ["El Acto es natural, el Hecho es humano", "El Acto tiene voluntad/intención, el Hecho no", "El Hecho genera obligaciones, el Acto no", "No hay diferencia"], correct: 1, explanation: "El Acto Jurídico requiere la manifestación de la voluntad (intención). El Hecho Jurídico son sucesos donde la ley atribuye efectos sin importar la voluntad." },
        { question: "¿Qué tipo de capacidad tiene una persona desde que nace hasta los 18 años?", options: ["Capacidad de Ejercicio", "Capacidad de Goce", "Capacidad Legal Absoluta", "Capacidad Volitiva"], correct: 1, explanation: "La Capacidad de Goce es la aptitud para ser titular de derechos, se tiene desde el nacimiento. La de Ejercicio se adquiere a los 18 años." },
        { question: "El 'Domicilio Voluntario' se adquiere generalmente tras residir en un lugar por:", options: ["3 meses", "6 meses", "1 año", "2 años"], correct: 1, explanation: "El domicilio voluntario se establece cuando una persona reside habitualmente en un lugar con el propósito de establecerse, lo que la ley presume tras 6 meses." },
        { question: "¿Cuál de estos NO es un atributo de la persona?", options: ["Nombre", "Patrimonio", "Estado Civil", "Salario"], correct: 3, explanation: "El salario es una percepción económica, no un atributo de la personalidad. Los atributos son: Nombre, Domicilio, Patrimonio, Nacionalidad y Estado Civil." },
        { question: "El patrimonio es 'necesario', lo que significa que:", options: ["Solo aplica a ricos", "Se aplica incluso si solo hay deudas", "Se puede renunciar a él", "Es transferible a otra persona"], correct: 1, explanation: "La necesariedad implica que toda persona tiene patrimonio, incluso si su contenido son solo deudas. No se puede renunciar a él." },
        { question: "¿Qué elemento de existencia, si falta, provoca que el contrato 'no nazca' (Inexistencia)?", options: ["La Capacidad", "La Solemnidad", "La Licitud", "La Forma"], correct: 1, explanation: "La Solemnidad es un elemento de existencia. Si la ley exige una forma solemne y no se cumple, el acto no nace a la vida jurídica." },
        { question: "¿Qué vicio del consentimiento se define como 'Engaño para inducir al error'?", options: ["Error", "Mala Fe", "Dolo", "Violencia"], correct: 2, explanation: "El Dolo es el engaño o maquinación para que una persona celebre un acto jurídico que, sin él, no habría celebrado." },
        { question: "La 'Lesión' como vicio del consentimiento implica:", options: ["Un daño físico", "Explotación de la necesidad o ignorancia", "Un error de cálculo", "Amenazas verbales"], correct: 1, explanation: "La Lesión se configura cuando una persona se aprovecha de la necesidad, miseria o ignorancia de otra para obtener una ventaja desproporcionada." },
        { question: "Si un contrato tiene un objeto ilícito (ej. cometer un delito), ¿qué ocurre?", options: ["Es válido si hay consentimiento", "Es anulable por error", "Tiene Nulidad Absoluta", "Es inexistente por falta de forma"], correct: 2, explanation: "La licitud es un elemento de validez. Si el objeto es ilícito, el contrato tiene nulidad absoluta, no puede ser validado por voluntad de las partes." },
        { question: "La 'Falta de Forma' en un contrato que ya nació provoca:", options: ["Inexistencia", "Nulidad Relativa", "Nulidad Absoluta", "Validez plena"], correct: 1, explanation: "Si el contrato nació pero carece de la forma legal exigida, es anulable (nulidad relativa). A menudo es subsanable otorgando la forma debida." },
        { question: "El Tutor actúa cuando la persona:", options: ["Es mayor de edad", "Tiene capacidad de ejercicio", "No tiene capacidad de obrar (minoría/patria potestad)", "Quiere emanciparse"], correct: 2, explanation: "El tutor representa legalmente a menores de edad o personas con incapacidad declarada judicialmente, actuando en su nombre." },
        { question: "¿Qué tipo de domicilio se designa libremente para cumplir obligaciones específicas?", options: ["Domicilio Legal", "Domicilio Voluntario", "Domicilio Convencional", "Residencia"], correct: 2, explanation: "El domicilio convencional es el que las partes designan en un contrato para el cumplimiento de obligaciones específicas." },
        { question: "La nacionalidad por naturalización en México requiere residir en el país por:", options: ["2 años", "3 años", "5 años", "10 años"], correct: 2, explanation: "Se requieren 5 años de residencia inmediata anterior a la solicitud para la naturalización." },
        { question: "El concubinato se reconoce legalmente tras:", options: ["1 año de convivencia", "2 años de convivencia o tener un hijo", "3 años de convivencia", "Solo con matrimonio"], correct: 1, explanation: "El concubinato requiere 2 años de convivencia constante o haber procreado un hijo en común." },
        { question: "¿Cuál es el elemento de validez que se refiere a que el consentimiento no esté contaminado?", options: ["Capacidad Legal", "Ausencia de Vicios", "Licitud del Objeto", "Forma"], correct: 1, explanation: "La ausencia de vicios (error, dolo, mala fe, violencia, lesión) garantiza que la voluntad sea libre y consciente." },
        { question: "¿Qué es la 'Residencia' en términos jurídicos?", options: ["El lugar donde vive permanentemente", "La estancia física momentánea", "El domicilio legal", "El domicilio convencional"], correct: 1, explanation: "La residencia es la estancia física momentánea. No confundir con el domicilio, que es el lugar donde la ley presume que reside para efectos legales." },
        { question: "Un 'Apatriada' es una persona que:", options: ["Tiene doble nacionalidad", "No tiene nacionalidad", "Es refugiada", "Es migrante"], correct: 1, explanation: "El apátrida es la persona que no es considerada como nacional por ningún Estado conforme a su legislación." },
        { question: "¿Cuál es un requisito para la naturalización mexicana?", options: ["Tener 18 años", "Aprobar un examen de historia y español", "Ser inversionista", "Tener familia mexicana"], correct: 1, explanation: "Se requiere acreditar conocimiento del español, historia y cultura de México, además de antecedentes penales limpios." },
        { question: "¿Qué es el 'Domicilio Legal'?", options: ["El que las partes eligen", "El que la ley fija para que una persona ejerza sus derechos", "El lugar de vacaciones", "El lugar de trabajo"], correct: 1, explanation: "El domicilio legal es el lugar que la ley fija para que una persona ejerza sus derechos y obligaciones (ej. el de los menores es el de sus padres)." },
        { question: "¿Puede una persona renunciar a su nacionalidad mexicana?", options: ["Sí, voluntariamente", "No, es inalienable", "Solo si se naturaliza en otro país", "Solo por matrimonio"], correct: 0, explanation: "La nacionalidad mexicana se puede perder por adquisición voluntaria de otra nacionalidad, renuncia expresa o sumisión a potencia extranjera." },
        { question: "El 'Dolo' se diferencia del 'Error' porque:", options: ["El error es intencional", "El dolo es un engaño intencional", "Son lo mismo", "El dolo no afecta el consentimiento"], correct: 1, explanation: "El Error es una falsa apreciación de la realidad (puede ser espontáneo). El Dolo es el engaño intencional para inducir a error." },
        { question: "¿Qué vicio del consentimiento implica coacción física o moral?", options: ["Lesión", "Mala Fe", "Violencia", "Error"], correct: 2, explanation: "La Violencia es el acto por el cual se ejerce coacción física o moral para obligar a una persona a celebrar un acto jurídico." },
        { question: "La 'Mala Fe' como vicio se refiere a:", options: ["Un error de cálculo", "Disimulación del error conocido", "Amenazas", "Explotación económica"], correct: 1, explanation: "La Mala Fe es la disimulación del error conocido, es decir, saber que algo está mal y ocultarlo para beneficiarse." },
        { question: "¿Qué elemento de existencia se refiere a la materia del contrato?", options: ["Consentimiento", "Objeto", "Solemnidad", "Forma"], correct: 1, explanation: "El Objeto es la cosa o servicio que se da, se hace o se abstiene de hacer. Debe ser posible y lícito." },
        { question: "Si falta el consentimiento en un contrato, ¿qué ocurre?", options: ["Es nulo de pleno derecho", "Es inexistente", "Es anulable", "Es válido"], correct: 1, explanation: "El consentimiento es un elemento de existencia. Sin él, el contrato no nace, es inexistente." },
        { question: "¿Cuál es una obligación de 'No Hacer'?", options: ["Pintar una casa", "Entregar un auto", "No trabajar para la competencia", "Pagar una deuda"], correct: 2, explanation: "Las obligaciones de no hacer consisten en una abstención. Ej: cláusula de exclusividad." },
        { question: "En el comodato, el préstamo es:", options: ["Con intereses", "Gratuito", "De dinero", "Con garantía"], correct: 1, explanation: "El comodato es un préstamo de uso gratuito de una cosa no fungible." },
        { question: "La Nulidad Absoluta se caracteriza por:", options: ["Ser subsanable", "Violar normas de orden público", "Ser pedida solo por una parte", "No requerir declaración judicial"], correct: 1, explanation: "La nulidad absoluta se produce por violación de normas de orden público o ilicitud, no es subsanable." },
        { question: "La Inexistencia de un acto jurídico ocurre cuando:", options: ["Falta un elemento de validez", "Falta un elemento de existencia", "Hay error en el consentimiento", "Hay dolo"], correct: 1, explanation: "La inexistencia ocurre cuando falta un elemento de existencia (consentimiento, objeto o solemnidad)." },
        { question: "El 'Curador' se diferencia del 'Tutor' porque:", options: ["El curador es para menores", "El curador complementa la capacidad de mayores", "El tutor es para mayores", "No hay diferencia"], correct: 1, explanation: "El tutor representa a menores; el curador complementa la capacidad de mayores de edad con discapacidad o declarados incapaces." }
    ];

    const quizContainer = document.getElementById('quiz-container');
    const progressBar = document.getElementById('quiz-progress-bar');
    const scoreElement = document.getElementById('quiz-score');
    
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = new Array(quizData.length).fill(null); // Guarda respuestas
    let answered = new Array(quizData.length).fill(false);

    function loadQuestion() {
        const q = quizData[currentQuestion];
        const isAnswered = answered[currentQuestion];
        
        quizContainer.innerHTML = `
            <div class="quiz-question">${currentQuestion + 1}. ${q.question}</div>
            <div class="quiz-options">
                ${q.options.map((opt, index) => {
                    let className = 'quiz-option';
                    if (isAnswered) {
                        if (index === q.correct) className += ' correct';
                        else if (index === userAnswers[currentQuestion]) className += ' incorrect';
                    } else if (index === userAnswers[currentQuestion]) {
                        className += ' selected';
                    }
                    return `<div class="${className}" onclick="selectOption(${index})">${opt}</div>`;
                }).join('')}
            </div>
            <div class="quiz-explanation ${isAnswered ? 'show' : ''}" id="explanation">
                ${isAnswered ? `<strong>${userAnswers[currentQuestion] === q.correct ? '¡Correcto!' : 'Incorrecto.'}</strong> ${q.explanation}` : ''}
            </div>
            <div class="quiz-nav">
                <button class="quiz-btn" onclick="prevQuestion()" ${currentQuestion === 0 ? 'disabled' : ''}>Anterior</button>
                <button class="quiz-btn quiz-btn-next" onclick="nextQuestion()" ${!isAnswered && userAnswers[currentQuestion] === null ? 'disabled' : ''}>Siguiente</button>
            </div>
        `;
        
        const progressPercent = ((currentQuestion + 1) / quizData.length) * 100;
        progressBar.style.width = progressPercent + "%";
        scoreElement.innerText = `Puntuación: ${score} / ${quizData.length}`;
    }

    window.selectOption = function(selectedIndex) {
        if (answered[currentQuestion]) return; // Ya respondió, no cambiar

        const q = quizData[currentQuestion];
        userAnswers[currentQuestion] = selectedIndex;
        answered[currentQuestion] = true;

        if (selectedIndex === q.correct) {
            score++;
        }
        
        loadQuestion(); // Recargar para mostrar colores y explicación
    };

    window.nextQuestion = function() {
        if (currentQuestion < quizData.length - 1) {
            currentQuestion++;
            loadQuestion();
        } else {
            showResults();
        }
    };

    window.prevQuestion = function() {
        if (currentQuestion > 0) {
            currentQuestion--;
            loadQuestion();
        }
    };

    function showResults() {
        progressBar.style.width = "100%";
        let mensaje = score >= 25 ? "¡Excelente! Dominas el tema." : score >= 18 ? "¡Buen trabajo! Repasa algunos puntos." : "Necesitas repasar la guía.";
        quizContainer.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <h3 style="color: var(--secondary); font-size: 1.5rem; margin-bottom: 10px;">¡Quiz Completado!</h3>
                <p style="font-size: 1.2rem; margin-bottom: 15px;">Puntuación final: <strong>${score} de ${quizData.length}</strong></p>
                <p style="margin-bottom: 20px; font-weight: bold; color: ${score >= 18 ? 'var(--success)' : 'var(--accent)'}">${mensaje}</p>
                <button class="quiz-btn" onclick="resetQuiz()">Volver a Intentar</button>
            </div>
        `;
    }

    window.resetQuiz = function() {
        currentQuestion = 0;
        score = 0;
        userAnswers = new Array(quizData.length).fill(null);
        answered = new Array(quizData.length).fill(false);
        loadQuestion();
    };

    if(quizContainer) {
        loadQuestion();
    }
});