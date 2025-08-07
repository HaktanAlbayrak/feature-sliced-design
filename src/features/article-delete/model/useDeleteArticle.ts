import type { AppDispatch } from "@/app/stores/mainStore";
import { deleteArticle } from "@/entities/article/model";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export const useDeleteArticle = (id: string) => {
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();

  const handleDeleteArticle = () => {
    dispatch(deleteArticle(id));
    navigate("/articles");
  };

  return {
    handleDeleteArticle,
  };
};
