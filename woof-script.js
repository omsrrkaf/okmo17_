/* ===== الوفينع هومز - JavaScript ===== */

(function() {
  'use strict';
  
  // ===== الإعدادات =====
  const settings = {
    lang: localStorage.getItem('language') || 'ar',
    theme: localStorage.getItem('darkMode') === 'true',
    font: localStorage.getItem('fontSize') || 'medium',
    accessibility: localStorage.getItem('accessibility') === 'true'
  };
  
  // ===== تطبيق الإعدادات عند التحميل =====
  function applySettings() {
    // اللغة
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';
    
    // تحديث قيمة الـ select للغة
    const langSelect = document.getElementById('language-select');
    if (langSelect) langSelect.value = settings.lang;
    
    // الخط - إزالة جميع classes السابقة أولاً
    document.body.classList.remove('small-font', 'medium-font', 'large-font');
    document.body.classList.add(settings.font + '-font');
    
    // الوضع الداكن
    if (settings.theme) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    
    // إمكانية الوصول
    if (settings.accessibility) {
      document.body.classList.add('accessibility-mode');
    } else {
      document.body.classList.remove('accessibility-mode');
    }
  }
  
  // ===== التنقل بين الصفحات =====
  function showPage(pageId) {
    // إخفاء جميع الصفحات
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
      page.style.display = 'none';
    });
    
    // إظهار الصفحة المطلوبة
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.style.display = 'block';
      setTimeout(() => targetPage.classList.add('active'), 10);
      
      // تحديث الروابط النشطة
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
      });
      
      const activeLink = document.querySelector(`[data-target="${pageId}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
      
      // التمرير للأعلى
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  
  // ===== معالجات الأحداث =====
  function initEventHandlers() {
    // روابط التنقل
    document.querySelectorAll('[data-target]').forEach(element => {
      element.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('data-target');
        showPage(target);
      });
    });
    
    // نموذج التواصل
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // جمع البيانات
        const formData = {
          name: document.getElementById('name').value,
          phone: document.getElementById('phone').value,
          email: document.getElementById('email').value,
          dogName: document.getElementById('dog-name').value,
          inquiryType: document.getElementById('inquiry-type').value,
          preferredDate: document.getElementById('preferred-date').value,
          message: document.getElementById('message').value,
          newsletter: document.getElementById('newsletter').checked
        };
        
        console.log('Form submitted:', formData);
        
        // إخفاء النموذج وعرض رسالة النجاح
        contactForm.style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
        
        // إعادة تعيين النموذج
        setTimeout(() => {
          contactForm.reset();
          contactForm.style.display = 'block';
          document.getElementById('form-success').style.display = 'none';
        }, 5000);
      });
    }
    
    // زر زيارة الفندق
    const visitBtn = document.querySelector('.cta-visit-btn');
    if (visitBtn) {
      visitBtn.addEventListener('click', function() {
        showPage('contact');
        setTimeout(() => {
          const inquirySelect = document.getElementById('inquiry-type');
          if (inquirySelect) {
            inquirySelect.value = 'visit';
          }
        }, 100);
      });
    }
    
    // ===== إعداد اللغة  =====
    const langSelect = document.getElementById('language-select');
    if (langSelect) {
      langSelect.value = settings.lang;
      langSelect.addEventListener('change', function() {
        const lang = this.value;
        localStorage.setItem('language', lang);

        if (lang === 'en') {
          window.location.href = 'woof_homes_en.html';
        } else if (lang === 'zh') {
          window.location.href = 'woof_homes_zh.html';
        } else if (lang === 'ar') {
          window.location.href = 'index.html';
        }
      });
    }
    
    // إعداد حجم الخط
    const fontSelect = document.getElementById('font-size-select');
    if (fontSelect) {
      fontSelect.value = settings.font;
      fontSelect.addEventListener('change', function() {
        settings.font = this.value;
        localStorage.setItem('fontSize', settings.font);
        applySettings();
      });
    }
    
    // إعداد الوضع الداكن
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
      darkModeToggle.checked = settings.theme;
      darkModeToggle.addEventListener('change', function() {
        settings.theme = this.checked;
        localStorage.setItem('darkMode', settings.theme);
        document.body.classList.toggle('dark-mode', settings.theme);
      });
    }
    
    // إعداد إمكانية الوصول
    const accessibilityToggle = document.getElementById('accessibility-toggle');
    if (accessibilityToggle) {
      accessibilityToggle.checked = settings.accessibility;
      accessibilityToggle.addEventListener('change', function() {
        settings.accessibility = this.checked;
        localStorage.setItem('accessibility', settings.accessibility);
        document.body.classList.toggle('accessibility-mode', settings.accessibility);
      });
    }
  }
  
  // ===== تهيئة عند تحميل الصفحة =====
  function init() {
    applySettings();
    initEventHandlers();
    
    // عرض الصفحة الرئيسية
    showPage('home');
    
    // تفعيل lazy loading للصور
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });
      
      lazyImages.forEach(img => imageObserver.observe(img));
    } else {
      // fallback للمتصفحات القديمة
      lazyImages.forEach(img => img.classList.add('loaded'));
    }
    
    console.log('🐕 الوفينع هومز - الموقع جاهز!');
  }
  
  // بدء التطبيق عند تحميل الصفحة
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
})();