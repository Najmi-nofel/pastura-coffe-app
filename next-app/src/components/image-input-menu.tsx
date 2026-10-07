import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ImagePlus, Trash2 } from "lucide-react";
import { Label } from "./ui/label";
import Image from "next/image";
import { Button } from "./ui/button";
import { useProductFormStore } from "@/hooks/product-menu-strore";

export default function ImageUploadSection() {
  const { imagePreview, setImageFile } = useProductFormStore();

  return (
    <div className="w-full">
      <Label className="block mb-2 text-sm font-medium text-muted-foreground sr-only">
        Product Image
      </Label>

      <div className="w-full overflow-hidden rounded-xl border border-dashed border-sidebar bg-background hover:bg-background/50 transition-colors">
        <AspectRatio
          ratio={1 / 1}
          className="relative w-full h-full flex items-center justify-center"
        >
          {!imagePreview ? (
            /* Tampilan Sebelum Upload */
            <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer p-6 text-center select-none">
              <div className="rounded-full bg-accent-foreground p-3 shadow-sm border border-sidebar mb-3">
                <ImagePlus className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                PNG, JPG or WEBP (Max. 2MB)
              </p>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setImageFile(file);
                }}
              />
            </label>
          ) : (
            <div className="relative w-full h-full group">
              <Image
                src={`http://127.0.0.1:8000${imagePreview}` || imagePreview}
                alt="Product preview"
                fill // 2. Mengisi penuh area kontainer AspectRatio
                sizes="(max-width: 768px) 100vw, 33vw" // 3. Memberitahu browser estimasi ukuran gambar di layar
                className="object-cover rounded-xl" // 4. Memastikan gambar tidak gepeng (proporsional)
                unoptimized // 5. KHUSUS untuk Object URL (blob:) hasil input lokal agar tidak error saat di-render sementara
              />

              {/* Tombol Hapus saat Hover */}
              <div className="absolute inset-0 bg-muted/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                <Button
                  type="button"
                  onClick={() => setImageFile(null)}
                  variant="outline"
                  className="rounded-full  transition-transform transform hover:scale-110"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          )}
        </AspectRatio>
      </div>
    </div>
  );
}
