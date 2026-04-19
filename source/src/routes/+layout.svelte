<script>
  import '../app.css';
  import { page } from '$app/stores';
  import { siteConfig } from '$lib/data/store.js';

  let menuOpen = false;

  const navLinks = [
    { href: '/',           label: 'الرئيسية' },
    { href: '/directory',  label: 'الدليل'   },
    { href: '/about',      label: 'من نحن'   },
    { href: '/contact',    label: 'اتصل بنا' },
  ];
</script>

<svelte:head>
  <title>BizDir Pro — الدليل التجاري</title>
</svelte:head>

<!-- NAVBAR -->
<header class="sticky top-0 z-50 glass shadow-sm border-b border-slate-200/60">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">

      <!-- Logo -->
      <a href="/" class="flex items-center gap-2.5 group">
        <div class="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
          <span class="text-white font-bold text-sm">BD</span>
        </div>
        <span class="font-arabic font-bold text-lg text-slate-900">{siteConfig.nameAr}</span>
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-1">
        {#each navLinks as link}
          <a
            href={link.href}
            class="btn-ghost text-sm {$page.url.pathname === link.href ? 'text-brand-600 bg-brand-50' : ''}"
          >
            {link.label}
          </a>
        {/each}
      </nav>

      <!-- CTA -->
      <div class="hidden md:flex items-center gap-3">
        <a href="/contact" class="btn-primary text-sm py-2 px-5">أضف نشاطك</a>
      </div>

      <!-- Mobile Hamburger -->
      <button
        class="md:hidden p-2 rounded-lg hover:bg-slate-100 transition"
        on:click={() => menuOpen = !menuOpen}
        aria-label="Toggle menu"
      >
        <div class="w-5 h-0.5 bg-slate-700 mb-1 transition-all {menuOpen ? 'rotate-45 translate-y-1.5' : ''}"></div>
        <div class="w-5 h-0.5 bg-slate-700 mb-1 {menuOpen ? 'opacity-0' : ''}"></div>
        <div class="w-5 h-0.5 bg-slate-700 transition-all {menuOpen ? '-rotate-45 -translate-y-1.5' : ''}"></div>
      </button>
    </div>
  </div>

  <!-- Mobile Menu -->
  {#if menuOpen}
    <div class="md:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1">
      {#each navLinks as link}
        <a
          href={link.href}
          class="block px-4 py-2.5 rounded-xl font-arabic text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition"
          on:click={() => menuOpen = false}
        >
          {link.label}
        </a>
      {/each}
      <a href="/contact" class="block mt-2 btn-primary text-center text-sm">أضف نشاطك</a>
    </div>
  {/if}
</header>

<!-- PAGE CONTENT -->
<main>
  <slot />
</main>

<!-- FOOTER -->
<footer class="bg-slate-900 text-slate-300 mt-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-10">

      <!-- Brand -->
      <div class="md:col-span-2">
        <div class="flex items-center gap-2.5 mb-4">
          <div class="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center">
            <span class="text-white font-bold text-sm">BD</span>
          </div>
          <span class="font-arabic font-bold text-lg text-white">{siteConfig.nameAr}</span>
        </div>
        <p class="font-arabic text-slate-400 leading-relaxed max-w-sm">{siteConfig.descriptionAr}</p>
        <div class="flex gap-3 mt-5">
          <a href={siteConfig.socialLinks.twitter} class="w-9 h-9 bg-slate-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition text-slate-400 hover:text-white text-sm">T</a>
          <a href={siteConfig.socialLinks.instagram} class="w-9 h-9 bg-slate-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition text-slate-400 hover:text-white text-sm">IG</a>
          <a href={siteConfig.socialLinks.linkedin} class="w-9 h-9 bg-slate-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition text-slate-400 hover:text-white text-sm">in</a>
        </div>
      </div>

      <!-- Quick Links -->
      <div>
        <h3 class="font-arabic font-semibold text-white mb-4">روابط سريعة</h3>
        <ul class="space-y-2">
          {#each navLinks as link}
            <li><a href={link.href} class="font-arabic text-slate-400 hover:text-brand-400 transition text-sm">{link.label}</a></li>
          {/each}
        </ul>
      </div>

      <!-- Contact -->
      <div>
        <h3 class="font-arabic font-semibold text-white mb-4">تواصل معنا</h3>
        <ul class="space-y-2 font-arabic text-sm text-slate-400">
          <li>📧 {siteConfig.email}</li>
          <li>📞 {siteConfig.phone}</li>
          <li>📍 {siteConfig.address}</li>
        </ul>
      </div>
    </div>

    <div class="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p class="font-arabic text-slate-500 text-sm">© 2025 BizDir Pro — جميع الحقوق محفوظة</p>
      <p class="font-arabic text-slate-500 text-sm">صُنع بـ ❤️ للمشاريع العربية</p>
    </div>
  </div>
</footer>
