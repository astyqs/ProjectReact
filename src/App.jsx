import { useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const products = [
    {id: 1, name: "iPhone 15 Pro", price: 1199, image: "📱", description: "Новый флагманский смартфон от Apple", category: "Смартфоны"},
    {id: 2, name: "Samsung Galaxy S24", price: 1099, image: "📱", description: "Мощный Android-смартфон", category: "Смартфоны"},
    {id: 3, name: "Google Pixel 8", price: 899, image: "📱", description: "Лучшая камера на рынке", category: "Смартфоны"},
    {id: 4, name: "MacBook Air M3", price: 1299, image: "💻", description: "Легкий и мощный ноутбук", category: "Ноутбуки"},
    {id: 5, name: "iPad Pro", price: 999, image: "📟", description: "Профессиональный планшет", category: "Планшеты"},
    {id: 6, name: "AirPods Pro", price: 249, image: "🎧", description: "Беспроводные наушники с шумоподавлением", category: "Аксессуары"},
    {id: 7, name: "Apple Watch Series 9", price: 399, image: "⌚", description: "Умные часы премиум-класса", category: "Гаджеты"},
    {id: 8, name: "Sony WH-1000XM5", price: 349, image: "🎧", description: "Лучшие беспроводные наушники", category: "Аксессуары"}
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const cartItemCount = cart.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">TechStore</h1>
          
          <div className="relative">
            <button 
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="flex items-center text-gray-700 hover:text-indigo-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Корзина
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        
        <section className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Добро пожаловать в TechStore</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Откройте для себя последние технологические инновации и гаджеты по лучшим ценам
          </p>
        </section>

        
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Наши товары</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-4 flex flex-col items-center">
                  <div className="text-5xl mb-4">{product.image}</div>
                  <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                  <p className="text-gray-600 text-sm mt-2 text-center">{product.description}</p>
                  <div className="mt-4 flex items-center justify-between w-full">
                    <span className="text-indigo-600 font-bold">${product.price}</span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{product.category}</span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-4 w-full bg-indigo-600 text-black py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Добавить в корзину
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setIsCartOpen(false)}></div>
            
            <div className="fixed inset-y-0 right-0 max-w-full flex">
              <div className="w-screen max-w-md">
                <div className="h-full flex flex-col bg-white shadow-xl overflow-y-auto">
                  <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                    <div className="flex items-start justify-between">
                      <h2 className="text-lg font-medium text-gray-900">Корзина покупок</h2>
                      <button
                        type="button"
                        className="-mr-2 p-2 text-gray-400 hover:text-gray-500"
                        onClick={() => setIsCartOpen(false)}
                      >
                        <span className="sr-only">Закрыть</span>
                        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-8">
                      <div className="flow-root">
                        {cart.length === 0 ? (
                          <p className="text-gray-500 text-center py-8">Ваша корзина пуста</p>
                        ) : (
                          <ul className="-my-6 divide-y divide-gray-200">
                            {cart.map((item, index) => (
                              <li key={index} className="py-6 flex">
                                <div className="ml-4 flex-1 flex flex-col">
                                  <div>
                                    <div className="flex justify-between text-base font-medium text-gray-900">
                                      <h3>{item.name}</h3>
                                      <p className="ml-4">${item.price}</p>
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">{item.description}</p>
                                  </div>
                                  <div className="flex-1 flex items-end justify-between text-sm">
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(item.id)}
                                      className="font-medium text-indigo-600 hover:text-indigo-500"
                                    >
                                      Удалить
                                    </button>
                                  </div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                      <p>Итого</p>
                      <p>${getTotalPrice()}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">Доставка и налоги рассчитываются при оформлении заказа.</p>
                    <div className="mt-6">
                      <button
                        className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                      >
                        Оформить заказ
                      </button>
                    </div>
                    <div className="mt-6 flex justify-center text-sm text-center text-gray-500">
                      <p>
                        или{" "}
                        <button
                          type="button"
                          className="text-indigo-600 font-medium hover:text-indigo-500"
                          onClick={() => setIsCartOpen(false)}
                        >
                          Продолжить покупки<span aria-hidden="true"> &rarr;</span>
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 TechStore. Все права защищены.</p>
          <div className="mt-4 flex justify-center space-x-4">
            <a href="#" className="hover:text-indigo-400 transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Условия использования</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Контакты</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;