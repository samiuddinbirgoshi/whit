export default function HistorySection() {
  const milestones = [
    {
      year: "1998",
      title: "Company Founded",
      description: "Whitfields Holdings established in Canada with a vision for strategic real estate investment."
    },
    {
      year: "2005",
      title: "Energy Sector Expansion",
      description: "Expanded into energy infrastructure with our first gas station acquisitions."
    },
    {
      year: "2012",
      title: "Hospitality Portfolio",
      description: "Entered the hospitality sector with premium hotel acquisitions across major Canadian cities."
    },
    {
      year: "2018",
      title: "Sustainable Development",
      description: "Launched sustainability initiatives across all property sectors and developments."
    },
    {
      year: "2025",
      title: "Continued Growth",
      description: "Over 50 properties managed with a commitment to innovation and community impact."
    }
  ]

  return (
    <section className="py-24 bg-slate-900 text-white">
      {/* <div className="container mx-auto px-4 lg:px-8"> */}
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="text-sm font-medium tracking-wider text-slate-400 mb-4">
              OUR HISTORY & EXPERIENCE
            </div>
            <h2 className="text-4xl lg:text-5xl font-light leading-tight mb-6">
              Decades of Excellence in
              <br/>
              <span className="text-4xl lg:text-5xl font-light leading-tight mb-6">Canadian Real Estate</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Founded in Canada, Whitfield's Holdings has grown into a trusted name in real estate and
              energy sectors. With decades of experience, we are committed to strategic investments
              and operational excellence, ensuring sustainable growth and community impact.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Timeline */}
            <div className="space-y-8">


      

            {/* Right Column - Experience & Values */}
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-light mb-6">Our Experience</h3>
                <div className="space-y-6 text-slate-300 leading-relaxed">
                  <p>
                    Our deep understanding of the Canadian real estate market, combined with strategic
                    partnerships and innovative approaches, has enabled us to build a diverse and
                    resilient portfolio.
                  </p>
                  <p>
                    We have successfully navigated various market cycles, economic conditions, and
                    regulatory environments, always maintaining our focus on long-term value creation
                    and stakeholder satisfaction.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-light mb-6">Core Values</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "Strategic Excellence",
                      description: "Thoughtful investment decisions based on comprehensive market analysis and long-term vision."
                    },
                    {
                      title: "Community Impact",
                      description: "Creating positive change in communities through responsible development and management."
                    },
                    {
                      title: "Operational Innovation",
                      description: "Embracing new technologies and methodologies to enhance property performance and efficiency."
                    },
                    {
                      title: "Stakeholder Value",
                      description: "Delivering consistent returns while maintaining the highest standards of transparency and accountability."
                    }
                  ].map((value, index) => (
                    <div key={index} className="border-l-2 border-slate-700 pl-6">
                      <h4 className="font-medium text-white mb-2">{value.title}</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
