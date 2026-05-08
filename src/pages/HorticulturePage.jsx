import { Link } from 'react-router-dom';

export default function HorticulturePage() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <Link to="/" className="inline-block mb-4 text-green-100 hover:text-white">
            ← Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">Horticulture</h1>
          <p className="text-xl text-green-100">Fresh vegetables and fruits cultivated through modern regenerative horticulture.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Overview */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our horticulture program focuses on the production of fresh, high-quality vegetables and fruits using modern regenerative farming practices. We combine traditional knowledge with contemporary agricultural science to create sustainable systems that improve soil health while delivering nutritious produce to our communities.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We believe in farming with nature, not against it. Our practices enhance biodiversity, sequester carbon, and build resilience to climate challenges.
            </p>
          </div>

          {/* What We Grow */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-6">What We Grow</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-green-700 mb-2">Vegetables</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Tomatoes</li>
                  <li>• Leafy greens (spinach, kale, lettuce)</li>
                  <li>• Peppers & chilies</li>
                  <li>• Root vegetables (carrots, beets, potatoes)</li>
                  <li>• Legumes & beans</li>
                </ul>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-green-700 mb-2">Fruits</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Seasonal fruits</li>
                  <li>• Citrus varieties</li>
                  <li>• Berries</li>
                  <li>• Tree fruits</li>
                  <li>• Tropical fruits</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Our Methods */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-6">Our Regenerative Methods</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Soil Health Management</h3>
                <p className="text-gray-700">We implement practices like crop rotation, cover cropping, and composting to build organic matter and maintain soil fertility naturally.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Water Conservation</h3>
                <p className="text-gray-700">Efficient irrigation systems, mulching, and rainwater harvesting ensure optimal water use while reducing waste.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Pest Management</h3>
                <p className="text-gray-700">We use integrated pest management techniques including beneficial insects, companion planting, and organic solutions to protect crops.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">Biodiversity</h3>
                <p className="text-gray-700">Polyculture farming, hedgerows, and habitat preservation create ecosystems that support natural pest control and pollination.</p>
              </div>
            </div>
          </div>

          {/* Quality & Certification */}
          <div className="bg-green-50 rounded-lg border border-green-200 p-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Quality & Certification</h2>
            <p className="text-gray-700 mb-4">
              Our horticultural produce meets stringent quality standards:
            </p>
            <ul className="text-gray-700 space-y-2">
              <li>✓ Organic certification standards</li>
              <li>✓ Pesticide-free growing practices</li>
              <li>✓ Regular soil and produce testing</li>
              <li>✓ Full traceability from farm to consumer</li>
              <li>✓ Commitment to food safety protocols</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Link 
              to="/#contact" 
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition"
            >
              Get Fresh Produce Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
