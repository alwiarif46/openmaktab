const form = 'https://a8348a55.sibforms.com/v2/serve/MUIFAD7TR3a9SEaushtIKcztByn0J0CX9XIvOoYYx-HDli_Ukl2BBGezWPEJJsaR92ovylB74-49VvkQyYfJLy5YVVMk9UvkPHAhPHheWxtJuSxWuiZccYwxaMN4cN8jigY6D0x5QvcYkEebjtzs81AIrFLxxQg-uhcMyqQBcgPlzmnAIw_UCF-3zievkZBWpbutgy6x_6F8hlRPBA==';

export const emailUpdates = {
  en: {
    title: 'Get Email Updates | Open Maktab',
    description: 'Sign up for news from Open Maktab about free Quran and Islamic studies classes for children, and ways to support them.',
    heading: 'Get email updates',
    intro: 'Hear when classes open, how gifts are used and how you can help. This list is for adults.',
    frame: 'Email sign-up form', open: 'Open the form in a new tab',
    outline: 'Before you sign up',
    points: [
      ['Confirm your address', 'You will receive an email with a link. You join the list only after you open that link.'],
      ['What we send', 'News about Open Maktab and some requests for donations. Every email has an unsubscribe link.'],
      ['Your details', 'We ask for your email, country and state so we know where we may ask for donations. Brevo, an email service, stores them for us. We do not sell them.'],
      ['Removing your details', 'Email info@openmaktab.com and we will delete them.']
    ]
  },
  ur: {
    title: 'ای میل پر خبریں حاصل کریں | اوپن مکتب',
    description: 'بچوں کی مفت قرآن اور اسلامیات کی کلاسوں اور ان کی مدد کے طریقوں کے بارے میں اوپن مکتب کی خبریں ای میل پر حاصل کریں۔',
    heading: 'ای میل پر خبریں حاصل کریں',
    intro: 'جانیں کہ کلاسیں کب شروع ہوں گی، عطیات کہاں استعمال ہوتے ہیں اور آپ کیسے مدد کر سکتے ہیں۔ یہ فہرست بالغ افراد کے لیے ہے۔ فارم انگریزی میں ہے۔',
    frame: 'ای میل کے اندراج کا فارم', open: 'فارم نئے ٹیب میں کھولیں',
    outline: 'اندراج سے پہلے',
    points: [
      ['اپنے پتے کی تصدیق کریں', 'آپ کو ایک لنک والی ای میل ملے گی۔ لنک کھولنے کے بعد ہی آپ فہرست میں شامل ہوں گے۔'],
      ['ہم کیا بھیجتے ہیں؟', 'اوپن مکتب کی خبریں اور کبھی کبھی عطیے کی درخواست۔ ہر ای میل میں فہرست سے نکلنے کا لنک ہوتا ہے۔'],
      ['آپ کی معلومات', 'ہم ای میل، ملک اور ریاست پوچھتے ہیں تاکہ معلوم ہو کہ ہم کہاں عطیے کی درخواست کر سکتے ہیں۔ یہ معلومات ہمارے لیے ای میل سروس Brevo محفوظ رکھتی ہے۔ ہم انہیں فروخت نہیں کرتے۔'],
      ['معلومات حذف کرانا', 'info@openmaktab.com پر لکھیں، ہم آپ کی معلومات حذف کر دیں گے۔']
    ]
  },
  hi: {
    title: 'ईमेल पर ख़बरें पाएँ | ओपन मकतब',
    description: 'बच्चों की मुफ़्त क़ुरआन और इस्लामी तालीम की कक्षाओं और उनकी मदद के तरीक़ों के बारे में ओपन मकतब की ख़बरें ईमेल पर पाएँ।',
    heading: 'ईमेल पर ख़बरें पाएँ',
    intro: 'जानें कि कक्षाएँ कब शुरू होंगी, दान कहाँ इस्तेमाल होता है और आप कैसे मदद कर सकते हैं। यह सूची वयस्कों के लिए है। फ़ॉर्म अंग्रेज़ी में है।',
    frame: 'ईमेल पंजीकरण फ़ॉर्म', open: 'फ़ॉर्म नए टैब में खोलें',
    outline: 'पंजीकरण से पहले',
    points: [
      ['अपने पते की पुष्टि करें', 'आपको एक लिंक वाला ईमेल मिलेगा। लिंक खोलने के बाद ही आप सूची में शामिल होंगे।'],
      ['हम क्या भेजते हैं?', 'ओपन मकतब की ख़बरें और कभी-कभी दान की अपील। हर ईमेल में सूची से हटने का लिंक होता है।'],
      ['आपकी जानकारी', 'हम ईमेल, देश और राज्य पूछते हैं ताकि पता हो कि हम कहाँ दान की अपील कर सकते हैं। यह जानकारी हमारे लिए ईमेल सेवा Brevo रखती है। हम इसे बेचते नहीं हैं।'],
      ['जानकारी हटवाना', 'info@openmaktab.com पर लिखें, हम आपकी जानकारी हटा देंगे।']
    ]
  }
};

export function emailUpdatesPage(language, escape) {
  const copy = { ...emailUpdates[language], noGuide: true };
  const withEmail = (text) => escape(text).replace('info@openmaktab.com', '<a href="mailto:info@openmaktab.com"><bdi>info@openmaktab.com</bdi></a>');
  return [copy, `<section class="wrap course-detail">
    <div class="course-detail-copy">
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <iframe class="email-form" src="${form}" title="${escape(copy.frame)}"></iframe>
      <p><a href="${form}" target="_blank" rel="noopener">${escape(copy.open)}</a></p>
    </div>
    <section class="course-outline" aria-labelledby="before-sign-up">
      <h2 id="before-sign-up">${escape(copy.outline)}</h2>
      <ul>${copy.points.map(([label, text]) => `<li><strong>${escape(label)}</strong><p>${withEmail(text)}</p></li>`).join('')}</ul>
    </section>
  </section>`];
}
