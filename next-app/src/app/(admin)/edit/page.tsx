"use client";
import CreateMenuDialog from "@/components/create-menu-dialog";
import HeaderMenu from "@/components/header-menu";
import MenuTab from "@/components/menu-tab";

export default function MenuEditPage() {
  return (
    <>
      <HeaderMenu title="Menu">
        <CreateMenuDialog />
      </HeaderMenu>

      <section className="pt-8 px-4">
        <MenuTab />
      </section>
    </>
  );
}
