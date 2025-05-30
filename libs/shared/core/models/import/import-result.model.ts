import { ImportError } from './import-error.model';

export interface ImportResult {
  success: number;
  failed: number;
  errors: ImportError[];
}
