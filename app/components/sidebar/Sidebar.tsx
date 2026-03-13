import { Form, NavLink } from "react-router";
import { BrainIcon } from "~/components/branding/BrainIcon";

interface SidebarProps {
  pages: {
    id: string;
    title: string;
    type: string;
  }[];
}

export function Sidebar({ pages }: SidebarProps) {
  return (
    <aside className="w-60 h-screen border-r border-gray-100 flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-100">
        <BrainIcon className="h-5 w-5 text-amber-500 shrink-0" />
        <span className="text-sm font-semibold tracking-tight text-gray-900">AltBrain</span>
      </div>

      {/* Page list */}
      <nav className="flex-1 overflow-auto p-2 space-y-0.5">
        {pages.map((page) => (
          <NavLink
            key={page.id}
            to={`/app/page/${page.id}`}
            className={({ isActive }) =>
              `block rounded px-3 py-1.5 text-sm truncate ${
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

      {/* New Page */}
      <div className="p-3 border-t border-gray-100">
        <Form method="post" action="/app">
          <button className="w-full rounded px-3 py-1.5 text-sm font-medium text-amber-600 hover:bg-amber-50 transition-colors duration-150">
            + New Page
          </button>
        </Form>
      </div>
    </aside>
  );
}
