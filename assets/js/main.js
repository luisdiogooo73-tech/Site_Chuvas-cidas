window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.getElementById('scrollProgress').style.width = progress + '%';
    document.getElementById('backToTop').style.display = scrollTop > 300 ? 'block' : 'none';
});

function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
}
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('active');
        document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
    });
});

const animateElements = document.querySelectorAll('.animate');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.2 });
animateElements.forEach(el => observer.observe(el));

const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    el.textContent = current.toFixed(1);
                    requestAnimationFrame(updateCounter);
                } else {
                    el.textContent = target;
                }
            };
            updateCounter();
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
counters.forEach(counter => counterObserver.observe(counter));

const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.2 });
timelineItems.forEach(item => timelineObserver.observe(item));

const steps = [
    { icon: '🏭', title: 'Emissão de Poluentes', text: 'Indústrias, veículos e termelétricas liberam dióxido de enxofre (SO₂) e óxidos de nitrogênio (NOₓ) na atmosfera.' },
    { icon: '💨', title: 'Reação com Vapor d\'Água', text: 'Na atmosfera, esses gases reagem com o vapor d\'água, formando ácidos fracos.' },
    { icon: '⚗️', title: 'Formação dos Ácidos Fortes', text: 'O SO₂ é oxidado a trióxido de enxofre (SO₃) e reage com água formando ácido sulfúrico (H₂SO₄). Já os NOₓ formam ácido nítrico (HNO₃).' },
    { icon: '🌧️', title: 'Precipitação Ácida', text: 'Esses ácidos se dissolvem nas gotículas de chuva, neblina ou neve, que caem na superfície terrestre.' },
    { icon: '🌱', title: 'Deposição no Solo', text: 'A água ácida atinge o solo, corpos d\'água e vegetação, alterando o pH e liberando metais tóxicos como alumínio.' },
    { icon: '⚠️', title: 'Impactos Ambientais', text: 'Ocorre acidificação de lagos, danos às raízes das plantas, corrosão de monumentos de calcário e mármore e desequilíbrio dos ecossistemas.' }
];

let currentStep = 0;
const stepDisplay = document.getElementById('stepDisplay');
const dotsContainer = document.getElementById('progressDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function renderStep(index) {
    const step = steps[index];
    stepDisplay.innerHTML = `<div class="step-icon">${step.icon}</div><h3>${index + 1}. ${step.title}</h3><p>${step.text}</p>`;
    stepDisplay.style.animation = 'none';
    void stepDisplay.offsetWidth;
    stepDisplay.style.animation = 'fadeInUp 0.5s ease';
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === steps.length - 1;
    nextBtn.textContent = index === steps.length - 1 ? 'Concluir' : 'Próximo →';
    stepDisplay.setAttribute('aria-label', `Passo ${index + 1} de ${steps.length}: ${step.title}`);
}

function changeStep(direction) {
    currentStep = Math.min(Math.max(currentStep + direction, 0), steps.length - 1);
    renderStep(currentStep);
}

steps.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('role', 'button');
    dot.setAttribute('aria-label', `Ir para passo ${i + 1}`);
    dot.addEventListener('click', () => { currentStep = i; renderStep(currentStep); });
    dotsContainer.appendChild(dot);
});
renderStep(0);

const phData = [
    { pH: 0, label: 'Ácido de bateria', color: '#d32f2f' },
    { pH: 1, label: 'Suco gástrico', color: '#e53935' },
    { pH: 2, label: 'Suco de limão', color: '#ef5350' },
    { pH: 3, label: 'Vinagre', color: '#f44336' },
    { pH: 4, label: 'Chuva ácida', color: '#ff7043' },
    { pH: 5, label: 'Chuva normal', color: '#ffa726' },
    { pH: 6, label: 'Leite', color: '#ffee58' },
    { pH: 7, label: 'Água pura', color: '#66bb6a' },
    { pH: 8, label: 'Água do mar', color: '#4caf50' },
    { pH: 9, label: 'Bicarbonato', color: '#26a69a' },
    { pH: 10, label: 'Leite de magnésia', color: '#00897b' },
    { pH: 11, label: 'Amônia', color: '#00695c' },
    { pH: 12, label: 'Água sanitária', color: '#004d40' },
    { pH: 13, label: 'Soda cáustica', color: '#1b5e20' },
    { pH: 14, label: 'Base forte', color: '#0d5302' }
];

const phBar = document.getElementById('phBar');
const phDetail = document.getElementById('phDetail');

phData.forEach(item => {
    const segment = document.createElement('div');
    segment.className = 'ph-segment';
    segment.style.backgroundColor = item.color;
    segment.textContent = item.pH;
    segment.setAttribute('aria-label', `pH ${item.pH}: ${item.label}`);
    segment.addEventListener('mouseenter', () => {
        phDetail.innerHTML = `<strong>pH ${item.pH}:</strong> ${item.label}`;
    });
    segment.addEventListener('focus', () => {
        phDetail.innerHTML = `<strong>pH ${item.pH}:</strong> ${item.label}`;
    });
    segment.setAttribute('tabindex', '0');
    phBar.appendChild(segment);
});

function toggleFAQ(element) {
    const item = element.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    if (!isActive) {
        item.classList.add('active');
        element.setAttribute('aria-expanded', 'true');
    }
}

document.querySelectorAll('.slider-container').forEach(container => {
    const afterImg = container.querySelector('.after-img');
    const handle = container.querySelector('.slider-handle');
    let isDragging = false;

    function updateSlider(clientX) {
        const rect = container.getBoundingClientRect();
        let x = clientX - rect.left;
        x = Math.max(0, Math.min(x, rect.width));
        const percent = (x / rect.width) * 100;
        afterImg.style.clipPath = `inset(0 0 0 ${percent}%)`;
        handle.style.left = percent + '%';
        handle.setAttribute('aria-valuenow', Math.round(percent));
    }

    container.addEventListener('mousedown', (e) => { e.preventDefault(); isDragging = true; updateSlider(e.clientX); });
    window.addEventListener('mousemove', (e) => { if (isDragging) { e.preventDefault(); updateSlider(e.clientX); } });
    window.addEventListener('mouseup', () => { isDragging = false; });

    container.addEventListener('touchstart', (e) => { e.preventDefault(); isDragging = true; updateSlider(e.touches[0].clientX); }, { passive: false });
    window.addEventListener('touchmove', (e) => { if (isDragging) { e.preventDefault(); updateSlider(e.touches[0].clientX); } }, { passive: false });
    window.addEventListener('touchend', () => { isDragging = false; });

    handle.setAttribute('tabindex', '0');
    handle.addEventListener('keydown', (e) => {
        const current = parseFloat(handle.getAttribute('aria-valuenow'));
        let newPercent = current;
        if (e.key === 'ArrowLeft') newPercent = Math.max(0, current - 5);
        if (e.key === 'ArrowRight') newPercent = Math.min(100, current + 5);
        if (newPercent !== current) {
            e.preventDefault();
            const rect = container.getBoundingClientRect();
            const x = rect.left + (newPercent / 100) * rect.width;
            updateSlider(x);
        }
    });

    updateSlider(container.getBoundingClientRect().left + container.offsetWidth / 2);
});
