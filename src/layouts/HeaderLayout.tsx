import { Outlet } from "react-router-dom";

function HeaderLayout() {
  return (
    <div>
      <header className="p-5">
        <h1 className="text-3xl font-display text-red">
          Raízes do Nordeste
        </h1>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default HeaderLayout;
