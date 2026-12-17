/**
 * Portfolio Data Configuration for Adedeji Michael Mayowa
 * -------------------------------------------------------------------------
 * Contains ONLY authentic, verified work provided by Adedeji Michael Mayowa:
 *   - Botium Toys: Internal IT Security Audit (Controls & Compliance Checklist)
 *
 * Additional jobs, projects, credentials, and contact links are left empty
 * so you can upload/add them personally using the "Customize Portfolio" studio
 * or by editing this file directly.
 */

window.PORTFOLIO_DATA = {
  profile: {
    fullName: "Adedeji Michael Mayowa",
    initials: "AM",
    title: "Cybersecurity Analyst",
    subtitle: "Internal IT Security Audits · Incident Analysis · NIST CSF",
    location: "",
    availability: "Open to Entry-Level Cybersecurity Analyst Roles",
    heroSummary:
      "New cybersecurity analyst focused on internal IT security auditing, vulnerability assessment, incident analysis, and compliance alignment against NIST CSF, NIST SP 800-30, PCI DSS, GDPR, and SOC standards.",
    email: "adedejimayowa123@gmail.com",
    linkedin: "",
    github: "",
    tryhackme: ""
  },

  statement: {
    headline:
      "Protecting the information of businesses and everyday people who may not know how to protect their own.",
    paragraphs: [
      "My name is Michael, my most important mission in cybersecurity is protecting the information of businesses and of everyday people who may not know how to protect their own. Currently completing the Google Cybersecurity Professional Certificate, I’m building hands-on skills in Linux, SQL, Python, network security, and SIEM tools while actively applying everything I learn to grow stronger every day. I bring sharp attention to detail, a willingness to listen and adapt, and a strict commitment to following laws, guidelines, and proven playbooks to deliver the best possible security outcomes."
    ],
    pillars: [
      {
        title: "People-First Security Mission",
        description:
          "Protecting sensitive information for both organizations and everyday individuals who may not know how to defend their own data."
      },
      {
        title: "Active Hands-On Growth",
        description:
          "Completing the Google Cybersecurity Professional Certificate while building practical skills in Linux, SQL, Python, network security, and SIEM tools."
      },
      {
        title: "Precision, Adaptability & Compliance",
        description:
          "Bringing sharp attention to detail, a willingness to listen and adapt, and strict adherence to laws, guidelines, and proven security playbooks."
      }
    ]
  },

  riskAssessment: {
    eyebrow: "INTERNAL IT SECURITY AUDIT · NIST CSF ALIGNED",
    engagementTitle: "Botium Toys: Controls & Compliance Checklist",
    engagementSubtitle:
      "Assessment of existing administrative, technical, and physical controls against PCI DSS, GDPR, and SOC standards.",
    riskScore: 8,
    riskScoreMax: 10,
    riskRating: "High",
    engagementMeta: {
      organization: "Botium Toys (Internal IT Security Audit)",
      frameworks: "NIST CSF · PCI DSS · GDPR · SOC Type 1 & Type 2",
      scope: "Administrative/Managerial, Technical, and Physical/Operational Controls",
      assessor: "Adedeji Michael Mayowa"
    },
    controls: [
      {
        control: "Least privilege",
        category: "Administrative / Managerial",
        inPlace: false,
        notes: "Explicitly not implemented; all employees can access internally stored data."
      },
      {
        control: "Disaster recovery plans",
        category: "Administrative / Managerial",
        inPlace: false,
        notes: "No disaster recovery plans are currently in place."
      },
      {
        control: "Password policies",
        category: "Administrative / Managerial",
        inPlace: true,
        notes: "A policy exists, though it is nominal and does not meet modern complexity standards."
      },
      {
        control: "Separation of duties",
        category: "Administrative / Managerial",
        inPlace: false,
        notes: "Explicitly not implemented."
      },
      {
        control: "Firewall",
        category: "Technical",
        inPlace: true,
        notes: "Firewall is active and blocks traffic using appropriately defined security rules."
      },
      {
        control: "Intrusion detection system (IDS)",
        category: "Technical",
        inPlace: false,
        notes: "No IDS has been installed."
      },
      {
        control: "Backups",
        category: "Technical",
        inPlace: false,
        notes: "No backups of critical data exist."
      },
      {
        control: "Antivirus software",
        category: "Technical",
        inPlace: true,
        notes: "Installed and monitored regularly by the IT department."
      },
      {
        control: "Manual monitoring, maintenance, and intervention for legacy systems",
        category: "Technical",
        inPlace: true,
        notes: "Legacy systems are monitored and maintained, though without a regular schedule or clear intervention methods."
      },
      {
        control: "Encryption",
        category: "Technical",
        inPlace: false,
        notes: "Not used to protect credit card data accepted, processed, transmitted, or stored locally."
      },
      {
        control: "Password management system",
        category: "Technical",
        inPlace: false,
        notes: "No centralized password management system is in place."
      },
      {
        control: "Locks (offices, storefront, warehouse)",
        category: "Physical / Operational",
        inPlace: true,
        notes: "Sufficient locks are in place across the physical location."
      },
      {
        control: "Closed-circuit television (CCTV) surveillance",
        category: "Physical / Operational",
        inPlace: true,
        notes: "Up-to-date CCTV surveillance is installed."
      },
      {
        control: "Fire detection/prevention (fire alarm, sprinkler system, etc.)",
        category: "Physical / Operational",
        inPlace: true,
        notes: "Functioning fire detection and prevention systems are in place."
      }
    ],
    compliance: [
      {
        standard: "PCI DSS",
        standardFull: "Payment Card Industry Data Security Standard (PCI DSS)",
        bestPractice: "Only authorized users have access to customers’ credit card information.",
        compliant: false,
        notes: "All employees have access to internally stored data, including potential cardholder data."
      },
      {
        standard: "PCI DSS",
        standardFull: "Payment Card Industry Data Security Standard (PCI DSS)",
        bestPractice: "Credit card information is stored, accepted, processed, and transmitted internally, in a secure environment.",
        compliant: false,
        notes: "Lacks encryption, least privilege, separation of duties, and an IDS."
      },
      {
        standard: "PCI DSS",
        standardFull: "Payment Card Industry Data Security Standard (PCI DSS)",
        bestPractice: "Implement data encryption procedures to better secure credit card transaction touchpoints and data.",
        compliant: false,
        notes: "Encryption is not currently used for credit card information."
      },
      {
        standard: "PCI DSS",
        standardFull: "Payment Card Industry Data Security Standard (PCI DSS)",
        bestPractice: "Adopt secure password management policies.",
        compliant: false,
        notes: "Existing policy is nominal and not enforced by a centralized system."
      },
      {
        standard: "GDPR",
        standardFull: "General Data Protection Regulation (GDPR)",
        bestPractice: "E.U. customers’ data is kept private/secured.",
        compliant: false,
        notes: "All employees can access PII/SPII and data is unencrypted."
      },
      {
        standard: "GDPR",
        standardFull: "General Data Protection Regulation (GDPR)",
        bestPractice: "There is a plan in place to notify E.U. customers within 72 hours if their data is compromised/there is a breach.",
        compliant: true,
        notes: "A 72-hour breach notification plan for E.U. customers has been established."
      },
      {
        standard: "GDPR",
        standardFull: "General Data Protection Regulation (GDPR)",
        bestPractice: "Ensure data is properly classified and inventoried.",
        compliant: false,
        notes: "Assets are inadequately managed and unclassified (NIST CSF Identify gap)."
      },
      {
        standard: "GDPR",
        standardFull: "General Data Protection Regulation (GDPR)",
        bestPractice: "Enforce privacy policies, procedures, and processes to properly document and maintain data.",
        compliant: true,
        notes: "Privacy policies, procedures, and processes are developed and enforced."
      },
      {
        standard: "SOC 1 & 2",
        standardFull: "System and Organizations Controls (SOC Type 1, SOC Type 2)",
        bestPractice: "User access policies are established.",
        compliant: false,
        notes: "Least privilege and separation of duties have not been implemented."
      },
      {
        standard: "SOC 1 & 2",
        standardFull: "System and Organizations Controls (SOC Type 1, SOC Type 2)",
        bestPractice: "Sensitive data (PII/SPII) is confidential/private.",
        compliant: false,
        notes: "All employees can access internally stored PII/SPII without encryption."
      },
      {
        standard: "SOC 1 & 2",
        standardFull: "System and Organizations Controls (SOC Type 1, SOC Type 2)",
        bestPractice: "Data integrity ensures the data is consistent, complete, accurate, and has been validated.",
        compliant: true,
        notes: "IT has integrated controls to ensure data integrity."
      },
      {
        standard: "SOC 1 & 2",
        standardFull: "System and Organizations Controls (SOC Type 1, SOC Type 2)",
        bestPractice: "Data is available to individuals authorized to access it.",
        compliant: true,
        notes: "IT has ensured data availability."
      }
    ],
    recommendations: [
      {
        priority: "Immediate — High Risk",
        title: "Prioritize Access Controls & Encryption",
        details:
          "Implement least privilege and separation of duties immediately so only authorized personnel can access cardholder data and PII/SPII. In parallel, deploy encryption for credit card data both in transit and at rest. These two steps directly address Botium Toys’ biggest PCI DSS, GDPR, and SOC compliance gaps and reduce the risk of costly regulatory fines."
      },
      {
        priority: "NIST CSF — Identify",
        title: "Complete Asset Inventory & Classification",
        details:
          "Catalog and classify all on-premises hardware, employee devices, software, data storage, and legacy systems, assigning business-impact ratings to each. This closes the current visibility gap and establishes a baseline for risk management."
      },
      {
        priority: "Business Continuity",
        title: "Establish Backups & a Disaster Recovery Plan",
        details:
          "Create automated, regular backups of critical data and draft a tested disaster recovery plan to protect business continuity against ransomware, hardware failure, or human error."
      },
      {
        priority: "Access & Detection",
        title: "Strengthen Password Security & Monitoring",
        details:
          "Update the password policy to enforce modern complexity requirements (minimum length, mixed characters, numbers, symbols) and roll out a centralized password management system to reduce IT ticket overhead and account compromise risks. Deploy an IDS alongside the existing firewall to detect anomalous network traffic early."
      },
      {
        priority: "Operational Hygiene",
        title: "Formalize Legacy System Maintenance",
        details:
          "Create a documented schedule and clear intervention procedures for end-of-life legacy systems until they can be safely decommissioned or replaced."
      }
    ]
  },

  incidentReport: {
    eyebrow: "CYBERSECURITY INCIDENT REPORT & NIST CSF ANALYSIS",
    title: "Network Denial of Service (DoS) Incident",
    subtitle: "ICMP Ping Flood via Unconfigured Perimeter Firewall — Post-Incident Review & Security Plan",
    statusBadge: "2 Hours · Resolved · Availability Impact",
    meta: {
      organizationType: "Multimedia Agency (Web Design, Graphic Design & Social Media Marketing)",
      incidentDuration: "2 Hours (Resolved)",
      incidentType: "Denial of Service (DoS) — ICMP Flood",
      primaryImpact: "Availability (Internal Network Outage)",
      frameworkApplied: "NIST Cybersecurity Framework (CSF)",
      preparedBy: "Adedeji Michael Mayowa (Cybersecurity Analyst)"
    },
    summary:
      "A malicious actor exploited an unconfigured firewall to launch a Denial of Service (DoS) attack using a flood of incoming ICMP (ping) packets. The attack overwhelmed the multimedia company’s internal network for two hours, preventing employees from accessing internal services and halting web design, graphic design, and social media marketing operations. The incident management team contained the outage by blocking incoming ICMP traffic, taking non-critical services offline, and restoring critical services. No data theft was reported; the primary impact was a two-hour loss of network availability and productivity.",
    narrative: [
      {
        phase: "01",
        title: "The Outage Begins",
        body: "It is a busy workday at a growing multimedia company serving small business clients. Web designers are pushing updates to client staging sites, graphic designers are pulling large branding assets from shared internal drives, and the social media marketing team is coordinating scheduled campaigns. Without warning, every internal network service stops responding. Web pages hang, shared folders disconnect, and collaboration tools freeze."
      },
      {
        phase: "02",
        title: "Immediate Response",
        body: "Tickets and calls immediately flood the IT help desk. Realizing the entire internal network is paralyzed rather than a single workstation, the incident management team springs into action. Initial triage shows an overwhelming flood of incoming ICMP (ping) packets saturating the network interface, leaving zero bandwidth for legitimate internal traffic. To contain the crisis, the team immediately blocks incoming ICMP packets, takes all non-critical network services offline to reduce load, and brings critical business services back online—restoring normal operations after a two-hour disruption."
      },
      {
        phase: "03",
        title: "Investigation & Remediation",
        body: "Once the network stabilizes, the cybersecurity team audits the perimeter and uncovers the root cause: an unconfigured firewall had left the door open for a malicious actor to flood the internal network with ICMP pings. To prevent a repeat incident, the network security team implements a new firewall rule to rate-limit incoming ICMP packets, enables source IP address verification to detect spoofed addresses, deploys network monitoring software to spot abnormal traffic patterns, and introduces an IDS/IPS system to filter suspicious ICMP traffic."
      }
    ],
    csfFunctions: [
      {
        fn: "Identify",
        items: [
          {
            label: "Attack Type",
            detail: "Denial of Service (DoS) attack executed via an incoming ICMP packet flood."
          },
          {
            label: "Root Cause & Vulnerability",
            detail:
              "An unconfigured perimeter firewall permitted unrestricted incoming ICMP packets without rate limiting or source IP address verification."
          },
          {
            label: "Affected Systems & Assets",
            detail:
              "The perimeter firewall, internal network routing and switching hardware, and servers hosting both critical and non-critical internal services."
          },
          {
            label: "Business Processes & People",
            detail:
              "Web design, graphic design, and social media marketing teams lost access to internal resources and client work. Firewall and network administration privileges must be strictly limited to authorized IT and cybersecurity personnel."
          }
        ]
      },
      {
        fn: "Protect",
        items: [
          {
            label: "Protective Technology",
            detail:
              "Maintain the new firewall rule to rate-limit incoming ICMP packets, enforce source IP verification to block spoofed packets, and operate an Intrusion Prevention System (IPS) to automatically filter suspicious ICMP traffic."
          },
          {
            label: "Maintenance & Audits",
            detail:
              "Schedule regular firewall configuration reviews and hardware/software patching so no perimeter rules remain unconfigured or outdated."
          },
          {
            label: "Access Control",
            detail:
              "Apply the principle of least privilege so only authorized network administrators can modify firewall or IPS policies."
          },
          {
            label: "Awareness & Training",
            detail:
              "Train IT staff on secure firewall deployment checklists and early indicators of DoS traffic."
          }
        ]
      },
      {
        fn: "Detect",
        items: [
          {
            label: "Continuous Monitoring",
            detail:
              "Use network monitoring software to establish a baseline of normal traffic and continuously scan for abnormal spikes, such as high-volume external ICMP pings."
          },
          {
            label: "Detection Processes",
            detail:
              "Run an Intrusion Detection System (IDS) alongside the firewall to inspect packet characteristics and flag suspicious ICMP activity."
          },
          {
            label: "Anomalies & Events",
            detail:
              "Centralize firewall, IDS/IPS, and network logs in a monitoring console (or SIEM) with automated alerts to notify security staff immediately when traffic exceeds defined thresholds."
          }
        ]
      },
      {
        fn: "Respond",
        items: [
          {
            label: "Containment & Mitigation",
            detail:
              "Upon a suspected DoS alert, isolate affected segments, block offending IP ranges or incoming ICMP traffic at the firewall, and take non-critical services offline to preserve bandwidth for core business operations."
          },
          {
            label: "Analysis",
            detail:
              "Collect and examine firewall logs, packet captures, and IDS/IPS alerts to determine the attack vector, source IPs, and duration."
          },
          {
            label: "Communications",
            detail:
              "Use out-of-band communication channels to keep IT staff, leadership, and affected employees informed while the internal network is unavailable."
          },
          {
            label: "Improvements",
            detail:
              "Conduct a post-incident review after every event to update response playbooks, refine firewall rules, and shorten containment time."
          }
        ]
      },
      {
        fn: "Recover",
        items: [
          {
            label: "Recovery Planning",
            detail:
              "After neutralizing the attack and confirming traffic has returned to normal baselines, restore critical services first, verify functionality, and bring non-critical services back online in phases."
          },
          {
            label: "Required Information",
            detail:
              "Maintain up-to-date network diagrams, known-good firewall configuration backups, and step-by-step service restoration checklists."
          },
          {
            label: "Process Improvements",
            detail:
              "Periodically test backup firewall configurations and recovery procedures to minimize downtime during future incidents."
          },
          {
            label: "Communications",
            detail:
              "Issue an all-clear notice to staff and management once all systems are verified operational."
          }
        ]
      }
    ],
    reflections: [
      {
        title: "CIA Triad Connection",
        tag: "Availability Impact",
        body: "This ICMP flood directly targeted Availability by exhausting network bandwidth and rendering internal services unreachable, rather than compromising Confidentiality or Integrity."
      },
      {
        title: "Continuous Improvement",
        tag: "Ongoing NIST CSF Cycle",
        body: "Because the NIST CSF is an ongoing cycle, firewall rules and monitoring baselines (Identify and Detect) should be re-audited whenever new web design, graphic design, or marketing tools are added to the company’s network."
      }
    ]
  },

  vulnerabilityReport: {
    eyebrow: "E-COMMERCE SECURITY ASSESSMENT — NIST SP 800-30 REV. 1",
    title: "Vulnerability Assessment Report",
    subtitle: "Publicly Accessible Remote MySQL Database Server — Risk Analysis & Remediation Plan",
    badge: "NIST SP 800-30 · Peak Risk: 6 / 9",
    meta: {
      reportDate: "December 14, 2026",
      assessmentPeriod: "June 20XX – August 20XX",
      framework: "NIST SP 800-30 Rev. 1",
      preparedBy: "Adedeji Michael Mayowa (Cybersecurity Analyst)"
    },
    systemDescription:
      "The server hardware consists of a powerful CPU processor and 128GB of memory. It runs on the latest version of Linux operating system and hosts a MySQL database management system. It is configured with a stable network connection using IPv4 addresses and interacts with other servers on the network. Security measures include SSL/TLS encrypted connections.",
    scope:
      "The scope of this vulnerability assessment relates to the current access controls of the system. The assessment will cover a period of three months, from June 20XX to August 20XX. NIST SP 800-30 Rev. 1 is used to guide the risk analysis of the information system.",
    purpose:
      "This vulnerability assessment evaluates the risks of keeping our MySQL database server publicly accessible while supporting remote employees who query customer prospect data. Because this server holds valuable customer and lead information, securing it is essential to protect customer trust, prevent regulatory penalties, and maintain competitive advantage. If the server were disabled or compromised, remote teams could not query prospect records, disrupting sales outreach and core e-commerce operations. Identifying access control weaknesses now helps leadership prioritize security fixes before a damaging breach occurs.",
    risks: [
      {
        threatSource: "Outsider (External hacker)",
        threatEvent: "Perform reconnaissance and surveillance of organization",
        likelihood: 3,
        severity: 2,
        risk: 6
      },
      {
        threatSource: "Group (Business competitor)",
        threatEvent: "Obtain sensitive information via exfiltration",
        likelihood: 2,
        severity: 3,
        risk: 6
      },
      {
        threatSource: "Standard user (Remote employee / compromised account)",
        threatEvent: "Alter/Delete critical information",
        likelihood: 2,
        severity: 3,
        risk: 6
      }
    ],
    scoringGuide:
      "Scoring Guide (NIST SP 800-30 Rev. 1): Likelihood and Severity are scored as 1 (Low), 2 (Moderate), or 3 (High). Overall Risk = Likelihood × Severity (1–9).",
    approach:
      "This qualitative assessment uses expert judgment informed by NIST SP 800-30 Rev. 1 to estimate threat likelihood and business impact without requiring complex quantitative formulas. External hackers, business competitors, and standard or compromised remote users were selected because a publicly exposed database lowers the barrier to automated scanning, data theft, and unauthorized queries. Pairing those sources with reconnaissance, sensitive data exfiltration, and critical data alteration or deletion captures realistic ways operations could be harmed. Ranking these risks helps leadership allocate security budget toward high-impact vulnerabilities first.",
    remediationStrategy:
      "To remediate and mitigate these risks using defense in depth, the company should close public access to the database server and require VPN or IP allow-listing for authorized remote connections. Implementing the AAA framework alongside multi-factor authentication (MFA) and the principle of least privilege ensures only verified users run approved queries on relevant records. Enforcing TLS encryption and strong certificate management protects data in transit against interception and exfiltration. Continuous logging and auditing will help detect unusual query patterns and support faster incident response."
  },

  journalReport: {
    eyebrow: "CYBERSECURITY INCIDENT DOCUMENTATION",
    title: "Incident Handler's Journal",
    subtitle: "Entry #1 — Healthcare Clinic Ransomware Attack Analysis",
    badge: "Entry #1 · Ransomware · Healthcare",
    meta: {
      date: "December 17, 2026",
      entry: "1",
      sector: "U.S. Primary-Care Health Care Clinic",
      vector: "Targeted Phishing → Ransomware"
    },
    description:
      "Initial documentation of a ransomware security incident at a small U.S. primary-care health care clinic. Targeted phishing emails containing malicious attachments compromised employee computers, encrypting critical medical records and halting business operations.",
    toolsUsed:
      "None specified in the initial scenario report. (During investigation and recovery, email security gateways, endpoint detection and response (EDR) tools, and offline backup systems would typically be used.)",
    fiveWs: [
      {
        question: "Who caused the incident?",
        answer:
          "An organized group of unethical hackers known for targeting organizations in the healthcare and transportation industries caused the incident. They gained initial access by sending targeted phishing emails to clinic employees."
      },
      {
        question: "What happened?",
        answer:
          "Employees downloaded a malicious email attachment that installed malware and deployed ransomware across the network, encrypting critical files like patient medical records. A ransom note appeared on affected computers demanding a large sum of money for the decryption key, forcing the clinic to shut down its systems."
      },
      {
        question: "When did the incident occur?",
        answer:
          "The security incident was discovered on a Tuesday morning at approximately 9:00 a.m. Business operations shut down immediately afterward as employees realized they could no longer access required files and software."
      },
      {
        question: "Where did the incident happen?",
        answer:
          "The incident occurred on the internal computer network and employee workstations of a small primary-care health care clinic located in the United States. Critical patient data stored on the clinic's affected systems was rendered inaccessible."
      },
      {
        question: "Why did the incident happen?",
        answer:
          "The attackers carried out the attack for financial gain, exploiting human vulnerability through targeted phishing emails to gain a foothold in the network. Once inside, they encrypted the clinic's essential patient records to pressure the organization into paying a ransom to restore normal operations."
      }
    ],
    additionalNotes:
      "It is important to verify whether the clinic maintains offline, immutable backups so it can recover patient records without paying the ransom. Additionally, investigating whether sensitive patient data was exfiltrated prior to encryption will help determine if HIPAA breach notification requirements apply.",
    keyTakeaway:
      "Healthcare organizations are frequent targets for ransomware because losing access to patient records directly disrupts time-sensitive care. Regular phishing awareness training, email filtering, and tested offline backups are essential defenses against this type of attack."
  },

  /* Demonstrated directly across the 4 Verified Reports */
  skills: [
    {
      domain: "Frameworks & Compliance Standards",
      level: "Demonstrated in Reports",
      items: [
        "NIST Cybersecurity Framework (CSF)",
        "NIST SP 800-30 Rev. 1 Risk Analysis",
        "PCI DSS Compliance Assessment",
        "GDPR & HIPAA Breach Notification Awareness",
        "SOC Type 1 & SOC Type 2 Controls",
        "CIA Triad Impact Analysis (Availability)",
        "Asset Classification & Inventory (NIST Identify)"
      ]
    },
    {
      domain: "Security Controls & Hardening",
      level: "Demonstrated in Audits",
      items: [
        "Administrative, Technical & Physical Controls",
        "Least Privilege, MFA & AAA Framework",
        "Separation of Duties & Access Control",
        "Database Hardening (Linux / MySQL)",
        "VPN, IP Allow-Listing & TLS / Certificate Mgmt",
        "Encryption & Cardholder Data Protection",
        "Offline / Immutable Backups & Disaster Recovery"
      ]
    },
    {
      domain: "Incident Documentation & Network Defense",
      level: "Demonstrated in Incident Reports",
      items: [
        "Incident Handler's Journal & 5 W's Analysis",
        "Ransomware & Phishing Attack Analysis",
        "Denial of Service (DoS) / ICMP Flood Analysis",
        "Perimeter Firewall Rule Auditing & Rate-Limiting",
        "Source IP Address Verification & IDS/IPS Filtering",
        "Email Security Gateways & EDR Concepts",
        "Incident Containment & Post-Incident Reviews"
      ]
    }
  ]
};
