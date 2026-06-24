import type { Tables } from "@/types/database";

export type Profile = Tables<"profiles">;
export type Author = Tables<"authors">;
export type Category = Tables<"categories">;
export type Book = Tables<"books">;
export type Reservation = Tables<"reservations">;
export type ReservationStatus = Tables<"reservation_status">;
export type Favorite = Tables<"favorites">;
export type ActivityLog = Tables<"activity_logs">;

export type PaginationParams = {
  page?: number;
  pageSize?: number;
};

export type SortDirection = "asc" | "desc";
