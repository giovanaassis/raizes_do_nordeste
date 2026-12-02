import { Outlet } from "react-router-dom";

function HeaderLayout() {
  return (
    <div>
      <header className="p-5 bg-red">
        <h1 className="text-3xl font-display text-offwhite">
          Raízes do Nordeste
        </h1>
      </header>

      <main className="p-5 font-mont">
        <Outlet />
      </main>
    </div>
  );
}

export default HeaderLayout;
