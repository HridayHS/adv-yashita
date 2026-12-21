// Site data — single source of truth.
// Content is limited to the particulars permitted for an advocate's website
// under the Bar Council of India Rules, Part VI, Chapter II, Rule 36 Schedule:
// name; address, telephone, e-mail; enrolment details; qualifications;
// areas of practice. No testimonials, results, fees, or solicitation.
export interface SiteData {
  name: string;
  designation: string;
  enrolmentNumber: string;
  enrolmentBody: string;
  city: string;
  chamber: string[];
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  instagram: string;
  areas: { title: string; description: string }[];
}

export const site: SiteData = {
  name: "Yashita Rajput",
  designation: "Advocate",
  enrolmentNumber: "D/6409/2026",
  enrolmentBody: "Bar Council of Delhi",
  city: "New Delhi",
  chamber: [
    "603, 6th Floor, Gopal Heights",
    "Netaji Subhash Place, Pitampura",
    "New Delhi — 110034",
  ],
  phone: "+919811131750",
  phoneDisplay: "+91 98111 31750",
  whatsapp: "919811131750",
  email: "yashitarajput47@gmail.com",
  instagram: "adv_yashita.rajput",
  areas: [
    {
      title: "Civil matters",
      description:
        "Disputes, suits, and civil matters before trial and appellate courts.",
    },
    {
      title: "Commercial matters",
      description:
        "Contract disputes, recovery, and commercial agreements.",
    },
    {
      title: "Documentation",
      description:
        "Drafting of agreements, affidavits, notices, and legal deeds.",
    },
  ],
};
