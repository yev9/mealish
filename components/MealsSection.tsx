const meals = [
  {
    name: 'Carrot Ginger Chicken',
    price: '$14.00',
    description: 'Tender chicken with fresh carrots and aromatic ginger',
    gradient: 'from-orange-400 to-orange-600',
  },
  {
    name: 'Chermoula Chicken',
    price: '$14.00',
    description: 'Flavorful Moroccan-spiced chicken with herbs',
    gradient: 'from-red-400 to-red-600',
  },
  {
    name: 'Pesto Cauliflower',
    price: '$14.00',
    description: 'Roasted cauliflower with vibrant pesto',
    gradient: 'from-green-400 to-green-600',
  },
  {
    name: 'Pesto Chicken',
    price: '$14.00',
    description: 'Classic chicken with homemade pesto',
    gradient: 'from-lime-400 to-lime-600',
  },
  {
    name: 'Rosemary Lemon Chicken',
    price: '$14.00',
    description: 'Herb-infused chicken with zesty lemon',
    gradient: 'from-yellow-400 to-yellow-600',
  },
]

export default function MealsSection() {
  return (
    <section id="meals" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Our Mealish</span>
            <span className="text-gray-800"> Lineup</span>
          </h2>
          <p className="text-xl text-gray-600 mt-4">
            Chef-prepared meals that are as convenient as they are delicious
          </p>
          <div className="mt-6 inline-block px-6 py-2 bg-orange-100 rounded-full">
            <p className="text-orange-700 font-semibold">$5 off of 6+ mealishes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {meals.map((meal, index) => (
            <div key={index} className="meal-card">
              <div className={`h-64 bg-gradient-to-br ${meal.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">{meal.name}</h3>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4 min-h-[3rem]">{meal.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold gradient-text">{meal.price}</span>
                  <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
