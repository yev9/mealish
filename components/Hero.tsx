export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 via-red-400/20 to-rose-400/20"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            <span className="gradient-text">Fresh Meals,</span>
            <br />
            <span className="text-gray-800">Delivered Fresh</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join the <span className="font-bold text-orange-600">#mealishmovement</span> and discover 
            chef-prepared meals that make your life easier and tastier.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a 
              href="#meals"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Explore Our Meals
            </a>
            <a 
              href="https://www.instagram.com/eatmealish/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 glass-effect text-gray-700 rounded-full font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Follow Us on Instagram
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  )
}
