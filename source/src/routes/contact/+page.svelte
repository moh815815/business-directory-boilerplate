<script>
  import { siteConfig } from '$lib/data/store.js';

  let form = { name: '', email: '', phone: '', subject: '', message: '', type: 'general' };
  let submitted = false;
  let loading = false;

  const subjects = [
    { id: 'general',  label: 'استفسار عام' },
    { id: 'add',      label: 'إضافة نشاط تجاري' },
    { id: 'update',   label: 'تحديث بيانات نشاط موجود' },
    { id: 'ads',      label: 'الإعلان والترويج' },
    { id: 'report',   label: 'الإبلاغ عن مشكلة' },
    { id: 'partner',  label: 'شراكات وتعاون' },
  ];

  function handleSubmit() {
    loading = true;
    // Simulate submission
    setTimeout(() => { loading = false; submitted = true; }, 1400);
  }

  const contactCards = [
    { icon: '📧', title: 'البريد الإلكتروني', value: siteConfig.email, link: `mailto:${siteConfig.email}` },
    { icon: '📞', title: 'الهاتف',             value: siteConfig.phone,  link: `tel:${siteConfig.phone}` },
    { icon: '📍', title: 'العنوان',            value: siteConfig.address, link: null },
    { icon: '🕐', title: 'ساعات العمل',         value: 'الأحد – الخميس، 8 ص – 5 م', link: null },
  ];
</script>

<svelte:head>
  <title>اتصل بنا — BizDir Pro</title>
</svelte:head>

<!-- Hero -->
<section class="bg-gradient-to-br from-brand-950 via-brand-900 to-slate-900 py-20 relative overflow-hidden">
  <div class="absolute inset-0 opacity-5"
    style="background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 32px 32px;">
  </div>
  <div class="relative max-w-3xl mx-auto px-4 text-center">
    <div class="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 font-arabic text-sm px-4 py-1.5 rounded-full mb-6">
      نرد خلال 24 ساعة ⚡
    </div>
    <h1 class="text-5xl font-arabic font-black text-white mb-4">تواصل معنا</h1>
    <p class="text-blue-200 font-arabic text-xl">لديك استفسار؟ تريد إضافة نشاطك؟ نحن هنا!</p>
  </div>
