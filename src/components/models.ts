import {date} from "quasar";

export interface Users {
  id: number;
  fullName: string;
  name?: string; // only if needed
  email: string;
  password: string;
  phone: string;
  role: string;
  confirmPassword: string;
}

export interface Approver {
  role: string
  status: string
  comment: string
  signedBy: string
  signedAt: string
}
export interface ChangeDetails {
  changeRequestNumberId: number;
  sourceOfChange:string;
  typeOfChange:string[];
  requestBy:string;
  clientName:string;
  costImplication:string;
  changeDescription:string;

}
export const displayChangeTypes:string[]=[
  'BugCorrection',
  'Enhancement',
  'SystemImprovement',
  'Upgrade'

]
export interface riskAssessment {
  riskAssessmentId: number;
  riskType: string;
  riskLikelihood: string;
  riskImpact: string;

}
export const displayChangeImpactArea:string[]=[
  'Application',
  'Hardware',
  'Network',
  'OperatingSystem',
  'Security',
  'Database',
  'Procedures',
  'ScheduledOutage'

]
export const displayRiskImpact:string[]=[
  'Minor',
  'Major',
  'Moderate',
  'Critical'

]
export const displayChangePriority:string[]=[
  'Urgent',
  'High',
  'Medium',
  'Low'

]

export const displayRiskLikelihood:string[]=[
  'Unlikely',
  'Certain',
  'Possible',
  'Likely'

]
export const displayChangeImpact:string[]=[
  'Minor',
  'Medium',
  'Major'

]

export interface changeImpactEvaluation {
  changeImpactEvaluationId:number
  changeType: string[];
  changePriority: string;
  changeImpact: string;
  impacted: string;
  summaryChangeTest: string;
  conductedBy: string;
}

export interface ApiResponse {
  code:number;
  message: string;
  data:any;
}

export interface ChangeImplementation{
  changeRequestId?:number
  changeImplementationId:number
  changeImplemented:string;
  dateTimeImplementation:number;
  comments:string;
  implementedBy:string;
}
