export interface IPaginatedResponse<T> {
    data: T[];
    totalCount: number;
    page: number;
    pageSize: number;
}

export interface SuccessResponse<T> {
    success: true;
    data: T;
}

export interface ErrorResponse {
    success: false;
    error: string;
}
