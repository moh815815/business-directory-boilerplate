<script>
  export let data;
  const { listing } = data;
</script>

<svelte:head>
  <title>{listing.name} — BizDir Pro</title>
  <meta name="description" content={listing.description} />
</svelte:head>

<!-- Breadcrumb -->
<div class="bg-slate-50 border-b border-slate-100">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
    <nav class="flex items-center gap-2 font-arabic text-sm text-slate-500">
      <a href="/" class="hover:text-brand-600 transition">الرئيسية</a>
      <span>‹</span>
      <a href="/directory" class="hover:text-brand-600 transition">الدليل</a>
      <span>‹</span>
      <span class="text-slate-800 font-medium">{listing.name}</span>
    </nav>
  </div>
</div>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">

    <!-- MAIN CONTENT -->
    <div class="lg:col-span-2 space-y-8">

      <!-- Hero card -->
      <div class="card overflow-hidden">
        <div class="h-64 bg-gradient-to-br {listing.image} relative flex items-end p-6">
          {#if listing.featured}
            <span class="absolute top-4 right-4 badge-gold font-arabic text-sm">⭐ نشاط مميز</span>
          {/if}
          {#if listing.verified}
            <span class="absolute top-4 left-4 badge-green font-arabic text-sm">✓ موثّق رسمياً</span>
          {/if}
        </div>

        <div class="p-6">
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1 class="text-3xl font-arabic font-black text-slate-900 mb-1">{listing.name}</h1>
              <div class="flex items-center gap-3 flex-wrap">
                <span class="badge-blue font-arabic">{listing.category}</span>
                <span class="font-arabic text-slate-500 text-sm">📍 {listing.address}، {listing.city}</span>
              </div>
            </div>
            <div class="text-left sm:text-right shrink-0">
              <div class="flex items-center gap-1 mb-1">
                <span class="stars text-xl">{'★'.repeat(Math.floor(listing.rating))}</span>
                <span class="font-arabic text-2xl font-black text-slate-900">{listing.rating}</span>
              </div>
              <p class="font-arabic text-slate-500 text-sm">{listing.reviewCount.toLocaleString('ar')} تقييم</p>
            </div>
          </div>

          <p class="font-arabic text-slate-600 leading-loose mt-5 text-base">{listing.description}</p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mt-5">
            {#each listing.tags as tag}
              <span class="bg-slate-100 text-slate-600 font-arabic text-sm px-3 py-1 rounded-full">{tag}</span>
            {/each}
          </div>
        </div>
      </div>

      <!-- Services -->
      <div class="card p-6">
        <h2 class="font-arabic text-xl font-bold text-slate-900 mb-4">الخدمات المقدمة</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {#each listing.services as svc}
            <div class="flex items-center gap-2 bg-brand-50 rounded-xl px-4 py-3">
              <span class="text-brand-500">✓</span>
              <span class="font-arabic text-brand-700 text-sm font-medium">{svc}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Social -->
      {#if listing.social}
        <div class="card p-6">
          <h2 class="font-arabic text-xl font-bold text-slate-900 mb-4">تابعنا على السوشيال ميديا</h2>
          <div class="flex flex-wrap gap-3">
            {#if listing.social.instagram}
              <a href="https://instagram.com/{listing.social.instagram.replace('@','')}" target="_blank" rel="noopener"
                class="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white font-arabic text-sm font-medium px-4 py-2.5 rounded-xl hover:opacity-90 transition">
                📸 {listing.social.instagram}
              </a>
            {/if}
            {#if listing.social.twitter}
              <a href="https://twitter.com/{listing.social.twitter.replace('@','')}" target="_blank" rel="noopener"
                class="flex items-center gap-2 bg-sky-500 text-white font-arabic text-sm font-medium px-4 py-2.5 rounded-xl hover:opacity-90 transition">
                𝕏 {listing.social.twitter}
              </a>
            {/if}
          </div>
        </div>
      {/if}
    </div>

    <!-- SIDEBAR -->
    <div class="space-y-6">

      <!-- Contact card -->
      <div class="card p-6">
        <h2 class="font-arabic text-xl font-bold text-slate-900 mb-5">معلومات التواصل</h2>
        <ul class="space-y-4">
          <li class="flex items-start gap-3">
            <span class="text-2xl">📞</span>
            <div>
              <p class="font-arabic text-xs text-slate-400 mb-0.5">الهاتف</p>
              <a href="tel:{listing.phone}" class="font-arabic font-semibold text-slate-800 hover:text-brand-600 transition dir-ltr">{listing.phone}</a>
            </div>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-2xl">📧</span>
            <div>
              <p class="font-arabic text-xs text-slate-400 mb-0.5">البريد الإلكتروني</p>
              <a href="mailto:{listing.email}" class="font-arabic font-semibold text-slate-800 hover:text-brand-600 transition text-sm">{listing.email}</a>
            </div>
          </li>
          {#if listing.website}
            <li class="flex items-start gap-3">
              <span class="text-2xl">🌐</span>
              <div>
                <p class="font-arabic text-xs text-slate-400 mb-0.5">الموقع الإلكتروني</p>
                <a href={listing.website} target="_blank" rel="noopener" class="font-arabic font-semibold text-brand-600 hover:underline text-sm">{listing.website}</a>
              </div>
            </li>
          {/if}
          <li class="flex items-start gap-3">
            <span class="text-2xl">📍</span>
            <div>
              <p class="font-arabic text-xs text-slate-400 mb-0.5">العنوان</p>
              <p class="font-arabic font-medium text-slate-800 text-sm">{listing.address}، {listing.city}</p>
            </div>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-2xl">🕐</span>
            <div>
              <p class="font-arabic text-xs text-slate-400 mb-0.5">ساعات العمل</p>
              <p class="font-arabic font-medium text-slate-800 text-sm">{listing.openHours}</p>
            </div>
          </li>
        </ul>

        <div class="mt-5 space-y-3">
          <a href="tel:{listing.phone}" class="btn-primary w-full justify-center">📞 اتصل الآن</a>
          <a href="mailto:{listing.email}" class="btn-secondary w-full justify-center">📧 راسل الآن</a>
        </div>
      </div>

      <!-- Price range card -->
      <div class="card p-6">
        <h2 class="font-arabic text-lg font-bold text-slate-900 mb-3">نطاق الأسعار</h2>
        <div class="flex items-center gap-1">
          {#each ['$','$','$','$'] as d, idx}
            <span class="text-2xl font-bold {idx < listing.priceRange.length ? 'text-brand-600' : 'text-slate-200'}">{d}</span>
          {/each}
        </div>
        <p class="font-arabic text-slate-500 text-sm mt-2">
          {listing.priceRange === '$' ? 'اقتصادي — ميسور' : listing.priceRange === '$$' ? 'متوسط — معقول' : listing.priceRange === '$$$' ? 'راقي — أعلى من المتوسط' : 'فاخر — للمناسبات الخاصة'}
        </p>
      </div>

      <!-- Back button -->
      <a href="/directory" class="btn-ghost w-full justify-center border border-slate-200 rounded-xl py-3">← العودة إلى الدليل</a>
    </div>
  </div>
</div>
