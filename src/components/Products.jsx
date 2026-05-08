import { Link } from 'react-router-dom';

export default function Products() {
  const products = [
    {
      title: "Horticulture",
      desc: "Fresh vegetables and fruits cultivated through modern regenerative horticulture.",
      image: "https://picsum.photos/id/201/800/600",
      link: "/horticulture"
    },
    {
      title: "Organic Crops",
      desc: "Nutrient-dense vegetables and roots grown regeneratively.",
      image: "https://picsum.photos/id/106/800/600",
      link: "/organic-crops"
    },
    {
      title: "Farmer Services",
      desc: "Training, consultancy & market linkages for smallholders.",
      image: "https://picsum.photos/id/133/800/600",
      link: "/farmer-services"
    }
  ];

  return (
    <section id="products" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-green-800 mb-12">What We Offer</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((item, i) => (
            <Link key={i} to={item.link}>
              <div className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition cursor-pointer h-full">
                <img src={item.image} alt={item.title} className="w-full h-64 object-cover" />
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}