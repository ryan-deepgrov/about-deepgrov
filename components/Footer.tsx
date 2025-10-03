'use client'

import { companyInfo } from '@/config/company'

export default function Footer() {
  return (
    <footer className="bg-white text-black border-t border-gray-200 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Left: Contact */}
          <div>
            <a 
              href={`mailto:${companyInfo.contact.email}`}
              className="inline-flex items-center gap-2 px-8 py-3 bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              Email
            </a>
            
            {/* SNS Links */}
            <div className="flex gap-6">
              <a
                href={companyInfo.contact.socialMedia.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-black transition-colors text-sm"
              >
                Discord
              </a>
              <a
                href={companyInfo.contact.socialMedia.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-black transition-colors text-sm"
              >
                X
              </a>
              <a
                href={companyInfo.contact.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-black transition-colors text-sm"
              >
                YouTube
              </a>
              <a
                href={companyInfo.contact.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-black transition-colors text-sm"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Right: Company Details */}
          <div className="text-gray-500 text-sm space-y-2 md:text-right">
            <p className="font-semibold text-black">{companyInfo.companyDetails.businessName}</p>
            <p>CEO: {companyInfo.companyDetails.ceo}</p>
            <p>Business No. {companyInfo.companyDetails.businessNumber}</p>
            <p>{companyInfo.companyDetails.address}</p>
          </div>
        </div>

        {/* Bottom: Copyright & Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-gray-200">
          <p className="text-gray-400 text-xs">
            {companyInfo.footer.copyright}
          </p>
          <div className="flex gap-6 text-xs">
            {companyInfo.footer.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                className="text-gray-400 hover:text-black transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

