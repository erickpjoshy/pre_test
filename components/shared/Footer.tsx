import { AppStoreIcon, PlayStoreIcon } from "@/public/assets/SvgIcons";
import Logo from "./Logo";

// Define types
interface SocialLink {
  href: string;
  path: string;
  label: string;
}

interface LinkItem {
  href: string;
  label: string;
}

interface MenuSection {
  title: string;
  links: LinkItem[];
}

// Social links data
const socialLinks: SocialLink[] = [
  {
    href: "#",
    path: "M9 1.621C11.405 1.621 11.689 1.632 12.635 1.674C13.514 1.713 13.989 1.86 14.305 1.983C14.723 2.145 15.026 2.342 15.339 2.654C15.655 2.97 15.849 3.269 16.014 3.688C16.137 4.004 16.285 4.483 16.323 5.358C16.365 6.307 16.376 6.592 16.376 8.993C16.376 11.394 16.365 11.682 16.323 12.628C16.284 13.507 16.137 13.982 16.014 14.298C15.8699 14.6882 15.6406 15.0414 15.343 15.332C15.027 15.648 14.728 15.842 14.309 16.007C13.993 16.13 13.514 16.278 12.639 16.316C11.69 16.358 11.405 16.369 9.004 16.369C6.603 16.369 6.315 16.358 5.369 16.316C4.49 16.277 4.015 16.13 3.699 16.007C3.3088 15.8629 2.95559 15.6336 2.665 15.336C2.36625 15.0455 2.1357 14.6924 1.99 14.302C1.867 13.986 1.719 13.507 1.681 12.632C1.639 11.683 1.628 11.398 1.628 8.997C1.628 6.596 1.639 6.308 1.681 5.362C1.72 4.483 1.867 4.008 1.99 3.692C2.152 3.274 2.349 2.971 2.661 2.658C2.977 2.342 3.276 2.148 3.695 1.983C4.011 1.86 4.49 1.712 5.365 1.674C6.311 1.632 6.595 1.621 9 1.621ZM9 0C6.557 0 6.251 0.011 5.291 0.053C4.335 0.095 3.677 0.25 3.108 0.471C2.50619 0.696935 1.96135 1.05231 1.512 1.512C1.05305 1.96079 0.697759 2.50448 0.471 3.105C0.25 3.678 0.095 4.332 0.053 5.288C0.011 6.251 0 6.557 0 9C0 11.443 0.011 11.749 0.053 12.709C0.095 13.665 0.25 14.323 0.471 14.892C0.696935 15.4938 1.05231 16.0387 1.512 16.488C1.96094 16.9458 2.50467 17.2998 3.105 17.525C3.678 17.746 4.332 17.901 5.288 17.943C6.248 17.985 6.554 17.996 8.997 17.996C11.44 17.996 11.746 17.985 12.706 17.943C13.662 17.901 14.32 17.746 14.889 17.525C15.489 17.2992 16.0326 16.9453 16.482 16.488C16.982 15.989 17.291 15.486 17.519 14.895C17.74 14.322 17.895 13.668 17.937 12.712C17.979 11.752 17.99 11.446 17.99 9.003C17.99 6.56 17.979 6.254 17.937 5.294C17.895 4.338 17.74 3.68 17.519 3.111C17.3023 2.50605 16.9499 1.95874 16.489 1.511C16.0401 1.0532 15.4963 0.69924 14.896 0.474C14.323 0.253 13.669 0.098 12.713 0.056C11.75 0.01 11.444 0 9 0ZM9 4.377C7.77407 4.37753 6.5985 4.86477 5.73163 5.73163C4.86477 6.5985 4.37753 7.77407 4.377 9C4.37753 10.2259 4.86477 11.4015 5.73163 12.2684C6.5985 13.1352 7.77407 13.6225 9 13.623C10.2259 13.6225 11.4015 13.1352 12.2684 12.2684C13.1352 11.4015 13.6225 10.2259 13.623 9C13.6225 7.77407 13.1352 6.5985 12.2684 5.73163C11.4015 4.86477 10.2259 4.37753 9 4.377ZM9 11.999C8.60149 12.0063 8.20553 11.9341 7.83524 11.7866C7.46495 11.6391 7.12776 11.4193 6.84336 11.1401C6.55897 10.8608 6.33307 10.5277 6.17886 10.1602C6.02465 9.79265 5.94523 9.39808 5.94523 8.9995C5.94523 8.60093 6.02465 8.20635 6.17886 7.83881C6.33307 7.47128 6.55897 7.13815 6.84336 6.8589C7.12776 6.57965 7.46495 6.35987 7.83524 6.2124C8.20553 6.06493 8.60149 5.99272 9 6C9.79565 6 10.5587 6.31607 11.1213 6.87868C11.6839 7.44129 12 8.20435 12 9C12 9.79565 11.6839 10.5587 11.1213 11.1213C10.5587 11.6839 9.79565 12 9 12V11.999ZM13.806 5.273C14.0922 5.273 14.3666 5.15932 14.569 4.95697C14.7713 4.75462 14.885 4.48017 14.885 4.194C14.885 3.90783 14.7713 3.63338 14.569 3.43103C14.3666 3.22868 14.0922 3.115 13.806 3.115C13.5198 3.115 13.2454 3.22868 13.043 3.43103C12.8407 3.63338 12.727 3.90783 12.727 4.194C12.727 4.48017 12.8407 4.75462 13.043 4.95697C13.2454 5.15932 13.5198 5.273 13.806 5.273Z",
    label: "Instagram page",
  },
  {
    href: "#",
    path: "M19.7782 1.89155C19.0597 2.21522 18.2851 2.43059 17.4761 2.52658C18.3046 2.02692 18.9387 1.23436 19.2406 0.29167C18.4659 0.753172 17.6057 1.09161 16.6941 1.27252C15.961 0.487348 14.9187 0 13.7651 0C11.5499 0 9.75608 1.80786 9.75608 4.03784C9.75608 4.3529 9.7903 4.66057 9.85866 4.95716C6.52531 4.78732 3.56948 3.18006 1.59121 0.734713C1.24785 1.33036 1.04867 2.02692 1.04867 2.76532C1.04867 4.16583 1.75494 5.40389 2.83145 6.1263C2.17406 6.1066 1.55577 5.92201 1.01324 5.62295V5.67341C1.01324 7.63141 2.39523 9.26578 4.23177 9.63493C3.89574 9.72729 3.54016 9.77769 3.17358 9.77769C2.91454 9.77769 2.66527 9.75067 2.41722 9.70507C2.9292 11.3087 4.41017 12.4778 6.16362 12.5123C4.78896 13.5965 3.06239 14.2426 1.18064 14.2426C0.855609 14.2426 0.539133 14.2229 0.222656 14.1848C2.00177 15.3342 4.10957 16 6.37379 16C13.7505 16 17.7877 9.84293 17.7877 4.50427C17.7877 4.32705 17.7841 4.15476 17.7767 3.98124C18.56 3.41636 19.2394 2.7038 19.777 1.89277L19.7782 1.89155Z",
    label: "X community",
  },
  {
    href: "#",
    path: "M2.0769 4.15379C3.22334 4.15379 4.15379 3.22334 4.15379 2.0769C4.15379 0.93045 3.22334 0 2.0769 0C0.93045 0 0 0.93045 0 2.0769C0 3.22334 0.93045 4.15379 2.0769 4.15379ZM0 18V5.53857H4.15379V18H0ZM6.92371 5.53857H10.7549V7.50193H10.8103C11.3433 6.54518 12.6476 5.53857 14.593 5.53857C18.6374 5.53857 19.3851 8.05577 19.3851 11.3303V18H15.3905V12.0877C15.3905 10.6782 15.3614 8.86299 13.3136 8.86299C11.234 8.86299 10.9155 10.3985 10.9155 11.9853V18H6.92371V5.53857Z",
    label: "Linkedin page",
  },
  {
    href: "#",
    path: "M17.998 8.999C17.998 4.029 13.969 0 8.999 0C4.029 0 0 4.029 0 8.999C0 13.491 3.291 17.214 7.593 17.889V11.6H5.308V8.999H7.593V7.016C7.593 4.761 8.937 3.515 10.992 3.515C11.977 3.515 13.007 3.691 13.007 3.691V5.906H11.872C10.754 5.906 10.405 6.6 10.405 7.311V8.999H12.901L12.502 11.6H10.405V17.889C14.707 17.214 17.998 13.491 17.998 8.999Z",
    label: "Facebook page",
  },
  {
    href: "#",
    path: "M9 2.07031C0.155 2.07031 0 2.85731 0 9.00031C0 15.1433 0.155 15.9303 9 15.9303C17.845 15.9303 18 15.1433 18 9.00031C18 2.85731 17.845 2.07031 9 2.07031ZM11.884 9.30131L7.843 11.1873C7.489 11.3513 7.199 11.1673 7.199 10.7773V7.22431C7.199 6.83431 7.489 6.65031 7.843 6.81431L11.884 8.70031C12.238 8.86631 12.238 9.13631 11.884 9.30131Z",
    label: "Youtube channel",
  },
];

