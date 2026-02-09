import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0f2e35] text-white">
      <div className="max-w-[90rem] mx-auto px-6 py-16">

        {/* MAIN ROW: LOGO + LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 text-sm items-start">

          {/* LOGO COLUMN */}
          <div className="col-span-2 md:col-span-1 flex md:block justify-center md:justify-start">
            <img
              src="/logo.jpeg"
              alt="logo"
              className="h-14 w-14"
            />
          </div>

          {/* Company */}
          <div>
            <h4 className="text-yellow-400 font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-white/80">
              <li>About Us</li>
              <li>Careers</li>
              <li>Contact Us</li>
              <li>Why Mygate</li>
              <li>Data Privacy</li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-yellow-400 font-semibold mb-4">Products</h4>
            <ul className="space-y-3 text-white/80">
              <li>Community App</li>
              <li>Ad Platform</li>
              <li>Locks</li>
              <li>ERP Module</li>
              <li>Society Accounting Software</li>
              <li>Gate Module</li>
              <li>Resident App</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-yellow-400 font-semibold mb-4">Resources</h4>
            <ul className="space-y-3 text-white/80">
              <li>Blog</li>
              <li>Help Center</li>
              <li>All Features</li>
              <li>Privacy Policy</li>
              <li>Webinar</li>
              <li>Terms & Conditions</li>
              <li>Dispatch</li>
            </ul>
          </div>

          {/* Download */}
          <div>
            <h4 className="text-yellow-400 font-semibold mb-4">Download</h4>
            <ul className="space-y-3 text-white/80">
              <li>App Store</li>
              <li>Play Store</li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/20 mt-16 mb-8" />

        {/* BOTTOM TEXT */}
        <div className="text-center text-sm text-white/70 space-y-3">
          <p>
            Bigwelt Infotech Private Limited <br />
            Kalyan Nagar, Bengaluru 560102
          </p>

          <p>
            📞 1800 123 2084 &nbsp; | &nbsp;
            ✉️ contact@urbonkey.com &nbsp; | &nbsp;
            CIN: U66220KA2016PTC085219
          </p>

          <p className="text-white/60">
            <span className="text-yellow-400 cursor-pointer">
              Privacy Policy
            </span>{" "}
            | © 2026 Mygate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
