# 🏢 BizDir Pro — دليل الأعمال الاحترافي

<div align="center">

![BizDir Pro](https://img.shields.io/badge/BizDir-Pro-0c9de8?style=for-the-badge&logo=svelte&logoColor=white)
![SvelteKit](https://img.shields.io/badge/SvelteKit-2.0-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Professional Static Business Directory Boilerplate**  
**قالب احترافي للدليل التجاري الثابت**

[🚀 Live Demo](#) · [📖 Documentation](#-installation) · [🐛 Issues](https://github.com/your-username/bizdir-pro/issues)

</div>

---

## 🇸🇦 العربية

### ما هو BizDir Pro؟

**BizDir Pro** هو قالب (Boilerplate) احترافي وجاهز للاستخدام يُبنى بـ **SvelteKit** و **Tailwind CSS**، مصمم خصيصاً ليكون أساساً متيناً لمشاريع الدليل التجاري والمنصات B2B العربية.

### ✨ المميزات الرئيسية

| الميزة | التفاصيل |
|--------|----------|
| 🎨 **تصميم احترافي** | واجهة عصرية بدعم RTL كامل وخطوط عربية |
| ⚡ **Static Generation** | توليد ثابت 100% — بلا خادم، تحميل فائق السرعة |
| 🔍 **بحث وفلترة متقدم** | بحث نصي + فلترة بالتصنيف والسعر + ترتيب ديناميكي |
| 📁 **ملف بيانات مركزي** | `store.js` واحد يتحكم بكل البيانات — سهل التعديل |
| 📱 **متجاوب تماماً** | يعمل على كل الشاشات من الجوال إلى شاشات 4K |
| ☁️ **جاهز لـ Cloudflare** | إعدادات مُهيّأة مسبقاً للرفع الفوري على Cloudflare Pages |
| 🗂️ **5 صفحات كاملة** | رئيسية، دليل، تفاصيل، من نحن، اتصل بنا |
| 🌐 **ثنائي اللغة** | دعم عربي وإنجليزي مدمج |

### 📂 هيكل المشروع

```
src/
├── lib/
│   ├── components/          # مكوّنات قابلة لإعادة الاستخدام
│   └── data/
│       └── store.js         # ✏️ ملف البيانات المركزي — عدّل هنا
├── routes/
│   ├── +layout.js           # إعدادات الـ prerender
│   ├── +layout.svelte       # الشريط العلوي والتذييل
│   ├── +page.svelte         # الصفحة الرئيسية
│   ├── +error.svelte        # صفحة 404
│   ├── directory/
│   │   └── +page.svelte     # الدليل مع البحث والفلترة
│   ├── listing/[id]/
│   │   ├── +page.js         # تحميل بيانات التفاصيل
│   │   └── +page.svelte     # صفحة تفاصيل النشاط
│   ├── about/
│   │   └── +page.svelte     # صفحة من نحن
│   └── contact/
│       └── +page.svelte     # صفحة اتصل بنا
├── app.css                  # الأنماط العامة
└── app.html                 # قالب HTML الرئيسي
```

### 🚀 البدء السريع

```bash
# 1. استنساخ المشروع
git clone https://github.com/your-username/bizdir-pro.git
cd bizdir-pro

# 2. تثبيت الحزم
npm install

# 3. تشغيل بيئة التطوير
npm run dev

# 4. البناء للإنتاج
npm run build
```

### ✏️ كيفية تخصيص البيانات

افتح `src/lib/data/store.js` وعدّل:

```javascript
// تغيير إعدادات الموقع
export const siteConfig = {
  name: 'اسم موقعك',
  email: 'contact@yoursite.com',
  // ...
};

// إضافة نشاط تجاري جديد
export const listings = [
  {
    id: 'lst-NEW',
    name: 'اسم النشاط',
    category: 'مطاعم وكافيهات',
    rating: 4.5,
    // ...
  }
];
```

### ☁️ الرفع على Cloudflare Pages

```bash
# بناء المشروع
npm run build

# رفع مجلد build/ على Cloudflare Pages
# أو ربط GitHub repo مباشرة مع Cloudflare
```

إعدادات Cloudflare Pages:
- **Build command:** `npm run build`
- **Build output directory:** `build`
- **Node.js version:** `18`

---

## 🇬🇧 English

### What is BizDir Pro?

**BizDir Pro** is a production-ready boilerplate for building professional Arabic business directories and B2B platforms. Built with **SvelteKit** + **Tailwind CSS** with full Cloudflare Pages static deployment support.

### ✨ Key Features

- **100% Static** — No server needed, deploys anywhere (Cloudflare, Netlify, Vercel)
- **Advanced Search & Filter** — Real-time text search + category/price filters
- **Central Data Store** — One `store.js` file controls all content
- **Full RTL Support** — Arabic-first design with proper RTL layout
- **5 Complete Pages** — Home, Directory, Listing Detail, About, Contact
- **Responsive** — Mobile-first design, works on all screen sizes
- **Cloudflare Ready** — Pre-configured `adapter-static` with `404.html` fallback

### 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| SvelteKit | `^2.0` | Framework |
| Tailwind CSS | `^3.3` | Styling |
| `adapter-static` | `^3.0` | Static export |
| Vite | `^5.0` | Build tool |

### 📦 Quick Start

```bash
git clone https://github.com/your-username/bizdir-pro.git
npm install
npm run dev       # Development
npm run build     # Production build
npm run preview   # Preview production build
```

### 🚀 Deploy to Cloudflare Pages

1. Push to GitHub
2. Connect repo in Cloudflare Pages dashboard
3. Set build command: `npm run build`
4. Set output directory: `build`
5. Deploy! ✅

---

## 📄 License

MIT © 2025 BizDir Pro — Free to use for personal and commercial projects.

---

<div align="center">
  صُنع بـ ❤️ للمجتمع العربي التقني
  <br/>
  Made with ❤️ for the Arab tech community
</div>
