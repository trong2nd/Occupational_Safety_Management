export class DepartmentModel {
    id: string;
    name: string;
    province: string;
    district: string;
    ward: string;

    constructor(id: string, name: string, province: string, district: string, ward: string) {
        this.id = id;
        this.name = name;
        this.province = province;
        this.district = district;
        this.ward = ward;
    }
}
