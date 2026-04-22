export class ApiResponse<T = any> {
  constructor(
    public success: boolean,
    public message: string,
    public data?: T,
    public meta?: {
      total?: number;
      page?: number;
      limit?: number;
      totalPages?: number;
    }
  ) {}

  static success<T>(data: T, message = 'Success', meta?: any) {
    return new ApiResponse(true, message, data, meta);
  }

  static error(message: string, data?: any) {
    return new ApiResponse(false, message, data);
  }
}
