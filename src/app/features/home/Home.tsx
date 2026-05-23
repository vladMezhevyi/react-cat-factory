import { useQuery } from "@tanstack/react-query";
import { fetchRandomCat } from "../../core/api/cats/cats.api";
import RandomImageWrapper from "./RandomImageWrapper";

export default function Home() {
  const { isPending, isError, data, error, refetch } = useQuery({
    queryKey: ["random-cat"],
    queryFn: fetchRandomCat,
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: false,
  });

  const cat = data?.data || null;
  const requestError = isError ? error.message : null;

  return (
    <>
      <button type="button" disabled={isPending} onClick={() => refetch()}>
        Reload
      </button>

      <RandomImageWrapper
        isLoading={isPending}
        cat={cat}
        error={requestError}
      />
    </>
  );
}
