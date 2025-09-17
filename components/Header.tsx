"use client";
import { useState } from "react";
import { Menu, X, Leaf } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Marketplace", href: "marketplace" },
    { label: "About", href: "#about" },
    { label: "Verification", href: "#verification" },
    { label: "Impact", href: "#impact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50  backdrop-blur-eco my-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 backdrop-blur-md lg:px-8 border border-t-0 shadow-md shadow-gray-400 border-gray-400 rounded-full">
        <div className="flex items-center justify-between h-16 ">
          {/* Logo */}
          <div className="flex items-center gap-1">
            <div className="bg-gradient-ocean p-2 rounded-lg">
              <Leaf className="w-8 h-8 text-orange-500" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-orange-500">BlueBlock</h1>
              <p className="text-xs text-orange-500/70">Verifiable Carbon Registry</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-white/80 hover:text-white transition-colors font-normal"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4 bg-gradient-ocean text-primary-foreground shadow-eco hover:shadow-glow hover:scale-105 transition-all">
            {/* <button className="text-white hover:bg-white/10">
              Login
            </button> */}
            <button className="text-orange-500 py-3 px-4 rounded-full text-accent-foreground shadow-card hover:shadow-eco transition-all cursor-pointer">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-eco border-t border-white/20">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-white/80 hover:text-white transition-colors font-normal py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 space-y-3">
                <button  className=" hover:bg-accent hover:text-accent-foreground w-full text-white hover:bg-white/10">
                  Login
                </button>
                <button  className="bg-gradient-seafoam text-accent-foreground shadow-card hover:shadow-eco transition-all w-full">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;



// import React from "react";
// import Link from "next/link";

// const Header = async () => {
  

//   return (
//     <header className="sticky top-0 pt-4 bg-transparent dark:bg-transparent  z-40">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 backdrop-blur-md lg:px-8 border border-t-0 shadow-md shadow-gray-400 border-gray-400 rounded-full">
//         <div className="flex justify-between items-center py-4">
//           <div className="flex items-center space-x-2">
//             {/* <div className="w-8 h-8 bg-gradient-to-br from-[#00C1D4] to-[#0A2463] rounded-lg flex items-center justify-center">
//               <span className="text-white font-bold text-sm">A</span>
//             </div> */}
//             <span className="text-xl font-extrabold cursor-pointer text-[#0A2463] dark:text-white">
//               AuraHire
//             </span>
//           </div>

//           <nav className="hidden md:flex items-center space-x-8  font-semibold">
//             <Link
//               href="#features"
//               className="text-gray-700 dark:text-gray-300 hover:text-[#00C1D4] transition-colors"
//             >
//               Features
//             </Link>
//             <Link
//               href="#how-it-works"
//               className="text-gray-700 dark:text-gray-300 hover:text-[#00C1D4] transition-colors"
//             >
//               How It Works
//             </Link>
//             <Link
//               href="#testimonials"
//               className="text-gray-700 dark:text-gray-300 hover:text-[#00C1D4] transition-colors"
//             >
//               Reviews
//             </Link>
//             {/* <Link
//               href="/dashboard"
//               className="text-gray-700 dark:text-gray-300 hover:text-[#00C1D4] transition-colors"
//             >
//               Dashboard
//             </Link> */}
//             <Link
//               href="/pricing"
//               className="text-gray-700 dark:text-gray-300 hover:text-[#00C1D4] transition-colors"
//             >
//               Pricing
//             </Link>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;