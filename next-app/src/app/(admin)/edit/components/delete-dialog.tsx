import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useProductFormStore } from "@/hooks/product-menu-strore";
import { SubmitEvent } from "react";
import { toast } from "sonner";

interface DeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isProduct: boolean;
  setIsProduct: (p: boolean) => void;
}

function DeleteDialog({
  open,
  onOpenChange,
  isProduct,
  setIsProduct,
}: DeleteDialogProps) {
  const {
    deleteProduct,
    deleteCategory,
    submitDeleteProduct,
    submitDeleteCategory,
    isLoading,
  } = useProductFormStore();

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    let success: boolean;
    if (isProduct) {
      success = await submitDeleteProduct();
      if (success) {
        toast.success(`${deleteProduct?.name} has been deleted!`, {
          position: "top-right",
        });
        onOpenChange(false);
        setIsProduct(false);
      } else {
        toast.error(`Error, ${deleteProduct?.name} can't be deleted.`, {
          position: "top-right",
        });
      }
    }
    success = await submitDeleteCategory();
    if (success) {
      toast.success(`${deleteCategory?.name} has been deleted!`, {
        position: "top-right",
      });
      onOpenChange(false);
    } else {
      toast.error(`Error, ${deleteCategory?.name} can't be deleted.`, {
        position: "top-right",
      });
    }
  };
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              Delete {isProduct ? "product" : "category"}
            </DialogTitle>
            <DialogDescription>
              Are you sur want to delete{" "}
              {isProduct ? (
                <span>
                  <span className="font-semibold tracking-wide text-muted-foreground">
                    &quot;{deleteProduct?.name}&quot;
                  </span>
                  of product
                </span>
              ) : (
                <span>
                  <span className="font-semibold tracking-wide text-muted-foreground">
                    &quot;{deleteCategory?.name}&quot;
                  </span>
                  of category
                </span>
              )}
              ?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="mt-2">
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">
              {isLoading ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteDialog;
