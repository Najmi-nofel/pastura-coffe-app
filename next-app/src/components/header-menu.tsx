import { DarkModeToggle } from "./dark-mode-toggle";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";

interface propsMenuHeader {
  title: string;
  children?: React.ReactNode;
}

function HeaderMenu({ title, children }: propsMenuHeader) {
  return (
    <header className="flex w-full h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-xl font-bold font-serif tracking-tight">{title}</h1>
      </div>

      <div className="px-4 flex gap-2">
        {children}
        <DarkModeToggle />
      </div>
    </header>
  );
}

export default HeaderMenu;
