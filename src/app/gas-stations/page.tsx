'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

export default function PortfolioSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const router = useRouter()

  // All images are specifically gas station related
  const portfolioImages = [
    {
      url: "https://images.squarespace-cdn.com/content/v1/57b1065337c5814550bc50b8/1509594670240-GMQJKOH75EG1E0UWGGJK/petrol-service-station-insurance-sml.jpg",
      title: "Premium Fuel Station",
      location: "Toronto, ON",
      type: "Gas & Convenience"
    },
 
    {
      url: "https://wallpapers.com/images/hd/shell-gas-station-ezyxvafor41ycz3t.jpg",
      title: "24/7 Fuel Center",
      location: "Calgary, AB",
      type: "Convenience Store"
    },
    {
      url: "https://polygon.uk.com/wp-content/uploads/2020/06/Certas-Gulf-Hero.jpg",
      title: "Truck Stop Complex",
      location: "Montreal, QC",
      type: "Commercial Fuel"
    },
    {
      url: "https://airqualitynews.com/wp-content/uploads/2017/08/MFG-Forecourt.jpg",
      title: "Eco-Friendly Fuel Station",
      location: "Ottawa, ON",
      type: "Sustainable Fuel"
    },
    {
      url: "https://innerspacestations.com/wp-content/uploads/2021/07/Hull-Road-Panoramic-800x505.jpeg",
      title: "Highway Rest Stop",
      location: "Edmonton, AB",
      type: "Travel Center"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % portfolioImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + portfolioImages.length) % portfolioImages.length)
  }

  const handleNavigation = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <Header  />
      
      <section id="portfolio" className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="text-sm font-medium tracking-wider text-slate-600 mb-4">
                FUEL STATION PORTFOLIO
              </div>
              <h2 className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight mb-6">
                Modern Fuel Solutions
                <br/>
                <span className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight mb-6">Across Canada</span>
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Explore our network of premium fuel stations and convenience stores,
                designed for efficiency, safety, and exceptional customer service.
              </p>
            </div>

            {/* Carousel */}
            <div className="relative">
              {/* Main Image */}
              <div className="relative h-96 lg:h-[500px] overflow-hidden mb-8">
                <img
                  src={portfolioImages[currentSlide].url}
                  alt={portfolioImages[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30"></div>

                {/* Image Info Overlay */}
                <div className="absolute bottom-8 left-8 text-white">
                  <div className="text-sm font-medium tracking-wider opacity-80 mb-2">
                    {portfolioImages[currentSlide].type}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-light mb-2">
                    {portfolioImages[currentSlide].title}
                  </h3>
                  <p className="text-sm opacity-90">
                    {portfolioImages[currentSlide].location}
                  </p>
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-200"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-200"
                  aria-label="Next slide"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Thumbnail Navigation */}
              <div className="flex justify-center space-x-4 overflow-x-auto pb-4">
                {portfolioImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`flex-shrink-0 w-20 h-16 overflow-hidden transition-opacity duration-200 ${
                      currentSlide === index ? 'opacity-100 ring-2 ring-slate-900' : 'opacity-60 hover:opacity-80'
                    }`}
                    aria-label={`View slide ${index + 1}`}
                  >
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Slide Indicators */}
              <div className="flex justify-center space-x-2 mt-6">
                {portfolioImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                      currentSlide === index ? 'bg-slate-900' : 'bg-slate-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <button
                onClick={() => router.push('/contact')}
                className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 text-sm font-medium tracking-wider transition-colors duration-200 rounded"
              >
                CONTACT US
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer  />
    </>
  )
}