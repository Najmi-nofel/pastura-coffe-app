"use client";
import {
  CircleUser,
  Database,
  EllipsisVertical,
  Gauge,
  LogOut,
  Moon,
  Package,
  StepBack,
  Sun,
  SunMoon,
  ToolCase,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "./ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = {
  user: {
    name: "User",
    email: "user@user.com",
    avatarImg: undefined,
  },
  mainItem: [
    { title: "Dashboard", icon: Gauge, url: "/dashboard" },
    {
      title: "Menu",
      icon: UtensilsCrossed,
      url: "/edit",
    },
    {
      title: "Inventory",
      icon: Package,
      url: "/inventory",
    },
    {
      title: "Team",
      icon: Users,
      url: "/employee",
    },
    {
      title: "Data Table",
      icon: Database,
      url: "/table",
    },
  ],
};

export default function AppSidebar() {
  const pathName = usePathname();
  const isMobile = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="pt-8 pb-8 bg-sidebar">
        <SidebarMenu>
          <SidebarMenuItem className="flex flex-col gap-3">
            <Link href="/">
              <SidebarMenuButton>
                <StepBack />
                Go back
              </SidebarMenuButton>
            </Link>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground pointer-events-none flex gap-4"
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <ToolCase className="size-4" />
              </div>
              <span className="truncate text-xl font-serif font-bold tracking-tight">
                Pastura Coffe
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="bg-sidebar">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="flex flex-col gap-2">
              {items.mainItem.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <Link href={item.url}>
                    <SidebarMenuButton
                      isActive={pathName.startsWith(item.url)}
                      tooltip={item.title}
                      className={`flex items-center gap-3 cursor-pointer`}
                    >
                      {item.icon && <item.icon />}
                      {item.title}
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-sidebar">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={(props) => (
                  <SidebarMenuButton
                    {...props}
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  />
                )}
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage
                    src={
                      items.user.avatarImg ? items.user.avatarImg : undefined
                    }
                    alt={items.user.name}
                  />
                  <AvatarFallback className="bg-muted-foreground text-muted">
                    {items.user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate text-foreground font-medium">
                    {items.user.name}
                  </span>
                  <span className="truncate font-light text-sm">
                    {items.user.email}
                  </span>
                </div>

                <EllipsisVertical className="ml-auto size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                side={isMobile ? "bottom" : "right"}
                align="end"
                sideOffset={4}
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="flex gap-3">
                    <Avatar size="lg">
                      <AvatarImage
                        src={items.user.avatarImg}
                        alt={items.user.name}
                      />
                      <AvatarFallback className="bg-muted-foreground text-muted">
                        {items.user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex flex-col justify-center">
                      <span className="truncate text-foreground font-medium">
                        {items.user.name}
                      </span>
                      <span className="truncate font-light text-sm">
                        {items.user.email}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <CircleUser /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <SunMoon /> Theme
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>
                          <Sun /> Light
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Moon /> Dark
                        </DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