</section>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">

    <!-- Contact info cards -->
    <div class="space-y-4 lg:col-span-1">
      {#each contactCards as card}
        <div class="card p-5 flex items-start gap-4">
          <div class="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-2xl shrink-0">{card.icon}</div>
          <div>
            <p class="font-arabic text-slate-400 text-xs mb-1">{card.title}</p>
            {#if card.link}
              <a href={card.link} class="font-arabic font-semibold text-slate-800 hover:text-brand-600 transition text-sm">{card.value}</a>
            {:else}
              <p class="font-arabic font-semibold text-slate-800 text-sm">{card.value}</p>
            {/if}
          </div>
        </div>
      {/each}

      <!-- Social links -->
      <div class="card p-5">
        <p class="font-arabic font-bold text-slate-800 mb-4">تابعنا</p>
        <div class="flex gap-3">
          <a href={siteConfig.socialLinks.twitter} target="_blank" rel="noopener"
            class="flex-1 text-center bg-sky-50 hover:bg-sky-100 text-sky-600 font-arabic text-sm font-medium py-2.5 rounded-xl transition">
            𝕏 تويتر
          </a>
          <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noopener"
            class="flex-1 text-center bg-pink-50 hover:bg-pink-100 text-pink-600 font-arabic text-sm font-medium py-2.5 rounded-xl transition">
            📸 إنستغرام
          </a>
          <a href={siteConfig.socialLinks.linkedin} target="_blank" rel="noopener"
            class="flex-1 text-center bg-blue-50 hover:bg-blue-100 text-blue-600 font-arabic text-sm font-medium py-2.5 rounded-xl transition">
            in لينكدإن
          </a>
        </div>
      </div>
    </div>

    <!-- FORM -->
    <div class="lg:col-span-2 card p-8">
      {#if submitted}
        <div class="text-center py-16">
          <div class="text-7xl mb-6">✅</div>
          <h2 class="font-arabic text-3xl font-black text-slate-900 mb-3">تم الإرسال بنجاح!</h2>
          <p class="font-arabic text-slate-500 text-lg mb-8">شكراً لتواصلك معنا. سيرد فريقنا خلال 24 ساعة.</p>
          <button
            class="btn-primary"
            on:click={() => { submitted = false; form = { name:'', email:'', phone:'', subject:'', message:'', type:'general' }; }}
          >
            إرسال رسالة أخرى
          </button>
        </div>
      {:else}
        <h2 class="font-arabic text-2xl font-bold text-slate-900 mb-6">أرسل رسالتك</h2>

        <!-- Request type tabs -->
        <div class="flex flex-wrap gap-2 mb-6">
          {#each subjects.slice(0,4) as s}
            <button
              class="px-4 py-2 rounded-full font-arabic text-sm font-medium border transition {
                form.type === s.id
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'border-slate-200 text-slate-600 hover:border-brand-400 hover:text-brand-600'
              }"
              on:click={() => form.type = s.id}
            >
              {s.label}
            </button>
          {/each}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <!-- Name -->
          <div>
            <label class="block font-arabic text-sm font-medium text-slate-700 mb-1.5">الاسم الكامل *</label>
            <input type="text" bind:value={form.name} placeholder="محمد العبدالله" class="input-field" />
          </div>

          <!-- Email -->
          <div>
            <label class="block font-arabic text-sm font-medium text-slate-700 mb-1.5">البريد الإلكتروني *</label>
            <input type="email" bind:value={form.email} placeholder="name@email.com" class="input-field" dir="ltr" />
          </div>

          <!-- Phone -->
          <div>
            <label class="block font-arabic text-sm font-medium text-slate-700 mb-1.5">رقم الهاتف</label>
            <input type="tel" bind:value={form.phone} placeholder="+966 5X XXX XXXX" class="input-field" dir="ltr" />
          </div>

          <!-- Subject -->
          <div>
            <label class="block font-arabic text-sm font-medium text-slate-700 mb-1.5">الموضوع *</label>
            <select bind:value={form.subject} class="input-field cursor-pointer">
              <option value="">اختر الموضوع</option>
              {#each subjects as s}
                <option value={s.id}>{s.label}</option>
              {/each}
            </select>
          </div>

          <!-- Message -->
          <div class="sm:col-span-2">
            <label class="block font-arabic text-sm font-medium text-slate-700 mb-1.5">الرسالة *</label>
            <textarea
              bind:value={form.message}
              rows="5"
              placeholder="اكتب رسالتك هنا..."
              class="input-field resize-none"
            ></textarea>
          </div>

          <!-- Submit -->
          <div class="sm:col-span-2">
            <button
              class="btn-primary w-full justify-center text-base py-4 {loading ? 'opacity-70 cursor-not-allowed' : ''}"
              on:click={handleSubmit}
              disabled={loading || !form.name || !form.email || !form.message}
            >
              {#if loading}
                <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                جارٍ الإرسال...
              {:else}
                📤 إرسال الرسالة
              {/if}
            </button>
            <p class="font-arabic text-slate-400 text-xs text-center mt-3">* حقول إلزامية — بياناتك محمية ومشفّرة</p>
          </div>
        </div>
      {/if}
    </div>
  </div>
</div>

<!-- FAQ Section -->
<section class="bg-slate-50 py-16">
  <div class="max-w-4xl mx-auto px-4">
    <h2 class="section-title text-center mb-10">الأسئلة الشائعة</h2>
    <div class="space-y-4">
      {#each [
        { q: 'كيف أضيف نشاطي التجاري إلى الدليل؟', a: 'يمكنك إرسال بيانات نشاطك عبر نموذج التواصل أو عبر البريد الإلكتروني، وسيتم مراجعته وإدراجه خلال 48 ساعة.' },
        { q: 'هل الإدراج في الدليل مجاني؟', a: 'نعم، الإدراج الأساسي مجاني تماماً. نقدم أيضاً باقات مميزة تتيح ظهوراً أوسع وأدوات تحليل متقدمة.' },
        { q: 'كيف يتم التحقق من صحة البيانات؟', a: 'يراجع فريقنا كل طلب يدوياً ويتحقق من صحة بيانات النشاط قبل الإدراج لضمان موثوقية الدليل.' },
        { q: 'هل يمكنني تحديث بيانات نشاطي لاحقاً؟', a: 'بالتأكيد. يمكنك التواصل معنا في أي وقت لتحديث بيانات نشاطك سواء رقم الهاتف أو العنوان أو الخدمات.' },
      ] as item}
        <details class="card p-5 group cursor-pointer">
          <summary class="font-arabic font-semibold text-slate-800 list-none flex items-center justify-between gap-4">
            <span>{item.q}</span>
            <span class="text-brand-500 group-open:rotate-180 transition-transform shrink-0">▼</span>
          </summary>
          <p class="font-arabic text-slate-600 text-sm leading-relaxed mt-3 pt-3 border-t border-slate-100">{item.a}</p>
        </details>
      {/each}
    </div>
  </div>
</section>
