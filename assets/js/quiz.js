const perguntas = [
    { pergunta: 'Qual é o principal gás responsável pela formação da chuva ácida?', opcoes: ['Oxigênio (O₂)', 'Dióxido de enxofre (SO₂)', 'Nitrogênio (N₂)', 'Gás carbônico (CO₂)'], correta: 1 },
    { pergunta: 'O pH da chuva ácida é geralmente:', opcoes: ['Acima de 7', 'Exatamente 7', 'Menor que 5,6', 'Entre 6 e 7'], correta: 2 },
    { pergunta: 'Qual ácido é formado quando o SO₂ reage com a água da atmosfera?', opcoes: ['Ácido clorídrico', 'Ácido sulfúrico', 'Ácido acético', 'Ácido nítrico'], correta: 1 },
    { pergunta: 'Qual atividade humana mais contribui para a emissão de óxidos de nitrogênio (NOₓ)?', opcoes: ['Agricultura orgânica', 'Tráfego de veículos', 'Reciclagem de papel', 'Usinas eólicas'], correta: 1 },
    { pergunta: 'A chuva ácida pode causar danos a monumentos de mármore e calcário porque:', opcoes: ['Dissolve o carbonato de cálcio', 'Aumenta a resistência da pedra', 'Cria uma camada protetora', 'Não interage com minerais'], correta: 0 },
    { pergunta: 'Além da chuva, como os poluentes ácidos podem atingir o solo?', opcoes: ['Deposição seca', 'Vulcões', 'Fotossíntese', 'Evaporação'], correta: 0 },
    { pergunta: 'Qual região do mundo é conhecida por ter alta incidência de chuva ácida devido à industrialização?', opcoes: ['Deserto do Saara', 'Sudeste Asiático', 'Europa', 'Antártida'], correta: 2 },
    { pergunta: 'Qual medida ajuda a reduzir a chuva ácida?', opcoes: ['Aumentar a queima de carvão', 'Usar filtros e catalisadores nas chaminés e veículos', 'Desmatar florestas', 'Despejar resíduos em rios'], correta: 1 }
];

let answered = new Array(perguntas.length).fill(false);
let score = 0;

function buildQuiz() {
    const container = document.getElementById('quizContainer');
    container.innerHTML = '';
    perguntas.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'question-card';
        card.id = `question-${index}`;
        let opcoesHTML = '';
        p.opcoes.forEach((opcao, i) => {
            opcoesHTML += `<label class="option"><input type="radio" name="q${index}" value="${i}" onclick="answerQuestion(${index}, ${i})"> ${opcao}</label>`;
        });
        card.innerHTML = `<h3>${index + 1}. ${p.pergunta}</h3>${opcoesHTML}<div class="feedback" id="feedback-${index}"></div>`;
        container.appendChild(card);
    });
    document.getElementById('submitQuiz').style.display = 'inline-block';
    document.getElementById('refazerBtn').style.display = 'none';
    document.getElementById('resultBox').style.display = 'none';
    document.getElementById('resultBox').innerHTML = '';
    document.getElementById('quizProgressBar').style.width = '0%';
    answered.fill(false);
    score = 0;
}

function answerQuestion(qIndex, optIndex) {
    const p = perguntas[qIndex];
    const isCorrect = optIndex === p.correta;
    const card = document.getElementById(`question-${qIndex}`);
    const feedback = document.getElementById(`feedback-${qIndex}`);

    if (!answered[qIndex]) {
        answered[qIndex] = true;
        if (isCorrect) score++;
        const answeredCount = answered.filter(Boolean).length;
        document.getElementById('quizProgressBar').style.width = (answeredCount / perguntas.length) * 100 + '%';
    } else {
        document.querySelectorAll(`#question-${qIndex} .option input`).forEach(inp => inp.disabled = true);
        return;
    }

    if (isCorrect) {
        feedback.textContent = '✓ Correto!';
        feedback.className = 'feedback correct';
        card.classList.add('correct');
        card.classList.remove('incorrect');
    } else {
        feedback.textContent = `✗ Incorreto. Resposta correta: ${p.opcoes[p.correta]}`;
        feedback.className = 'feedback incorrect';
        card.classList.add('incorrect');
        card.classList.remove('correct');
    }

    document.querySelectorAll(`#question-${qIndex} .option input`).forEach(inp => inp.disabled = true);
}

function checkQuiz() {
    const total = perguntas.length;
    const resultBox = document.getElementById('resultBox');
    resultBox.style.display = 'block';
    resultBox.innerHTML = `Você acertou <strong>${score}</strong> de ${total} perguntas. ${score === total ? '🏆 Excelente!' : score >= total/2 ? '👍 Bom trabalho!' : '📚 Continue estudando!'}`;
    document.getElementById('submitQuiz').style.display = 'none';
    document.getElementById('refazerBtn').style.display = 'inline-block';
}

function refazerQuiz() {
    buildQuiz();
    window.scrollTo({ top: document.getElementById('quiz').offsetTop - 80, behavior: 'smooth' });
}

buildQuiz();
