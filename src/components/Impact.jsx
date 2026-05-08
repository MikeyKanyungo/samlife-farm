export default function Impact() {
  return (
    <section id="impact" className="py-20 bg-green-800 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Building a Better Zambia</h2>
        <p className="max-w-2xl mx-auto text-xl mb-12">
          Healthy soil. Healthy people. We focus on regenerative farming, reducing chemicals, and creating opportunities for rural communities.
        </p>

        <div className="grid md:grid-cols-3 gap-10 max-w-4xl mx-auto">
          <div className="flex flex-col items-center">
            <div className="text-6xl mb-4">🌱</div>
            <h4 className="font-semibold text-2xl mb-2">Soil Regeneration</h4>
            <p className="text-green-100">Building long-term fertility and microbial life for future generations.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-6xl mb-4">👨‍🌾</div>
            <h4 className="font-semibold text-2xl mb-2">Farmer Empowerment</h4>
            <p className="text-green-100">Training, inputs, and reliable market access for smallholders.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-6xl mb-4">📈</div>
            <h4 className="font-semibold text-2xl mb-2">Sustainable Yield</h4>
            <p className="text-green-100">Quality over quantity — every harvest.</p>
          </div>
        </div>
      </div>
    </section>
  );
}