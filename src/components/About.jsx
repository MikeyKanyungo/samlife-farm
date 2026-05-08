export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-green-800 mb-6">From Bauleni to Better Farming</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Founded by agronomist Samson Phiri, Samlife Farm combines regenerative agriculture with modern techniques to produce nutrient-rich food while empowering smallholder farmers.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-5xl font-bold text-green-700">100+</div>
                <div className="uppercase text-sm tracking-widest mt-2">Farmers Supported</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-green-700">🌍</div>
                <div className="uppercase text-sm tracking-widest mt-2">Sustainable Practices</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}