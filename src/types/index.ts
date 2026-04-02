export interface ApiError {
  message: string;
  status: number;
}

export interface PaginationParams {
  page: number;
  per_page: number;
  sort?: string;
  direction?: 'asc' | 'desc';
}