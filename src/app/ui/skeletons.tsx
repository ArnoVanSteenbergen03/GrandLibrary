import Navbar from "@/app/ui/navigation/navbar";
import { ShimmerEffect } from "@/app/ui/shimmer-effect";

const shimmer =
  "relative overflow-hidden bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:400%_100%] animate-[shimmer_2s_ease-in-out_infinite]";

export function BookCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className={`w-full h-48 ${shimmer}`} />
      <div className="p-6">
        <div className={`h-8 ${shimmer} rounded mb-4`} />
        <div className={`h-16 ${shimmer} rounded mb-4`} />
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <div className={`h-4 w-32 ${shimmer} rounded`} />
            <div className={`h-6 w-24 ${shimmer} rounded`} />
          </div>
          <div className={`h-8 w-24 ${shimmer} rounded`} />
        </div>
      </div>
    </div>
  );
}

export function BookGridSkeleton() {
  return (
    <div>
      <ShimmerEffect />
      <Navbar />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