// Menu items data
const menuItems: MenuSection[] = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact us" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/blogs", label: "Blogs" },
      // { href: "#", label: "FAQ" },
      // { href: "#", label: "Careers" },
      // { href: "#", label: "Privacy Policy" },
      // { href: "#", label: "Terms of Service" },
    ],
  },
  {
    title: "Learnings",
    links: [
      { href: "/exams", label: "Exams" },
      { href: "/quiz-category", label: "Quiz" },
      { href: "/current-affairs", label: "Current Affairs" },
      { href: "/test-series", label: "Test Series" },
      // { href: "/all-courses", label: "Online Programmes" },
      { href: "/resources", label: "Resources" },
      // { href: "#", label: "Buy Online" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/all-courses", label: "Course" },
      { href: "/product-shop", label: "Buy Online" },
      { href: "/current-affairs/daily-news", label: "News" },
      { href: "/quiz-category", label: "Daily Quiz" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/refund-policy", label: "Refund Policy" },
      { href: "/delete-account-policy", label: "Delete Account Policy" },
      { href: "/terms-conditions", label: "Terms & Conditions" },
    ],
  },
];

// Social Icon Component
const SocialIcon: React.FC<SocialLink> = ({ href, path, label }) => (
  <a href={href} className="text-gray-500 hover:text-gray-900">
    <svg
      className="w-5 h-5"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path fillRule="evenodd" d={path} clipRule="evenodd" />
    </svg>
    <span className="sr-only">{label}</span>
  </a>
);

