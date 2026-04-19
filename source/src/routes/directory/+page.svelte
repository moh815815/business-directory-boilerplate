<script>
  import { listings, categoryMeta } from '$lib/data/store.js';
  import { browser } from '$app/environment';

  // Read URL params only on client (prerender safe)
  let inputValue = '';
  let selectedCat = 'all';

  if (browser) {
    const p = new URLSearchParams(window.location.search);
    inputValue = p.get('q') ?? '';
    selectedCat = p.get('cat') ?? 'all';
  }
  let sortBy = 'rating';
  let selectedPrice = 'all';
  let showFilters = false;

  const priceRanges = [
    { id: 'all', label: 'جميع الأسعار' },
    { id: '$',   label: '$ اقتصادي' },
    { id: '$$',  label: '$$ متوسط' },
    { id: '$$$', label: '$$$ راقي' },
    { id: '$$$$',label: '$$$$ فاخر' },
  ];

  const sortOptions = [
    { id: 'rating',   label: 'الأعلى تقييماً' },
    { id: 'reviews',  label: 'الأكثر تقييماً' },
    { id: 'name',     label: 'الاسم أبجدياً' },
  ];

  $: filtered = listings
    .filter(l => {
      const q = inputValue.trim().toLowerCase();
      const matchesSearch = !q ||
        l.name.includes(q) ||
        l.description.includes(q) ||
        l.city.includes(q) ||
        l.tags.some(t => t.includes(q));
      const matchesCat = selectedCat === 'all' || l.categoryId === selectedCat;
      const matchesPrice = selectedPrice === 'all' || l.priceRange === selectedPrice;
      return matchesSearch && matchesCat && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'rating')  return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      return a.name.localeCompare(b.name);
    });
</script>

<svelte:head>
  <title>الدليل التجاري — BizDir Pro</title>
  <meta name="description" content="تصفح جميع الأعمال والخدمات مع خيارات بحث وفلترة متقدمة" />
</svelte:head>

<!-- Page header -->
<section class="bg-gradient-to-l from-brand-950 to-brand-800 py-14">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 class="text-4xl md:text-5xl font-arabic font-black text-white mb-4">الدليل التجاري</h1>
    <p class="text-blue-200 font-arabic text-lg">ابحث وفلتر بين {listings.length} نشاط تجاري مسجّل</p>
  </div>
</section>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

  <!-- SEARCH + FILTER BAR -->
  <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-8">
    <div class="flex flex-col md:flex-row gap-4">

      <!-- Search input -->
      <div class="flex-1 relative">
        <span class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        <input
          type="text"
          bind:value={inputValue}
          placeholder="ابحث بالاسم، المدينة، أو الخدمة..."
          class="input-field pr-11"
        />
      </div>

      <!-- Category select -->
      <select bind:value={selectedCat} class="input-field md:w-52 cursor-pointer">
        <option value="all">جميع التصنيفات</option>
        {#each categoryMeta as cat}
          <option value={cat.id}>{cat.icon} {cat.label}</option>
        {/each}
      </select>

      <!-- Sort -->
      <select bind:value={sortBy} class="input-field md:w-48 cursor-pointer">
        {#each sortOptions as opt}
          <option value={opt.id}>{opt.label}</option>
        {/each}
      </select>

      <!-- Filter toggle (mobile) -->
      <button
        class="md:hidden btn-secondary"
        on:click={() => showFilters = !showFilters}
      >
        ⚙️ فلاتر {showFilters ? '▲' : '▼'}
      </button>
    </div>

    <!-- Price filter (always visible on desktop, toggleable on mobile) -->
    <div class="mt-4 {showFilters ? 'block' : 'hidden md:flex'} flex flex-wrap gap-2">
      {#each priceRanges as pr}
        <button
          class="px-4 py-2 rounded-full font-arabic text-sm font-medium border transition {
            selectedPrice === pr.id
              ? 'bg-brand-600 text-white border-brand-600'
              : 'border-slate-200 text-slate-600 hover:border-brand-400 hover:text-brand-600'
          }"
          on:click={() => selectedPrice = pr.id}
        >
          {pr.label}
        </button>
      {/each}
    </div>
  </div>

  <!-- Results count -->
  <div class="flex items-center justify-between mb-6">
    <p class="font-arabic text-slate-600">
      عرض <span class="font-bold text-brand-600">{filtered.length}</span> نتيجة
      {#if inputValue} لـ "<span class="font-bold">{inputValue}</span>"{/if}
    </p>
    {#if inputValue || selectedCat !== 'all' || selectedPrice !== 'all'}
      <button
        class="font-arabic text-sm text-red-500 hover:text-red-700 transition"
        on:click={() => { inputValue = ''; selectedCat = 'all'; selectedPrice = 'all'; }}
      >
        ✕ مسح الفلاتر
      </button>
    {/if}
  </div>

  <!-- RESULTS GRID -->
  {#if filtered.length === 0}
    <div class="text-center py-24">
      <div class="text-7xl mb-4">🔍</div>
      <h3 class="font-arabic text-2xl font-bold text-slate-700 mb-2">لا توجد نتائج</h3>
      <p class="font-arabic text-slate-500">جرّب كلمات بحث مختلفة أو غيّر الفلاتر</p>
    </div>
  {:else}
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each filtered as listing, i}
        <a
          href="/listing/{listing.id}"
          class="card group overflow-hidden flex flex-col"
          style="animation: fadeUp 0.4s ease forwards; animation-delay: {Math.min(i, 8) * 0.05}s; opacity:0;"
        >
          <!-- Card image -->
          <div class="h-40 bg-gradient-to-br {listing.image} flex items-end p-4 relative">
            {#if listing.verified}
              <span class="absolute top-3 left-3 badge-green font-arabic">✓ موثّق</span>
            {/if}
            {#if listing.featured}
              <span class="absolute top-3 right-3 badge-gold font-arabic">⭐ مميز</span>
            {/if}
            <span class="text-white font-arabic font-bold text-base drop-shadow leading-tight">{listing.name}</span>
          </div>

          <!-- Card body -->
          <div class="p-4 flex flex-col flex-1">
            <div class="flex items-center justify-between mb-2">
              <span class="badge-blue font-arabic text-xs">{listing.category}</span>
              <span class="font-arabic text-slate-500 text-xs">📍 {listing.city}</span>
            </div>
            <p class="font-arabic text-slate-600 text-sm leading-relaxed line-clamp-2 flex-1">{listing.description}</p>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1 my-3">
              {#each listing.tags.slice(0, 3) as tag}
                <span class="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-arabic">{tag}</span>
              {/each}
            </div>

            <!-- Footer row -->
            <div class="flex items-center justify-between pt-3 border-t border-slate-100">
              <div class="flex items-center gap-1">
                <span class="stars text-sm">{'★'.repeat(Math.floor(listing.rating))}</span>
                <span class="font-arabic text-slate-700 font-semibold text-sm">{listing.rating}</span>
                <span class="text-slate-400 text-xs">({listing.reviewCount.toLocaleString('ar')})</span>
              </div>
              <span class="font-arabic font-bold text-brand-600 text-sm">{listing.priceRange}</span>
            </div>
          </div>
        </a>
      {/each}
    </div>
  {/if}
</div>
