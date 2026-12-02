const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelector('#year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
}

const progress = document.querySelector('.progress');
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${distance > 0 ? window.scrollY / distance * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach((button) => button.addEventListener('click', () => {
  filters.forEach((item) => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  let visible = 0;
  cards.forEach((card) => {
    const show = button.dataset.filter === 'all' || card.dataset.category.split(' ').includes(button.dataset.filter);
    card.hidden = !show;
    if (show) {
      card.classList.add('visible');
      visible += 1;
    }
  });
  document.querySelector('.filter-empty').hidden = visible > 0;
}));

const projects = {
  datapulse: { category: 'AI / SYSTEMS', title: 'DataPulse AI', description: 'The Autonomous Corporate Workflow Engine, with contributor Anshul.', detail: 'This project explores a corporate workflow engine. Further technical details and project links will be added when available.' },
  science: { category: 'LEADERSHIP / SCIENCE', title: 'Science & technology', description: 'Founder of New Horizon Science & IT Club and Vice President of New Horizon Science & Technology Club.', detail: 'Vice President from April 2025 to March 2026. I was also an Executive Board Member of the New Horizon Quiz Quality Circle from April 2023 to March 2025.' },
  education: { category: 'EDUCATION / COMMUNITY', title: 'Partnership in Education', description: 'A member and volunteer teaching science to Grade 8 students through PiE.', detail: 'I also participated in the Rural Immersion Camp in Dhading, helping refresh school facilities and taking part in workshops and community outreach.' }
};
const projectDialog = document.querySelector('#project-dialog');
cards.forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--y', `${event.clientY - rect.top}px`);
  });
  card.addEventListener('click', () => {
    const data = projects[card.dataset.project];
    document.querySelector('#dialog-category').textContent = data.category;
    document.querySelector('#project-dialog-title').textContent = data.title;
    document.querySelector('#dialog-description').textContent = data.description;
    document.querySelector('#dialog-detail').textContent = data.detail;
    projectDialog.showModal();
  });
});

document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
document.querySelectorAll('dialog').forEach((dialog) => dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
}));

const skills = {
  ai: ['COMPUTING / AI', 'Computing & AI', 'Learning about artificial intelligence and machine learning, and imagining how they can make everyday technology more useful and accessible.'],
  science: ['MATH / SCIENCE', 'Math & the sciences', 'Finding beauty in patterns, asking better questions, and making sense of the world through evidence.'],
  people: ['PEOPLE / POSSIBILITY', 'People & possibility', 'Thinking about affordable technology, entrepreneurship, access to education, and better digital public services in Nepal.'],
  creative: ['LIFE / CURIOSITY', 'Beyond the classroom', 'Sketching, playing guitar, listening to music, playing chess, reading Blue Mimosa, and enjoying philosophical conversations.']
};
document.querySelectorAll('.skill').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.skill').forEach((item) => {
    item.classList.toggle('active', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  });
  const [label, title, copy] = skills[button.dataset.skill];
  document.querySelector('#skill-label').textContent = label;
  document.querySelector('#skill-title').textContent = title;
  document.querySelector('#skill-copy').textContent = copy;
}));

const commandDialog = document.querySelector('#command-dialog');
const commandInput = document.querySelector('#command-input');
const commandLinks = [...document.querySelectorAll('[data-command]')];
function filterCommands() {
  const query = commandInput.value.trim().toLowerCase();
  commandLinks.forEach((link) => { link.hidden = !link.dataset.command.includes(query); });
  document.querySelector('.command-empty').hidden = commandLinks.some((link) => !link.hidden);
}
function openCommands() {
  if (commandDialog.open) return;
  commandInput.value = '';
  filterCommands();
  commandDialog.showModal();
  commandInput.focus();
}
document.querySelector('[data-command-open]').addEventListener('click', openCommands);
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openCommands();
  }
});
commandInput.addEventListener('input', filterCommands);
commandInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    commandDialog.close();
    return;
  }
  if (event.key === 'Enter') {
    const first = commandLinks.find((link) => !link.hidden);
    if (first) first.click();
  }
});
commandLinks.forEach((link) => link.addEventListener('click', () => commandDialog.close()));

const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}
document.querySelector('#copy-email').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('tkismat95@gmail.com');
    showToast('Email copied to clipboard');
  } catch {
    showToast('Copy unavailable. Select the email address below.');
  }
});

if (window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches) {
  document.querySelectorAll('.magnetic').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.1}px, ${(event.clientY - rect.top - rect.height / 2) * 0.1}px)`;
    });
    button.addEventListener('pointerleave', () => { button.style.transform = ''; });
  });
}

const canvas = document.querySelector('#constellation');
const context = canvas.getContext('2d');
if (context && !reducedMotion.matches) {
  let points = [];
  let pointer = { x: -1000, y: -1000 };
  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = bounds.width * ratio;
    canvas.height = bounds.height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    points = Array.from({ length: bounds.width < 700 ? 20 : 42 }, () => ({ x: Math.random() * bounds.width, y: Math.random() * bounds.height, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18 }));
  }
  function draw() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    context.clearRect(0, 0, width, height);
    points.forEach((point, index) => {
      point.x += point.vx; point.y += point.vy;
      if (point.x < 0 || point.x > width) point.vx *= -1;
      if (point.y < 0 || point.y > height) point.vy *= -1;
      context.fillStyle = 'rgba(213,154,170,.6)';
      context.beginPath(); context.arc(point.x, point.y, 1.3, 0, Math.PI * 2); context.fill();
      points.slice(index + 1).forEach((other) => {
        const distance = Math.hypot(point.x - other.x, point.y - other.y);
        if (distance < 120) {
          context.strokeStyle = `rgba(180,119,139,${(1 - distance / 120) * 0.17})`;
          context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(other.x, other.y); context.stroke();
        }
      });
      const distance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
      if (distance < 160) {
        context.strokeStyle = `rgba(213,154,170,${(1 - distance / 160) * 0.4})`;
        context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(pointer.x, pointer.y); context.stroke();
      }
    });
    requestAnimationFrame(draw);
  }
  canvas.parentElement.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect(); pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  });
  canvas.parentElement.addEventListener('pointerleave', () => { pointer = { x: -1000, y: -1000 }; });
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas(); draw();
}
