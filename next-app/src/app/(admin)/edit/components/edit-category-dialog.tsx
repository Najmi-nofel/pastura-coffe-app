import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useProductFormStore } from "@/hooks/product-menu-strore";
import { CircleAlert } from "lucide-react";
import { SubmitEvent } from "react";
import { toast } from "sonner";

interface EditCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function EditCategoryDialog({ open, onOpenChange }: EditCategoryDialogProps) {
  const {
    categoryName,
    setCategoryName,
    isActiveCategory,
    setIsActiveCategory,
    isLoading,
    submitEditCategory,
  } = useProductFormStore();

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = await submitEditCategory();
    if (success) {
      toast.success(`${categoryName} has been updated!`, {
        position: "top-right",
      });
      onOpenChange(false);
    } else {
      toast.error(`Error, ${categoryName} can't be updated.`, {
        position: "top-right",
      });
    }
  };
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit category</DialogTitle>
            <DialogDescription>
              Make changes to your category here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Category Name</Label>
              <Input
                id="name-1"
                name="name"
                value={categoryName}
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
                        Status category, diactivate if it&apos;s seasonal
                        categiry. The defaul value would be &quot;Active&quot;.
                      </p>
                    </HoverCardContent>
                  </HoverCard>
                </Label>
              </div>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">
              {isLoading ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default EditCategoryDialog;
