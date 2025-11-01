"use client";

import { useState } from "react";
import { HeartIcon } from "@heroicons/react/24/outline";
import type { WishlistButtonProps } from "@/app/lib/definitions";

export default function WishlistButton({ 
  bookId, 
  isInWishlist: initialIsInWishlist = false,
  onWishlistChange
}: WishlistButtonProps) {
  const [isInWishlist, setIsInWishlist] = useState<boolean>(initialIsInWishlist);
  const [saving, setSaving] = useState<boolean>(false);

  const handleAdd = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId }),
      });
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      if (res.ok || res.status === 409) {
        setIsInWishlist(true);
        onWishlistChange?.();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/wishlist/${bookId}`, { method: "DELETE" });
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      if (res.ok) {
        setIsInWishlist(false);
        onWishlistChange?.();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const onClick = () => {
    if (saving) return;
    if (isInWishlist) handleRemove();
    else handleAdd();
  };

  return (
    <button
      onClick={onClick}
      disabled={saving}
      aria-pressed={isInWishlist}
      title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
      className="ml-3 inline-flex items-center justify-center p-2 rounded-full text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {saving ? (
        <HeartIcon className="w-6 h-6 text-gray-300 animate-pulse" />
      ) : isInWishlist ? (
        <HeartIcon className="w-6 h-6 text-black-300 fill-red-500" />
      ) : (
        <HeartIcon className="w-6 h-6 text-gray-500" />
      )}
    </button>
  );
}
