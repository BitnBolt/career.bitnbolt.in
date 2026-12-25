import { HeaderAccount } from "@/components/header-account";
import { HeaderApplyLink } from "@/components/header-apply-link";
import { SiteMobileNav } from "@/components/site-mobile-nav";
import { SiteLogo } from "@/components/site-logo";
import { SiteNavDesktop } from "@/components/site-nav-links";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/95 text-foreground shadow-sm backdrop-blur-md">
      <div className="section-container">
        <div className="flex h-16 min-w-0 items-center justify-between gap-2 sm:gap-4">
          <SiteLogo
            framed
            priority
            heightClass="h-8 max-w-[140px] sm:h-9 sm:max-w-none"
            className="min-w-0"
          />
          <SiteNavDesktop />
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="https://www.bitnbolt.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600 lg:inline-flex"
            >
              bitnbolt.in
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                <path d="M3.5 8.5L8.5 3.5M4.5 3.5H8.5V7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span className="hidden h-5 w-px bg-gray-200 lg:block" aria-hidden />
            <HeaderAccount />
            <HeaderApplyLink />
            <SiteMobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
