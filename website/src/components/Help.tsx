interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const faqs = [
    {
      question: 'كيف يمكنني حجز تصميم حفلة؟',
      answer: 'اختر نوع الحفلة المطلوبة، ثم حدد التفاصيل مثل عدد الضيوف والتاريخ والوقت والمكان. سيتم تأكيد الحجز خلال دقائق.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً فقط عند انتهاء الحفلة. جميع الأسعار تشمل ضريبة القيمة المضافة ولا توجد رسوم خفية.'
    },
    {
      question: 'هل يمكنني إلغاء الحجز؟',
      answer: 'نعم، يمكنك إلغاء الحجز مجاناً قبل أسبوع من موعد الحفلة. الإلغاء بعد ذلك قد يترتب عليه رسوم.'
    },
    {
      question: 'هل التصاميم معتمدة واحترافية؟',
      answer: 'نعم، جميع تصاميمنا احترافية ومبتكرة. لدينا خبرة واسعة في تصميم وتنظيم جميع أنواع الحفلات.'
    },
    {
      question: 'من يوفر الديكور والإضاءة؟',
      answer: 'نحن نوفر جميع مستلزمات الديكور والإضاءة والزهور. يمكنك طلب تصميم مخصص حسب رغبتك.'
    },
    {
      question: 'كم تستغرق الخدمة؟',
      answer: 'تعتمد المدة على نوع الحفلة وعدد الضيوف. في المتوسط، نحتاج من 3 إلى 6 ساعات للإعداد والتنفيذ الكامل.'
    },
    {
      question: 'هل يمكنني طلب ثيم معين؟',
      answer: 'نعم، يمكنك طلب أي ثيم أو تصميم معين. أضف ملاحظاتك في الطلبات الخاصة وسنعمل على تنفيذها.'
    },
    {
      question: 'ما هي مناطق التغطية؟',
      answer: 'نغطي حالياً جميع أحياء الرياض. نعمل على توسيع خدماتنا لتشمل مدن أخرى قريباً.'
    },
    {
      question: 'كيف أتواصل مع المصممة؟',
      answer: 'بعد تأكيد الحجز، ستتلقى معلومات التواصل للتنسيق المباشر وتحديد التفاصيل.'
    },
    {
      question: 'ماذا لو لم أكن راضياً عن الخدمة؟',
      answer: 'رضاك هو أولويتنا. يمكنك التواصل مع دعم العملاء مباشرة وسنعمل على حل أي مشكلة فوراً.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
            <span className="text-xl">→</span>
          </button>
          <h2 className="text-white flex-1">المساعدة والأسئلة الشائعة</h2>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-6 text-center border border-purple-200">
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 shadow-md">
            <span className="text-3xl">❓</span>
          </div>
          <h3 className="text-gray-800 mb-2">كيف يمكننا مساعدتك؟</h3>
          <p className="text-sm text-gray-600">نحن هنا للإجابة على جميع استفساراتك</p>
        </div>

        {/* Contact Support */}
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-xl">📞</span>
            <span>تواصل معنا</span>
          </h3>
          <div className="space-y-3">
            <a href="mailto:contact@newstar.blog" className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
              <div className="bg-purple-200 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg">📧</span>
              </div>
              <div>
                <p className="text-sm text-gray-800">البريد الإلكتروني</p>
                <p className="text-xs text-gray-600">contact@newstar.blog</p>
              </div>
            </a>
            <a href="tel:+966500000000" className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
              <div className="bg-purple-200 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg">📱</span>
              </div>
              <div>
                <p className="text-sm text-gray-800">الهاتف</p>
                <p className="text-xs text-gray-600" dir="ltr">+966 50 000 0000</p>
              </div>
            </a>
            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
              <div className="bg-purple-200 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg">⏰</span>
              </div>
              <div>
                <p className="text-sm text-gray-800">أوقات العمل</p>
                <p className="text-xs text-gray-600">24/7 - على مدار الساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
              <summary className="px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-between">
                <span className="text-gray-800 flex-1">{faq.question}</span>
                <span className="text-purple-600 text-xl group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-5 pb-4 pt-2 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        {/* Quick Tips */}
        <div className="mt-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-5 border border-green-200">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-green-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-lg">💡</span>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">نصائح سريعة</h4>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>احجز مبكراً لضمان توفر أفضل التصاميم</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>تأكد من توفير معلومات القاعة أو المكان</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>اذكر أي متطلبات خاصة في الحجز</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>قيّم تجربتك لمساعدتنا على التحسين</span>
            </li>
          </ul>
        </div>

        {/* App Info */}
        <div className="mt-6 text-center">
          <div className="inline-block bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <span className="text-3xl mb-2 block">🎉</span>
            <p className="text-sm text-gray-800 mb-1">Jessica Daunoras</p>
            <p className="text-xs text-gray-500">الإصدار 1.0.0</p>
            <p className="text-xs text-gray-500 mt-2">newstar.blog</p>
          </div>
        </div>
      </div>
    </div>
  );
}