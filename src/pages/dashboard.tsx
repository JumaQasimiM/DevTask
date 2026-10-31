const Dashboard = () => {
  return (
    <>
      {/* sidebar- menubar */}
      <aside>
        <ul>
          <li>Dashboard</li>
          <li>Projects</li>
          <li>Tasks</li>
          <li>Team</li>
          <li>Settings</li>
        </ul>
      </aside>
      {/* main content */}
      <main>
        {/* search bar */}
        <search>
          <input type="search" />
        </search>
        {/* header */}
        <header>
          <h2>Wellcome back, Martin</h2>
          <h3>Here's what's happening with your work today.</h3>
        </header>

        {/* cards */}
        <section>
          <div>
            {/* card - title */}
            <h1>Total Tasks</h1>
            <h1>24</h1>
            <span>+24%</span>
          </div>
        </section>
      </main>
    </>
  );
};

export default Dashboard;
