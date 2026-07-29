
export default function Footer() {
  return (
    <footer className="bg-[#EBF1FA] text-gray-800 font-sans pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top Main Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12">
          
          {/* Left Column: Logo (Clickable Refresh), Tagline, Socials (Non-clickable) */}
          <div className="md:col-span-5 space-y-6 text-left">
            {/* Logo & Brand Name - Click to Refresh Homepage */}
            <a 
              href="/" 
              className="inline-flex items-center gap-3 cursor-pointer group"
            >
              <img 
                src="/af_logo.svg" 
                alt="Authentic Finance Logo" 
                className="w-10 h-10 object-contain group-hover:scale-[1.02] transition-transform" 
              />
              <span className="text-xl font-extrabold tracking-wide text-[#1B62F0]">
                AUTHENTIC FINANCE
              </span>
            </a>

            {/* Tagline */}
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Secure.Simple.Authentic
            </h3>

            {/* Social Icons (Disabled/Non-clickable) */}
            <div className="flex items-center gap-4 text-gray-500 pt-2 cursor-default">
              {/* Twitter / X */}
              <span className="text-gray-400">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z"/>
                </svg>
              </span>

              {/* LinkedIn */}
              <span className="text-gray-400">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </span>

              {/* YouTube */}
              <span className="text-gray-400">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </span>

              {/* Facebook */}
              <span className="text-gray-400">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </span>

              {/* Discord */}
              <span className="text-gray-400">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </span>
            </div>
          </div>

          {/* Right Columns: Nav Items (Disabled/Non-clickable) */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left cursor-default">
            
            {/* Saving Plans */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-[#1B62F0]">Saving Plans</h4>
              <ul className="space-y-3 text-sm font-medium text-gray-700">
                <li>For Individuals</li>
                <li>For Businesses</li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-[#1B62F0]">Company</h4>
              <ul className="space-y-3 text-sm font-medium text-gray-700">
                <li>Saving Goal</li>
                <li>Automation Tools</li>
                <li>Analytics Dashboard</li>
                <li>UX Solutions</li>
                <li>Financial Freedom</li>
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-[#1B62F0]">Resources</h4>
              <ul className="space-y-3 text-sm font-medium text-gray-700">
                <li>FAQs</li>
                <li>Support</li>
                <li>Savings Academy</li>
                <li>About Us</li>
              </ul>
            </div>

          </div>

        </div>

        {/* Bottom Bar Divider (Disabled/Non-clickable) */}
        <div className="border-t border-gray-300/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-600 cursor-default">
          <p>© 2026 Authentic Finance. All rights reserved</p>
          
          <div className="flex flex-wrap items-center gap-6">
            <span>Contact Us: support@authenticfinance.io</span>
            <span>Terms & Conditions</span>
            <span>Privacy Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}