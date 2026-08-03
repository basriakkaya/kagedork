export type SearchEngineId = 'google' | 'bing' | 'duckduckgo';
export type DorkRiskLevel = 'informational' | 'caution' | 'sensitive';
export interface DorkDefinition {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  usage: string;
  template: string;
  tags: string[];
  engines: SearchEngineId[];
  riskLevel: DorkRiskLevel;
  requiresDomain: boolean;
  supportsExactHost: boolean;
  supportsRootDomain: boolean;
  featured?: boolean;
  operator: string;
}
