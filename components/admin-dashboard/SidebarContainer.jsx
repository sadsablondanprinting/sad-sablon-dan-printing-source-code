const SidebarContainer = ({ children }) => (
  <aside className="lg:col-span-2 bg-gray-100">
    <nav className="flex flex-wrap flex-row xl:flex-col">{children}</nav>
  </aside>
);

export default SidebarContainer;
