import { Link } from 'react-router-dom';

export default function OrganicCropsPage() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <Link to="/" className="inline-block mb-4 text-green-100 hover:text-white">
            ← Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">Organic Crops</h1>
          <p className="text-xl text-green-100">Nutrient-dense vegetables and roots grown regeneratively for optimal health and sustainability.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Overview */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our organic crops program is dedicated to producing nutrient-rich vegetables and root crops without synthetic pesticides or fertilizers. By working with nature's cycles, we grow food that is better for your health and for the planet.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Every crop is carefully managed to maximize nutritional content, flavor, and sustainability. Our regenerative practices ensure that each harvest leaves the soil healthier than before.
            </p>
          </div>

          {/* Our Specialties */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-6">Our Specialties</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-green-700 mb-2">Leafy Greens</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Spinach</li>
                  <li>• Kale</li>
                  <li>• Lettuce varieties</li>
                  <li>• Amaranth</li>
                  <li>• Swiss chard</li>
                </ul>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-green-700 mb-2">Root Vegetables</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Carrots</li>
                  <li>• Beets</li>
                  <li>• Potatoes</li>
                  <li>• Turnips</li>
                  <li>• Onions & garlic</li>
                </ul>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-green-700 mb-2">Legumes</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Beans</li>
                  <li>• Peas</li>
                  <li>• Lentils</li>
                  <li>• Chickpeas</li>
                  <li>• Cowpeas</li>
                </ul>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-green-700 mb-2">Grains & Seeds</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Millet</li>
                  <li>• Sorghum</li>
                  <li>• Maize</li>
                  <li>• Sesame seeds</li>
                  <li>• Sunflower seeds</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Growing Practices */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-6">Our Growing Practices</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Organic Certification Compliance</h3>
                <p className="text-gray-700">All our crops are grown according to strict organic standards with zero synthetic inputs, ensuring the purest produce.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Natural Fertilization</h3>
                <p className="text-gray-700">We use compost, manure, and nitrogen-fixing cover crops to maintain soil nutrition naturally and sustainably.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Crop Rotation</h3>
                <p className="text-gray-700">Rotating crops helps prevent pest buildup, disease, and soil depletion while improving overall farm health.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Water Management</h3>
                <p className="text-gray-700">Rainwater harvesting and drip irrigation maximize water efficiency while reducing environmental impact.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Biodiversity Support</h3>
                <p className="text-gray-700">Our farms host native plants, pollinators, and beneficial organisms that create thriving ecosystems.</p>
              </div>
            </div>
          </div>

          {/* Nutritional Benefits */}
          <div className="bg-green-50 rounded-lg border border-green-200 p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Nutritional Benefits</h2>
            <p className="text-gray-700 mb-4">
              Studies show that organically grown crops contain higher levels of:
            </p>
            <ul className="text-gray-700 space-y-2">
              <li>✓ Antioxidants and polyphenols</li>
              <li>✓ Essential minerals</li>
              <li>✓ Vitamins and micronutrients</li>
              <li>✓ Phytonutrients</li>
              <li>✓ Enhanced bioavailability</li>
            </ul>
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Certifications & Standards</h2>
            <div className="space-y-3 text-gray-700">
              <p>✓ Certified Organic Producer</p>
              <p>✓ Fair Trade Practices</p>
              <p>✓ Food Safety Standards Compliance</p>
              <p>✓ Non-GMO Verified</p>
              <p>✓ Sustainable Agriculture Certification</p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Link 
              to="/#contact" 
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition"
            >
              Order Organic Crops
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
