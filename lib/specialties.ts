import type { Locale } from "./copy";

export type SourceLink = { label: string; href: string };
export type Specialty = {
  id: string;
  labels: Record<Locale, string>;
  residencyYears: number;
  attendingPaths: Record<Locale, string>;
  attendingAnnualPay: number;
  trainingSource: SourceLink;
  salarySource: SourceLink & { reportYear: number; dataYear: number; specialty: string };
};

// Report year 2026, compensation survey year 2025. Broad specialty averages,
// not separate new-attending or no-fellowship cohorts. See the localized scope note.
export const SPECIALTIES: readonly Specialty[] = [
  {
    "id": "internal-medicine",
    "labels": {
      "en": "Internal Medicine",
      "zh": "内科"
    },
    "residencyYears": 3,
    "attendingPaths": {
      "en": "Independent practice begins as a general internist in outpatient primary care, hospitalist, or hybrid IM roles.",
      "zh": "以普通内科医生身份在门诊基础医疗、hospitalist 或混合 IM 岗位独立执业"
    },
    "trainingSource": {
      "label": "ABIM Internal Medicine requirements",
      "href": "https://www.abim.org/certification/policies/internal-medicine-subspecialty-policies/internal-medicine/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Internal Medicine"
    },
    "attendingAnnualPay": 339274
  },
  {
    "id": "family-medicine",
    "labels": {
      "en": "Family Medicine",
      "zh": "家庭医学"
    },
    "residencyYears": 3,
    "attendingPaths": {
      "en": "Independent practice begins as a family physician in outpatient primary care, urgent care, or hospital-employed primary care roles.",
      "zh": "以家庭医生身份在门诊基础医疗、urgent care 或医院雇佣的基础医疗岗位独立执业"
    },
    "trainingSource": {
      "label": "ABFM Family Medicine residency requirements",
      "href": "https://www.theabfm.org/become-certified/initial-training-requirements/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Family Medicine"
    },
    "attendingAnnualPay": 325040
  },
  {
    "id": "psychiatry",
    "labels": {
      "en": "Psychiatry",
      "zh": "精神科"
    },
    "residencyYears": 4,
    "attendingPaths": {
      "en": "Independent practice begins as a psychiatrist in outpatient, inpatient, telepsychiatry, or mixed clinical roles.",
      "zh": "以精神科医生身份在门诊、住院、远程精神科或混合临床岗位独立执业"
    },
    "trainingSource": {
      "label": "ABPN Psychiatry certification requirements",
      "href": "https://abpn.org/become-certified/taking-a-specialty-exam/psychiatry/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Psychiatry"
    },
    "attendingAnnualPay": 350786
  },
  {
    "id": "general-surgery",
    "labels": {
      "en": "General Surgery",
      "zh": "普通外科"
    },
    "residencyYears": 5,
    "attendingPaths": {
      "en": "Independent practice begins as a general surgeon managing broad preoperative, operative, and postoperative care.",
      "zh": "以普通外科医生身份独立管理术前、手术和术后照护"
    },
    "trainingSource": {
      "label": "ABS General Surgery training requirements",
      "href": "https://www.absurgery.org/get-certified/general-surgery/training-requirements/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "General Surgery"
    },
    "attendingAnnualPay": 501003
  },
  {
    "id": "anesthesiology",
    "labels": {
      "en": "Anesthesiology",
      "zh": "麻醉科"
    },
    "residencyYears": 4,
    "attendingPaths": {
      "en": "Independent practice begins as an anesthesiologist in operating room, perioperative, call-based, or hospital-employed anesthesia roles.",
      "zh": "以麻醉科医生身份在手术室、围手术期、值班制或医院雇佣麻醉岗位独立执业"
    },
    "trainingSource": {
      "label": "ABA training program requirements",
      "href": "https://www.theaba.org/training-programs/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Anesthesiology"
    },
    "attendingAnnualPay": 557131
  },
  {
    "id": "radiology",
    "labels": {
      "en": "Radiology",
      "zh": "放射科"
    },
    "residencyYears": 5,
    "attendingPaths": {
      "en": "Independent practice begins as a general diagnostic radiologist after one clinical year and four Diagnostic Radiology years, without fellowship or an interventional radiology pathway.",
      "zh": "完成 1 年临床基础训练和 4 年诊断放射科训练后，以普通诊断放射科医生身份独立执业，不计 fellowship 或介入放射科路径"
    },
    "trainingSource": {
      "label": "ABR Diagnostic Radiology certification requirements",
      "href": "https://www.theabr.org/get-certified/diagnostic-radiology/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Radiology"
    },
    "attendingAnnualPay": 609684
  },
  {
    "id": "orthopaedic-surgery",
    "labels": {
      "en": "Orthopaedic Surgery",
      "zh": "骨科"
    },
    "residencyYears": 5,
    "attendingPaths": {
      "en": "Independent practice begins as a general orthopaedic surgeon after five years of residency, without additional subspecialty fellowship.",
      "zh": "完成 5 年住院医培训后以普通骨科医生身份独立执业，不额外计入亚专科 fellowship"
    },
    "trainingSource": {
      "label": "ABOS residency requirements",
      "href": "https://www.abos.org/certification/part-i/rules-and-procedures/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Orthopaedic Surgery"
    },
    "attendingAnnualPay": 696852
  },
  {
    "id": "plastic-surgery",
    "labels": {
      "en": "Plastic Surgery",
      "zh": "整形外科"
    },
    "residencyYears": 6,
    "attendingPaths": {
      "en": "Independent practice begins as a plastic surgeon after the six-year integrated residency pathway, without additional fellowship.",
      "zh": "完成 6 年整合制整形外科住院医培训后独立执业，不额外计入 fellowship"
    },
    "trainingSource": {
      "label": "ABPS training requirements",
      "href": "https://www.abplasticsurgery.org/residents/training-requirements/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Plastic Surgery"
    },
    "attendingAnnualPay": 625757
  },
  {
    "id": "urology",
    "labels": {
      "en": "Urology",
      "zh": "泌尿科"
    },
    "residencyYears": 5,
    "attendingPaths": {
      "en": "Independent practice begins as a general urologist after the five-year minimum residency pathway; longer programs and fellowship are not modeled.",
      "zh": "完成最低 5 年住院医培训后以普通泌尿科医生身份独立执业；不计更长项目或 fellowship"
    },
    "trainingSource": {
      "label": "ABU residency requirements",
      "href": "https://abu.org/residency-requirements/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Urology"
    },
    "attendingAnnualPay": 566740
  },
  {
    "id": "dermatology",
    "labels": {
      "en": "Dermatology",
      "zh": "皮肤科"
    },
    "residencyYears": 4,
    "attendingPaths": {
      "en": "Independent practice begins as a dermatologist in medical, procedural, cosmetic, group, or solo-practice dermatology roles.",
      "zh": "以皮肤科医生身份在医学皮肤科、操作/美容皮肤科、集团诊所或个人诊所等岗位独立执业"
    },
    "trainingSource": {
      "label": "American Board of Dermatology training pathway",
      "href": "https://www.abderm.org/residents-and-fellows/residency-training/dermatology-training-pathway"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Dermatology"
    },
    "attendingAnnualPay": 497509
  },
  {
    "id": "pathology",
    "labels": {
      "en": "Pathology",
      "zh": "病理科"
    },
    "residencyYears": 4,
    "attendingPaths": {
      "en": "Independent practice begins as a pathologist after four years of combined anatomic and clinical pathology (AP/CP) residency, without fellowship.",
      "zh": "完成 4 年解剖与临床病理联合（AP/CP）住院医培训后独立执业，不计 fellowship"
    },
    "trainingSource": {
      "label": "American Board of Pathology AP/CP certification requirements",
      "href": "https://abpath.org/abp_boi/"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Pathology"
    },
    "attendingAnnualPay": 410039
  },
  {
    "id": "obstetrics-gynecology",
    "labels": {
      "en": "Obstetrics & Gynecology",
      "zh": "妇产科"
    },
    "residencyYears": 4,
    "attendingPaths": {
      "en": "Independent practice begins as a generalist OB-GYN providing prenatal care, labor and delivery, gynecologic surgery, and routine women's health.",
      "zh": "以普通妇产科医生身份独立执业，提供产前检查、分娩接生、妇科手术和常规女性健康照护"
    },
    "trainingSource": {
      "label": "ABOG residency eligibility requirements",
      "href": "https://www.abog.org/get-certified/specialty-certification/step-1-qualifying-exam/eligibility-requirements"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Obstetrics & Gynecology"
    },
    "attendingAnnualPay": 420859
  },
  {
    "id": "pediatrics",
    "labels": {
      "en": "Pediatrics",
      "zh": "儿科"
    },
    "residencyYears": 3,
    "attendingPaths": {
      "en": "Independent practice begins as a general pediatrician in outpatient primary care for children, in clinic, group-practice, or hospital-employed roles.",
      "zh": "以普通儿科医生身份在儿童门诊基础医疗、诊所、集团诊所或医院雇佣岗位独立执业"
    },
    "trainingSource": {
      "label": "ACGME Pediatrics requirements (2026), section 4.1",
      "href": "https://www.acgme.org/globalassets/pfassets/programrequirements/2026-prs/320_pediatrics_2026.pdf"
    },
    "salarySource": {
      "label": "Doximity 2026 Physician Compensation Report",
      "href": "https://www.doximity.com/reports/physician-compensation-report/2026",
      "reportYear": 2026,
      "dataYear": 2025,
      "specialty": "Pediatrics"
    },
    "attendingAnnualPay": 273665
  }
];
