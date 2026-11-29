'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown, ChevronRight, Globe2, Menu, MoveRight, PackageCheck, Route, Search, Ship, X } from 'lucide-react'

const navGroups = [
  { label: 'About', links: [ { label: 'Why Sea Lloyd', href: '/about/why-seallyod' }, 
    { label: 'About us', href: '/about' },
     { label: 'Our core values', href: '/about/our-core-values' },
      { label: 'Career',href: '/about/career' }, ], },
  { label: 'Business', links: [ { label: 'Container Liner Services', href: '/business/container-liner-services' },
      { label: 'Multipurpose Liner Services', href: '/business/multipurpose-liner-services' },
          { label: 'Multimodal Transport Services', href: '/business/multimodal-transport-services' }, 
            { label: 'Project and Breakbulk Services', href: '/business/project-and-breakbulk-services' },
               { label: 'Global Logistics Services', href: '/business/global-logistics-services' }, 
                 { label: 'Chartering-Ship Brokers', href: '/business/chartering-ship-brokers' }, 
                   
                    ] },

  { label: 'Services', links: [ { label: 'Container Liner Services', href: '/services/container-liner-services' },
      { label: 'Break-bulk Services',href: '/services/break-bulk-services' }, 
         { label: 'Project Cargo Services',href: '/services/project-cargo-services' },
            { label: 'VOCC Services',href: '/services/vocc-services' }, 
               { label: 'Multimodal Transport Services', href: '/services/multimodal-transport-services' },
                 { label: 'Intermodal Transport Services', href: '/services/intermodal-transport-services' } ] },

       { label: 'Fleet', links: [ { label: 'Container Fleet', href: '/fleet/container-fleet' }, 
    { label: 'Vessel', href: '/fleet/vessel' }] },



  { label: 'E-Services', links: [ { label: 'Tracking', href: '/e-services/tracking' }, 
    { label: 'Schedule', href: '/e-services/schedule' },
     { label: 'Bill of Lading', href: '/e-services/bill-of-lading' } ] },


  { label: 'Network', links: [ { label: 'Routes', href: '/network/routes' },
     { label: 'Network of Offices', href: '/network/network-of-offices' },
      { label:'Associates of Offices', href: '/network/associates-of-offices' }, 
      { label: 'Agency Network', href: '/network/agency-network' } ] },
]

const routes = [
  { code: 'EU–AS', name: 'Europe — Asia', detail: 'Weekly departures · 32 ports', tone: 'bg-[#e9eefb]' },
  { code: 'AS–NA', name: 'Asia — North America', detail: 'Weekly departures · 18 ports', tone: 'bg-[#fff0e6]' },
  { code: 'ME–EU', name: 'Middle East — Europe', detail: 'Bi-weekly departures · 14 ports', tone: 'bg-[#edf5f1]' },
]

type FestivalTheme = 'normal' | 'diwali' | 'eid' | 'christmas'

// Festival theme can be set here. Options: 'normal', 'diwali', 'eid', 'christmas'
const FESTIVAL_THEME: FestivalTheme = 'christmas'


function Logo() {
  return (
    <a
      href="/"
      className={`seasonal-logo seasonal-logo--${FESTIVAL_THEME}`}
      aria-label="Sea Lloyd home"
    >
      <div className="festival-decoration" aria-hidden="true">

        {/* DIWALI */}
        {FESTIVAL_THEME === 'diwali' && (
          <>
            {/* Hanging strings */}
            <span className="diwali-string string-left" />
            <span className="diwali-string string-right" />

            {/* Golden ornaments */}
            <span className="diwali-ornament ornament-left">✺</span>
            <span className="diwali-ornament ornament-right">✺</span>

            {/* Red and golden canopy */}
            <div className="diwali-canopy">
              <span className="canopy-gold" />
            </div>

            {/* Hanging Diyas */}
            <span className="diwali-diya diya-left">🪔</span>
            <span className="diwali-diya diya-right">🪔</span>

            {/* Golden sparkles */}
            <span className="diwali-sparkle sparkle-one">✺</span>
            <span className="diwali-sparkle sparkle-two">✺</span>
            <span className="diwali-sparkle sparkle-three">✺</span>
          </>
        )}

        {/* EID */}
        {FESTIVAL_THEME === 'eid' && (
          <>
            <span className="eid-moon">☾</span>
            <span className="eid-star eid-star-one">✦</span>
            <span className="eid-star eid-star-two">✧</span>
            <span className="eid-star eid-star-three">✦</span>
            <span className="eid-lantern lantern-left">🏮</span>
            <span className="eid-lantern lantern-right">🏮</span>
            <span className="eid-string eid-string-left" />
            <span className="eid-string eid-string-right" />
          </>
        )}

     

{FESTIVAL_THEME === 'christmas' && (
  <>
    {/* Christmas Santa Hat */}
    <span className="christmas-hat">
  <img src="/santas cap.png" alt="Santa Hat" />
</span>


  
    <span className="christmas-star christmas-star-one">✦</span>
    <span className="christmas-star christmas-star-two">✧</span>
    <span className="christmas-star christmas-star-three">✦</span>

   
    <span className="christmas-snow snow-one">❄</span>
    <span className="christmas-snow snow-two">❄</span>

    <span className="christmas-ball ball-left">●</span>
    <span className="christmas-ball ball-right">●</span>

    
  </>
)}


      </div>

      <img
        src="/Sealloyd-logo.png"
        alt="Sea Lloyd"
        className="seasonal-logo-image"
      />
    </a>
  )
}




