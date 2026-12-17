import { Outlet } from "react-router-dom";
import ManagerSideBar from "./managerSidebar";
import ManagerHeader from "./header";
import { useState } from "react";

function ManagerLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="flex min-h-screen w-full">
      {/* manager sidebar */}
      <ManagerSideBar open={openSidebar} setOpen={setOpenSidebar} />
      <div className="flex flex-1 flex-col">
        {/* manager header */}
        <ManagerHeader setOpen={setOpenSidebar} />
        <main className="flex-1 flex-col flex bg-muted/40 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ManagerLayout;
