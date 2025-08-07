import type { AppDispatch, RootState } from "@/app/stores/mainStore";
import { editArticle } from "@/entities/article/model";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

export const useArticleEdit = () => {
  const { id } = useParams<{ id: string }>();
  const article = useSelector((state: RootState) =>
    state.article.articles.find((article) => article.id === id)
  );

  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setBody(article.body);
    }
  }, [article]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) {
      toast.error("Fill all fields");
      return;
    }

    dispatch(editArticle({ id: id ?? "", title, body }));

    toast.success("Changes saved successfully");
    navigate("/");
  };

  return {
    title,
    setTitle,
    body,
    setBody,
    onSubmit,
    isLoading: !article,
  };
};
