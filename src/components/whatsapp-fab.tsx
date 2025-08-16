
"use client";

import Link from 'next/link';

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M16.75 13.96c.25.13.41.2.46.3.05.1.03.46-.1.8-.13.34-.81.74-1.13.8-.32.05-1.02.0-2.11-.42-.5-.21-1.03-.5-1.57-.85-1.68-1.12-2.8-2.43-2.96-2.6-.16-.17-.33-.37-.47-.58-.14-.21-.28-.45-.28-.73s.1-.58.28-.75c.18-.17.39-.21.53-.21.08 0 .17.003.25.01.08.005.17.01.25.01.13 0 .28-.05.42-.31.14-.26.21-.57.21-.57s.02-.08.05-.14a.5.5 0 0 1 .15-.2c.1-.1.21-.15.33-.15.12 0 .24.04.34.13.1.09.18.2.2.35.02.15.03.3.03.3s.05.41.15.81c.1.4.21.82.21.82s.05.16.03.29a.4.4 0 0 1-.15.25c-.1.1-.21.14-.33.1-.12,0-.24-.03-.33-.06s-.21-.14-.28-.18c-.07-.04-.15-.08-.24-.12-.09-.04-.18-.04-.26.03-.08.07-.17.2-.23.32-.06.12-.13.26-.13.26s-.19.46.13.9c.32.44.7.81 1.13 1.1.43.29.83.48 1.18.58.35.1.6.14.81.08.21-.06.48-.25.6-.45.12-.2.2-.42.24-.57.04-.15.08-.33.08-.33s.01-.1.05-.19a.42.42 0 0 1 .18-.21c.1-.06.21-.1.32-.1s.24.04.34.1c.1.07.18.17.2.28.02.11.05.28.05.28z"/>
        <path d="M22 12A10 10 0 1 1 12 2a10.01 10.01 0 0 1 10 10z"/>
    </svg>
  );
}


export default function WhatsAppFab() {
    // Replace with your WhatsApp number
  const whatsappNumber = "1234567890";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  return (
    <Link 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
    >
        <WhatsAppIcon className="h-8 w-8" />
        <span className="sr-only">Chat on WhatsApp</span>
    </Link>
  )
}
