import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
      <div className="absolute inset-0 hero-gradient"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="hero-title text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Starbucks
              <span className="block text-starbucks-green">at Home</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-700 mb-8 max-w-lg mx-auto lg:mx-0">
              Насолоджуйтесь улюбленою кавою Starbucks® у зручності власного дому
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn-primary">
                Дізнатися більше
              </button>
              <button className="btn-secondary">
                Переглянути продукти
              </button>
            </div>
          </div>

          {/* Product Display */}
          <div className="relative">
            <div className="flex items-center justify-center space-x-4">
              <img 
                src="/images/coffee-maker.png" 
                alt="Coffee Maker" 
                className="w-24 h-32 object-contain"
              />
              <div className="space-y-4">
                <img 
                  src="/images/pike-place-roast.png" 
                  alt="Pike Place Roast" 
                  className="w-32 h-40 object-contain"
                />
                <img 
                  src="/images/veranda-blend.png" 
                  alt="Veranda Blend" 
                  className="w-32 h-40 object-contain"
                />
              </div>
              <div className="space-y-4">
                <img 
                  src="/images/breakfast-blend.png" 
                  alt="Breakfast Blend" 
                  className="w-28 h-36 object-contain"
                />
                <img 
                  src="/images/coffee-cup.png" 
                  alt="Coffee Cup" 
                  className="w-20 h-16 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;