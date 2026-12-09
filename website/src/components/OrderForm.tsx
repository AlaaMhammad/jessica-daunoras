import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    numberOfGuests: 4,
    mealType: '',
    specialRequests: '',
    ingredients: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'wedding-event' ? 'حفل زفاف' : 
    serviceType === 'birthday-event' ? 'عيد ميلاد' : 
    serviceType === 'graduation-event' ? 'حفل تخرج' :
    serviceType === 'corporate-event' ? 'حفل شركات' :
    'حفل خطوبة';

  const serviceIcon = 
    serviceType === 'wedding-event' ? '💍' : 
    serviceType === 'birthday-event' ? '🎂' : 
    serviceType === 'graduation-event' ? '🎓' :
    serviceType === 'corporate-event' ? '💼' :
    '💝';

  const mealTypes = ['صباحي', 'غداء', 'عشاء', 'احتفال', 'فعالية كاملة'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    // السعر الأساسي حسب نوع الحفلة
    if (serviceType === 'wedding-event') {
      basePrice = formData.numberOfGuests <= 50 ? 3500 : 
                  formData.numberOfGuests <= 150 ? 5500 : 8000;
    } else if (serviceType === 'birthday-event') {
      basePrice = formData.numberOfGuests <= 30 ? 2000 : 
                  formData.numberOfGuests <= 80 ? 3200 : 4500;
    } else if (serviceType === 'graduation-event') {
      basePrice = formData.numberOfGuests <= 50 ? 2500 : 
                  formData.numberOfGuests <= 100 ? 3800 : 5200;
    } else if (serviceType === 'corporate-event') {
      basePrice = formData.numberOfGuests <= 50 ? 4000 : 
                  formData.numberOfGuests <= 150 ? 6000 : 9000;
    } else if (serviceType === 'engagement-event') {
      basePrice = formData.numberOfGuests <= 50 ? 3000 : 
                  formData.numberOfGuests <= 100 ? 4500 : 6500;
    }
    
    setFormData({ ...formData, price: Math.round(basePrice) });
  };

  // حساب السعر عند تغيير عدد الضيوف
  useEffect(() => {
    if (formData.numberOfGuests > 0) {
      calculatePrice();
    }
  }, [formData.numberOfGuests, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.address || !formData.mealType) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfGuests < 1) {
      alert('يجب أن يكون عدد الضيوف على الأقل 1');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      details: formData.details || `${serviceName} - ${formData.mealType} - ${formData.numberOfGuests} ضيف`,
      numberOfGuests: formData.numberOfGuests,
      mealType: formData.mealType,
      specialRequests: formData.specialRequests,
      ingredients: formData.ingredients,
      price: formData.price
    });
  };

  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2">
        <button
          onClick={onCancel}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>
        
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl w-16 h-16 flex items-center justify-center">
            <span className="text-4xl">{serviceIcon}</span>
          </div>
          <div>
            <h2 className="text-gray-800">{serviceName}</h2>
            <p className="text-gray-600 text-sm">املأ تفاصيل الحفلة</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* عدد الضيوف */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">عدد الضيوف *</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, numberOfGuests: Math.max(1, formData.numberOfGuests - 1) })}
              className="w-12 h-12 bg-purple-100 hover:bg-purple-200 rounded-xl flex items-center justify-center transition-colors text-purple-700"
            >
              <span className="text-xl">-</span>
            </button>
            <input
              type="number"
              min="1"
              required
              value={formData.numberOfGuests}
              onChange={(e) => setFormData({ ...formData, numberOfGuests: parseInt(e.target.value) || 1 })}
              className="flex-1 text-center bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-purple-500 focus:outline-none text-lg"
            />
            <button
              type="button"
              onClick={() => setFormData({ ...formData, numberOfGuests: formData.numberOfGuests + 1 })}
              className="w-12 h-12 bg-purple-100 hover:bg-purple-200 rounded-xl flex items-center justify-center transition-colors text-purple-700"
            >
              <span className="text-xl">+</span>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">👥 عدد الحضور المتوقع للحفلة</p>
        </div>

        {/* نوع المناسبة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">نوع المناسبة *</label>
          <select
            required
            value={formData.mealType}
            onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-purple-500 focus:outline-none"
          >
            <option value="">اختر نوع المناسبة</option>
            {mealTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* التاريخ والوقت */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">📅 التاريخ *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">⏰ الوقت *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>

        {/* المكان */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">📍 مكان الحفلة *</label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="مثال: قاعة الأفراح الملكية، الرياض"
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-purple-500 focus:outline-none"
          />
        </div>

        {/* تفاصيل الديكور */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">🎨 تفاصيل الديكور المطلوبة (اختياري)</label>
          <textarea
            value={formData.ingredients}
            onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
            placeholder="مثال: ديكور ورود، إضاءة رومانسية، كوشة، بالونات..."
            rows={2}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-purple-500 focus:outline-none resize-none"
          />
        </div>

        {/* طلبات خاصة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">📝 طلبات خاصة (اختياري)</label>
          <textarea
            value={formData.specialRequests}
            onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
            placeholder="مثال: ثيم معين، ألوان محددة، ترتيبات خاصة..."
            rows={3}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-purple-500 focus:outline-none resize-none"
          />
        </div>

        {/* ملخص السعر */}
        {formData.price > 0 && (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-200 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💰</span>
              <h3 className="text-gray-800">ملخص الحجز</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">عدد الضيوف:</span>
                <span className="text-gray-800 font-medium">{formData.numberOfGuests} ضيف</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">نوع الحفلة:</span>
                <span className="text-gray-800 font-medium">{serviceName}</span>
              </div>
              {formData.mealType && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">نوع المناسبة:</span>
                  <span className="text-gray-800 font-medium">{formData.mealType}</span>
                </div>
              )}
              <div className="border-t-2 border-purple-300 pt-3 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-800">الإجمالي:</span>
                  <span className="text-purple-700 text-2xl font-medium">{formData.price} ر.س</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2 bg-white/50 rounded-lg p-2">
                * السعر يشمل: تصميم الديكور، الإضاءة، الزهور، التنسيق الكامل
              </p>
            </div>
          </div>
        )}

        {/* أزرار الإجراءات */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={!formData.mealType || formData.price === 0}
            className={`flex-1 rounded-xl py-4 transition-all ${
              formData.mealType && formData.price > 0
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            تأكيد الحجز
          </button>
        </div>

        {/* ملاحظة الدفع */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">💳</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>طريقة الدفع:</strong> نقداً بعد انتهاء الحفلة
              </p>
              <p className="text-xs text-gray-600 mt-1">
                الدفع بعد الانتهاء من تنظيم وتنفيذ الحفلة بالكامل
              </p>
            </div>
          </div>
        </div>

        {/* معلومة إضافية */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">ℹ️</span>
            <div>
              <p className="text-sm text-gray-700 mb-1">
                <strong>يرجى التأكد من:</strong>
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• توفير معلومات القاعة أو المكان</li>
                <li>• ذكر أي متطلبات خاصة</li>
                <li>• الحجز قبل أسبوع على الأقل</li>
              </ul>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}