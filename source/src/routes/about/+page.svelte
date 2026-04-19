<script>
  import { siteConfig } from '$lib/data/store.js';

  const team = [
    { name: 'أحمد المنصور', role: 'المؤسس والرئيس التنفيذي', emoji: '👨‍💼', bio: 'خبرة 15 عاماً في ريادة الأعمال الرقمية وتطوير المنصات التقنية.' },
    { name: 'سارة الخالد',  role: 'مديرة المنتج',              emoji: '👩‍💻', bio: 'متخصصة في تجربة المستخدم وتطوير المنتجات الرقمية بنهج مبتكر.' },
    { name: 'فيصل العمري',  role: 'مدير التسويق',              emoji: '📢', bio: 'خبير في التسويق الرقمي وبناء العلامات التجارية على المنصات الإلكترونية.' },
    { name: 'نورة الشمري',  role: 'مديرة العمليات',             emoji: '⚙️', bio: 'قائدة في تحسين العمليات وتطوير تجربة الشركاء والعملاء.' },
  ];

  const values = [
    { icon: '🎯', title: 'الدقة والموثوقية',    body: 'نتحقق من كل نشاط تجاري قبل إدراجه لضمان أعلى معايير الجودة والمصداقية.' },
    { icon: '💡', title: 'الابتكار المستمر',     body: 'نطور منصتنا باستمرار لتوفير تجربة أفضل لكل من يبحث أو يُعلن معنا.' },
    { icon: '🤝', title: 'شراكة حقيقية',         body: 'نُعامل كل صاحب عمل كشريك نجاح حقيقي، وليس مجرد معلِن.' },
    { icon: '🌍', title: 'انتشار واسع',           body: 'نسعى لأن يكون دليلنا المرجع الأول لكل من يبحث عن خدمة أو منتج في المنطقة.' },
  ];
</script>

<svelte:head>
  <title>من نحن — BizDir Pro</title>
</svelte:head>

<!-- Hero -->
<section class="bg-gradient-to-br from-slate-900 to-brand-900 py-20 text-center relative overflow-hidden">
  <div class="absolute inset-0 opacity-10"
    style="background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 40px 40px;">
  </div>
  <div class="relative max-w-3xl mx-auto px-4">
    <h1 class="text-5xl font-arabic font-black text-white mb-4">من نحن</h1>
    <p class="text-blue-200 font-arabic text-xl leading-relaxed">نحن فريق شغوف بمساعدة الأعمال التجارية على النمو والوصول إلى عملاء جدد في العالم الرقمي</p>
  </div>
</section>

<!-- Mission -->
<section class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <span class="badge-blue font-arabic mb-4 inline-block">رسالتنا</span>
        <h2 class="text-4xl font-arabic font-black text-slate-900 mb-6 leading-tight">
          نربط الأعمال بالعملاء<br/>في كل مكان
        </h2>
        <p class="font-arabic text-slate-600 text-lg leading-loose mb-6">
          انطلق BizDir Pro عام 2020 من رؤية بسيطة: إيجاد دليل تجاري حقيقي يخدم رواد الأعمال العرب، ويساعد المستهلكين في اتخاذ قرارات ذكية.
        </p>
        <p class="font-arabic text-slate-600 text-lg leading-loose">
          اليوم، نضم أكثر من {siteConfig.stats.listings} نشاط تجاري في {siteConfig.stats.cities} مدينة، ونستقبل آلاف الزيارات يومياً من مستخدمين يثقون بتوصياتنا.
        </p>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-2 gap-6">
        {#each Object.entries(siteConfig.stats) as [key, val]}
          <div class="card p-6 text-center">
            <div class="text-4xl font-arabic font-black text-brand-600 mb-2">{val}</div>
            <div class="font-arabic text-slate-500 font-medium">
              {key === 'listings' ? 'نشاط تجاري' : key === 'cities' ? 'مدينة مغطاة' : key === 'categories' ? 'تصنيف' : 'تقييم موثوق'}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<!-- Values -->
<section class="py-20 bg-slate-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-14">
      <h2 class="section-title">قيمنا الجوهرية</h2>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each values as v}
        <div class="card p-6 text-center">
          <div class="text-5xl mb-4">{v.icon}</div>
          <h3 class="font-arabic font-bold text-slate-900 text-lg mb-2">{v.title}</h3>
          <p class="font-arabic text-slate-500 text-sm leading-relaxed">{v.body}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Team -->
<section class="py-20 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-14">
      <h2 class="section-title">فريقنا</h2>
      <p class="section-subtitle mx-auto">أشخاص متميزون يعملون بشغف</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each team as member}
        <div class="card p-6 text-center hover:border-brand-200">
          <div class="w-20 h-20 bg-gradient-to-br from-brand-100 to-brand-200 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4">{member.emoji}</div>
          <h3 class="font-arabic font-bold text-slate-900 mb-1">{member.name}</h3>
          <p class="font-arabic text-brand-600 text-sm font-medium mb-3">{member.role}</p>
          <p class="font-arabic text-slate-500 text-sm leading-relaxed">{member.bio}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- CTA -->
<section class="py-20 bg-gradient-to-l from-brand-700 to-brand-900 text-center">
  <div class="max-w-3xl mx-auto px-4">
    <h2 class="text-4xl font-arabic font-black text-white mb-4">انضم إلى عائلتنا اليوم</h2>
    <p class="text-blue-200 font-arabic text-lg mb-8">سجّل نشاطك التجاري وابدأ رحلة النمو الرقمي</p>
    <a href="/contact" class="bg-white text-brand-700 font-arabic font-bold px-10 py-4 rounded-xl hover:bg-blue-50 transition shadow-xl inline-block">
      تواصل معنا الآن ←
    </a>
  </div>
</section>