// Menu Section Component
const MenuSection: React.FC<MenuSection> = ({ title, links }) => (
  <div className="flex flex-col items-center md:items-start">
    <p className="mb-6 text-md font-semibold text-gray-900">{title}</p>
    <ul className="flex flex-col items-center md:items-start gap-4 text-sm text-gray-500 font-medium">
      {links.map((link, index) => (
        <li key={index}>
          <a href={link.href} className="hover:underline">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

// Footer Component
export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="container mx-auto w-full mt-10 md:mt-0 mb-6 md:mb-0 px-4 pt-6">
        <div className="pb-1 md:pt-6 md:pb-6 lg:pt-8 lg:pb-8">
          {/* Mobile-first approach */}
          <div className="flex flex-col space-y-8 lg:grid lg:grid-cols-5 lg:gap-8 lg:space-y-0">
            {/* Logo and social section */}
            <div className="flex flex-col gap-5 items-center md:items-start ">
              <Logo />
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <SocialIcon key={index} {...social} />
                ))}
              </div>
              <div className="hidden sm:flex flex-col gap-3">
                <p className="text-md font-semibold">Download Mobile App</p>

                <a
                  href="https://apps.apple.com/in/app/preamble-education/id6743734389"
                  target="_blank"
                  className="flex items-center w-40 cursor-pointer"
                >
                  <AppStoreIcon />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.preamble.learning"
                  target="_blank"
                  className="flex items-center w-40 cursor-pointer"
                >
                  <PlayStoreIcon />
                </a>
              </div>
            </div>

            {/* Menu sections */}
            <div className=" col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8 space-y-0">
              {menuItems.map((section, index) => (
                <MenuSection key={index} {...section} />
              ))}
            </div>
          </div>

          {/* Bottom section */}
          <hr className="my-6 pt-6 border-gray-200" />
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-end sm:space-y-0">
            <div className="flex flex-col md:flex-row gap-4 text-xs text-gray-500">
              <a href="#" className="hover:text-gray-900 whitespace-nowrap">
                © Preamble. All Rights Reserved.
              </a>
              <div className="flex w-full justify-between gap-4">
                <a href="/privacy-policy" className="hover:text-gray-900">
                  Privacy Policy
                </a>
                <a href="/terms-conditions" className="hover:text-gray-900">
                  Terms Of Service
                </a>
                {/* <a
                  href="#"
                  className="hover:text-gray-900"
                >
                  Help Center
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
