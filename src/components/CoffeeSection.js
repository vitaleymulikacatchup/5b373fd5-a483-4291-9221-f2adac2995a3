import React, { useState } from 'react';

const CoffeeSection = () => {
  const [activeTab, setActiveTab] = useState('coffee');

  const tabs = [
    { id: 'coffee', label: 'Кава', active: true },
    { id: 'recipes', label: 'Рецепти', active: false }
  ];

  return (
    <section className="py-20 bg-starbucks-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-white rounded-full p-1 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-starbucks-green text-white shadow-md'
                    : 'text-gray-600 hover:text-starbucks-green'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Coffee Tab Content */}
        {activeTab === 'coffee' && (
          <div className="text-center">
            <div className="mb-12">
              <div className="w-32 h-32 bg-starbucks-green rounded-full mx-auto mb-8 flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-starbucks-green rounded-full"></div>
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Досконалість у кожній чашці
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                Від вибору найкращих зерен до майстерного обсмаження - ми створюємо неперевершений смак
              </p>
              <button className="btn-primary">
                Дізнатися про наш процес
              </button>
            </div>
          </div>
        )}

        {/* Recipes Tab Content */}
        {activeTab === 'recipes' && (
          <div className="text-center">
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Рецепти від барист
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                Створюйте улюблені напої Starbucks® вдома з нашими покроковими рецептами
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Латте</h3>
                  <p className="text-gray-600">Класичний рецепт з молочною піною</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Капучино</h3>
                  <p className="text-gray-600">Ідеальний баланс кави та молока</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Американо</h3>
                  <p className="text-gray-600">Міцна кава для справжніх поціновувачів</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CoffeeSection;