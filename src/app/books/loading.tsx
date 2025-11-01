import { BookGridSkeleton } from "@/app/ui/skeletons";

export default function Loading() {
  return (
    <div className="p-6">
      <BookGridSkeleton />
    </div>
  );
}
