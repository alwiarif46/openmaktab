// Monthly cost of one group of eight in US dollars: teaching, coordination and software.
// From the 2027 budget ($14,400, $3,336 and $336 a year) shared across places for 100 children.
const groupBudget = [96, 22, 2];

export const whoRuns = {
  en: {
    title: 'Who Runs Open Maktab and What It Costs | Open Maktab',
    description: 'See who runs Open Maktab, what one group of eight children costs each month, and why gifts are not zakat or tax-deductible.',
    heading: 'Who runs Open Maktab',
    intro: 'Rayees Rasool is the President and only director of Open Maktab. He makes the decisions about its classes and money, and he is not paid.',
    donate: 'About giving', contact: 'Ask us a question',
    outline: 'The organisation',
    facts: [['Legal name', 'Open Maktab Inc.'], ['Type', 'A nonprofit corporation formed in Iowa, USA, in December 2026.'], ['Pay', 'Nobody is paid at present. Teachers and a coordinator will be paid when classes open.'], ['Contact', 'info@openmaktab.com']],
    budget: 'What one group costs each month',
    budgetIntro: 'This is our budget for one group of eight children. It works out to $15 a child. Families pay nothing.',
    columns: ['Cost', 'US dollars a month'], total: 'Total',
    rows: ['Teacher', 'Coordinator and safeguarding lead', 'Online classroom software'],
    notes: [
      'These are planned figures, not past spending. They share the coordinator and software across places for 100 children, so each group would cost more if fewer groups were running.',
      'The total leaves out the cost of running the organisation: payment and transfer fees, government filings, and telling families about the classes.',
      'Classes will open when we have the money to run them.'
    ],
    giving: 'Before you give',
    rules: [['Gifts are not zakat', 'We do not have a separate zakat fund, so please do not give your zakat to Open Maktab. You can give sadaqah or a general gift.'], ['Gifts are not tax-deductible', 'The IRS has not recognised Open Maktab as tax-exempt. Gifts do not qualify for a US tax deduction or for UK Gift Aid.']],
    reports: 'See where our spending reports will appear'
  },
  ur: {
    title: 'اوپن مکتب کون چلاتا ہے اور خرچ کتنا ہے؟ | اوپن مکتب',
    description: 'جانیں کہ اوپن مکتب کون چلاتا ہے، آٹھ بچوں کے ایک گروپ کا ماہانہ خرچ کتنا ہے، اور عطیات زکوٰۃ یا ٹیکس میں کٹوتی کے قابل کیوں نہیں۔',
    heading: 'اوپن مکتب کون چلاتا ہے؟',
    intro: 'رئیس رسول اوپن مکتب کے صدر اور واحد ڈائریکٹر ہیں۔ کلاسوں اور رقم کے فیصلے وہی کرتے ہیں، اور وہ کوئی تنخواہ نہیں لیتے۔',
    donate: 'عطیات کے بارے میں', contact: 'ہم سے سوال پوچھیں',
    outline: 'ادارے کی معلومات',
    facts: [['قانونی نام', 'Open Maktab Inc.'], ['قسم', 'غیر منافع بخش کارپوریشن، جو دسمبر ۲۰۲۶ میں امریکی ریاست آئیووا میں قائم ہوئی۔'], ['تنخواہ', 'اس وقت کسی کو ادائیگی نہیں ہوتی۔ کلاسیں شروع ہونے پر اساتذہ اور رابطہ کار کو ادائیگی کی جائے گی۔'], ['رابطہ', 'info@openmaktab.com']],
    budget: 'ایک گروپ کا ماہانہ خرچ',
    budgetIntro: 'یہ آٹھ بچوں کے ایک گروپ کا بجٹ ہے، یعنی فی بچہ ۱۵ امریکی ڈالر۔ خاندانوں سے کوئی فیس نہیں لی جاتی۔',
    columns: ['خرچ', 'امریکی ڈالر ماہانہ'], total: 'کل',
    rows: ['استاد', 'رابطہ کار اور بچوں کی حفاظت کے ذمہ دار', 'آن لائن کلاس کا سافٹ ویئر'],
    notes: [
      'یہ متوقع رقمیں ہیں، پہلے سے کیا گیا خرچ نہیں۔ رابطہ کار اور سافٹ ویئر کا خرچ ۱۰۰ بچوں کی نشستوں پر تقسیم کیا گیا ہے، اس لیے گروپ کم ہوں تو فی گروپ خرچ زیادہ ہوگا۔',
      'اس میں ادارہ چلانے کا خرچ شامل نہیں: ادائیگی اور رقم بھیجنے کی فیس، سرکاری اندراج، اور خاندانوں تک کلاسوں کی اطلاع پہنچانا۔',
      'کلاسیں اس وقت شروع ہوں گی جب انہیں چلانے کے لیے رقم موجود ہوگی۔'
    ],
    giving: 'عطیہ دینے سے پہلے',
    rules: [['عطیات زکوٰۃ نہیں ہیں', 'ہمارے پاس زکوٰۃ کا الگ فنڈ نہیں ہے، اس لیے براہِ کرم اپنی زکوٰۃ اوپن مکتب کو نہ دیں۔ آپ صدقہ یا عام عطیہ دے سکتے ہیں۔'], ['عطیات پر ٹیکس میں کٹوتی نہیں ملتی', 'امریکی ٹیکس ادارے (IRS) نے اوپن مکتب کو ٹیکس سے مستثنیٰ تنظیم تسلیم نہیں کیا ہے۔ عطیات پر امریکہ میں ٹیکس کی کٹوتی یا برطانیہ میں گفٹ ایڈ نہیں ملتی۔']],
    reports: 'دیکھیں خرچ کی رپورٹیں کہاں شائع ہوں گی'
  },
  hi: {
    title: 'ओपन मकतब कौन चलाता है और ख़र्च कितना है? | ओपन मकतब',
    description: 'जानें कि ओपन मकतब कौन चलाता है, आठ बच्चों के एक समूह का मासिक ख़र्च कितना है, और दान ज़कात या कर-कटौती योग्य क्यों नहीं है।',
    heading: 'ओपन मकतब कौन चलाता है?',
    intro: 'रईस रसूल ओपन मकतब के अध्यक्ष और एकमात्र निदेशक हैं। कक्षाओं और पैसे के फ़ैसले वही लेते हैं, और वे कोई वेतन नहीं लेते।',
    donate: 'दान के बारे में', contact: 'हमसे सवाल पूछें',
    outline: 'संस्था की जानकारी',
    facts: [['क़ानूनी नाम', 'Open Maktab Inc.'], ['प्रकार', 'गैर-लाभकारी कॉर्पोरेशन, जो दिसंबर 2026 में अमेरिका के आयोवा राज्य में बनी।'], ['वेतन', 'अभी किसी को भुगतान नहीं होता। कक्षाएँ शुरू होने पर शिक्षकों और समन्वयक को भुगतान किया जाएगा।'], ['संपर्क', 'info@openmaktab.com']],
    budget: 'एक समूह का मासिक ख़र्च',
    budgetIntro: 'यह आठ बच्चों के एक समूह का बजट है, यानी प्रति बच्चा 15 अमेरिकी डॉलर। परिवारों से कोई फ़ीस नहीं ली जाती।',
    columns: ['ख़र्च', 'अमेरिकी डॉलर प्रति माह'], total: 'कुल',
    rows: ['शिक्षक', 'समन्वयक और बाल सुरक्षा प्रमुख', 'ऑनलाइन कक्षा का सॉफ़्टवेयर'],
    notes: [
      'ये अनुमानित आँकड़े हैं, पहले किया गया ख़र्च नहीं। समन्वयक और सॉफ़्टवेयर का ख़र्च 100 बच्चों की जगहों में बाँटा गया है, इसलिए समूह कम हों तो प्रति समूह ख़र्च ज़्यादा होगा।',
      'इसमें संस्था चलाने का ख़र्च शामिल नहीं है: भुगतान और पैसे भेजने की फ़ीस, सरकारी पंजीकरण, और परिवारों तक कक्षाओं की जानकारी पहुँचाना।',
      'कक्षाएँ तब शुरू होंगी जब उन्हें चलाने के लिए पैसा होगा।'
    ],
    giving: 'दान देने से पहले',
    rules: [['दान ज़कात नहीं है', 'हमारे पास ज़कात का अलग फ़ंड नहीं है, इसलिए कृपया अपनी ज़कात ओपन मकतब को न दें। आप सदक़ा या सामान्य दान दे सकते हैं।'], ['दान पर कर-कटौती नहीं मिलती', 'अमेरिकी कर विभाग (IRS) ने ओपन मकतब को कर-मुक्त संस्था की मान्यता नहीं दी है। दान पर अमेरिका में कर-कटौती या ब्रिटेन में गिफ़्ट एड नहीं मिलता।']],
    reports: 'देखें ख़र्च की रिपोर्टें कहाँ प्रकाशित होंगी'
  }
};

