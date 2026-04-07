// Datos de traducción
const translations = {
    es: {
        nav_home: "Inicio",
        nav_about: "Sobre Mí",
        nav_skills: "Habilidades",
        nav_projects: "Proyectos",
        nav_contact: "Contacto",
        hero_greeting: "Hola, soy",
        hero_desc: "Apasionado por la Inteligencia Artificial y la programación, enfocado en solucionar problemas aportando soluciones modernas e interactuando con las nuevas tecnologías.",
        hero_btn_projects: "Ver Proyectos",
        hero_btn_contact: "Contactar",
        code_name: 'nombre: <span class="string">"Henry"</span>,',
        code_profile: 'perfil: <span class="string">"Junior Dev"</span>,',
        code_skills: 'aptitudes: [ <span class="string">"IA"</span>, <span class="string">"Python"</span>, <span class="string">"Web"</span> ]',
        about_title: "Sobre Mí",
        about_profile_title: "Perfil Profesional",
        about_p1: "Apasionado por la Inteligencia artificial y la programación, con experiencia en lenguajes de programación, como tambien en uso de la automatización de chatbots, enfocado en ampliar mis conocimientos y en mi crecimiento como profesional y personal.",
        about_p2: "Dispongo de habilidades para solucionar problemas, aprendizaje rapido y liderazgo para llevar a cabo un buen desarrollo.",
        about_edu_title: "Formación Escolarizada",
        edu_web: "Desarrollo Web",
        edu_web_status: "(En proceso)",
        edu_school: "Bachiller",
        about_lang_title: "Idiomas",
        lang_en: "<strong>Inglés:</strong> Nivel A2",
        skills_title: "Habilidades Técnicas y Blandas",
        skill_ai: "Inteligencia Artificial",
        skill_chatbots: "Automatización & Chatbots",
        skills_soft_title: "Competencias transversales",
        tag_leadership: "Liderazgo",
        tag_creativity: "Creatividad",
        tag_empathy: "Empatía",
        tag_discipline: "Disciplina",
        tag_patience: "Paciencia",
        tag_proactivity: "Proactividad",
        tag_communication: "Comunicación",
        tag_adaptability: "Adaptabilidad",
        projects_title: "Experiencia y Proyectos",
        proj1_desc: "Desarrollo de una aplicación en base a la liga Betplay donde podemos ingresar equipos a competir, jugadores y cuerpo técnico. Incluye visualización de tabla de posiciones, partidos jugados, perdidos y empatados.",
        proj2_title: "Librería",
        proj2_desc: "Aplicación tipo librería donde el usuario lleva un control mediante un menú para almacenar libros, música preferida, artistas y películas. Funcionalidades CRUD completas (editar, eliminar, cambiar).",
        proj3_title: "Automatización N8n",
        proj3_desc: "Creación y desarrollo de un agente de inteligencia artificial personalizado. Uso de chatbots para vincularlo dinámicamente con distintas aplicaciones, automatizando integraciones complejas.",
        github_projects_title: "Proyectos de GitHub",
        loading_github: "Cargando repositorios desde GitHub...",
        error_github: "No se pudieron cargar los proyectos.",
        view_repo: "Ver Repositorio",
        contact_title: "Ponte en Contacto",
        contact_msg: "¿Estás interesado en trabajar juntos o tienes alguna pregunta? ¡Escríbeme!",
        contact_btn: "Enviar Mensaje",
        footer: "&copy; 2026 Henry Jhoan Duran Peña. Desarrollador Junior.",
        typewriter: ["Desarrollador Junior", "Entusiasta de IA", "Amante del código", "Solucionador de problemas"]
    },
    en: {
        nav_home: "Home",
        nav_about: "About Me",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_contact: "Contact",
        hero_greeting: "Hi, I am",
        hero_desc: "Passionate about Artificial Intelligence and programming, focused on solving problems, providing modern solutions and interacting with new technologies.",
        hero_btn_projects: "View Projects",
        hero_btn_contact: "Contact Me",
        code_name: 'name: <span class="string">"Henry"</span>,',
        code_profile: 'profile: <span class="string">"Junior Dev"</span>,',
        code_skills: 'skills: [ <span class="string">"AI"</span>, <span class="string">"Python"</span>, <span class="string">"Web"</span> ]',
        about_title: "About Me",
        about_profile_title: "Professional Profile",
        about_p1: "Passionate about Artificial Intelligence and programming, with experience in programming languages, as well as in the use of chatbot automation, focused on expanding my knowledge and my growth as a professional and person.",
        about_p2: "I have problem-solving skills, fast learning and leadership to achieve good development.",
        about_edu_title: "Education",
        edu_web: "Web Development",
        edu_web_status: "(In progress)",
        edu_school: "High School",
        about_lang_title: "Languages",
        lang_en: "<strong>English:</strong> Level A2",
        skills_title: "Technical and Soft Skills",
        skill_ai: "Artificial Intelligence",
        skill_chatbots: "Automation & Chatbots",
        skills_soft_title: "Cross-cutting Skills",
        tag_leadership: "Leadership",
        tag_creativity: "Creativity",
        tag_empathy: "Empathy",
        tag_discipline: "Discipline",
        tag_patience: "Patience",
        tag_proactivity: "Proactivity",
        tag_communication: "Communication",
        tag_adaptability: "Adaptability",
        projects_title: "Experience & Projects",
        proj1_desc: "Development of a Betplay league based application where we can register teams, players and staff. Includes standings visualization, matches won, lost, and drawn.",
        proj2_title: "Library App",
        proj2_desc: "Library-type app where the user keeps track via menu to store books, favorite music, artists and movies. Full CRUD features (edit, delete, change).",
        proj3_title: "N8n Automation",
        proj3_desc: "Creation and development of a custom AI agent. Chatbot usages to link dynamically with different applications, automating complex integrations.",
        github_projects_title: "GitHub Projects",
        loading_github: "Loading repositories from GitHub...",
        error_github: "Could not load projects.",
        view_repo: "View Repository",
        contact_title: "Get In Touch",
        contact_msg: "Are you interested in working together or have any questions? Message me!",
        contact_btn: "Send Message",
        footer: "&copy; 2026 Henry Jhoan Duran Peña. Junior Developer.",
        typewriter: ["Junior Developer", "AI Enthusiast", "Code Lover", "Problem Solver"]
    }
}

