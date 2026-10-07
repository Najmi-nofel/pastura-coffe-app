import { useProductFormStore } from "@/hooks/product-menu-strore";
import { useEffect } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";

function DisplayProduct() {
  const { products, fetchProducts } = useProductFormStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const rupiahFormater = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
  });

  return (
    <>
      <div className="grid grid-cols-6 gap-3 px-3 py-2">
        {products.map((product) => (
          <Card
            key={product.id}
            className="relative max-w-xs pt-0 shadow-xl hover:scale-102 transition-all duration-300"
          >
            <AspectRatio
              ratio={1 / 1}
              className="w-full max-w-xs rounded-lg bg-muted"
            >
              <Image
                src={
                  product.image || product.image_url || "/menu-placeholder.png"
                }
                alt="Photo"
                fill
                unoptimized
                className="rounded-lg object-contain"
              />
            </AspectRatio>
            <CardHeader>
              <CardTitle className="truncate">{product.name}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <div className="flex items-center justify-between px-2 w-full">
                <span className="font-semibold text-xs">
                  {rupiahFormater.format(product.price)}
                </span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}

export default DisplayProduct;
