import React, { useState } from 'react';
import { companyContactInfo } from '../data/products';

export default function StickySocials() {
  const [collapsed, setCollapsed] = useState(false);

  const socialLinks = [
    {

      name: "Instagram",
      url: "https://www.instagram.com/ken2citicooltechnicalservices?hvrq=M3ppejUwcGwxNWdk&utm_source=qr",
      bgHover: "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]",
      textHover: "group-hover:text-white",
      tooltipBg: "bg-[#E1306C]",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@ken2citicooltechnical?_r=1&_t=ZS-9CFCrcBo1xd",
      bgHover: "hover:bg-black",
      textHover: "group-hover:text-white",
      tooltipBg: "bg-black",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.5 6.27 6.27 0 0 0 1.9-4.49V8.48a8.27 8.27 0 0 0 4.84 1.56V6.69h-.97z" />
        </svg>
      )
    },
    {
      name: "Facebook",
      url: companyContactInfo.socials.facebook,
      bgHover: "hover:bg-[#1877F2]",
      textHover: "group-hover:text-white",
      tooltipBg: "bg-[#1877F2]",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
    /* {
      name: "X (Twitter)",
      url: companyContactInfo.socials.x,
      bgHover: "hover:bg-black",
      textHover: "group-hover:text-white",
      tooltipBg: "bg-black",
      icon: (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    } */
  ];

  return (
    <aside
      aria-label="Social media links"
      className="fixed left-0 sm:left-3 top-1/2 -translate-y-1/2 z-40 transition-transform duration-300"
    >
      {/* Floating social bar */}
      <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-soft-lg rounded-r-2xl sm:rounded-2xl p-1.5 flex flex-col gap-1.5 items-center">

        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow Ken2Citi Cool on ${social.name}`}
            className={`group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-slate-600 transition-all duration-300 ${social.bgHover} hover:shadow-md hover:scale-105`}
          >
            <span className={`transition-colors duration-200 ${social.textHover}`}>
              {social.icon}
            </span>

            {/* Slide-out tooltip to the right */}
            <span
              className={`absolute left-full ml-3 px-2.5 py-1 text-xs font-bold text-white rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 translate-x-1 group-hover:translate-x-0 hidden sm:block ${social.tooltipBg}`}
            >
              {social.name}
              {/* Arrow */}
              <span className={`absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 ${social.tooltipBg}`} />
            </span>
          </a>
        ))}

        {/* Subtle decorative brand pill */}
        <div className="w-5 h-0.5 bg-gradient-to-r from-brand-green to-brand-yellow rounded-full my-0.5"></div>
      </div>
    </aside>
  );
}

