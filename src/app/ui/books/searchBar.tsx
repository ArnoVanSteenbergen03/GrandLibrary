"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { MagnifyingGlassIcon, ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import type { SearchBarProps } from "@/app/lib/definitions";

export default function SearchBar({ placeholder, genres = [] }: SearchBarProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const initial = searchParams.get("query") ?? "";
  const [term, setTerm] = useState<string>(initial);
  const inputRef = useRef<HTMLInputElement | null>(null);
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const initialGenres = searchParams.get("genres")?.split(",").filter(Boolean) ?? [];
  const [selectedGenres, setSelectedGenres] = useState<string[]>(initialGenres);

  useEffect(() => {
    const currentQuery = searchParams.get("query") ?? "";
    const currentGenres = searchParams.get("genres")?.split(",").filter(Boolean) ?? [];
    
    if (term === currentQuery && JSON.stringify(selectedGenres) === JSON.stringify(currentGenres)) {
      return;
    }

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams?.toString() ?? "");
      
      if (term) {
        params.set("query", term);
      } else {
        params.delete("query");
      }
      
      if (selectedGenres.length > 0) {
        params.set("genres", selectedGenres.join(","));
      } else {
        params.delete("genres");
      }
      
      params.delete("page");
      
      replace(`${pathname}?${params.toString()}`);
    }, 1000); 

    return () => clearTimeout(timer);
  }, [term, selectedGenres, pathname, replace, searchParams]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      const params = new URLSearchParams(searchParams?.toString() ?? "");
      if (term) {
        params.set("query", term);
      } else {
        params.delete("query");
      }
      if (selectedGenres.length > 0) {
        params.set("genres", selectedGenres.join(","));
      } else {
        params.delete("genres");
      }
      params.delete("page");
      replace(`${pathname}?${params.toString()}`);
      inputRef.current?.blur();
    }
  }

  const toggleGenre = (genreId: string) => {
    setSelectedGenres(prev => 
      prev.includes(genreId)
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    );
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setTerm("");
  };

  const hasActiveFilters = term !== "" || selectedGenres.length > 0;

  return (
    <div className="mb-6">
      <div className="relative flex flex-1 flex-shrink-0 mb-2">
        <label htmlFor="search" className="sr-only">
          Search
        </label>
        <input
          ref={inputRef}
          id="search"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm text-black outline-2 placeholder:text-gray-500"
          placeholder={placeholder}
        />
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
      </div>

      <div className="flex items-center gap-2">
        {genres.length > 0 && (
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            {isFilterOpen ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : (
              <ChevronDownIcon className="h-4 w-4" />
            )}
            Filters
            {selectedGenres.length > 0 && (
              <span className="ml-1 px-2 py-0.5 text-xs font-semibold text-white bg-blue-600 rounded-full">
                {selectedGenres.length}
              </span>
            )}
          </button>
        )}
        
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-3 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {isFilterOpen && genres.length > 0 && (
        <div className="mt-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm animate-slideDown">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Filter by Genre</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {genres.map((genre) => (
              <label
                key={genre.id}
                className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedGenres.includes(genre.id)}
                  onChange={() => toggleGenre(genre.id)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{genre.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
