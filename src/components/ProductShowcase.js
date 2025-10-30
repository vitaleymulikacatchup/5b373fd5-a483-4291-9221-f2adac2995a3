import React from 'react';
import { ArrowRight } from 'lucide-react';

const ProductShowcase = () => {
  const products = [
    {
      id: 1,
      name: 'Pike Place® Roast',
      description: 'Наша фірмова суміш з багатим смаком',
      image: '/images/pike-place-showcase.png',
      category: 'Medium Roast'
    },
    {
      id: 2,
      name: 'Veranda Blend®',
      description: 'М\'яка та збалансована кава',
      image: '/images/veranda-showcase.png',
      category: 'Blonde Roast'
    },
    {
      id: 3,
      name: 'Breakfast Blend',
      description: 'Ідеальний початок дня',
      image: '/images/breakfast-showcase.png',
      category: 'Medium Roast'
    },
    {
      id: 4,
      name: 'French Roast',
      description: 'Інтенсивний та насичений смак',
      image: '/images/french-roast-showcase.png',
      category: 'Dark Roast'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Наші популярні сорти кави
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Відкрийте для себе різноманітність смаків Starbucks® та знайдіть свій улюблений
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="product-card bg-white rounded-2xl p-6 text-center">
              <div className="mb-6">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-contain mx-auto"
                />
              </div>
              <div className="mb-2">
                <span className="text-sm text-starbucks-green font-medium uppercase tracking-wide">
                  {product.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {product.name}
              </h3>
              <p className="text-gray-600 mb-6">
                {product.description}
              </p>
              <button className="inline-flex items-center text-starbucks-green font-semibold hover:text-starbucks-light-green transition-colors">
                Дізнатися більше
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;