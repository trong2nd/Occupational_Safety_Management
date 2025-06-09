import { ImportError } from "./import-error.model";

export class ImportResponse {
  data: {
    totalProcessed: number;
    failed: number;
    success: number;
    errors: ImportError[];
  } = {
    totalProcessed: 0,
    failed: 0,
    success: 0,
    errors: [],
  };
  statusCode: number;

  constructor(
    totalProcessed: number,
    failed: number,
    success: number,
    errors: ImportError[],
    statusCode: number
  ) {
    this.data.totalProcessed = totalProcessed;
    this.data.failed = failed;
    this.data.success = success;
    this.data.errors = errors;
    this.statusCode = statusCode;
  }
}
