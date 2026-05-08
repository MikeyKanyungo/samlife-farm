export default function Hero() {
  return (
    <section className="hero-bg h-screen flex items-center text-white pt-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Healthy Soil.<br />Healthy Food.<br />Empowered Farmers.
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
          Sustainable agribusiness in Zambia delivering premium poultry, crops, and farmer support.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#products" className="bg-white text-green-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-100 transition">
            Shop Our Produce
          </a>
          <a href="#contact" className="border-2 border-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition">
            Partner With Us
          </a>
        </div>
      </div>
    </section>
  );
}