export function whoRunsPage(language, pathFor, escape) {
  const copy = { ...whoRuns[language], noGuide: true };
  const money = new Intl.NumberFormat(language, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const email = '<a href="mailto:info@openmaktab.com"><bdi>info@openmaktab.com</bdi></a>';
  const stop = { en: '.', ur: '۔', hi: '।' }[language];
  const total = groupBudget.reduce((sum, amount) => sum + amount, 0);
  return [copy, `<section class="wrap course-detail">
    <div class="course-detail-copy">
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/donate/')}">${escape(copy.donate)}</a>
        <a class="text-link" href="${pathFor(language, '/contact/')}">${escape(copy.contact)}</a>
      </div>
    </div>
    <section class="course-outline" aria-labelledby="organisation">
      <h2 id="organisation">${escape(copy.outline)}</h2>
      <ul>${copy.facts.map(([label, text]) => `<li><strong>${escape(label)}</strong><span>${text === 'info@openmaktab.com' ? email : `<bdi>${escape(text)}</bdi>`}</span></li>`).join('')}</ul>
    </section>
  </section>
  <div class="wrap who-runs">
    <section class="reading-section maktab-comparison" aria-labelledby="group-budget">
      <h2 id="group-budget">${escape(copy.budget)}</h2>
      <p>${escape(copy.budgetIntro)}</p>
      <table class="budget-table" aria-labelledby="group-budget">
        <thead><tr>${copy.columns.map((label) => `<th scope="col">${escape(label)}</th>`).join('')}</tr></thead>
        <tbody>${copy.rows.map((label, index) => `<tr><th scope="row">${escape(label)}</th><td>${escape(money.format(groupBudget[index]))}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">${escape(copy.total)}</th><td>${escape(money.format(total))}</td></tr></tfoot>
      </table>
      ${copy.notes.map((note) => `<p>${escape(note)}</p>`).join('')}
    </section>
    <section class="reading-section" aria-labelledby="before-giving">
      <h2 id="before-giving">${escape(copy.giving)}</h2>
      ${copy.rules.map(([title, text]) => `<p><strong>${escape(title)}${stop}</strong> ${escape(text)}</p>`).join('')}
      <p><a href="${pathFor(language, '/donate/where-it-goes/')}">${escape(copy.reports)}</a></p>
    </section>
  </div>`];
}
