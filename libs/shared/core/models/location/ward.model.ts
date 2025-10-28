export class WardModel {
  id: number;
  name: string;
  districtId: number;

  constructor(id: string, name: string, districtId: number) {
    this.id = parseInt(id);
    this.name = name;
    this.districtId = districtId;
  }
}
