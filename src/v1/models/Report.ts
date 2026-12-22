export interface Report {
  id: number;
  name?: string;
  reportTypeId: number;
  reportTypeName?: string;
  reportTemplateName?: string;
  themeName?: string;
  isDefault: boolean;
}
