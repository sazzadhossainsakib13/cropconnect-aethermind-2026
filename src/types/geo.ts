export interface BdDivision {
  id: string;
  name: string;
  bnName: string;
  bbsCode: string;
}

export interface BdDistrict {
  id: string;
  divisionId: string;
  name: string;
  bnName: string;
  bbsCode: string;
}

export interface BdSubdistrict {
  id: string;
  districtId: string;
  name: string;
  bnName: string;
  kind: "upazila" | "city_corporation";
  bbsCode: string;
}

export interface BdUnion {
  id: string;
  subdistrictId: string;
  name: string;
  bnName: string;
  bbsCode: string;
}

export interface BdLocationSelection {
  divisionId: string;
  districtId: string;
  subdistrictId: string;
  unionId: string;
  manualArea: string;
}
