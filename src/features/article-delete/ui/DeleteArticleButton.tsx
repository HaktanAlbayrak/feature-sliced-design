import { useState } from "react";
import { useDeleteArticle } from "../model";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui";

export const DeleteArticleButton = ({ id }: { id: string }) => {
  const [open, setOpen] = useState(false);
  const { handleDeleteArticle } = useDeleteArticle(id);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete Article</DialogTitle>
        <DialogDescription>
          Are you sure you want to delete this article? This action cannot be
          undone.
        </DialogDescription>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              handleDeleteArticle();
              setOpen(false);
            }}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
