export interface PageResponse<T> {
    items: T[];
    page: number;
    limit: number;
    totalPages: number;
    totalItems: number;
}
    