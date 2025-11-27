// حالت تیره/روشن با ذخیره در localStorage
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') root.classList.add('light');

themeBtn.addEventListener('click', () => {
  root.classList.toggle('light');
  localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
  themeBtn.textContent = root.classList.contains('light') ? '☀️' : '🌙';
});
themeBtn.textContent = root.classList.contains('light') ? '☀️' : '🌙';

// منوی موبایل
const burger = document.querySelector('.hamburger');
const menuList = document.querySelector('.menu-list');
burger.addEventListener('click', () => {
  const isOpen = menuList.style.display === 'flex';
  menuList.style.display = isOpen ? 'none' : 'flex';
});

// اسکرول نرم برای لینک‌های ناوبری
document.querySelectorAll('.menu-list a').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.innerWidth < 640) menuList.style.display = 'none';
    }
  });
});

// آشکار شدن با IntersectionObserver
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// دکمه بازگشت به بالا
const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 600) toTop.classList.add('show'); else toTop.classList.remove('show');
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// تولید پویا پروژه‌ها
const projects = [
  { title: 'وب‌اپ داشبورد', desc: 'داشبورد واکنش‌گرا با نمودارهای سبک.', tags: ['HTML', 'CSS', 'JS'] },
  { title: 'لندینگ پرسرعت', desc: 'لندینگ با رتبه عملکرد بالا.', tags: ['Perf', 'SEO', 'A11y'] },
  { title: 'نمونه‌کار مینیمال', desc: 'طراحی مینیمال با انیمیشن ظریف.', tags: ['UI', 'Anim'] },
  { title: 'وبلاگ شخصی', desc: 'قالب بلاگ با اسکرول نرم.', tags: ['Blog', 'Router'] },
  { title: 'فروشگاه ساده', desc: 'شبکه محصولات با سبد خرید کوچک.', tags: ['Grid', 'State'] },
  { title: 'گالری خلاق', desc: 'گالری کارت‌های شیشه‌ای.', tags: ['Glass', 'Hover'] },
];
const grid = document.querySelector('.projects-grid');

projects.forEach(p => {
  const card = document.createElement('article');
  card.className = 'project-card reveal';
  card.innerHTML = `
    <div class="project-media">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="project-content">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="project-tags">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>`;
  grid.appendChild(card);
  observer.observe(card); // برای افکت reveal
});

// کاروسل نظرات
const slides = Array.from(document.querySelectorAll('.slide'));
let current = 0;
const showSlide = i => {
  slides.forEach(s => s.classList.remove('active'));
  slides[i].classList.add('active');
};
showSlide(current);

document.querySelector('.prev').addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});
document.querySelector('.next').addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});
// اتوپلی آرام
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 5000);

// فرم تماس — اعتبارسنجی ساده و پیام وضعیت
const form = document.querySelector('.contact-form');
const statusEl = document.querySelector('.form-status');

const validators = {
  name: val => val.trim().length >= 2 || 'نام حداقل ۲ کاراکتر باشد.',
  email: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'ایمیل معتبر وارد کنید.',
  message: val => val.trim().length >= 10 || 'پیام حداقل ۱۰ کاراکتر باشد.',
};

form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  ['name', 'email', 'message'].forEach(id => {
    const input = document.getElementById(id);
    const error = input.parentElement.querySelector('.error');
    const result = validators[id](input.value);
    if (result !== true) { error.textContent = result; ok = false; }
    else { error.textContent = ''; }
  });
  if (!ok) { statusEl.textContent = 'لطفاً خطاهای فرم را اصلاح کنید.'; return; }

  statusEl.textContent = 'در حال ارسال...';
  setTimeout(() => {
    statusEl.textContent = 'پیام شما با موفقیت ثبت شد. سپاس!';
    form.reset();
  }, 900);
});

// بهبود دسترسی: بستن منوی موبایل با کلیک بیرون
document.addEventListener('click', e => {
  const clickInsideMenu = e.target.closest('.menu');
  if (!clickInsideMenu && window.innerWidth < 640) {
    menuList.style.display = 'none';
  }
});