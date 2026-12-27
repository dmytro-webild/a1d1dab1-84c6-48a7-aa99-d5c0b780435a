import { Outlet } from "react-router-dom";
import "@/site.css";

export default function Layout() {
  return (
    <div className="bp">
      <Outlet />
    </div>
  );
}