export function ChristmasHomepageDecoration() {
  if (FESTIVAL_THEME !== 'christmas') return null

  return (
    <div className="christmas-home-decoration" aria-hidden="true">
      
    

     <div className="christmas-flying-santa">
          <img
            src="/Santa’s Festive Sleigh Ride.png"
            alt="Santa flying with reindeer"
          />
</div>

      <div className="christmas-home-snow">
        {Array.from({ length: 65 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDuration: `${8 + (i % 9)}s`,
              animationDelay: `${-(i % 14)}s`,
              fontSize: `${10 + (i % 4) * 5}px`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    </div>
  )
}





function DesktopNav({ active, setActive }: { active: string | null; setActive: (value: string | null) => void }) {
  return (
    <div className="hidden items-center gap-7 lg:flex" onMouseLeave={() => setActive(null)}>
      <a className="nav-link" href="/">Home</a>
      {navGroups.map((group) => (
        <div key={group.label} className="relative" onMouseEnter={() => setActive(group.label)}>
          <button className={`nav-link inline-flex items-center gap-1 ${active === group.label ? 'text-[#2b3386]' : ''}`} aria-expanded={active === group.label}>
            {group.label}<ChevronDown className={`size-3 transition-transform ${active === group.label ? 'rotate-180' : ''}`} />
          </button>
          {active === group.label && (
            <div className="menu-bridge" onMouseEnter={() => setActive(group.label)} />
          )}
        </div>
      ))}
      
      <a className="nav-link" href="/articles">Articles</a>
      <a className="nav-link" href="/contact">Contact Us</a>
      
    </div>
  )
}

function MegaMenu({ active, setActive }: { active: string | null; setActive: (value: string | null) => void }) {
  if (!active) return null
  const group = navGroups.find((item) => item.label === active)
  if (!group) return null
  return (
    <div className="mega-menu" onMouseEnter={() => setActive(active)} onMouseLeave={() => setActive(null)}>
      <div className="mx-auto flex max-w-7xl gap-12 px-6 py-8 lg:px-10">
        <div className="max-w-xs border-r border-[#dfe3ed] pr-12">
          <p className="eyebrow text-[#ef7120]">Explore</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#182044]">{active} at Sea Lloyd</h2>
          <p className="mt-3 text-sm leading-6 text-[#68708d]">Not Just Commitment. We Simply Deliver.
                                      Sea Lloyd provides reliable point-to-point, port-to-port and door-to-door container liner, 
                                      multimodal transport and logistics solutions, connecting continents through
                                      our global network of offices and trusted agency partners.
                                      From origin to destination, we make shipping simpler, smoother and more
                                     dependable—delivering your cargo, your way, wherever business takes you.</p>
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2b3386]">Learn more <ArrowUpRight className="size-4" /></a>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-x-10 gap-y-5 md:grid-cols-3">
          {group.links.map((link, index) => (
            <a href={link.href} key={link.label} className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-[#f4f6fb]">
              <span className="mt-0.5 text-xs font-semibold text-[#9aa1b8]">0{index + 1}</span>
              <span><span className="block text-sm font-semibold text-[#182044] group-hover:text-[#2b3386]">{link.label}</span><span className="mt-1 block text-xs text-[#8990a9]">Discover the details</span></span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

function MobileNav({ open, setOpen }: { open: boolean; setOpen: (value: boolean) => void }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white px-5 py-5 lg:hidden">
      <div className="flex items-center justify-between"><Logo /><button onClick={() => setOpen(false)} aria-label="Close menu"><X className="size-6 text-[#182044]" /></button></div>
      <div className="mt-8 space-y-1 sm:mt-12">
        <a href="/" onClick={() => setOpen(false)} className="mobile-link">Home</a>
        {navGroups.map((group) => (
          <div key={group.label} className="border-b border-[#e8eaf1]">
            <button className="mobile-link flex w-full items-center justify-between" onClick={() => setExpanded(expanded === group.label ? null : group.label)}>{group.label}<ChevronDown className={`size-4 transition-transform ${expanded === group.label ? 'rotate-180' : ''}`} /></button>
            {expanded === group.label && <div className="space-y-3 pb-4 pl-4">{group.links.map((link) => <a href={link.href} onClick={() => setOpen(false)} key={link.label} className="block text-sm text-[#68708d]">{link.label}</a>)}</div>}
          </div>
        ))}
        <a href="/articles" onClick={() => setOpen(false)} className="mobile-link">Articles</a>
        <a href="/contact" onClick={() => setOpen(false)} className="mobile-link">Contact Us</a>
        
      </div>
    </div>
  )
}


export function Navbar() {
  const [active, setActive] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="site-header">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-6 lg:px-10"><Logo /><DesktopNav active={active} setActive={setActive} /><div className="flex items-center gap-3"><a href="/#tracking" className="hidden items-center gap-2 rounded-full bg-[#2b3386] px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:flex"><Search className="size-3.5" />Track a shipment</a><button className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu className="size-6" /></button></div></div>
        <MegaMenu active={active} setActive={setActive} />
      </header>
      {FESTIVAL_THEME === 'diwali' && (
  <div className="relative flex w-full items-center justify-center gap-4 overflow-hidden bg-[#ef7120] px-4 py-3 text-center text-sm font-semibold text-white shadow-md sm:text-base">

    <span className="animate-pulse text-2xl">🏮</span>

    <span>
      🪔🪔✨ Wishing You a Very Happy Diwali! 🪔 🪔
    </span>

    <span className="animate-pulse  text-2xl">🏮</span>

  </div>
)}
      <MobileNav open={mobileOpen} setOpen={setMobileOpen} />
    </>
  )
}


