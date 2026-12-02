import divisionsRaw from "@/data/bangladesh/divisions.json";
import districtsRaw from "@/data/bangladesh/districts.json";
import subdistrictsRaw from "@/data/bangladesh/subdistricts.json";
import metadataRaw from "@/data/bangladesh/metadata.json";
import type { Language } from "@/types/demo";
import type {
  BdDistrict,
  BdDivision,
  BdLocationSelection,
  BdSubdistrict,
  BdUnion,
} from "@/types/geo";

export const BD_DIVISIONS: BdDivision[] = divisionsRaw as BdDivision[];
export const BD_DISTRICTS: BdDistrict[] = districtsRaw as BdDistrict[];
export const BD_SUBDISTRICTS: BdSubdistrict[] =
  subdistrictsRaw as BdSubdistrict[];
export const BD_GEO_METADATA = metadataRaw;

const divisionById = new Map<string, BdDivision>(
  BD_DIVISIONS.map((d) => [d.id, d])
);
const districtById = new Map<string, BdDistrict>(
  BD_DISTRICTS.map((d) => [d.id, d])
);
const subdistrictById = new Map<string, BdSubdistrict>(
  BD_SUBDISTRICTS.map((s) => [s.id, s])
);

const districtsByDivision = new Map<string, BdDistrict[]>();
for (const dist of BD_DISTRICTS) {
  const arr = districtsByDivision.get(dist.divisionId);
  if (arr) {
    arr.push(dist);
  } else {
    districtsByDivision.set(dist.divisionId, [dist]);
  }
}

const subdistrictsByDistrict = new Map<string, BdSubdistrict[]>();
for (const sub of BD_SUBDISTRICTS) {
  const arr = subdistrictsByDistrict.get(sub.districtId);
  if (arr) {
    arr.push(sub);
  } else {
    subdistrictsByDistrict.set(sub.districtId, [sub]);
  }
}

let cachedUnionsBySubdistrict: Map<string, BdUnion[]> | null = null;

export async function loadUnionsBySubdistrict(
  subdistrictId: string
): Promise<BdUnion[]> {
  if (!subdistrictId) return [];
  if (!cachedUnionsBySubdistrict) {
    const mod = await import("@/data/bangladesh/unions.json");
    const list = (mod.default ?? mod) as BdUnion[];
    const map = new Map<string, BdUnion[]>();
    for (const u of list) {
      const arr = map.get(u.subdistrictId);
      if (arr) {
        arr.push(u);
      } else {
        map.set(u.subdistrictId, [u]);
      }
    }
    cachedUnionsBySubdistrict = map;
  }
  return cachedUnionsBySubdistrict.get(subdistrictId) ?? [];
}

export function getDivisionById(id: string): BdDivision | undefined {
  return divisionById.get(id);
}

export function getDistrictById(id: string): BdDistrict | undefined {
  return districtById.get(id);
}

export function getSubdistrictById(id: string): BdSubdistrict | undefined {
  return subdistrictById.get(id);
}

export function getDistrictsForDivision(divisionId: string): BdDistrict[] {
  return districtsByDivision.get(divisionId) ?? [];
}

export function getSubdistrictsForDistrict(districtId: string): BdSubdistrict[] {
  return subdistrictsByDistrict.get(districtId) ?? [];
}

export function formatAdminName(
  item: { name: string; bnName: string } | undefined,
  lang: Language
): string {
  if (!item) return "";
  return lang === "bn" ? item.bnName : item.name;
}

export function getDefaultGazipurSelection(): BdLocationSelection {
  const dhakaDiv =
    BD_DIVISIONS.find((d) => d.name.toLowerCase() === "dhaka") ??
    BD_DIVISIONS[0];
  const gazipurDist =
    BD_DISTRICTS.find(
      (d) =>
        d.divisionId === dhakaDiv.id && d.name.toLowerCase() === "gazipur"
    ) ?? getDistrictsForDivision(dhakaDiv.id)[0];
  const sreepurSub =
    BD_SUBDISTRICTS.find(
      (s) =>
        s.districtId === gazipurDist.id && s.name.toLowerCase() === "sreepur"
    ) ?? getSubdistrictsForDistrict(gazipurDist.id)[0];

  return {
    divisionId: dhakaDiv.id,
    districtId: gazipurDist.id,
    subdistrictId: sreepurSub?.id ?? "",
    unionId: "",
    manualArea: "Mawna Bazar Collection Point",
  };
}

export function describeSelection(
  sel: BdLocationSelection,
  lang: Language,
  unionName?: string
): string {
  const div = getDivisionById(sel.divisionId);
  const dist = getDistrictById(sel.districtId);
  const sub = getSubdistrictById(sel.subdistrictId);
  const parts = [
    sel.manualArea.trim(),
    unionName || "",
    formatAdminName(sub, lang),
    formatAdminName(dist, lang),
    formatAdminName(div, lang),
  ].filter(Boolean);
  return parts.join(", ");
}
