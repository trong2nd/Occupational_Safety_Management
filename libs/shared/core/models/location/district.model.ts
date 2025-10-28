export class DistrictModel {
  id: number;
  name: string;
  provinceId: number;

  constructor(id: string, name: string, provinceId: number) {
    this.id = parseInt(id);
    this.name = name;
    this.provinceId = provinceId;
  }
}
