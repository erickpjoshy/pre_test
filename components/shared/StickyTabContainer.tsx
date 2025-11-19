'use client';
import StickyTab from './StickyTab';
import StickyTabMobile from './StickyTabMobile';
import { usePathname } from 'next/navigation';

export default function StickyTabContainer() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  return (
    <>
      {!isHomePage && (
        <>
          <div className="hidden md:block">
            <StickyTab />
          </div>
          <div className="block md:hidden">
            <StickyTabMobile />
          </div>
        </>
      )}
    </>
  );
}
