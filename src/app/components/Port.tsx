import Footer from "../components/Footer"
import Header from "../components/Header"

export default function HoldingsSection() {
  const holdings = [
    {
      title: "Hotels",
      description: "Premium accommodations offering comfort and convenience.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Luxury Accommodations", "Prime Locations", "Full-Service Amenities", "Business Facilities"],
      link: "/hotels" // Added link property
    },
    {
      title: "Apartment Buildings",
      description: "Modern residential properties designed for quality living in vibrant communities.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Modern Design", "Quality Construction", "Community Amenities", "Sustainable Living"],
      link: "/apartments" // Added link property
    },
    {
      title: "Gas Stations",
      description: "Reliable fuel and convenience services catering to travelers and local customers.",
      image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/814c7c81488701.5d0101ff627d9.jpg",
      features: ["Modern Facilities", "Convenience Stores", "Strategic Locations", "24/7 Service"],
      link: "/gas-stations" // Added link property
    }
  ]

  return (
    <>
    {/* <Header/> */}
    <section id="holdings" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="text-sm font-medium tracking-wider text-slate-600 mb-4">
              OUR HOLDINGS
            </div>
            <h2 className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight mb-6">
              Diversified Portfolio of
              <br/>
              <span className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight mb-6">Premium Properties</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our strategic investments span three core sectors, each contributing to the economic
              vitality and community development across Canada.
            </p>
          </div>

          {/* Holdings Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {holdings.map((holding, index) => (
              <div key={index} className="bg-white overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={holding.image}
                    alt={holding.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-light text-slate-900 mb-4">{holding.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {holding.description}
                  </p>

                  {/* Features */}
                  {/* <div className="space-y-2">
                    {holding.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div> */}

                  <div className="mt-8">
                    <a
                      href={holding.link} // Changed to use the property link
                      className="text-slate-900 hover:text-slate-600 text-sm font-medium tracking-wider transition-colors duration-200 inline-flex items-center"
                    >
                      VIEW PROPERTIES
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
 
    </section>
    {/* <Footer/> */}
    </>
  )
}