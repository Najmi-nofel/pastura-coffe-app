import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader } from "./ui/card";
import { CookingPot, Search, SquarePlus } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";
import { useProductFormStore } from "@/hooks/product-menu-strore";
import { useEffect } from "react";
import ProductTable from "@/app/(admin)/edit/components/product-table";

function MenuTabContent() {
  const { products, fetchProducts } = useProductFormStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <Card className="px-4">
      <CardHeader className="text-lg font-medium tracking-tight font-sans">
        Product Menu List
      </CardHeader>
      <CardDescription>List of total {products.length} menu.</CardDescription>

      <CardContent>
        <section className="flex items-center justify-end gap-2 pb-3">
          <Link
            href="/edit/menu-form"
            className={buttonVariants({ variant: "secondary" })}
          >
            <SquarePlus />
            Add Menu
          </Link>

          <div className="flex">
            <Label htmlFor="search-menu-item" className="sr-only">
              Search Item
            </Label>
            <Input
              id="search-menu-item"
              type="text"
              placeholder="Search.."
              className="rounded-r-none border-none"
            />
            <Search className="bg-muted-foreground text-muted size-8 p-2 rounded-r-lg cursor-pointer hover:opacity-80" />
          </div>
        </section>

        <section className="py-2">
          {products.length === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <CookingPot className="bg-sidebar p-2 rounded-full size-9" />
                </EmptyMedia>
                <EmptyTitle>Product Menu Empty</EmptyTitle>
                <EmptyDescription>
                  Create menu to your cloud storage to display them.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Link
                  href="/edit/menu-form"
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                  })}
                >
                  <SquarePlus />
                  Create Menu
                </Link>
              </EmptyContent>
            </Empty>
          ) : (
            <ProductTable />
          )}
        </section>
      </CardContent>
    </Card>
  );
}

export default MenuTabContent;
