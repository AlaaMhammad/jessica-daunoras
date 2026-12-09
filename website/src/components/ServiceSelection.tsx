import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services: { type: ServiceType; name: string; icon: string; description: string; color: string }[] = [
    {
      type: 'wedding-event',
      name: 'حفلات زفاف',
      icon: '💍',
      description: 'تصميم وتنظيم حفلات زفاف فاخرة',
      color: 'from-purple-500 to-pink-600'
    },
    {
      type: 'birthday-event',
      name: 'أعياد ميلاد',
      icon: '🎂',
      description: 'حفلات عيد ميلاد مميزة للكبار والصغار',
      color: 'from-pink-500 to-rose-600'
    },
    {
      type: 'graduation-event',
      name: 'حفلات تخرج',
      icon: '🎓',
      description: 'احتفالات التخرج والنجاح الأكاديمي',
      color: 'from-indigo-500 to-purple-600'
    },
    {
      type: 'corporate-event',
      name: 'حفلات شركات',
      icon: '💼',
      description: 'فعاليات ومؤتمرات الشركات',
      color: 'from-amber-500 to-orange-600'
    },
    {
      type: 'engagement-event',
      name: 'حفلات خطوبة',
      icon: '💝',
      description: 'تنظيم حفلات خطوبة رومانسية',
      color: 'from-rose-500 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="inline-block bg-gradient-to-br from-purple-500 to-pink-600 rounded-full p-4 mb-4 shadow-lg">
          <span className="text-5xl">🎉</span>
        </div>
        <h2 className="text-gray-800 mb-2">اختر نوع الحفلة</h2>
        <p className="text-gray-600 text-sm">حدد نوع المناسبة المفضلة لديك</p>
      </div>

      {/* Services Grid */}
      <div className="space-y-4 max-w-md mx-auto">
        {services.map((service) => (
          <button
            key={service.type}
            onClick={() => onSelectService(service.type)}
            className="w-full group"
          >
            <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-purple-200 active:scale-98">
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className={`bg-gradient-to-br ${service.color} rounded-2xl w-16 h-16 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl filter drop-shadow-sm">{service.icon}</span>
                </div>
                
                {/* Content */}
                <div className="flex-1 text-right">
                  <h3 className="text-gray-800 mb-1 group-hover:text-purple-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-purple-600">⭐ 4.9</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">متوفر الآن</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-purple-100 group-hover:bg-purple-200 flex items-center justify-center transition-colors">
                    <span className="text-purple-600">←</span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Info Box */}
      <div className="mt-6 max-w-md mx-auto bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-200">
        <div className="flex items-start gap-3">
          <div className="bg-purple-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">💡</span>
          </div>
          <div>
            <h4 className="text-gray-800 mb-2">معلومة مهمة</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>تصاميم مبتكرة وعصرية لكل المناسبات</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>يمكنك تخصيص الديكور حسب رغبتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>ديكورات فاخرة وإضاءة احترافية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                <span>الدفع نقداً بعد انتهاء الحفلة</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Popular Combinations */}
      <div className="mt-6 max-w-md mx-auto">
        <h3 className="text-gray-800 mb-3 text-center">أنواع المناسبات المميزة</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">💍</span>
            <p className="text-xs text-gray-800 mb-0.5">حفلات الزفاف</p>
            <p className="text-xs text-gray-500">تصميم راقي</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🎂</span>
            <p className="text-xs text-gray-800 mb-0.5">أعياد الميلاد</p>
            <p className="text-xs text-gray-500">أجواء احتفالية</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🎓</span>
            <p className="text-xs text-gray-800 mb-0.5">حفلات التخرج</p>
            <p className="text-xs text-gray-500">ثيم أكاديمي</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">💼</span>
            <p className="text-xs text-gray-800 mb-0.5">فعاليات الشركات</p>
            <p className="text-xs text-gray-500">تنظيم احترافي</p>
          </div>
        </div>
      </div>
    </div>
  );
}