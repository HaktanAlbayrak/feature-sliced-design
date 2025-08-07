import type { AppDispatch, RootState } from "@/app/stores/mainStore";
import { getArticles } from "@/entities/article/model";
import { setSearchQuery } from "@/entities/article/model/articleSlice";
import { useDebounce } from "@/shared/lib/useDebounce";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useArticleSearch = () => {
  const dispatch: AppDispatch = useDispatch();
  const globalSearch = useSelector(
    (state: RootState) => state.article.searchQuery
  );

  const [localSearch, setLocalSearch] = useState(globalSearch);

  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
    dispatch(getArticles({ searchQuery: debouncedSearch }));
  }, [debouncedSearch, dispatch]);

  return { search: localSearch, setSearch: setLocalSearch };
};
