"use client";
import { CirclePlus, Upload } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./ui/field";
import Link from "next/link";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useEffect, useRef, useState } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./ui/combobox";
import { useProductFormStore } from "@/hooks/product-menu-strore";
import { Checkbox } from "./ui/checkbox";

function CreateMenuDialog() {
  const {
    categories,
    fetchCategory,
    fetchProducts,
    products,
    selectedCategoryById,
    setSelectedCategoryById,
    productName,
    setProductName,
    price,
    setPrice,
    description,
    setDescription,
    isAvailableProduct,
    setIsAvailableProduct,
    imageFile,
    setImageFile,
    imageUrl,
    setImageUrl,
    resetForm,
    submitCreateProductForm,
  } = useProductFormStore();

  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchCategory();
    fetchProducts();
  }, [fetchCategory, fetchProducts]);

  const handleImageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageUrl("");
      setImageFile(file);
    }
  };

  const handleImageUrl = (e: React.ChangeEvent<HTMLInputElement>) => {
    const urlValue = e.target.value;
    setImageUrl(urlValue);
    if (urlValue) {
      setImageFile(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    }
  };

  const handleCloseDialog = (open: boolean) => {
    if (!open) {
      resetForm();

      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    }
  };

  return (
    <Dialog onOpenChange={handleCloseDialog}>
      <DialogTrigger
        render={
          <Button variant="default">
            <CirclePlus /> <span>Quick Create</span>
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm lg:max-w-2xl ">
        <DialogHeader>
          <DialogTitle>Add Menu</DialogTitle>
          <DialogDescription>
            Add menu here. Click add when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <form id="dialog-form-submit" onSubmit={submitCreateProductForm}>
          <FieldGroup>
            <FieldSet>
              <FieldLegend>Menu Item</FieldLegend>
              <FieldDescription>
                Adding menu to menu item list according to{" "}
                <span className="font-semibold">Category</span> list item.{" "}
                <br />
                <span className="leading-6 tracking-wide font-light text-xs">
                  Please make sure your menu is in existing category list, if
                  not you may add the category first{" "}
                  <Link
                    href="/edit/menu-form"
                    className="font-semibold text-accent cursor-pointer"
                  >
                    here
                  </Link>
                  .
                </span>
              </FieldDescription>
            </FieldSet>
            <Combobox
              items={categories}
              value={
                categories.find((c) => c.id === selectedCategoryById) || null
              }
              onValueChange={(item) =>
                setSelectedCategoryById(item ? item.id : null)
              }
              itemToStringLabel={(item) => (item ? item.name : "")}
            >
              <ComboboxInput
                placeholder="Select a category"
                className="max-w-sm w-full"
                required
              />
              <ComboboxContent>
                <ComboboxEmpty>No category found.</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={item.id} value={item}>
                      {item.name}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
            <Field>
              <Label htmlFor="name-1" className="flex gap-1">
                Name
                <span className="text-sm flex items-start justify-start text-destructive">
                  *
                </span>
              </Label>
              <Input
                id="name-1"
                name="name"
                placeholder="Menu Name..."
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                required
              />
            </Field>
            <Field>
              <Label htmlFor="desc-menu">Description</Label>
              <Textarea
                id="desc-menu"
                placeholder="Add any additional description here.."
                className="resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Field>
            <Field>
              <Label htmlFor="price-menu" className="flex gap-1">
                Price
                <span className="text-sm flex items-start justify-start text-destructive">
                  *
                </span>
              </Label>
              <div className="flex items-center">
                <span className="h-full flex items-center pl-2 ">Rp.</span>
                <Input
                  id="price-menu"
                  placeholder="0"
                  type="number"
                  min="0"
                  step="0.01"
                  className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  required
                />
              </div>
            </Field>
            <Field orientation="horizontal">
              <Checkbox
                id="toggle-checkbox"
                name="toggle-checkbox"
                checked={isAvailableProduct}
                onCheckedChange={setIsAvailableProduct}
              />
              <FieldContent>
                <FieldLabel htmlFor="toggle-checkbox">Available</FieldLabel>
                <FieldDescription>
                  Uncheck if the product unavailable or just a seasonal product.
                </FieldDescription>
              </FieldContent>
            </Field>
            <Field>
              <Label htmlFor="image-menu">Image</Label>
              <span>upload file (*jpeg/*webp/*png) or URL</span>
              <div className="flex">
                <div className="flex flex-1">
                  <Button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="flex gap-2 shrink-0 w-full rounded-r-none cursor-pointer"
                  >
                    <Upload className="shrink-0" />
                    <span className="max-w-30 truncate">
                      {imageFile ? imageFile.name : "Choose file"}
                    </span>
                  </Button>
                  <Input
                    id="image-menu"
                    type="file"
                    name="image-menu"
                    ref={imageInputRef}
                    onChange={handleImageInput}
                    accept="image/png, image/jpeg, image/webp"
                    className="hidden"
                  />
                </div>
                <Input
                  id="image-manu"
                  type="url"
                  value={imageUrl}
                  onChange={handleImageUrl}
                  placeholder="https://"
                  autoComplete="off"
                  className="flex flex-5 rounded-l-none"
                />
              </div>
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button type="submit" form="dialog-form-submit">
            Add Menu
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default CreateMenuDialog;
