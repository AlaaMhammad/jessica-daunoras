interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
            <span className="text-xl">→</span>
          </button>
          <h2 className="text-white flex-1">شروط الاستخدام</h2>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
            <span className="text-4xl">📋</span>
          </div>
        </div>

        {/* Last Updated */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6 text-center">
          <p className="text-sm text-gray-700">
            آخر تحديث: ديسمبر 2024
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📝</span>
              <span>مقدمة</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              مرحباً بك في Jessica Daunoras. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام. يرجى قراءتها بعناية قبل استخدام خدماتنا.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">✅</span>
              <span>قبول الشروط</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              بالوصول إلى هذا التطبيق واستخدامه، فإنك توافق على الالتزام بهذه الشروط وجميع القوانين واللوائح المعمول بها. إذا كنت لا توافق على أي من هذه الشروط، يُحظر عليك استخدام أو الوصول إلى هذا التطبيق.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🎉</span>
              <span>الخدمات المقدمة</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              Jessica Daunoras عبارة عن منصة متخصصة في تصميم وتنظيم الحفلات والمناسبات المميزة. نحن نوفر:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>تصميم وتنسيق حفلات الزفاف الفاخرة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>تنظيم حفلات أعياد الميلاد بأفكار إبداعية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>تنسيق حفلات الخطوبة الرومانسية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>تنظيم حفلات التخرج والنجاح</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>إدارة الفعاليات والاحتفالات الشركات</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>خدمات شاملة من التخطيط حتى التنفيذ</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">👤</span>
              <span>التزامات المستخدم</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              عند استخدام خدماتنا، فإنك توافق على:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>تقديم معلومات دقيقة وكاملة عن الحدث</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>الحفاظ على سرية حسابك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>توفير معلومات واضحة عن الموقع وعدد الضيوف</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>التواصل الفعال والتعاون في عملية التخطيط</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>عدم استخدام الخدمة لأي أغراض غير قانونية</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📅</span>
              <span>الحجز والإلغاء</span>
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div>
                <p className="font-medium mb-1">سياسة الحجز:</p>
                <ul className="list-disc list-inside space-y-1 mr-4 text-gray-600">
                  <li>يتم تأكيد الحجوزات بعد المراجعة والتخطيط</li>
                  <li>يُنصح بالحجز قبل أسبوعين على الأقل للحفلات الكبيرة</li>
                  <li>يمكن تعديل التفاصيل قبل 72 ساعة من الموعد</li>
                  <li>حفلات الزفاف والشركات تتطلب حجز مسبق بشهر</li>
                </ul>
              </div>
              <div>
                <p className="font-medium mb-1">سياسة الإلغاء:</p>
                <ul className="list-disc list-inside space-y-1 mr-4 text-gray-600">
                  <li>إلغاء مجاني قبل أسبوع من الموعد</li>
                  <li>رسوم إلغاء 30% خلال 3-7 أيام</li>
                  <li>رسوم إلغاء 50% خلال 1-3 أيام</li>
                  <li>رسوم إلغاء كاملة أقل من 24 ساعة</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">💰</span>
              <span>الأسعار والدفع</span>
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>جميع الأسعار بالريال السعودي وتشمل ضريبة القيمة المضافة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>الدفع نقداً فقط بعد انتهاء الخدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>الأسعار تختلف حسب نوع الحفل وعدد الضيوف والخدمات</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>لا توجد رسوم خفية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>عروض أسعار مخصصة للحفلات الكبيرة والفعاليات الشركات</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              <span>المسؤولية</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              نحن نبذل قصارى جهدنا لضمان جودة الخدمة، ولكن:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>لا نتحمل مسؤولية أي أضرار ناتجة عن سوء استخدام الخدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>نحن مسؤولون عن جودة التصميم والتنسيق المقدم</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>العميل مسؤول عن توفير معلومات دقيقة عن الموقع والوصول</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>نحن غير مسؤولين عن الظروف الجوية القاسية أو القوة القاهرة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>يتم التأمين على المعدات والمواد حسب قيمتها</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🔒</span>
              <span>الخصوصية والبيانات</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              نحن ملتزمون بحماية خصوصيتك. استخدامك للتطبيق يخضع أيضاً لسياسة الخصوصية الخاصة بنا. يرجى مراجعة سياسة الخصوصية لفهم كيفية جمع معلوماتك واستخدامها.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🚫</span>
              <span>الاستخدام المحظور</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              يُحظر عليك:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>استخدام التطبيق لأي أغراض غير قانونية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>إساءة معاملة فريق العمل أو التحرش بهم</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>نشر محتوى مسيء أو غير لائق</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>محاولة اختراق أو تعطيل التطبيق</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>انتحال شخصية الآخرين</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>استخدام الخدمات لمناسبات غير مشروعة</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              <span>التعديلات على الشروط</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سنخطرك بأي تغييرات مهمة عبر البريد الإلكتروني أو إشعار في التطبيق. استمرارك في استخدام الخدمة بعد التعديلات يعني موافقتك على الشروط المحدثة.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              <span>القانون المعمول به</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام هذا التطبيق يخضع للاختصاص القضائي الحصري للمحاكم السعودية.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📧</span>
              <span>اتصل بنا</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              إذا كان لديك أي أسئلة حول هذه الشروط، يرجى التواصل معنا:
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-700">
                <span>📧</span>
                <a href="mailto:demo@newstar.blog" className="text-purple-600 hover:text-purple-700">
                  demo@newstar.blog
                </a>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <span>🌐</span>
                <a href="https://newstar.blog" className="text-purple-600 hover:text-purple-700" target="_blank" rel="noopener noreferrer">
                  newstar.blog
                </a>
              </div>
            </div>
          </section>

          {/* Acceptance */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <div className="bg-purple-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl">✓</span>
              </div>
              <div>
                <h4 className="text-gray-800 mb-2">الموافقة</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  باستخدامك لتطبيق Jessica Daunoras، فإنك تقر بأنك قرأت وفهمت ووافقت على الالتزام بهذه الشروط والأحكام.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}