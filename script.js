// تحديث الساعة
function updateClock() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, '0');
  const m = now.getMinutes().toString().padStart(2, '0');
  const s = now.getSeconds().toString().padStart(2, '0');
  document.getElementById("clock").textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

// تبديل الوضع
const body = document.body;
function setTheme(theme) {
  body.classList.remove("day", "night");
  body.classList.add(theme);
}

document.getElementById("toggleTheme").addEventListener("click", () => {
  if (body.classList.contains("day")) {
    setTheme("night");
  } else {
    setTheme("day");
  }
});

// تعيين الوضع تلقائياً حسب الوقت
const hour = new Date().getHours();
setTheme(hour >= 6 && hour < 18 ? "day" : "night");

// تغيير الخلفية
document.getElementById("bgInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (ev) {
    document.body.style.backgroundImage = `url('${ev.target.result}')`;
  };
  reader.readAsDataURL(file);
});

// دعم السحب مع تجاهل تغيير الحجم
function makeDraggable(el) {
  let isDragging = false;
  let startX, startY;
  let origX, origY;

  el.addEventListener('pointerdown', function(e) {
    // منع السحب لو المستخدم بيسحب من مقبض تغيير الحجم (عادة الزوايا أو الحواف)
    const rect = el.getBoundingClientRect();
    const edgeSize = 10; // حجم منطقة تغيير الحجم

    // حساب موقع النقرة بالنسبة للصندوق
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // لو النقرة داخل منطقة الحواف (يمين أو أسفل أو الزوايا)، نترك تغيير الحجم ولا نبدأ السحب
    if (
      x > rect.width - edgeSize || // قريب من الحافة اليمنى
      y > rect.height - edgeSize    // قريب من الحافة السفلى
    ) {
      return; // لا نبدأ السحب
    }

    // منع السحب على عناصر تفاعلية
    if (['INPUT', 'TEXTAREA', 'BUTTON', 'LABEL'].includes(e.target.tagName)) return;

    e.preventDefault();
    isDragging = true;
    startX = e.pageX;
    startY = e.pageY;

    const style = window.getComputedStyle(el);
    origX = parseFloat(style.left) || 0;
    origY = parseFloat(style.top) || 0;

    el.setPointerCapture(e.pointerId);
    el.style.cursor = 'grabbing';
  });

  el.addEventListener('pointermove', function(e) {
    if (!isDragging) return;
    e.preventDefault();

    let dx = e.pageX - startX;
    let dy = e.pageY - startY;

    let newX = origX + dx;
    let newY = origY + dy;

    const maxX = window.innerWidth - el.offsetWidth;
    const maxY = window.innerHeight - el.offsetHeight;

    newX = Math.min(Math.max(newX, 0), maxX);
    newY = Math.min(Math.max(newY, 0), maxY);

    el.style.left = newX + 'px';
    el.style.top = newY + 'px';
  });

  function endDrag(e) {
    if (!isDragging) return;
    e.preventDefault();
    isDragging = false;
    el.releasePointerCapture(e.pointerId);
    el.style.cursor = 'grab';
  }

  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);
}

document.querySelectorAll('.floating-box').forEach(makeDraggable);

// نموذج التواصل
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("تم الإرسال بنجاح!");
  this.reset();
});
