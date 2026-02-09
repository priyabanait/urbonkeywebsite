import React from "react";

export default function AboutHero() {
  return (
    <div>
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0f2e35]">
      
      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f2e35] via-[#123b42] to-[#2b2f32]" />

      {/* SUBTLE LOGO PATTERN */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "url('/mygate-pattern.svg')",
          backgroundSize: "160px",
          backgroundRepeat: "repeat",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 max-w-[90rem] mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <h1 className="text-white text-3xl md:text-4xl lg:text-6xl font-semibold leading-tight mb-6">
            Pioneers in living <br />
            experience technology
          </h1>

          <p className="text-white/80 text-lg md:text-xl leading-relaxed">
            We create solutions that are invisible, effortless, and
            unifying, for your home and community.
          </p>
        </div>
      </div>

      {/* RIGHT GLOW */}
      <div className="absolute right-[-20%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/10 blur-[120px]" />
    </section>
    <div className="bg-gray-50">
            <section className="w-full bg-white py-20"> 
                <div className="max-w-[90rem] mx-auto px-6 text-center"> 
                   <div className="max-w-3xl mx-auto">
                     <p className="text-black text-xl font-medium mb-3"> Serving the community!</p>
                     <h2 className="text-lg md:text-lg  text-gray-900 mb-10"> We're building the digital backbone of urban life — by turning gated communities into connected ecosystems that serve everyone.<br></br>
                     Started in 2016, we today help over 25,000 resident welfare associations (RWAs) govern with transparency, give over 5 million residents a seamless digital blueprint of their neighbourhood, and open livelihood pathways for the millions of blue-collar workers that power these communities — enabling harmonious, future-ready communities where everyone can live, work and grow together. </h2> 
                   </div>
                     <div className="relative mx-auto max-w-6xl rounded-2xl overflow-hidden shadow-2xl border border-black/10"> 
                     <div className="relative w-full aspect-video bg-black"> 
                        <iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/jPkBJY1KI_Q" title="Community Management ERP" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> </div>
                         </div>
                          </div> 
                          </section>
                            <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADING */}
        <p className="text-center text-gray-400 text-lg font-medium mb-2">
          The Urbankey app
        </p>
        <h2 className="text-center text-4xl font-semibold text-gray-900 mb-16">
          Serving 27000+ communities across 50+ cities
        </h2>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* LEFT CARD */}
          <div className="rounded-3xl border border-gray-300 overflow-hidden bg-gradient-to-br from-sky-100 via-white to-yellow-100">
            <div className="p-10">
              <img
                src="/image1.jpg"
                alt="Community Insights"
                className="mx-auto mb-8 max-h-[280px]"
              />

              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Fullstack RWA toolkit
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A complete society ERP that brings together all aspects of
                community management: accounting, audit, vendors, security,
                communication & more.
              </p>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="rounded-3xl border border-gray-300 overflow-hidden bg-gradient-to-br from-sky-100 via-white to-yellow-100">
            <div className="p-10">
              <img
                src="/image2.jpg"
                alt="Community Tab"
                className="mx-auto mb-8 max-h-[280px]"
              />

              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                All-in-one resident app
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A comprehensive app for residents to pay their dues, track
                deliveries, book facilities, approve visitors, and raise
                complaints without chasing anyone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    
                             </div>
                                </div>
  );
}