let codeLang = 'es';

// Sistema de Traducción
const langToggleBtn = document.getElementById('lang-toggle');
const translatableElements = document.querySelectorAll('[data-i18n]');

langToggleBtn.addEventListener('click', () => {
    codeLang = codeLang === 'es' ? 'en' : 'es';
    langToggleBtn.textContent = codeLang === 'es' ? 'EN' : 'ES'; // El botón muestra el idioma al que se puede cambiar
    
    // Actualizar elementos
    translatableElements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[codeLang][key] !== undefined) {
            el.innerHTML = translations[codeLang][key];
        }
    });
});


// Efecto Typewriter (Máquina de escribir)
const textEl = document.getElementById('typewriter-text');
let typeIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const textArray = translations[codeLang].typewriter;
    // Evitar desbordamiento si se cambia de idioma en medio del array
    if(typeIndex >= textArray.length) typeIndex = 0; 
    
    const currentText = textArray[typeIndex];
    if (isDeleting) {
        textEl.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textEl.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000; // pausa final
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        typeIndex = (typeIndex + 1) % textArray.length;
        typeSpeed = 500; // pausa antes de empezar nueva palabra
    }

    setTimeout(typeWriter, typeSpeed);
}

// Intersección Observer para hacer aparecer las secciones (Scroll Reveal)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.remove('hidden');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    if(section.id !== 'home') {
        section.classList.add('hidden');
    }
    observer.observe(section);
});

