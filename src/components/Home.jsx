import React, { useState } from "react";

export default function CommunityHero() {
    const stats = [
        {
            value: "120cr+",
            desc: "Entries verified each year, keeping communities secure and records reliable",
        },
        {
            value: "85L+",
            desc: "Resident tickets resolved annually via smart TATs & SLAs on Urbankey ERP",
        },
        {
            value: "₹9000cr+",
            desc: "Invoice value processed yearly, making collections and audits effortless",
        },
        {
            value: "24L+",
            desc: "Amenity bookings managed annually, simplifying clubhouse access",
        },
    ];
  const items = [
    {
      title: "Seamless data migration at scale",
      desc: "Over 1000 years of ERP data successfully migrated every year, ensuring even the largest societies face no hurdles in transition.",
    },
    {
      title: "Quick onboarding",
      desc: "A 1000+ unit society’s one-year data is typically migrated in just 3–4 days, without disruption to operations.",
    },
    {
      title: "Expertise across platforms",
      desc: "Our migration team has experience with 10+ different ERP softwares, enabling smooth transfers no matter the situation.",
    },
    {
      title: "Error-free reconciliation",
      desc: "Comparison reports at every milestone, invoice and receipt numbers replicated exactly, and outstanding dues matched perfectly.",
    },
  ];
    return (
        <>
            {/* HERO SECTION */}
            <section className="relative w-full min-h-screen text-white bg-gradient-to-br from-[rgba(1,178,110,1)] to-[rgba(0,94,58,1)]">
              

                <div className="max-w-[90rem] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center  pb-24">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            <span className="text-yellow-400">
                                Everything your society needs
                          
                             on one platform  </span>
                        </h1>

                        <p className="mt-5 text-3xl text-gray-200 font-medium">
                            Powering <span className="font-bold text-white">27k societies</span>{" "}
                            with end-to-end operations
                        </p>
                    </div>

                    <div className="bg-white mt-20 text-black rounded-2xl shadow-2xl p-6 md:p-8 max-w-md w-full mx-auto">
                        <h3 className="text-xl font-bold mb-5">
                            Schedule a free demo now to know more
                        </h3>

                        <form className="grid grid-cols-2 gap-4 text-sm">
                            <Input label="Name" />
                            <Input label="Mobile" />
                            <Input label="Society Name" />
                            <Input label="Pincode" />
                            <Select label="No of units" />
                            <Select label="Your role" />
                            <div className="col-span-2">
                                <Select label="Interested In?" />
                            </div>

                            <button className="col-span-2 mt-3 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg">
                                Submit →
                            </button>
                        </form>
                    </div>
                </div>
            </section>

           
            {/* VIDEO SECTION */} 
            <div className="bg-gray-50">
            <section className="w-full bg-white py-20"> 
                <div className="max-w-[90rem] mx-auto px-6 text-center"> 
                    <p className="text-gray-400 text-lg font-medium mb-3"> India's largest community management ERP </p>
                     <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10"> Enable the full stack solution to run society end to end </h2> 
                     <div className="relative mx-auto max-w-6xl rounded-2xl overflow-hidden shadow-2xl border border-black/10"> 
                     <div className="relative w-full aspect-video bg-black"> 
                        <iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/jPkBJY1KI_Q" title="Community Management ERP" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> </div>
                         </div>
                          </div> 
                          </section>
           
            {/* STATS */}
            <section className="w-full bg-white py-4">
                <div className="max-w-[90rem] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((item, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8"
                        >
                            <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                {item.value}
                            </h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section> 
             <section className="bg-white py-10">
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
            {/* WHY CHOOSE */}
          <section className="max-w-6xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-8 my-10">

  <div className="max-w-[90rem] mx-auto px-6">
    {/* TITLE — CENTERED */}
    <h2 className="text-center text-4xl font-semibold mb-3">
      Why choose Urbankey
    </h2>
    <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
      Because societies deserve one system that holds up every single day,
      not just during demos.
    </p>

    {/* CONTENT GRID */}
    <div className="grid md:grid-cols-2 gap-12 items-center">
      {/* LEFT — ACCORDION */}
      <div>
        <AccordionItem title="Regular updates" defaultOpen>
          Constant stream of updates and enhancements across modules,
          shaped by RWA feedback and industry needs.
        </AccordionItem>

        <AccordionItem title="Built for every need">
          Designed to handle accounting, security, vendors, communication,
          billing and more — all in one system.
        </AccordionItem>

        <AccordionItem title="Audit ready from day one">
          Built-in reports, logs and controls ensure audit readiness
          without extra effort.
        </AccordionItem>

        <AccordionItem title="For privacy loving communities">
          Strong data protection, role-based access and compliance
          with global standards.
        </AccordionItem>

        <AccordionItem title="Highest rated app">
          Consistently rated highly by residents and management committees.
        </AccordionItem>

        <AccordionItem title="Easy to use">
          Clean UX, minimal training required, works for everyone.
        </AccordionItem>
      </div>

      {/* RIGHT — IMAGE */}
      <div className="relative flex justify-center">
        <div className="absolute w-72 h-72 bg-yellow-200 blur-3xl rounded-full" />
        <img
          src="/settings-card.png"
          className="relative z-10 max-w-full"
          alt="Settings"
        />
      </div>
    </div>
  </div>
</section>
 <section className="bg-white py-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* TITLE */}
        <h2 className="text-center text-4xl font-semibold text-gray-900 mb-3">
          Go live in less than a week
        </h2>
        <p className="text-center text-gray-600 text-lg mb-16">
          Change nothing. Improve everything. That’s how Urbankey upgrades work.
        </p>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 flex gap-5"
            >
              {/* ICON */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                    stroke="black"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>

              {/* TEXT */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
        </>
    );
}

/* INPUTS */
function Input({ label }) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">{label}</label>
            <input className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-yellow-400" />
        </div>
    );
}

function Select({ label }) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">{label}</label>
            <select className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-yellow-400">
                <option>Select</option>
            </select>
        </div>
    );
}

/* ✅ FIXED ACCORDION */
function AccordionItem({ title, children, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <div className="border-b">
            <button
                onClick={() => setOpen(!open)}
                className="w-full py-5 flex items-center justify-between"
            >
                <span className="font-medium text-lg">{title}</span>

                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-yellow-400 font-bold">
                    {open ? "–" : "+"}
                </span>
            </button>

            {open && <div className="pb-6 text-gray-600">{children}</div>}
        </div>
    );
}
