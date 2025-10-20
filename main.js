async function loadLaws(file) {
  const container = document.querySelector('.laws-content');
  try {
    const response = await fetch(`laws/${file}`);
    if (!response.ok) throw new Error('تعذر تحميل الملف');
    const text = await response.text();
    container.innerText = text;

    // تفعيل الأنيميشن بعد التحميل
    setTimeout(() => {
      container.classList.add('show');
    }, 100);
  } catch (e) {
    container.innerText = 'حدث خطأ أثناء تحميل القوانين.';
  }
}
