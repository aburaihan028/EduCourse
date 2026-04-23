import MainNav from "@/components/MainNav";
import MobileNav from "@/components/MobileNav";
const navLinks = [
  {
    title: "Courses",
    href: "/courses",
  },
  // {
  //   title: "Pricing",
  //   href: "/pricing",
  // },
  // {
  //   title: "Blog",
  //   href: "/blog",
  // },
  // {
  //   title: "Documentation",
  //   href: "/docs",
  // },
];
const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="z-40 bg-background/60 backdrop-blur-md fixed top-0 left-0 right-0 border-b px-4 md:px-10 lg:px-20 xl:px-32">
        <div className="flex h-20 items-center justify-between">
          {/* Desktop Navbar */}
          <MainNav navLinks={navLinks} />

          <MobileNav items={navLinks} />
        </div>
      </header>
      <main className="flex-1 pt-20 flex flex-col">{children}</main>
      {/* <SiteFooter /> */}
    </div>
  );
};
export default MainLayout;
