export class ProvinceModel {
  id: number;
  name: string;

  constructor(id: string, name: string) {
    this.id = parseInt(id);
    this.name = name;
  }
}
