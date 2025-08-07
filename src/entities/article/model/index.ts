import articleReducer, { setPage, setSearchQuery } from "./articleSlice";
import { addArticle, deleteArticle, editArticle, getArticles } from "./thunks";
import type { Article } from "./types";

export {
  addArticle,
  articleReducer,
  deleteArticle,
  editArticle,
  getArticles,
  setPage,
  setSearchQuery,
};
export type { Article };
