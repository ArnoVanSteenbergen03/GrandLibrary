"use client";

import React, { useRef, useState } from "react";
import type { BookFormProps } from "@/app/lib/definitions";
import Link from "next/link";

export default function NewBookForm({
  publishers = [],
  authors = [],
  genres = [],
  action,
  serverError,
  book,
}: BookFormProps) {
  const isEditMode = !!book;

  const formRef = useRef<HTMLFormElement | null>(null);
  const [formErrors, setFormErrors] = useState<string[]>([]);

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        {isEditMode ? "Edit Book" : "Add A New Book"}
      </h1>
      <form
        className="space-y-6"
        action={action}
        ref={formRef}
        onSubmit={(e) => {
          const form = e.currentTarget as HTMLFormElement;
          const errors: string[] = [];

          const checkedAuthors = form.querySelectorAll(
            'input[name="authorId"]:checked'
          );
          if (checkedAuthors.length === 0) {
            errors.push("Please select at least one author.");
          }

          const checkedGenres = form.querySelectorAll(
            'input[name="genreId"]:checked'
          );
          if (checkedGenres.length === 0) {
            errors.push("Please select at least one genre.");
          }

          const totalInput = form.querySelector(
            'input[name="totalCopies"]'
          ) as HTMLInputElement | null;
          const availableInput = form.querySelector(
            'input[name="availableCopies"]'
          ) as HTMLInputElement | null;
          if (totalInput && availableInput) {
            const total = Number(totalInput.value ?? 0);
            const available = Number(availableInput.value ?? 0);
            if (available > total) {
              errors.push("Available copies cannot exceed total copies.");
            }
          }

          if (errors.length > 0) {
            e.preventDefault();
            setFormErrors(errors);
            return;
          }
        }}
      >
        {serverError && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-700 mb-3">
            <p>{serverError}</p>
          </div>
        )}

        {formErrors.length > 0 && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
            <ul className="list-disc ml-5">
              {formErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              className="block text-sm font-medium text-gray-800 mb-1"
              htmlFor="title"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              placeholder="Book Title"
              defaultValue={book?.title}
              className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-800 mb-1"
              htmlFor="pageCount"
            >
              Page Count
            </label>
            <input
              id="pageCount"
              name="pageCount"
              type="number"
              required
              min={1}
              placeholder="Number of Pages"
              defaultValue={book?.pageCount}
              className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label
            className="block text-sm font-medium text-gray-800 mb-1"
            htmlFor="description"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            required
            placeholder="Book Description"
            defaultValue={book?.description}
            className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              className="block text-sm font-medium text-gray-800 mb-1"
              htmlFor="firstPublishedYear"
            >
              First Published Year
            </label>
            <input
              id="firstPublishedYear"
              name="firstPublishedYear"
              type="number"
              required
              min={0}
              placeholder="Year"
              defaultValue={book?.firstPublishedYear}
              className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-800 mb-1"
              htmlFor="ISBN"
            >
              ISBN
            </label>
            <input
              id="ISBN"
              name="ISBN"
              type="text"
              required
              placeholder="ISBN"
              defaultValue={book?.isbn ?? ""}
              className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-800 mb-1"
              htmlFor="coverImageUrl"
            >
              Cover Image URL
            </label>
            <input
              id="coverImageUrl"
              name="coverImageUrl"
              type="text"
              required
              placeholder="Cover Image URL"
              defaultValue={book?.coverImageUrl ?? ""}
              className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              className="block text-sm font-medium text-gray-800 mb-1"
              htmlFor="totalCopies"
            >
              Total Copies
            </label>
            <input
              id="totalCopies"
              name="totalCopies"
              type="number"
              required
              min={1}
              placeholder="Total Copies"
              defaultValue={book?.totalCopies ?? 1}
              className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-gray-800 mb-1"
              htmlFor="availableCopies"
            >
              Available Copies
            </label>
            <input
              id="availableCopies"
              name="availableCopies"
              type="number"
              required
              min={0}
              placeholder="Available Copies"
              defaultValue={book?.availableCopies ?? 1}
              className="block w-full rounded-md border-gray-300 shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label
            className="block text-sm font-medium text-gray-800 mb-1"
            htmlFor="publisher"
          >
            Publisher
          </label>
          <select
            id="publisher"
            name="publisherId"
            required
            defaultValue={book?.publisherId}
            className="block w-full rounded-md border-gray-300 bg-white shadow-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select a publisher</option>
            {publishers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">
            Author(s)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {authors.map((a) => {
              const isChecked = !!book?.authors?.some(
                (ba) => ba?.author?.id === a.id
              );
              return (
                <label
                  key={a.id}
                  className="inline-flex items-center space-x-2"
                >
                  <input
                    type="checkbox"
                    name="authorId"
                    value={a.id}
                    defaultChecked={isChecked}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{a.name}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">
            Genre(s)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {genres.map((g) => {
              const isChecked = !!book?.genres?.some(
                (bg) => bg?.genre?.id === g.id
              );
              return (
                <label
                  key={g.id}
                  className="inline-flex items-center space-x-2"
                >
                  <input
                    type="checkbox"
                    name="genreId"
                    value={g.id}
                    defaultChecked={isChecked}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{g.name}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            {isEditMode ? "Update Book" : "Add Book"}
          </button>

          <Link
            href="/books"
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
