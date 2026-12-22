import { ReportPageTypeEnum } from "./ReportPageTypeEnum.js";

export interface ReportPage {
  id: number;
  name?: string;
  type: ReportPageTypeEnum;
}
