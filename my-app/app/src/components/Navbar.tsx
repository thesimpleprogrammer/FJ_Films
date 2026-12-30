import { MainNavbar } from "./MainNavbar";
import SubNavbar from "./SubNavbar";

export default function Navbar({ user_page, links, title }: any) {
  return (
    <header className="fixed top-0 left-0 w-full z-120 bg-[#141414] border-b border-white/10">
      {/* keeps jumped-to sections clear of the fixed bars */}
      <style>{"html { scroll-padding-top: 8.5rem; }"}</style>
      <MainNavbar />
      <SubNavbar user_page={user_page} links={links} title={title} />
    </header>
  );
}
