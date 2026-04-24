// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) el.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Grade tabs
function showGrade(grade) {
  document.querySelectorAll('.courses-group').forEach(g => g.classList.remove('active'));
  document.querySelectorAll('.grade-tab').forEach(t => t.classList.remove('active'));
  
  document.getElementById(grade + '-courses').classList.add('active');
  event.target.classList.add('active');
  
  // re-trigger reveal for newly shown cards
  document.querySelectorAll('#' + grade + '-courses .reveal').forEach(el => {
    el.classList.remove('visible');
    setTimeout(() => el.classList.add('visible'), 50);
  });
}

// Summary tabs
function showSummaryGrade(grade) {
  // إخفاء كل الملخصات وإزالة الـ Active من كل زراير الملخصات
  document.querySelectorAll('.summaries-group').forEach(g => g.classList.remove('active'));
  document.querySelectorAll('.summary-tab').forEach(t => t.classList.remove('active'));
  
  // إظهار المرحلة المطلوبة
  const targetSummaries = document.getElementById(`${grade}-summaries`);
  if (targetSummaries) {
    targetSummaries.classList.add('active');
  }
  
  // تفعيل الزرار اللي تم الضغط عليه
  const e = window.event;
  if (e && e.target) {
    e.target.classList.add('active');
  }
  
  // تشغيل الأنيميشن تاني
  document.querySelectorAll(`#${grade}-summaries .reveal`).forEach(el => {
    el.classList.remove('visible');
    setTimeout(() => el.classList.add('visible'), 50);
  });
}

// ضيف السطر ده مع باقي تعريفات الـ window تحت عشان الـ HTML يشوفه
window.showSummaryGrade = showSummaryGrade;

// Mobile menu
function openMenu() { document.getElementById('mobileMenu').classList.add('open'); }
function closeMenu() { document.getElementById('mobileMenu').classList.remove('open'); }

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 60) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// Trigger initial reveals
setTimeout(() => {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('visible');
  });
}, 100);