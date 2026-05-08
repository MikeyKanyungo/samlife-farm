import { Link } from 'react-router-dom';

export default function FarmerServicesPage() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <Link to="/" className="inline-block mb-4 text-green-100 hover:text-white">
            ← Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">Farmer Services</h1>
          <p className="text-xl text-green-100">Training, consultancy & market linkages for smallholder farmers to enhance productivity and income.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Overview */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We believe that smallholder farmers are the backbone of food security and rural development. Our comprehensive farmer services program empowers farmers with knowledge, skills, and market opportunities to transform their livelihoods.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Through training, consultancy, and direct market linkages, we help farmers increase productivity, improve product quality, and access better markets for their produce.
            </p>
          </div>

          {/* Our Services */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-6">Our Services</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-green-700 mb-3">Training Programs</h3>
                <p className="text-gray-700 mb-3">
                  We offer comprehensive training in sustainable and regenerative agriculture practices:
                </p>
                <ul className="text-gray-600 space-y-1 ml-4">
                  <li>• Soil health and conservation</li>
                  <li>• Organic farming techniques</li>
                  <li>• Water management and irrigation</li>
                  <li>• Pest and disease management</li>
                  <li>• Crop diversification strategies</li>
                  <li>• Agribusiness and record keeping</li>
                  <li>• Climate-smart agriculture</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-green-700 mb-3">Consultancy Services</h3>
                <p className="text-gray-700 mb-3">
                  Our expert consultants provide personalized guidance for farm improvement:
                </p>
                <ul className="text-gray-600 space-y-1 ml-4">
                  <li>• Farm planning and design</li>
                  <li>• Soil testing and analysis</li>
                  <li>• Crop selection recommendations</li>
                  <li>• Yield improvement strategies</li>
                  <li>• Cost reduction analysis</li>
                  <li>• Certification support (organic, fair trade, etc.)</li>
                  <li>• Climate risk management</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-green-700 mb-3">Market Linkages</h3>
                <p className="text-gray-700 mb-3">
                  Direct connection to markets and customers:
                </p>
                <ul className="text-gray-600 space-y-1 ml-4">
                  <li>• Direct buyer connections</li>
                  <li>• Aggregation and bulking support</li>
                  <li>• Price information and market data</li>
                  <li>• Quality standard compliance assistance</li>
                  <li>• Contract farming opportunities</li>
                  <li>• Export market development</li>
                  <li>• Value addition support (processing, packaging)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-green-700 mb-3">Input Supply</h3>
                <p className="text-gray-700 mb-3">
                  Access to quality agricultural inputs at fair prices:
                </p>
                <ul className="text-gray-600 space-y-1 ml-4">
                  <li>• Organic seeds and seedlings</li>
                  <li>• Bio-fertilizers and compost</li>
                  <li>• Natural pest control products</li>
                  <li>• Farming tools and equipment</li>
                  <li>• Irrigation materials</li>
                  <li>• Bulk discount arrangements</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Success Stories Impact */}
          <div className="bg-green-50 rounded-lg border border-green-200 p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-6">Impact of Our Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">45%</div>
                <p className="text-gray-700">Average increase in farm productivity</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">60%</div>
                <p className="text-gray-700">Improvement in income for participants</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">2000+</div>
                <p className="text-gray-700">Farmers trained and supported</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
                <p className="text-gray-700">Client satisfaction rate</p>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-6">How Our Program Works</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-700">Assessment</h3>
                  <p className="text-gray-600">We understand your current farming practices and challenges</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-700">Planning</h3>
                  <p className="text-gray-600">We develop a customized improvement plan for your farm</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-700">Training & Support</h3>
                  <p className="text-gray-600">Regular training sessions and on-farm demonstration plots</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-700">Market Connection</h3>
                  <p className="text-gray-600">We link you to buyers and help you access better markets</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                    5
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-700">Monitoring & Growth</h3>
                  <p className="text-gray-600">Continuous support and tracking of your farm's progress</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Farm?</h2>
            <p className="text-green-100 mb-6 text-lg">Join our farmer services program and grow your productivity and income</p>
            <Link 
              to="/#contact" 
              className="inline-block bg-white text-green-700 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
