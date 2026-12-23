import {
  BeverageCompanyProfile,
  BeverageIndustryId,
  WorldRegion,
} from '../types/marketplace';
import { WORLD_REGIONS } from '../data/beverageDirectory';

export interface BeverageDirectoryFilters {
  query?: string;
  industry?: BeverageIndustryId | 'ALL';
  category?: string;
  region?: WorldRegion | 'ALL';
  country?: string;
  companyName?: string;
}

export function filterBeverageCompanies(
  companies: BeverageCompanyProfile[],
  filters: BeverageDirectoryFilters
): BeverageCompanyProfile[] {
  const q = (filters.query ?? '').trim().toLowerCase();

  return companies
    .filter((company) => {
      if (filters.industry && filters.industry !== 'ALL' && company.industry !== filters.industry) {
        return false;
      }
      if (filters.category && filters.category !== 'ALL') {
        const requested = filters.category.toLowerCase();
        if (!company.categories.some((c) => c.toLowerCase() === requested)) {
          return false;
        }
      }
      if (filters.region && filters.region !== 'ALL' && company.region !== filters.region) {
        return false;
      }
      if (
        filters.country &&
        filters.country !== 'ALL' &&
        company.country.toLowerCase() !== filters.country.toLowerCase()
      ) {
        return false;
      }
      if (
        filters.companyName &&
        filters.companyName !== 'ALL' &&
        company.name.toLowerCase() !== filters.companyName.toLowerCase()
      ) {
        return false;
      }

      if (q) {
        const haystack = [
          company.name,
          company.country,
          company.region,
          company.headquarters,
          company.description,
          ...company.categories,
          ...company.famousBrands,
          ...company.manufacturingActivities,
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export interface RegionGroup {
  region: WorldRegion;
  companies: BeverageCompanyProfile[];
  countries: string[];
}

export function groupCompaniesByRegion(companies: BeverageCompanyProfile[]): RegionGroup[] {
  return WORLD_REGIONS.map((region) => {
    const matching = companies
      .filter((c) => c.region === region)
      .sort((a, b) => a.country.localeCompare(b.country) || a.name.localeCompare(b.name));
    const countries = Array.from(new Set(matching.map((c) => c.country))).sort();
    return {
      region,
      companies: matching,
      countries,
    };
  });
}

export function isAlcoholicCompany(
  _company?: Partial<BeverageCompanyProfile>
): boolean {
  return false;
}

export function canCompanyBePurchasedOrOrdered(
  company: Pick<BeverageCompanyProfile, 'informationalOnly'>
): boolean {
  return !company.informationalOnly;
}
