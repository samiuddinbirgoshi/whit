import Footer from "../components/Footer";
import Header from "../components/Header";
import HistorySection from "../components/HoldingsSection";
import HoldingsSection from "../components/Port";

export default function AboutSection() {
  return (
    <>
    <Header/>
   
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Text */}
            <div>
              <div className="mb-8">
                <div className="text-sm font-medium tracking-wider text-slate-600 mb-4">
                  ABOUT WHITFIELD'S HOLDINGS
                </div>
                <h2 className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight">
                 Building Value Across Real Estate, {''}
                  <span className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight">Hospitality, and Energy</span>
                </h2>
              </div>

              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                Whitfield's Holdings is a Canadian holding company specializing in real estate and energy
                  investments. We own and manage a diverse portfolio of hotels, apartment buildings, and gas
                  stations across Canada, delivering quality and value to our stakeholders.
                </p>

                <p>
                  Our strategic approach to investment and operational excellence ensures sustainable growth
                  and meaningful community impact. With decades of experience in the Canadian market, we have
                  built a reputation for quality, reliability, and innovation.
                </p>

                <p>
                  From luxury hospitality properties to modern residential developments and essential energy
                  infrastructure, our portfolio represents the foundation of thriving Canadian communities.
                </p>
              </div>

              {/* <div className="mt-12">
                <a
                  href="#holdings"
                  className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 text-sm font-medium tracking-wider transition-colors duration-200"
                >
                  EXPLORE OUR HOLDINGS
                </a>
              </div> */}
            </div>

            {/* Right Column - Stats */}
            <div className="lg:pl-12">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-light text-slate-900 mb-2">25+</div>
                  <div className="text-sm font-medium tracking-wider text-slate-600">YEARS EXPERIENCE</div>
                </div>

                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-light text-slate-900 mb-2">50+</div>
                  <div className="text-sm font-medium tracking-wider text-slate-600">PROPERTIES MANAGED</div>
                </div>

                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-light text-slate-900 mb-2">3</div>
                  <div className="text-sm font-medium tracking-wider text-slate-600">CORE SECTORS</div>
                </div>

                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-light text-slate-900 mb-2">100%</div>
                  <div className="text-sm font-medium tracking-wider text-slate-600">CANADIAN OWNED</div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-slate-50">
                <h3 className="text-xl font-medium text-slate-900 mb-4">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed">
                  To create lasting value through strategic real estate and energy investments
                  that enhance communities and deliver exceptional returns to our stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
     <HistorySection/>
     <br/> <br/> <br/>  <br/>
    <Footer/>
    </>
    
  )
}
