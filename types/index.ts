export interface ClimateData {
  small_area: string;
  "co-benefit_type": string;
  damage_pathway: string;
  damage_type: string;
  [year: string]: string | number; // Allow indexing by year
}

export interface BenefitSummary {
  totalBenefit: number;
  topDriver: string;
  topDriverValue: number;
}
