import AccountSidebar from "./_components/AccountSidebar";

async function Layout({ tabs }) {
  return (
    <section className="relative pb-16">
      {/*end container*/}
      <div className="container m-auto relative mt-10">
        <div className="lg:flex">
          <AccountSidebar />
          <div className="lg:w-3/4 md:px-3 mt-7.5 lg:mt-0">{tabs}</div>
        </div>
        {/*end grid*/}
      </div>
      {/*end container*/}
    </section>
  );
}

export default Layout;
