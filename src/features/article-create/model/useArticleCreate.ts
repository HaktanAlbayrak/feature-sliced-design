import type { AppDispatch } from "@/app/stores/mainStore";
import { addArticle } from "@/entities/article/model";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

export const useArticleCreate = () => {
  const [title, setTitle] = useState<string>("");
  const [body, setBody] = useState<string>("");

  const dispatch: AppDispatch = useDispatch();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !body) {
      toast.error("Fill all fields");
      return;
    }

    dispatch(addArticle({ title, body }));

    setTitle("");
    setBody("");
  };

  return {
    title,
    setTitle,
    body,
    setBody,
    onSubmit,
  };
};
