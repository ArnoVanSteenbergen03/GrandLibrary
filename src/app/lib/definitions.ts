export interface User {
  id: string;
  email: string;
  hashedPassword: string;
  name: string;
  role: "STUDENT" | "STAFF";
  createdAt: Date;
  updatedAt: Date;
}

export interface Book {
  id: string;
  title: string;
  description: string;
  pageCount: number;
  firstPublishedYear: number;
  isbn: string | null;
  availableCopies: number;
  totalCopies: number;
  coverImageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  publisherId: string;
  publisher?: Publisher;
  authors?: BookAuthor[];
  genres?: BookGenre[];
}

export interface Author {
  id: string;
  name: string;
  biography: string | null;
  birthYear: number | null;
  createdAt: Date;
  updatedAt: Date;
  books?: BookAuthor[];
}

export interface Publisher {
  id: string;
  name: string;
  address: string | null;
  website: string | null;
  createdAt: Date;
  updatedAt: Date;
  books?: Book[];
}

export interface Genre {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  books?: BookGenre[];
}

export interface BookAuthor {
  id: string;
  bookId: string;
  authorId: string;
  book?: Book;
  author?: Author;
}

export interface BookGenre {
  id: string;
  bookId: string;
  genreId: string;
  book?: Book;
  genre?: Genre;
}

export interface WishlistItem {
  id: string;
  userId: string;
  bookId: string;
  addedAt: Date;
  user?: User;
  book?: Book;
}

export interface Rating {
  id: string;
  rating: number;
  review: string | null;
  userId: string;
  bookId: string;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  book?: Book;
}

export interface Loan {
  id: string;
  userId: string;
  bookId: string;
  loanDate: Date;
  dueDate: Date;
  returnDate: Date | null;
  isExtended: boolean;
  extendedDate: Date | null;
  status: "ACTIVE" | "RETURNED" | "OVERDUE";
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  book?: Book;
}

export type UserRole = "STUDENT" | "STAFF";
export type LoanStatus = "ACTIVE" | "RETURNED" | "OVERDUE";

export interface SearchBarProps {
  placeholder: string;
  genres?: Genre[];
}

export interface WishlistButtonProps {
  bookId: string;
  isInWishlist?: boolean;
  onWishlistChange?: () => void;
}

export interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
}

export interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export interface BookFormProps {
  publishers?: Publisher[];
  authors?: Author[];
  genres?: Genre[];
  serverError?: string;
  action?: (formData: FormData) => Promise<void>;
  book?: Book & {
    authors: { author: Author }[];
    genres: { genre: Genre }[];
  };
}

export interface ReviewFormProps {
  bookId: string;
}
