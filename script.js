// ==========================================
// 1. BANCO DE DADOS LOCAL (DATA ARRAYS)
// ==========================================
const PROJETOS_DATA = [
    { titulo: "Hortas Comunitárias", desc: "Transformamos terrenos baldios urbanos em áreas produtivas de cultivo orgânico." },
    { titulo: "Oficinas de Nutrição", desc: "Aulas práticas ensinando a aproveitar ao máximo alimentos naturais e saudáveis." },
    { titulo: "Distribuição Solidária", desc: "Doação semanal de cestas de alimentos para famílias em situação de vulnerabilidade." }
];

const DEPOIMENTOS_DATA = [
    { texto: "O projeto mudou a forma como minha família se alimenta. Hoje colhemos nossa própria comida!", autor: "Maria Silva, Moradora do Bairro" },
    { texto: "Ajudar nas hortas me trouxe um senso de comunidade que eu nunca tinha experimentado antes.", autor: "João Santos, Voluntário" },
    { texto: "As oficinas de nutrição salvaram a saúde do meu filho. Aprendi a cozinhar de verdade.", autor: "Ana Costa, Mãe e Beneficiária" }
];

const FAQ_DATA = [
    { pergunta: "Como posso participar das hortas?", resposta: "Você pode se inscrever como voluntário através do nosso formulário ou simplesmente comparecer a um dos mutirões que acontecem aos sábados." },
    { pergunta: "Os alimentos são totalmente orgânicos?", resposta: "Sim! Não utilizamos nenhum tipo de agrotóxico ou fertilizante químico sintético em nossas plantações." },
    { pergunta: "Qualquer pessoa pode receber as doações?", resposta: "As cestas solidárias são destinadas a famílias cadastradas nos programas de assistência social parceiros do projeto." }
];

// ==========================================
// 2. RENDERIZAÇÃO DINÂMICA DE COMPONENTES
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    renderProjetos();
    renderDepoimentos();
    renderFAQ();
    initAcessibilidade();
    initCarrossel();
    initAcordeon();
    initScrollReveal();
});

function renderProjetos() {
    const grid = document.getElementById("projects-grid");
    grid.innerHTML = PROJETOS_DATA.map(p => `
        <article class="card">
            <h3>${p.titulo}</h3>
            <p>${p.desc}</p>
        </article>
    `).join('');
}

function renderDepoimentos() {
    const track = document.getElementById("carousel-track");
    track.innerHTML = DEPOIMENTOS_DATA.map((d, index) => `
        <div class="carousel-slide" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${DEPOIMENTOS_DATA.length}">
            <blockquote class="testimonial">
                <p>"${d.texto}"</p>
                <cite>— ${d.autor}</cite>
            </blockquote>
        </div>
    `).join('');
}

function renderFAQ() {
    const accordion = document.getElementById("faq-accordion");
    accordion.innerHTML = FAQ_DATA.map((f, index) => `
        <div class="accordion-item">
            <button id="faq-tg-${index}" class="accordion-trigger" aria-expanded="false" aria-controls="faq-panel-${index}">
                ${f.pergunta}
            </button>
            <div id="faq-panel-${index}" class="accordion-panel" role="region" aria-labelledby="faq-tg-${index}">
                <p style="padding: 16px 0;">${f.resposta}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================
// 3. ACESSIBILIDADE (FONTE E ALTO CONTRASTE)
// ==========================================
function initAcessibilidade() {
    let fontSizeAtual = 100;
    const btnIncrease = document.getElementById("btn-increase-font");
    const btnDecrease = document.getElementById("btn-decrease-font");
    const btnContrast = document.getElementById("btn-contrast");

    btnIncrease.addEventListener("click", () => {
        if(fontSizeAtual < 130) {
            fontSizeAtual += 10;
            document.documentElement.style.setProperty('--base-font-size', `${fontSizeAtual}%`);
        }
    });

    btnDecrease.addEventListener("click", () => {
        if(fontSizeAtual > 80) {
            fontSizeAtual -= 10;
            document.documentElement.style.setProperty('--base-font-size', `${fontSizeAtual}%`);
        }
    });

    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        const ativo = document.body.classList.contains("high-contrast");
        btnContrast.setAttribute("aria-pressed", ativo);
    });
}

// ==========================================
// 4. FUNCIONALIDADE DO CARROSSEL
// ==========================================
function initCarrossel() {
    const track = document.getElementById("carousel-track");
    const slides = document.querySelectorAll(".carousel-slide");
    const nextBtn = document.getElementById("next-slide");
    const prevBtn = document.getElementById("prev-slide");
    let indexAtual = 0;

    function moverCarrossel(index) {
        if (index >= slides.length) indexAtual = 0;
        else if (index < 0) indexAtual = slides.length - 1;
        else indexAtual = index;

        track.style.transform = `translateX(-${indexAtual * 100}%)`;
    }

    nextBtn.addEventListener("click", () => moverCarrossel(indexAtual + 1));
    prevBtn.addEventListener("click", () => moverCarrossel(indexAtual - 1));
}

// ==========================================
// 5. FUNCIONALIDADE DO ACORDEÃO (EXPANDABLES)
// ==========================================
function initAcordeon() {
    const triggers = document.querySelectorAll(".accordion-trigger");

    triggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const isExpanded = trigger.getAttribute("aria-expanded") === "true";
            const panel = document.getElementById(trigger.getAttribute("aria-controls"));

            // Fecha todos antes de abrir o atual (comportamento exclusivo)
            triggers.forEach(t => {
                t.setAttribute("aria-expanded", "false");
                document.getElementById(t.getAttribute("aria-controls")).style.maxHeight = null;
            });

            if (!isExpanded) {
                trigger.setAttribute("aria-expanded", "true");
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });
}

// ==========================================
// 6. INTEGRAÇÃO INTELIGENTE: SCROLL REVEAL VIA API ANIMATION
// ==========================================
function initScrollReveal() {
    const elementos = document.querySelectorAll(".scroll-reveal");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Roda a animação apenas uma vez
            }
        });
    }, { threshold: 0.15 });

    elementos.forEach(el => observer.observe(el));
}
