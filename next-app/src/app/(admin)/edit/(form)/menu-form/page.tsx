"use client";

import HeaderMenu from "@/components/header-menu";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldTitle,
  FieldGroup,
  FieldContent,
} from "@/components/ui/field";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Switch } from "@/components/ui/switch";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { CircleAlert, PlusSquare } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import ImageUploadSection from "@/components/image-input-menu";
import { useProductFormStore } from "@/hooks/product-menu-strore";
import { toast } from "sonner";
import { useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";

function ProductFormPage() {
  const router = useRouter();
  const {
    categories,
    selectedCategoryById,
    categoryName,
    isActiveCategory,
    productName,
    description,
    price,
    isLoading,
    isAvailableProduct,
    editProduct,
    createCategory,
    setSelectedCategoryById,
    setCategoryName,
    setIsActiveCategory,
    setProductName,
    setDescription,
    setPrice,
    setIsAvailableProduct,
    fetchCategory,
    submitCreateProductForm,
    submitEditProduct,
    resetForm,
  } = useProductFormStore();

  useEffect(() => {
    fetchCategory();
  }, [fetchCategory]);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await createCategory();
    if (success) {
      toast.success(`${categoryName} has been created!`, {
        position: "top-right",
      });
    } else {
      toast.error(`Error, ${categoryName} can't be created.`, {
        position: "top-right",
      });
    }
  };

  const isEdit = Boolean(editProduct);
  const handleSubmitProductForm = async (e: React.SubmitEvent) => {
    e.preventDefault();
    let success = false;

    if (isEdit) {
      success = await submitEditProduct();
    } else {
      success = await submitCreateProductForm();
    }

    if (success) {
      toast.success(
        `${productName} has been ${isEdit ? "updated" : "created"}!`,
        {
          position: "top-right",
        },
      );
      router.push("/edit");
    } else {
      toast.error(
        `Error, ${productName} can't be ${isEdit ? "updated" : "created"}.`,
        {
          position: "top-right",
        },
      );
    }
  };

  const handleCancel = () => {
    resetForm();
    router.push("/edit");
  };
  return (
    <>
      <HeaderMenu title={isEdit ? "Edit Form Page" : "Menu Form Page"} />

      <section className="p-4 pt-4">
        <Card className="w-full">
          {isEdit ? (
            <CardHeader>
              <CardTitle>Edit your product items</CardTitle>
              <CardDescription>
                Fill the required field to change your menu.
              </CardDescription>
            </CardHeader>
          ) : (
            <CardHeader>
              <CardTitle>Add your product items</CardTitle>
              <CardDescription>
                Fill the required field to add your menu.
              </CardDescription>
            </CardHeader>
          )}

          <CardContent>
            <form
              id="product-form-submit"
              className="flex"
              onSubmit={handleSubmitProductForm}
            >
              <div className="flex flex-col flex-3">
                <Field>
                  <FieldTitle>Category items</FieldTitle>
                  <FieldDescription>
                    Create if don&apos;t have it.
                  </FieldDescription>
                </Field>

                <div className="flex mt-1">
                  <Combobox
                    items={categories}
                    value={
                      categories.find((c) => c.id === selectedCategoryById) ||
                      null
                    }
                    onValueChange={(item) =>
                      setSelectedCategoryById(item ? item.id : null)
                    }
                    itemToStringLabel={(item) => (item ? item.name : "")}
                  >
                    <ComboboxInput
                      placeholder="Select a category"
                      className="max-w-sm w-full rounded-r-none"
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

                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button
                          variant="outline"
                          size="icon-sm"
                          className="h-8 p-2 rounded-l-none cursor-pointer"
                          type="button"
                        >
                          <PlusSquare />
                        </Button>
                      }
                    />
                    <PopoverContent className="w-64" align="end" side="right">
                      <form onSubmit={handleAddCategory}>
                        <PopoverHeader>
                          <PopoverTitle>Create Category</PopoverTitle>
                          <PopoverDescription>
                            Create new category for menu product.
                          </PopoverDescription>
                        </PopoverHeader>
                        <FieldGroup className="gap-4">
                          <Field orientation="horizontal">
                            <FieldLabel
                              htmlFor="category-name-input"
                              className="w-1/2"
                            >
                              Name
                            </FieldLabel>
                            <Input
                              id="category-name-input"
                              type="text"
                              placeholder="Category name.."
                              onChange={(e) => setCategoryName(e.target.value)}
                              required
                            />
                          </Field>
                          <Field>
                            <div className="flex items-center space-x-2">
                              <Switch
                                id="category-active"
                                checked={isActiveCategory}
                                onCheckedChange={setIsActiveCategory}
                              />
                              <Label htmlFor="category-active">
                                Active
                                <HoverCard>
                                  <HoverCardTrigger
                                    delay={10}
                                    closeDelay={100}
                                    className={buttonVariants({
                                      variant: "ghost",
                                      size: "icon-xs",
                                    })}
                                  >
                                    <CircleAlert />
                                  </HoverCardTrigger>
                                  <HoverCardContent side="right">
                                    <p>
                                      Status category, diactivate if it&apos;s
                                      seasonal categiry. The defaul value would
                                      be &quot;Active&quot;.
                                    </p>
                                  </HoverCardContent>
                                </HoverCard>
                              </Label>
                            </div>
                          </Field>
                          <Field>
                            <Button type="submit" variant="outline">
                              Add
                            </Button>
                          </Field>
                        </FieldGroup>
                      </form>
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="max-w-md py-4">
                  <FieldGroup>
                    <FieldTitle>
                      <span>Menu Item</span>
                    </FieldTitle>
                    <Field>
                      <Label htmlFor="menu-name-input" className="flex gap-1">
                        Name
                        <span className="text-sm flex items-start justify-start text-destructive">
                          *
                        </span>
                      </Label>
                      <Input
                        id="menu-name-input"
                        type="text"
                        placeholder="Product name.."
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        required
                      />
                    </Field>
                    <Field>
                      <Label htmlFor="menu-item-description">Description</Label>
                      <Textarea
                        id="menu-item-description"
                        placeholder="Add any additional description here.."
                        // className="resize-none"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        maxLength={255}
                      />
                    </Field>

                    <Field>
                      <Label htmlFor="menu-item-price" className="flex gap-1">
                        Price
                        <span className="text-sm flex items-start justify-start text-destructive">
                          *
                        </span>
                      </Label>
                      <div className="flex items-center">
                        <span className="h-full flex items-center pl-2 ">
                          Rp.
                        </span>
                        <Input
                          id="menu-item-price"
                          placeholder="Rp.000"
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
                        <FieldLabel htmlFor="toggle-checkbox">
                          Available
                        </FieldLabel>
                        <FieldDescription>
                          Uncheck if the product unavailable or just a seasonal
                          product.
                        </FieldDescription>
                      </FieldContent>
                    </Field>
                  </FieldGroup>
                </div>
              </div>
              <div className="flex flex-col flex-2">
                <ImageUploadSection />
              </div>
            </form>
          </CardContent>
          <CardFooter className="px-3">
            <Field
              orientation="horizontal"
              className="flex items-center justify-end"
            >
              <Button
                form="product-form-submit"
                type="submit"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div>
                    <Spinner data-icon="inline-start" /> Saving
                  </div>
                ) : (
                  "Save"
                )}
              </Button>
              <Button onClick={handleCancel} variant="outline" size="lg">
                Cancel
              </Button>
            </Field>
          </CardFooter>
        </Card>
      </section>
    </>
  );
}

export default ProductFormPage;
