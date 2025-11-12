export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="relative z-50 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <nav className="max-w-[1376px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 rounded rotate-45"></div>
              <span className="text-xl font-semibold text-black">Uplift</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-black hover:text-purple-600 transition">About</a>
              <a href="#" className="text-black hover:text-purple-600 transition">How it works</a>
              <a href="#" className="text-black hover:text-purple-600 transition">Testimonials</a>
              <a href="#" className="text-black hover:text-purple-600 transition">Pricing</a>
              <a href="#" className="text-black hover:text-purple-600 transition">Blog</a>
              <a href="#" className="text-black hover:text-purple-600 transition">Login</a>
              <button className="px-6 py-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-lg hover:opacity-90 transition font-semibold">
                Sign Up
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-8 pb-32 overflow-hidden min-h-[900px]">
        {/* Background with bg2.png as base layer */}
        <div className="absolute inset-0 rounded-[32px] mx-8 overflow-hidden">
          {/* bg2.png as first background layer */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(/bg2.png)',
            }}
          ></div>
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-purple-50/20 to-pink-50/20"></div>
          
          {/* Very subtle grid lines */}
          <div className="absolute inset-0 opacity-10">
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 w-[1.01875px] bg-[#F2EEEE]"
                style={{ left: `${69.9376 + i * 76.4574}px` }}
              />
            ))}
          </div>
        </div>

        {/* Hero Content - Positioned above dashboard */}
        <div className="relative max-w-4xl mx-auto px-8 pt-8 pb-8 text-center z-10">
          {/* Small Label/Badge */}
          <div className="inline-block mb-6 px-4 py-2 rounded-lg border border-purple-300 bg-white/50">
            <span className="text-sm font-medium text-purple-400 uppercase tracking-wide">
              LOREM IPSUM DOLOR SIT
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight">
            Rank on Google and ChatGPT on{' '}
            <span className="bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 bg-clip-text text-transparent">
              Auto-Pilot
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-black mb-8 max-w-3xl mx-auto leading-relaxed">
            UpliftAI builds your entire SEO engine – research, writing, optimization, and publishing on your website – all on autopilot.
          </p>

          {/* Key Benefits */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 text-black">
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm md:text-base">Start 30-day free trail</span>
            </div>
            <div className="flex items-center gap-2 text-black">
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm md:text-base">No-require Credit Card</span>
            </div>
            <div className="flex items-center gap-2 text-black">
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm md:text-base">Cancel Anytime</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="px-8 py-4 bg-white border-2 border-purple-300 text-black rounded-lg font-semibold hover:bg-purple-50 transition shadow-sm">
              Book a Demo
            </button>
            <button className="px-12 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-bold text-base hover:opacity-90 transition-all duration-300 relative" style={{
              boxShadow: '0 2px 15px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.35)',
            }}>
              Get Started for Free
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white"
                ></div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-black font-medium">50k+ Lorem Ipsum</span>
            </div>
          </div>
        </div>

        {/* Dashboard UI Image Section - Section.png */}
        <div className="relative max-w-7xl mx-auto px-8 mt-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white" style={{
            boxShadow: '0 25px 80px rgba(0, 0, 0, 0.12)',
          }}>
            <img 
              src="/Section.png" 
              alt="Uplift Dashboard" 
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Logo Header Section / Sponsors */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-[1376px] mx-auto px-8">
          <div className="flex items-center justify-center">
            <img 
              src="/Sponsors.png" 
              alt="Sponsors" 
              className="w-full max-w-5xl h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Hero Section with Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight">
            Join{' '}
            <span className="text-purple-400">20,000+</span>{' '}
            Agencies and Marketers
          </h2>
          <p className="text-lg md:text-xl text-black max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Eu volutpat lectus placerat lacus cras
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-[1376px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial Card 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-gray-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Quote */}
              <div className="p-6">
                <p className="text-black mb-6 leading-relaxed">
                  &quot;Lorem ipsum dolor sit amet consectetur. Eu volutpat lectus placerat lacus cras ac lacus tincidunt egestas.&quot;
                </p>
                {/* Reviewer Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400"></div>
                    <div>
                      <p className="text-black font-semibold text-sm">Alicia Reagan</p>
                      <p className="text-gray-600 text-xs">Founder - lorem ipsum</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-black font-semibold text-sm">5.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Card 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-gray-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Quote */}
              <div className="p-6">
                <p className="text-black mb-6 leading-relaxed">
                  &quot;Lorem ipsum dolor sit amet consectetur. Eu volutpat lectus placerat lacus cras ac lacus tincidunt egestas.&quot;
                </p>
                {/* Reviewer Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400"></div>
                    <div>
                      <p className="text-black font-semibold text-sm">Alicia Reagan</p>
                      <p className="text-gray-600 text-xs">Founder - lorem ipsum</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-black font-semibold text-sm">5.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Card 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-gray-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Quote */}
              <div className="p-6">
                <p className="text-black mb-6 leading-relaxed">
                  &quot;Lorem ipsum dolor sit amet consectetur. Eu volutpat lectus placerat lacus cras ac lacus tincidunt egestas.&quot;
                </p>
                {/* Reviewer Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-400"></div>
                    <div>
                      <p className="text-black font-semibold text-sm">Alicia Reagan</p>
                      <p className="text-gray-600 text-xs">Founder - lorem ipsum</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-black font-semibold text-sm">5.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Navigation Dots */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          {/* Navigation Dots */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Book a Demo Button */}
            <button className="px-8 py-4 bg-white border-2 border-gray-800 text-black rounded-lg font-semibold hover:bg-gray-50 transition shadow-sm">
              Book a Demo
            </button>
            
            {/* Get Started for Free Button */}
            <button className="px-12 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-bold text-base hover:opacity-90 transition-all duration-300 relative" style={{
              boxShadow: '0 2px 15px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.35)',
            }}>
              Get Started for Free
            </button>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section 
        className="py-20 relative overflow-hidden rounded-tl-3xl rounded-tr-3xl mx-8 mb-0"
        style={{
          backgroundImage: 'url(/dark.png)',
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: 'transparent',
        }}
      >

        <div className="max-w-[1376px] mx-auto px-8 relative z-10">
          {/* Title and Subtitle */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-white">Your Problem</span>{' '}
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                Our Solution
              </span>
            </h2>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet consectetur. Eu volutpat lectus placerat lacus cras
            </p>
          </div>

          {/* Toggle Component */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-gray-900 rounded-full p-1 gap-1">
              {/* The Problem - Active */}
              <button className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white font-semibold flex items-center gap-2 transition-all">
                <div className="w-2 h-2 rounded-full bg-black"></div>
                The Problem
              </button>
              {/* The Solution - Inactive */}
              <button className="px-8 py-3 rounded-full bg-transparent text-white font-semibold hover:bg-gray-800 transition-all">
                The Solution
              </button>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Section - List Items */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-gray-600 mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Lorem ipsum dolor</h3>
                  <p className="text-white/70">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-gray-600 mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Lorem ipsum dolor sit</h3>
                  <p className="text-white/70">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-gray-600 mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Lorem ipsum dolor</h3>
                  <p className="text-white/70">Lorem ipsum dolor sit amet consectetur cursus bibendum fusce amet.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-gray-600 mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Lorem ipsum dolor sit amet consectetur.</h3>
                  <p className="text-white/70">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-gray-600 mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Lorem ipsum dolor</h3>
                  <p className="text-white/70">Lorem ipsum dolor sit amet consectetur. Odio.</p>
                </div>
              </div>
            </div>

            {/* Right Section - Abstract Graphic */}
            <div className="relative h-[500px] lg:h-[600px] overflow-visible">
              {/* Large gradient background shape */}
              <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-[60px] bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 transform rotate-12"></div>
              
              {/* Two white rectangles on top */}
              {/* Larger white rectangle */}
              <div className="absolute right-20 top-20 w-[300px] h-[300px] bg-white rounded-2xl transform rotate-12 shadow-2xl"></div>
              
              {/* Smaller white rectangle */}
              <div className="absolute right-10 top-[280px] w-[250px] h-[180px] bg-white rounded-2xl transform rotate-12 shadow-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="pt-32 pb-20 relative overflow-hidden bg-gradient-to-r from-pink-50 via-pink-50 to-pink-100">
        {/* Subtle grid lines across entire background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(0, 0, 0, 0.03) 19px, rgba(0, 0, 0, 0.03) 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(0, 0, 0, 0.03) 19px, rgba(0, 0, 0, 0.03) 20px)',
          }}></div>
        </div>

        {/* Gradient blurs in top right */}
        <div className="absolute top-0 right-0 w-[519px] h-[519px] bg-[#AF68EF] opacity-20 blur-3xl rounded-full -translate-y-1/4 translate-x-1/4"></div>
        <div className="absolute top-0 right-0 w-[524px] h-[524px] bg-gradient-to-br from-purple-400 to-pink-400 opacity-30 blur-3xl rounded-full -translate-y-1/3 translate-x-1/3"></div>
        <div className="absolute top-0 right-0 w-[473px] h-[473px] bg-gradient-to-br from-pink-300 to-orange-300 opacity-20 blur-3xl rounded-full -translate-y-1/4 translate-x-1/4"></div>

        <div className="max-w-[1376px] mx-auto px-8 relative z-10">
          {/* Hero Section */}
          <div className="text-center mb-16">
            {/* Features Badge */}
            <div className="inline-block mb-6 px-4 py-2 rounded-lg bg-pink-100 border border-pink-200">
              <span className="text-xs font-semibold text-pink-600 uppercase tracking-wider">
                FEATURES
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-black">Unlock your</span>{' '}
              <span className="text-pink-500">SEO growth</span>
            </h2>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Get new SEO-optimized articles daily, effortlessly.
            </p>
          </div>

          {/* Content - Merged with background */}
          <div className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side Content */}
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-black mb-6">
                  Automate SEO analysis and keyword research
                </h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  Analyze and find the best keywords in your niche. Create quality articles daily matching your business goals. Generate keywords yourself anytime.
                </p>
                <button className="px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 shadow-lg">
                  Get Started
                </button>
              </div>

              {/* Right Side - Empty space for now */}
              <div className="min-h-[400px] flex items-center justify-center">
                {/* Placeholder for image/illustration */}
                <div className="w-full h-full bg-gradient-to-br from-purple-50/50 to-pink-50/50 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-[1376px] mx-auto px-8">
          {/* Top Section - Hero and CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
            {/* Left Side - Badge and Heading */}
            <div>
              {/* How It Works Badge */}
              <div className="inline-block mb-6 px-4 py-2 rounded-lg bg-gray-100 border border-gray-200">
                <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
                  HOW IT WORKS
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-black">How we make</span>{' '}
                <span className="bg-gradient-to-r from-pink-500 via-red-500 to-pink-600 bg-clip-text text-transparent">magic</span>{' '}
                <span className="text-purple-400">happen</span>
              </h2>
            </div>

            {/* Right Side - CTA Block */}
            <div className="flex flex-col items-start">
              {/* Description */}
              <p className="text-gray-600 text-lg mb-6 max-w-md">
                Lorem ipsum dolor sit amet consectetur. Eu volutpat lectus placerat lacus cras ac
              </p>

              {/* Social Proof */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white"
                    ></div>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-black font-medium">50k+ Lorem Ipsum</span>
                </div>
              </div>

              {/* Arrow pointing to button */}
              <div className="mb-4 flex items-center gap-2">
                <svg className="w-16 h-8 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 64 32">
                  <path d="M8 16 L48 16 M40 8 L48 16 L40 24" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Get Started Button */}
              <button className="px-12 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-semibold hover:opacity-90 transition-all duration-300 relative" style={{
                boxShadow: '0 8px 30px rgba(139, 92, 246, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.3), 0 2px 10px rgba(0, 0, 0, 0.1)',
              }}>
                Get Started for Free
              </button>
            </div>
          </div>

          {/* Bottom Section - Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-gray-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              {/* Empty placeholder */}
              <div className="w-full h-48 bg-white rounded-xl mb-6"></div>
              <h3 className="text-2xl font-bold text-black mb-4">
                Automatic Link exchange
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur. Eu habitant et nunc est purus venenatis faucibus faucibus nisi
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              {/* Empty placeholder */}
              <div className="w-full h-48 bg-white rounded-xl mb-6"></div>
              <h3 className="text-2xl font-bold text-black mb-4">
                Track articles and results
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur. Tellus auctor cras arcu turpis faucibus massa cras. Pellentesque
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              {/* Empty placeholder */}
              <div className="w-full h-48 bg-white rounded-xl mb-6"></div>
              <h3 className="text-2xl font-bold text-black mb-4">
                Your Domain Rating grows
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur. Sed enim magna facilisis habitasse egestas libero. Consequat nec aliquet pharetra eget et ipsum
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* More Features Section */}
      <section className="py-20 bg-[#0a0a0f] relative overflow-hidden rounded-tl-3xl rounded-tr-3xl mx-8">
        {/* Subtle vertical lines on edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 opacity-[0.03]">
          <div className="absolute inset-0 rounded-tl-3xl" style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(139, 92, 246, 0.08) 4px, rgba(139, 92, 246, 0.08) 8px)',
          }}></div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-16 opacity-[0.03]">
          <div className="absolute inset-0 rounded-tr-3xl" style={{
            backgroundImage: 'repeating-linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0px, rgba(139, 92, 246, 0.08) 4px, transparent 4px, transparent 8px)',
          }}></div>
        </div>

        {/* Wavy lines in corners */}
        <div className="absolute top-8 left-8 w-64 h-32 opacity-[0.15]">
          <svg className="w-full h-full" viewBox="0 0 256 128" fill="none" preserveAspectRatio="none">
            <path d="M0,64 Q32,32 64,48 T128,40 T192,56" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" fill="none" />
          </svg>
        </div>
        <div className="absolute top-8 right-8 w-64 h-32 opacity-[0.15]">
          <svg className="w-full h-full" viewBox="0 0 256 128" fill="none" preserveAspectRatio="none">
            <path d="M256,64 Q224,32 192,48 T128,40 T64,56" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" fill="none" />
          </svg>
        </div>

        <div className="max-w-[1376px] mx-auto px-8 relative z-10">
          {/* Main Headline */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-white">And so much</span>{' '}
              <span className="bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 bg-clip-text text-transparent">more</span>{' '}
              <span className="text-white">you need to do your best work.</span>
            </h2>
          </div>

          {/* Feature Cards Grid - 2x3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {/* Card 1 */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50 hover:border-purple-500/30 transition-all">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">Write in your language</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Generate high-quality content in over 150+ languages. Our AI creates articles in any language you need.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50 hover:border-purple-500/30 transition-all">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">Edit article with AI</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Easily edit your article to meet your exact expectations, ensuring every word aligns with your vision for standout content.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50 hover:border-purple-500/30 transition-all">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">Generate unlimited keywords</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Generate unlimited sets of keywords until you find the perfect match for your content
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50 hover:border-purple-500/30 transition-all">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">Multi-site package</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Scale your content strategy by adding more websites to your package whenever needed.
                </p>
              </div>
            </div>

            {/* Card 5 */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50 hover:border-purple-500/30 transition-all">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">Multi-user access</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Invite multiple editors to your organization and collaborate seamlessly to generate impactful content together
                </p>
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50 hover:border-purple-500/30 transition-all">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">Support</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Get expert assistance 24/7, ensuring smooth operation of all platform features.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Content Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Block 1 */}
            <div className="bg-purple-900/30 rounded-2xl p-6 border border-purple-800/30">
              <p className="text-white leading-relaxed">
                Scale your content strategy by adding <span className="font-bold">more websites</span> to your package whenever needed.
              </p>
            </div>

            {/* Block 2 */}
            <div className="bg-purple-900/30 rounded-2xl p-6 border border-purple-800/30">
              <p className="text-white leading-relaxed">
                Invite <span className="font-bold">multiple editors</span> to your organization and <span className="font-bold">collaborate seamlessly</span> to generate impactful content together
              </p>
            </div>

            {/* Block 3 */}
            <div className="bg-purple-900/30 rounded-2xl p-6 border border-purple-800/30">
              <p className="text-white leading-relaxed">
                Get <span className="font-bold">expert assistance 24/7</span>, ensuring smooth operation of all platform features.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center">
            <button className="px-12 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-bold text-base hover:opacity-90 transition-all duration-300 relative" style={{
              boxShadow: '0 2px 15px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.35)',
            }}>
              Get Started for Free
            </button>
          </div>
        </div>
      </section>

      {/* Writing Styles Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-[1376px] mx-auto px-8">
          {/* Top Section */}
          <div className="text-center mb-12">
            {/* Writing Styles Badge */}
            <div className="inline-block mb-6 px-4 py-2 rounded-lg bg-purple-100 border border-purple-200">
              <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
                WRITING STYLES
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-6">
              See What Your Content Could Look Like
            </h2>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Choose from 20+ pre-built writing styles or create custom styles from your own content that perfectly capture your brand's unique voice.
            </p>

            {/* Style Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              {/* Professional - Selected */}
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-semibold">
                Professional
              </button>
              
              {/* Other styles - Unselected */}
              <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-full font-semibold hover:bg-gray-50 transition">
                Conversational
              </button>
              <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-full font-semibold hover:bg-gray-50 transition">
                Viral
              </button>
              <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-full font-semibold hover:bg-gray-50 transition">
                Casual
              </button>
              <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-full font-semibold hover:bg-gray-50 transition">
                Story Driven
              </button>
              <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-full font-semibold hover:bg-gray-50 transition">
                Empathetic
              </button>
            </div>
          </div>

          {/* Single Unified Content Card */}
          <div className="relative mb-12">
            {/* Handwritten annotation above card */}
            <div className="absolute -top-8 right-0 flex items-center gap-2 z-20">
              <svg className="w-12 h-8 text-pink-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 48 32" style={{ transform: 'rotate(-15deg)' }}>
                <path d="M8 16 L32 16 M24 8 L32 16 L24 24" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-sm font-semibold text-pink-500 italic" style={{ fontFamily: 'cursive' }}>Check examples</span>
            </div>

            {/* Main Card with Gradient Background */}
            <div className="bg-gradient-to-r from-purple-50/80 via-purple-50/40 to-pink-50/80 rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden" style={{
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
            }}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                {/* Left Side - Empty Image Placeholder Area */}
                <div className="lg:col-span-1">
                  <div className="h-full min-h-[400px] bg-white rounded-2xl">
                    {/* Empty placeholder - image will go here */}
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className="lg:col-span-1 flex flex-col justify-start">
                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-black mb-6 text-left">
                    Lorem ipsum dolor sit amet consectetur.
                  </h3>

                  {/* Paragraphs */}
                  <div className="space-y-4 text-gray-600 leading-relaxed text-left">
                    <p>
                      Lorem ipsum dolor sit amet consectetur. Sed a duis arcu sem. Odio arcu lorem lorem dignissim orci sit. Arcu turpis viverra lectus enim massa in diam sit commodo. Cras malesuada amet eget eu in leo.
                    </p>
                    <p>
                      Ultrices vitae dolor iaculis eget. Ac facilisis tristique in at ullamcorper. Sagittis ac aenean tellus a integer. Faucibus massa quis mauris volutpat et id lorem sed pellentesque. Elementum justo morbi blandit pulvinar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="text-center">
            <p className="text-gray-600 text-lg mb-8">
              Lorem ipsum dolor sit amet consectetur quisque sed vestibulum scelerisque.
            </p>
            
            {/* CTA Button */}
            <button className="px-12 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-bold text-base hover:opacity-90 transition-all duration-300 relative" style={{
              boxShadow: '0 2px 15px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.35)',
            }}>
              Get Started for Free
            </button>
          </div>
        </div>
      </section>

      {/* Simple Steps to Get Started Section */}
      <section className="py-20 bg-gradient-to-r from-white to-pink-50/30 relative overflow-hidden">
        <div className="max-w-[1376px] mx-auto px-8">
          {/* Top Section */}
          <div className="text-center mb-16">
            {/* HOW TO USE Badge */}
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-pink-100 border border-pink-200">
              <span className="text-xs font-semibold text-pink-600 uppercase tracking-wider">
                HOW TO USE?
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-6">
              Simple Steps to Get Started
            </h2>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Experience CRM at its finest with smooth integration, insightful analytics, and a user experience built for the future.
            </p>
          </div>

          {/* Four-Step Process Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg relative" style={{
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            }}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">STEP 1</span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ transform: 'rotate(-15deg)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Sign Up</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Register in just a few minutes and kickstart your CRM journey.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg relative" style={{
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            }}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">STEP 2</span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ transform: 'rotate(-15deg)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Upload Data</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Easily upload existing customer data for seamless access.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg relative" style={{
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            }}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">STEP 3</span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ transform: 'rotate(-15deg)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Set Workflow</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Personalize the CRM features to align with your processes.
              </p>
            </div>

            {/* Step 4 - DONE */}
            <div className="bg-white rounded-2xl p-6 shadow-lg relative" style={{
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            }}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">DONE</span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ transform: 'rotate(-15deg)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Finish & Go</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Finalize the setup & start managing your customers right away.
              </p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="text-center">
            {/* CTA Button */}
            <button className="px-12 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-bold text-base hover:opacity-90 transition-all duration-300 relative mb-8" style={{
              boxShadow: '0 2px 15px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.35)',
            }}>
              Get Started for Free
            </button>

            {/* Social Proof */}
            <div className="flex items-center justify-center gap-3">
              {/* User Avatars */}
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 border-2 border-white"></div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <span className="text-gray-600 text-sm">50k+ Lorem Ipsum</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 via-pink-900/50 to-purple-900 relative overflow-hidden">
        {/* Subtle glow effect in center */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(circle at center, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
        }}></div>
        
        <div className="max-w-[1376px] mx-auto px-8 relative z-10">
          {/* Top Section */}
          <div className="text-center mb-16">
            {/* PLANS Badge */}
            <div className="inline-block mb-6 px-4 py-2 rounded-lg bg-purple-800/80 backdrop-blur-sm border border-purple-700/50">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                PLANS
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Simple pricing that scales with you
            </h2>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Left Card - Free Tier */}
            <div className="bg-purple-800/40 backdrop-blur-sm rounded-3xl p-8 border border-purple-700/30 relative" style={{
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4), inset 0 0 80px rgba(139, 92, 246, 0.15)',
            }}>
              <div className="mb-6">
                <p className="text-white text-sm mb-2">Lorem Ipsum</p>
                <h3 className="text-6xl font-bold text-white mb-6">Free</h3>
              </div>

              {/* Get Started Button - Darker style */}
              <button className="w-full mb-6 px-8 py-4 bg-gradient-to-r from-purple-800 to-purple-900 text-white rounded-full font-bold text-base hover:opacity-90 transition-all duration-300" style={{
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
              }}>
                Get Started
              </button>

              {/* Features - 3 items */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-white text-sm">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-white text-sm">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-white text-sm">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
              </div>
            </div>

            {/* Right Card - Paid Tier */}
            <div className="bg-gradient-to-br from-purple-700/50 via-purple-600/50 to-pink-600/50 backdrop-blur-sm rounded-3xl p-8 border border-purple-500/30 relative lg:-mt-4" style={{
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4), inset 0 0 80px rgba(236, 72, 153, 0.2)',
            }}>
              {/* Toggle Switch */}
              <div className="flex items-center gap-1 mb-6 bg-purple-900/60 rounded-full p-1">
                <button className="flex-1 px-4 py-2 bg-black/80 text-white rounded-full font-semibold text-sm" style={{
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.4)',
                }}>
                  Seat Only
                </button>
                <button className="flex-1 px-4 py-2 text-gray-300 rounded-full font-semibold text-sm hover:text-white transition">
                  Seat + Account
                </button>
              </div>

              <div className="mb-6">
                <p className="text-white text-sm mb-2">Lorem Ipsum</p>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-6xl font-bold text-white">$39.00</span>
                  <span className="text-white/70 text-lg">/month</span>
                </div>
                <p className="text-white/80 text-sm mb-6">
                  Personalize the CRM features to align with your processes.
                </p>
              </div>

              {/* Get Started Button - Vibrant gradient */}
              <button className="w-full mb-6 px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-bold text-base hover:opacity-90 transition-all duration-300" style={{
                boxShadow: '0 2px 15px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.35)',
              }}>
                Get Started
              </button>

              {/* Features - 3 items */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-white text-sm">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-white text-sm">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-white text-sm">Lorem ipsum dolor sit amet consectetur.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-[1376px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 bg-gradient-to-br from-purple-500 to-purple-600 rounded rotate-45"></div>
                <span className="text-xl font-semibold">Uplift</span>
              </div>
              <p className="text-gray-400">Building the future, one project at a time.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Updates</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Uplift. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