// Resaltar link del Navbar al scrollear
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    // Navbar visual update && Back to top btn
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        backToTopBtn.classList.remove('hidden');
        backToTopBtn.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        backToTopBtn.classList.remove('visible');
        backToTopBtn.classList.add('hidden');
    }
});

// Control Menu Mobile
const menuToggle = document.getElementById('mobile-menu');
const navLinksContainer = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    if(navLinksContainer.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// ----------------------------------------------------
// SISTEMA DE PARTICULAS
// ----------------------------------------------------
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particlesArray;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let mouse = {
    x: null,
    y: null,
    radius: 150
}

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

window.addEventListener('mouseout', function() {
    mouse.x = undefined;
    mouse.y = undefined;
});

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }
        
        if(mouse.x && mouse.y) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx*dx + dy*dy);
            if (distance < mouse.radius + this.size) {
                if(mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                    this.x += 1;
                }
                if(mouse.x > this.x && this.x > this.size * 10) {
                    this.x -= 1;
                }
                if(mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                    this.y += 1;
                }
                if(mouse.y > this.y && this.y > this.size * 10) {
                    this.y -= 1;
                }
            }
        }
        
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 12000;
    
    for (let i = 0; i < numberOfParticles*1.2; i++) {
        let size = (Math.random() * 2) + 0.5;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.4) - 0.2;
        let directionY = (Math.random() * 0.4) - 0.2;
        let color = 'rgba(0, 216, 255, 0.3)';
        
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connectParticles();
}

function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                           ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
            if (distance < (canvas.width/10) * (canvas.height/10)) {
                opacityValue = 1 - (distance / 20000);
                if(opacityValue > 0) {
                   ctx.strokeStyle = 'rgba(255, 255, 255,' + opacityValue * 0.1 + ')';
                   ctx.lineWidth = 1;
                   ctx.beginPath();
                   ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                   ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                   ctx.stroke(); 
                }
            }
        }
    }
}

// ----------------------------------------------------
// FETCH GITHUB PROJECTS
// ----------------------------------------------------
async function fetchGitHubProjects() {
    const githubProjectsContainer = document.getElementById('github-projects');
    if (!githubProjectsContainer) return;

    try {
        const response = await fetch('https://api.github.com/users/Jhoan2007MA/repos?sort=updated&per_page=6');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const repos = await response.json();
        
        githubProjectsContainer.innerHTML = '';

        if (repos.length === 0) {
            githubProjectsContainer.innerHTML = `<div style="text-align: center; grid-column: 1 / -1; color: var(--text-muted);" data-i18n="error_github">${translations[codeLang].error_github}</div>`;
            return;
        }

        repos.forEach(repo => {
            if(repo.fork) return; 

            const div = document.createElement('div');
            div.className = 'project-card glass-card hover-lift';
            div.style.display = 'flex';
            div.style.flexDirection = 'column';
            
            const title = repo.name.replace(/-/g, ' ').toUpperCase();
            const desc = repo.description || (codeLang === 'es' ? 'Sin descripción disponible.' : 'No description available.');
            const language = repo.language || 'Code';

            div.innerHTML = `
                <i class="fab fa-github project-icon"></i>
                <h3 style="font-size: 1.2rem; min-height: 2.5rem;">${title}</h3>
                <h4 class="project-org">${language}</h4>
                <p class="project-desc">${desc}</p>
                <div style="margin-top: auto; text-align: left; padding-top: 1rem;">
                    <a href="${repo.html_url}" target="_blank" class="btn primary-btn" style="padding: 0.5rem 1rem; font-size: 0.85rem;" data-i18n="view_repo">${translations[codeLang].view_repo}</a>
                </div>
            `;
            
            githubProjectsContainer.appendChild(div);
        });

    } catch (error) {
        console.error('Error fetching GitHub repos:', error);
        githubProjectsContainer.innerHTML = `<div style="text-align: center; grid-column: 1 / -1; color: var(--text-muted);" data-i18n="error_github">${translations[codeLang].error_github}</div>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    typeWriter();
    initParticles();
    animateParticles();
    fetchGitHubProjects();
});
