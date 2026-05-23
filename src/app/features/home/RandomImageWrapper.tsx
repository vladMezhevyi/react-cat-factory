import type { Cat } from "../../core/api/cats/cats.model";
import Skeleton from "../../shared/components/Skeleton";

interface RandomImageWrapperProps {
  isLoading: boolean;
  cat: Cat | null;
  error: string | null;
}

const parseAlt = (tags: string[]): string => {
  if (!tags.length) return "An image of a cat";

  const joinedTags = tags.join(", ");
  const isSingle = tags.length === 1;

  return `An image of a cat with ${isSingle ? "a " : ""}"${joinedTags}" tag${isSingle ? "" : "s"}`;
};

export default function RandomImageWrapper({
  isLoading,
  cat,
  error,
}: RandomImageWrapperProps) {
  if (isLoading) {
    return <Skeleton className="w-full h-full" />;
  }

  if (error) {
    return <span className="text-red-500">{error}</span>;
  }

  if (!cat) {
    return <span className="text-red-500">Cat not found</span>;
  }

  const alt = parseAlt(cat?.tags || []);

  return (
    <img src={cat.url} alt={alt} className="block w-full h-full object-cover" />
  );
}
