<script>
  import { featuredListings, categoryMeta, siteConfig } from '$lib/data/store.js';
</script>

<svelte:head>
  <title>BizDir Pro — الدليل التجاري الأشمل</title>
  <meta name="description" content={siteConfig.descriptionAr} />
</svelte:head>

<!-- ══════════════════════════════════════════════════ -->
<!--  HERO                                              -->
<!-- ══════════════════════════════════════════════════ -->
<section class="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 min-h-[92vh] flex items-center">

  <!-- Decorative circles -->
  <div class="absolute inset-0 overflow-hidden pointer-events-none">
    <div class="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-700/20 blur-3xl"></div>
    <div class="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-3xl"></div>
    <div class="absolute top-1/3 left-1/2 w-[300px] h-[300px] rounded-full bg-gold-500/5 blur-2xl"></div>
  </div>

  <!-- Grid pattern overlay -->
  <div class="absolute inset-0 opacity-5"
    style="background-image: linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px); background-size: 60px 60px;">
  </div>

  <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">

    <!-- Pill badge -->
    <div class="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 font-arabic text-sm px-4 py-2 rounded-full mb-8 animate-fade-in">
      <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
      {siteConfig.stats.listings} نشاط تجاري مسجّل ✦ {siteConfig.stats.cities} مدينة
    </div>

    <h1 class="text-5xl md:text-7xl font-arabic font-black text-white leading-tight mb-6 animate-fade-up">
      اكتشف أفضل<br/>
      <span class="text-transparent bg-clip-text bg-gradient-to-l from-cyan-300 to-brand-300">
        الأعمال والخدمات
      </span><br/>
      في مدينتك
    </h1>

    <p class="text-xl text-blue-100/80 font-arabic max-w-2xl mx-auto mb-10 animate-fade-up anim-delay-2">
      دليل تجاري شامل يربطك بأفضل المطاعم، الشركات، المتاجر، والخدمات — في مكان واحد.
    </p>

    <!-- Search bar -->
    <div class="max-w-2xl mx-auto animate-fade-up anim-delay-3">
      <div class="flex gap-3 bg-white rounded-2xl p-2 shadow-2xl">
        <input
          type="text"
          placeholder="ابحث عن مطعم، شركة، خدمة..."
          class="flex-1 px-4 py-3 font-arabic text-slate-700 bg-transparent outline-none text-base placeholder:text-slate-400"
          on:keydown={(e) => e.key === 'Enter' && (window.location.href = `/directory?q=${e.target.value}`)}
        />
        <a
          href="/directory"
          class="btn-primary rounded-xl px-6 whitespace-nowrap"
        >
          🔍 ابحث الآن
        </a>
      </div>
    </div>

    <!-- Stats bar -->
    <div class="flex flex-wrap justify-center gap-8 mt-16 animate-fade-up anim-delay-4">
      {#each Object.entries(siteConfig.stats) as [key, val]}
        <div class="text-center">
          <div class="text-3xl font-arabic font-black text-white">{val}</div>
          <div class="text-blue-300/70 font-arabic text-sm mt-1">
            {key === 'listings' ? 'نشاط تجاري' : key === 'cities' ? 'مدينة' : key === 'categories' ? 'تصنيف' : 'تقييم'}
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Wave bottom -->
  <div class="absolute bottom-0 left-0 right-0">
    <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full">
      <path d="M0 80H1440V30C1200 70 800 0 0 60V80Z" fill="white"/>
    </svg>
  </div>
</section>

<!-- ══════════════════════════════════════════════════ -->
<!--  CATEGORIES                                        -->
<!-- ══════════════════════════════════════════════════ -->
<section class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div class="text-center mb-12">
      <h2 class="section-title">تصفح حسب التصنيف</h2>
      <p class="section-subtitle mx-auto">جميع القطاعات في متناول يدك</p>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {#each categoryMeta as cat, i}
        <a
          href="/directory?cat={cat.id}"
          class="card group flex flex-col items-center p-5 text-center cursor-pointer anim-delay-{(i % 5) + 1}"
          style="animation: fadeUp 0.5s ease forwards; animation-delay: {i * 0.07}s; opacity:0;"
        >
          <span class="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">{cat.icon}</span>
          <span class="font-arabic font-semibold text-slate-700 text-sm group-hover:text-brand-600 transition-colors">{cat.label}</span>
        </a>
      {/each}
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════ -->
<!--  FEATURED LISTINGS                                 -->
<!-- ══════════════════════════════════════════════════ -->
<section class="py-20 bg-slate-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div class="flex items-end justify-between mb-12">
      <div>
        <h2 class="section-title">أبرز الأعمال المميزة</h2>
        <p class="section-subtitle">الأكثر تقييماً وموثوقية في الدليل</p>
      </div>
      <a href="/directory" class="btn-secondary hidden sm:inline-flex">عرض الكل ←</a>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each featuredListings.slice(0, 6) as listing, i}
        <a
          href="/listing/{listing.id}"
          class="card group overflow-hidden flex flex-col"
          style="animation: fadeUp 0.5s ease forwards; animation-delay: {i * 0.1}s; opacity:0;"
        >
          <!-- Image area -->
          <div class="h-44 bg-gradient-to-br {listing.image} flex items-end p-4 relative">
            {#if listing.featured}
              <span class="absolute top-3 right-3 badge-gold font-arabic">⭐ مميز</span>
            {/if}
            {#if listing.verified}
              <span class="absolute top-3 left-3 badge-green font-arabic">✓ موثّق</span>
            {/if}
            <span class="text-white font-arabic font-bold text-lg drop-shadow">{listing.name}</span>
          </div>

          <!-- Content -->
          <div class="p-5 flex flex-col flex-1">
            <div class="flex items-center justify-between mb-2">
              <span class="badge-blue font-arabic">{listing.category}</span>
              <span class="font-arabic text-slate-500 text-sm">{'$'.repeat(listing.priceRange.length)}</span>
            </div>
            <p class="font-arabic text-slate-600 text-sm leading-relaxed line-clamp-2 flex-1">{listing.description}</p>

            <!-- Rating & City -->
            <div class="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
              <div class="flex items-center gap-1">
                <span class="stars text-sm">{'★'.repeat(Math.floor(listing.rating))}</span>
                <span class="font-arabic text-slate-700 font-semibold text-sm">{listing.rating}</span>
                <span class="text-slate-400 text-xs">({listing.reviewCount.toLocaleString('ar')})</span>
              </div>
              <span class="font-arabic text-slate-500 text-sm">📍 {listing.city}</span>
            </div>
          </div>
        </a>
      {/each}
    </div>

    <div class="text-center mt-10 sm:hidden">
      <a href="/directory" class="btn-secondary">عرض جميع الأعمال ←</a>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════════════ -->
<!--  CTA BANNER                                        -->
<!-- ══════════════════════════════════════════════════ -->
<section class="py-20 bg-gradient-to-l from-brand-700 to-brand-900">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <h2 class="text-4xl font-arabic font-black text-white mb-4">هل لديك نشاط تجاري؟</h2>
    <p class="text-blue-200 font-arabic text-lg mb-8">أضف نشاطك إلى الدليل مجاناً وابدأ في استقطاب عملاء جدد اليوم.</p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <a href="/contact" class="bg-white text-brand-700 hover:bg-blue-50 font-arabic font-bold px-8 py-4 rounded-xl transition shadow-lg">
        أضف نشاطك مجاناً 🚀
      </a>
      <a href="/directory" class="border-2 border-white/40 text-white hover:bg-white/10 font-arabic font-semibold px-8 py-4 rounded-xl transition">
        تصفح الدليل
      </a>
    </div>
  </div>
</section>
