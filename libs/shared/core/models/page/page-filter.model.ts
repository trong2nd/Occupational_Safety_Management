

export class PageFilter {

  page?: number = 1;


  limit?: number = 10;


  sortBy?: string = 'createdAt';

  sortOrder?: 'ASC' | 'DESC';

  constructor(page?: number, limit?: number, sortOrder?: 'ASC' | 'DESC') {
    this.page = page;
    this.limit = limit;
    this.sortOrder = sortOrder;
  }
}
