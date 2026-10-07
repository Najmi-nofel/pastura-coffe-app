import { buttonVariants } from "@/components/ui/button";
import { Coffee } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex gap-2 absolute inset-0 items-center justify-center flex-col">
        <div className="flex items-center gap-2 mb-2">
          <Coffee />
          <span className="font-bold text-4xl tracking-wide font-serif">
            Pastura Coffe
          </span>
        </div>
        <Link href="/dashboard" className={buttonVariants()}>
          Got to the Dashboard (admin only)
        </Link>
        <Link href="/menu" className={buttonVariants()}>
          Display menu (cashier)
        </Link>
      </div>
    </>
  );
}
