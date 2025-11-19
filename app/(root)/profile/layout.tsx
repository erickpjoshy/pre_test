"use client";
import {
  ProfileAddressIcon,
  ProfileCourseIcon,
  ProfileExamIcon,
  ProfileLogoutIcon,
  // ProfileNotificationIcon,
  ProfileOrderIcon,
  // ProfileSecurityIcon,
  // ProfileSupportIcon,
  ProfileUserIcon,
} from "@/public/assets/SvgIcons";
import { useAuthStore } from "@/stores/authStore";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const menuItems = [
  {
    path: "myprofile",
    label: "My Profile",
    icon: <ProfileUserIcon />,
  },
  {
    path: "myaddress",
    label: "Address",
    icon: <ProfileAddressIcon />,
  },
  {
    path: "myorders",
    label: "My Order",
    icon: <ProfileOrderIcon />,
  },
  {
    path: "mycourses",
    label: "My Courses",
    icon: <ProfileCourseIcon />,
  },
  {
    path: "myexams",
    label: "My Exams",
    icon: <ProfileExamIcon />,
  },
];

export default function Profile({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  const isActive = (path: string) => pathname.startsWith(`/profile/${path}`);
  const handleLogout = () => {
    logout();
    router.push("/");
  };
  return (
    <div className="container mx-auto mt-4 profilepage">
      <p className="text-2xl sm:text-4xl font-semibold border-b-[1px] border-b-[#0000001a] pb-2 sm:pb-6">
        My Profile
      </p>
      <div className="grid grid-cols-8 mt-8 gap-4">
        <aside
          className="col-span-8 sm:col-span-2 rounded-xl  p-2 hidden md:flex flex-col gap-2"
          style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
        >
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={`/profile/${item.path}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive(item.path)
                  ? "bg-opal hover:bg-opal/90"
                  : "bg-white hover:bg-opal/90"
              }`}
            >
              {item.icon}
              <p className="text-base">{item.label}</p>
            </Link>
          ))}
          {/* <Link
            to={"notifications"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors  ${
                isActive
                  ? "bg-opal hover:bg-opal/90"
                  : "bg-white hover:bg-opal/90"
              }`
            }
          >
            <ProfileNotificationIcon />
            <p className="text-base">Notification</p>
          </Link>
          <Link
            to={"security-privacy"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors  ${
                isActive
                  ? "bg-opal hover:bg-opal/90"
                  : "bg-white hover:bg-opal/90"
              }`
            }
          >
            <ProfileSecurityIcon />
            <p className="text-base">Security & Privacy</p>
          </Link>
          <Link
            to={"preamble-support"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors  ${
                isActive
                  ? "bg-opal hover:bg-opal/90"
                  : "bg-white hover:bg-opal/90"
              }`
            }
          >
            <ProfileSupportIcon />
            <p className="text-base">Preamble Support</p>
          </Link> */}
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-opal/90  `}
          >
            <ProfileLogoutIcon />
            <p className="text-red-500">Log Out</p>
          </button>
        </aside>

        <main
          className="col-span-8 md:col-span-6 rounded-xl py-5  sm:px-6"
          style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
