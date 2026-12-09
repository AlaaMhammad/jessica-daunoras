import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'wedding-event': return 'حفل زفاف';
      case 'birthday-event': return 'عيد ميلاد';
      case 'graduation-event': return 'حفل تخرج';
      case 'corporate-event': return 'حفل شركات';
      case 'engagement-event': return 'حفل خطوبة';
      default: return 'حفلة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'wedding-event': return '💍';
      case 'birthday-event': return '🎂';
      case 'graduation-event': return '🎓';
      case 'corporate-event': return '💼';
      case 'engagement-event': return '💝';
      default: return '🎉';
    }
  };

  return (
    <div className="pb-24" dir="rtl">
      {/* Hero Section with Gradient */}
      <div className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 pt-8 pb-32 px-4 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-white/5 rounded-full"></div>
        
        <div className="relative z-10">
          {/* Welcome Text */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-4xl">🎉</span>
              <h1 className="text-white">Jessica Daunoras</h1>
            </div>
            <p className="text-white/90 text-sm">أخصائية تصميم حفلات استثنائية 🎊</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{orders.length}</div>
              <div className="text-xs text-white/90">إجمالي الحفلات</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{pendingOrders.length}</div>
              <div className="text-xs text-white/90">قيد التحضير</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{completedOrders.length}</div>
              <div className="text-xs text-white/90">مكتملة</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Floating Cards */}
      <div className="px-4 -mt-20 relative z-20 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">🎉</span>
            </div>
            <p className="text-gray-800 text-center">احجز حفلة الآن</p>
          </button>
          
          <button
            onClick={onViewHistory}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">📋</span>
            </div>
            <p className="text-gray-800 text-center">حفلاتي السابقة</p>
          </button>
        </div>
      </div>

      {/* Active Orders Section */}
      {pendingOrders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">الحفلات النشطة</h3>
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs">
              {pendingOrders.length} حفلة
            </span>
          </div>
          <div className="space-y-3">
            {pendingOrders.slice(0, 3).map(order => (
              <div key={order.id} className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-4 shadow-md border border-purple-100 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</p>
                        <p className="text-xs text-gray-600">{order.details}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status === 'pending' ? 'قيد المراجعة' : 'قيد التحضير'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <span>📅</span>
                        <span>{order.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>⏰</span>
                        <span>{order.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>👥</span>
                        <span>{order.numberOfGuests} ضيف</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <span className="text-xs text-gray-600">📍 {order.address}</span>
                      <span className="text-purple-700">{order.price} ر.س</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {pendingOrders.length > 3 && (
            <button
              onClick={onViewHistory}
              className="w-full mt-3 bg-white border border-gray-200 hover:border-purple-300 text-gray-700 rounded-xl py-3 transition-colors text-sm"
            >
              عرض جميع الحفلات ({pendingOrders.length})
            </button>
          )}
        </div>
      )}

      {/* Popular Events */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">أنواع الحفلات الأكثر طلباً</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">💍</span>
            <p className="text-sm mb-1">حفلات زفاف</p>
            <p className="text-xs opacity-90">من 3500 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🎂</span>
            <p className="text-sm mb-1">أعياد ميلاد</p>
            <p className="text-xs opacity-90">من 2000 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🎓</span>
            <p className="text-sm mb-1">حفلات تخرج</p>
            <p className="text-xs opacity-90">من 2500 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">💼</span>
            <p className="text-sm mb-1">حفلات شركات</p>
            <p className="text-xs opacity-90">من 4000 ر.س</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 rounded-2xl p-5 border border-purple-200 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 shadow-md">
              <span className="text-2xl">✨</span>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">لماذا Jessica Daunoras؟</h4>
              <p className="text-sm text-gray-600">خبرة في تصميم حفلات لا تُنسى</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-purple-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>تصاميم مبتكرة وعصرية</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-purple-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>ديكورات فاخرة وأنيقة</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-purple-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>أسعار تنافسية وشفافة</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-purple-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>تنفيذ احترافي في الوقت المحدد</span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">آراء العملاء</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">حفل زفافي كان رائعاً! التصميم كان فخماً والتنفيذ كان مثالياً.</p>
            <p className="text-xs text-gray-500">نورة العتيبي - حفل زفاف</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">أبدعت جسيكا في تصميم حفل عيد ميلاد ابنتي! الجميع أعجبوا بالديكور.</p>
            <p className="text-xs text-gray-500">سارة المطيري - عيد ميلاد</p>
          </div>
        </div>
      </div>

      {/* Special Offer Banner */}
      <div className="px-4">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">🎁</span>
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">عرض خاص للعملاء الجدد!</h4>
              <p className="text-sm text-white/90 mb-3">احصل على خصم 15% على أول حجز</p>
              <button
                onClick={onSelectService}
                className="bg-white text-purple-700 px-6 py-2 rounded-lg text-sm hover:bg-purple-50 transition-colors"
              >
                احجز الآن
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="px-4 mt-6 mb-6">
        <h3 className="text-gray-800 mb-4">كيف يعمل التطبيق؟</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="bg-purple-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-purple-600">1</span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 mb-1">اختر نوع الحفلة</p>
              <p className="text-xs text-gray-600">حدد نوع المناسبة المفضلة لديك</p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="bg-purple-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-purple-600">2</span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 mb-1">حدد التفاصيل</p>
              <p className="text-xs text-gray-600">عدد الضيوف، التاريخ، والمكان</p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="bg-purple-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-purple-600">3</span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 mb-1">استمتع بحفلتك</p>
              <p className="text-xs text-gray-600">نقوم بتصميم وتنفيذ حفلة أحلامك</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}