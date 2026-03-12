import { useState } from "react";
import { NavLink } from "react-router";

interface SidebarProps {
  pages: {
    id: string;
    title: string;
    type: string;
  }[];
}

export function Sidebar({ pages }: SidebarProps) {
  const [collapsed, setcollapsed] = useState(false);

  return (
    <aside className="w-60 h-screen border-r flex flex-col">
      {/*Header*/}
      <div className="p-4 font-semibold">AltBrain</div>

      {/*List of pages*/}
      <nav className="flex-1 overflow-auto p-2 space-y-1">
        {pages.map((page) => (
          <NavLink
            key={page.id}
            to={`/app/page/${page.id}`}
            className={({ isActive }) =>
              `block rounded px-3 py-1.5 text-sm ${
                isActive
                  ? "bg-amber-50 text-amber-600 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            {page.title}
          </NavLink>
        ))}
      </nav>

      {/* New Page Button */}
      <div className="p-3 border-t">
        <button className="w-full rounded px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-100">
          + New Page
        </button>
      </div>
    </aside>
  );
}
