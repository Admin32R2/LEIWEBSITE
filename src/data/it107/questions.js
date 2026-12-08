// IT 107 Information Assurance and Security question bank.
// Grounded in the lecture decks in "IT 107 MODULE 2 TO 6" (Cutamora, aligned with Whitman & Mattord,
// Principles of Information Security, 7th ed.): Module 2 The Need for Information Security,
// Module 3 Information Security Management, Module 4 Risk Management, Module 5 Incident Response
// and Contingency Planning, Module 6 Legal, Ethical, and Professional Issues.
//
// Mixes definition, "which is NOT", classification, ordering, and case-scenario items.
// Every item stands on its own: when a question depends on a lecture case or example,
// the case is written into the question or into its x field.
//
// Fields
//   t  topic
//   q  question text, supports **bold**
//   x  optional case set-up shown above the question
//   c  four choices, the FIRST one is correct (shuffled at runtime)
//   e  explanation paragraphs: why the answer is right and why the traps are wrong

export const TOPICS = [
  "The Need for Information Security",
  "Information Security Management",
  "Risk Management",
  "Incident Response and Contingency Planning",
  "Legal, Ethical, and Professional Issues",
];

const [NS, SM, RM, IR, LE] = TOPICS;

// ───────────────────────── Module 2: The Need for Information Security ─────────────────────────
const M2 = [
  {
    t: NS,
    q: "According to Module 2, what is the **primary mission** of information security?",
    c: [
      "To keep information assets, and the systems that hold them, safe and useful to the organization",
      "To block every possible threat, even if this stops some services the organization depends on",
      "To replace management decisions about risk with automated technical controls",
      "To protect computer hardware, since data can always be recreated after a loss",
    ],
    e: [
      "The primary mission is to keep information assets **safe and useful**: available, accurate, confidential, and fit for purpose. Information assets include the data and the systems that store, process, and transmit it.",
      "Blocking everything makes assets safe but not useful. Security does not replace management, and data cannot always be recreated, so hardware is not the only concern.",
    ],
  },
  {
    t: NS,
    q: "Module 2 lists **four major functions** of information security. Which of these is NOT one of them?",
    c: [
      "Guaranteeing that no threat can ever reach the organization",
      "Protecting the organization's ability to function",
      "Enabling the safe operation of applications",
      "Safeguarding the organization's technology assets",
    ],
    e: [
      "The four functions are: **protect functionality** (keep the organization able to operate), **protect data** (in storage, processing, and transmission), **enable applications** (support safe operation of critical applications), and **safeguard technology** (devices, networks, platforms, services).",
      "No security program can guarantee that threats never arrive. Module 2 stresses reducing unacceptable risk, not removing all risk.",
    ],
  },
  {
    t: NS,
    q: "Why does Module 2 call information security a **management issue** and not only a technical one?",
    c: [
      "Technology can enforce controls, but management decides priorities, authority, resources, and consequences",
      "Managers usually have more technical skill than IT staff, so they should configure the controls",
      "Security tools are expensive, so only managers are allowed to operate them",
      "Most attacks target managers, so security work should focus on executive accounts",
    ],
    e: [
      "Security decisions involve questions like which assets matter most, what risk is acceptable, who approves exceptions, and who is accountable. These are **management** decisions. Technology only enforces what management has decided.",
      "The other choices invent reasons that the module never gives.",
    ],
  },
  {
    t: NS,
    q: "A security officer and the registrar disagree. The officer wants to shut down the online enrollment portal until a full audit is done. The registrar says enrollment opens tomorrow. Following Module 2's **business needs first** principle, what is the best approach?",
    c: [
      "Look for a risk-based balance: protection suited to impact, likelihood, cost, and the mission",
      "Shut down the portal, because security requirements always override business needs",
      "Open the portal with no changes, because the business mission always overrides security",
      "Let IT decide alone, since enrollment portals are a purely technical matter",
    ],
    e: [
      "Module 2 says that when security and business needs collide, the answer is not “ignore security” or “block everything.” It is a **risk-based balance**. The right level of protection depends on impact, likelihood, cost, and mission need.",
      "The second and third choices are the two extremes the module rejects. The fourth ignores that security is a management issue.",
    ],
  },
  {
    t: NS,
    q: "A student portal sends grade data to a mobile app through an API over the campus Wi-Fi. Which **state of data** does this describe?",
    c: ["Transmission", "Storage", "Processing", "Classification"],
    e: [
      "Module 2 groups data protection into three states. **Storage**: databases, files, backups, cloud repositories. **Processing**: applications, calculations, workflows, transactions. **Transmission**: networks, email, APIs, wireless, remote access.",
      "Data moving through an API over Wi-Fi is in transmission. Classification is a managerial control, not a state of data.",
    ],
  },
  {
    t: NS,
    q: "Which of these is a **managerial** control for protecting data?",
    c: [
      "A data classification scheme that labels records as public, internal, or confidential",
      "Encryption of the student records database while it is stored on disk",
      "A fire suppression system installed in the main campus server room",
      "Multi-factor authentication for all staff logins to the student portal",
    ],
    e: [
      "Module 2 lists three kinds of controls. **Managerial**: policy, procedure, governance, classification. **Technical**: access control, authentication, auditing, encryption, backup. **Physical**: locked rooms, guards, monitoring, fire suppression.",
      "Encryption and MFA are technical controls. Fire suppression is physical.",
    ],
  },
  {
    t: NS,
    q: "A university launches a new mobile app, a new cloud file service, and a new messaging platform in one semester. What warning does Module 2 give about this kind of growth?",
    c: [
      "Every new service is something more to configure, monitor, and protect, so the risk surface grows",
      "New services lower risk, since modern platforms come fully secured by their vendors",
      "Growth only matters for confidentiality, not for availability or integrity",
      "The university should stop adding services until all current risks are removed",
    ],
    e: [
      "Under “applications and technology assets expand the risk surface,” Module 2 says modern IT enables the organization, but **every new service** creates new dependencies and exposure that must be configured, monitored, and protected.",
      "Vendor security does not remove the organization's work. Growth affects all three CIA goals. Halting all growth contradicts the business-first principle.",
    ],
  },
  {
    t: NS,
    q: "Which **CIA characteristic** is most visibly affected in this case?",
    x: "**Campus service dependency** (Module 2 discussion): on the first day of registration, the enrollment portal is unavailable. Students cannot enroll, staff cannot verify records, and help-desk calls increase.",
    c: ["Availability", "Confidentiality", "Integrity", "Non-repudiation"],
    e: [
      "Nobody's data was exposed or changed. The system simply cannot be used when it is needed. That is a loss of **availability**.",
      "Confidentiality concerns unauthorized disclosure and integrity concerns unauthorized change, and neither is described here. Non-repudiation is not one of the three CIA characteristics.",
    ],
  },
  {
    t: NS,
    q: "What is the point Module 2 wants students to take from this case?",
    x: "**Campus service dependency** (Module 2 discussion): on the first day of registration, the enrollment portal is unavailable. Students cannot enroll, staff cannot verify records, and help-desk calls increase.",
    c: [
      "The outage is not only an IT inconvenience: it affects the mission, service delivery, trust, and continuity",
      "The outage is only a technical fault, so it falls outside information security",
      "The outage shows that portals should not be used for enrollment at all",
      "The outage matters only if an attacker caused it on purpose",
    ],
    e: [
      "The expected link in the discussion is that this outage affects the **mission, service delivery, trust, and organizational continuity**. It connects information security to real operations.",
      "Security covers accidental failures too, not only attacks. Abandoning the portal is not a control the module suggests.",
    ],
  },
  {
    t: NS,
    q: "Module 2 borrows the idea **“know yourself, know your enemy.”** In security terms, what does “know yourself” mean?",
    c: [
      "Identify your valuable data, critical applications, system dependencies, users, procedures, and weak points",
      "Find out who the attackers are, how they attack, and which tools they use",
      "Get a personal security certification before working on the organization's systems",
      "Keep track of your own passwords and devices so they are not stolen",
    ],
    e: [
      "“Know yourself” means knowing your **own assets and weaknesses**. “Know your enemy” means knowing the threats: who or what can cause harm, how attacks happen, and which vulnerabilities could be exploited.",
      "Sound security decisions need both. The second choice describes “know your enemy.”",
    ],
  },
  {
    t: NS,
    q: "In Module 2's threat vocabulary, what is a **threat**?",
    c: [
      "A potential cause of harm to an asset",
      "A weakness in an asset or in a control",
      "A technique used to take advantage of a weakness",
      "An act that causes or tries to cause harm",
    ],
    e: [
      "A **threat** is a potential cause of harm. The other choices are the other terms: a **vulnerability** is a weakness, an **exploit** is a technique for taking advantage, and an **attack** is the act itself.",
    ],
  },
  {
    t: NS,
    q: "Which term does Module 2 define as **the entity or event that acts** to cause harm?",
    c: ["Threat agent", "Threat", "Exploit", "Control"],
    e: [
      "A **threat agent** is the specific entity or event that carries out a threat, such as a hacker, a careless employee, or a flood. A threat is the general category of danger, such as “malware” or “fire.”",
      "A control reduces the likelihood or impact of harm. It does not cause harm.",
    ],
  },
  {
    t: NS,
    q: "What does a **control** do in Module 2's threat chain?",
    c: [
      "It reduces the likelihood or the impact of the chain turning into real loss",
      "It is the weakness an attacker uses to get into a system",
      "It is the specific person or event that carries out an attack",
      "It is the harm that results once an attack succeeds",
    ],
    e: [
      "Module 2's chain runs from threat to threat agent to exploit to vulnerability to attack. **Controls** reduce the likelihood or impact of that chain ending in real loss.",
    ],
  },
  {
    t: NS,
    q: "In this incident, which element is the **vulnerability**?",
    x: "A criminal group builds a fake password-reset page and emails its link to university staff. One staff member, who never had phishing training, enters their password on the page. The group logs in with it and downloads payroll files.",
    c: [
      "The staff member's lack of phishing training",
      "The criminal group",
      "The fake password-reset page",
      "Logging in and downloading the payroll files",
    ],
    e: [
      "A **vulnerability** is a weakness in an asset or control. Here the weakness is the untrained user, an awareness gap.",
      "The criminal group is the **threat agent**. The fake page is the **exploit**, the technique used to take advantage. Logging in and downloading the files is the **attack**.",
    ],
  },
  {
    t: NS,
    q: "In this incident, which element is the **exploit**?",
    x: "A criminal group builds a fake password-reset page and emails its link to university staff. One staff member, who never had phishing training, enters their password on the page. The group logs in with it and downloads payroll files.",
    c: [
      "The fake password-reset page",
      "The criminal group",
      "The staff member's lack of phishing training",
      "The payroll files",
    ],
    e: [
      "An **exploit** is the technique used to take advantage of a vulnerability. The fake page is the tool that turns the untrained user into a way in.",
      "The criminal group is the threat agent, the lack of training is the vulnerability, and the payroll files are the asset.",
    ],
  },
  {
    t: NS,
    q: "A data center has poor monitoring, no written backup procedure, and staff who were never trained. Which **threat source** from Module 2 does this mostly describe?",
    c: ["Process gaps", "External sources", "Natural and technical sources", "Internal sources acting on purpose"],
    e: [
      "Module 2 lists four threat sources. **Internal**: employees, contractors, students, administrators, or partners. **External**: criminals, competitors, activists, bots. **Natural and technical**: flood, fire, power failure, hardware defects, bugs, outages. **Process gaps**: poor policy, weak training, missing procedures, poor monitoring.",
      "The point is that not all danger comes from hackers. Threat awareness must include people, technology, environment, and processes.",
    ],
  },
  {
    t: NS,
    q: "Which statement best matches Module 2's view of **threat sources**?",
    c: [
      "Not all danger comes from hackers: people, technology, the environment, and processes can all cause harm",
      "Most serious losses come from skilled outside attackers, so other sources can be safely ignored",
      "Internal staff can cause harm only when they act on purpose",
      "Natural events are outside information security because nobody intends them",
    ],
    e: [
      "The slide is titled “Threat sources: not all danger comes from hackers.” Insiders can cause harm **accidentally or intentionally**, and natural and technical events such as floods and power failures are real threats.",
      "Elsewhere Module 2 adds that forces of nature are not malicious, but their impact on information assets can be severe.",
    ],
  },
  {
    t: NS,
    q: "Someone changes several students' final grades in the registrar's database without authorization. Which **attack outcome** is this?",
    c: ["Modification", "Disclosure", "Disruption", "Destruction"],
    e: [
      "Module 2 lists five attack outcomes. **Disclosure**: unauthorized access to or exposure of information. **Modification**: unauthorized change, corruption, or manipulation. **Disruption**: loss or degradation of service. **Destruction**: damage or deletion. **Loss of control**: accounts, devices, or privileges are misused.",
      "The grades still exist and the service still runs, but the data was changed. That is modification, an attack on integrity.",
    ],
  },
  {
    t: NS,
    q: "An attacker takes over a system administrator's account and starts creating new privileged accounts. Which **attack outcome** best fits?",
    c: ["Loss of control", "Disclosure", "Destruction", "Disruption"],
    e: [
      "**Loss of control** means accounts, devices, or privileges are being misused. A hijacked admin account that creates new privileged accounts is a clear example.",
      "Nothing in the case says data was exposed, deleted, or that service went down, although any of these could follow.",
    ],
  },
  {
    t: NS,
    q: "Why do pattern repositories such as **CAPEC** matter to defenders?",
    c: [
      "They give a shared language for common attack approaches, which helps analysis and suggests mitigations",
      "They list the names of known attackers so organizations can block them",
      "They are laws that require organizations to report every attack",
      "They replace the need for risk assessment, since every attack pattern is already listed",
    ],
    e: [
      "Module 2 says CAPEC-style repositories give a **shared language**, help defenders ask what prerequisites, targets, and consequences apply, and suggest mitigations, detection methods, and testing focus.",
      "“Pattern thinking turns isolated incidents into reusable security knowledge.” Patterns support analysis. They do not replace it.",
    ],
  },
  {
    t: NS,
    q: "What is the correct order of Module 2's steps **from threat to prioritized risk**?",
    c: [
      "Identify asset → identify threat → find vulnerability → estimate risk → select control",
      "Select control → identify threat → identify asset → find vulnerability → estimate risk",
      "Identify threat → select control → identify asset → estimate risk → find vulnerability",
      "Estimate risk → identify asset → select control → identify threat → find vulnerability",
    ],
    e: [
      "Start with **what needs protection** (asset), then **what could cause harm** (threat), then **what weakness allows harm** (vulnerability), then **how likely and how costly** (estimate risk), and finally **how risk can be reduced** (select control).",
      "Choosing controls before knowing the asset and the risk is exactly the guesswork this sequence avoids.",
    ],
  },
  {
    t: NS,
    q: "Module 2 says “information security is not fear-based.” What is it instead?",
    c: [
      "Mission-based risk reduction that prioritizes the risks that matter most",
      "An effort to treat every possible threat as equally urgent",
      "A purely technical practice owned by the IT department",
      "A compliance exercise done only when auditors ask for it",
    ],
    e: [
      "The core message is that security is **mission-based risk reduction**. The goal is not to fear every threat equally but to prioritize the risks that matter most to the organization.",
    ],
  },
  {
    t: NS,
    q: "A department installs pirated copies of design software, and a staff member leaks unpublished research to a competitor. Which of the **12 threat categories** covers both?",
    c: [
      "Compromises to intellectual property",
      "Espionage or trespass",
      "Theft",
      "Sabotage or vandalism",
    ],
    e: [
      "**Compromises to intellectual property** cover copyrights, trade secrets, patents, research outputs, designs, and software piracy. Module 2 notes that IP losses may not break a server but can damage competitive value, research value, and reputation.",
      "Theft and espionage can overlap with IP loss, but piracy and the leaking of creative or research works are the textbook IP category.",
    ],
  },
  {
    t: NS,
    q: "The campus Internet provider has trouble for a week. Nothing is fully down, but the LMS is so slow that online quizzes time out and deadlines are missed. Which threat category is this?",
    c: [
      "Deviations in quality of service",
      "Forces of nature",
      "Technical software failures or errors",
      "Sabotage or vandalism",
    ],
    e: [
      "**Deviations in quality of service** cover loss or degradation of services the organization depends on, such as Internet, cloud, power, and telecom providers.",
      "Module 2 stresses that a service does not need to be **fully down** to harm operations. Poor quality can also disrupt the mission. Controls include SLAs, redundancy, alternate providers, monitoring, and continuity planning.",
    ],
  },
  {
    t: NS,
    q: "Someone in a computer lab watches a classmate type their password, then later logs in to that classmate's account. Which threat category best fits?",
    c: ["Espionage or trespass", "Human error or failure", "Information extortion", "Technological obsolescence"],
    e: [
      "**Espionage** is gathering confidential information without authorization. **Trespass** is unauthorized access to systems, networks, facilities, or data. Module 2 lists shoulder surfing and unauthorized login as examples.",
      "Controls include least privilege, monitoring, secure access, training, and physical security. Module 2 notes that espionage and trespass often begin quietly.",
    ],
  },
  {
    t: NS,
    q: "A typhoon floods the ground-floor server room and destroys the equipment. Which controls does Module 2 recommend for this **threat category**?",
    c: [
      "Backups, off-site storage, disaster recovery, UPS, fire suppression, and environmental monitoring",
      "Password policies, MFA, account lockout, and login monitoring for all staff accounts",
      "Software licensing, watermarking, classification, and contracts with research partners",
      "Email filtering, phishing awareness training, and a process for reporting suspicious messages",
    ],
    e: [
      "This is a **force of nature**. Its impact is availability loss, damaged facilities, destroyed equipment, and data loss. The matching controls keep copies of data elsewhere and help recovery: backups, off-site storage, disaster recovery, UPS, fire suppression, and environmental monitoring.",
      "The other choices are controls for password attacks, IP compromise, and social engineering.",
    ],
  },
  {
    t: NS,
    q: "An office clerk emails a spreadsheet of student records to the wrong recipient by mistake. Which threat category is this, and what key idea does Module 2 give for it?",
    c: [
      "Human error or failure: design secure behavior to be easy and routine",
      "Espionage or trespass: monitor all employees closely for suspicious intent",
      "Theft: report the clerk to law enforcement",
      "Software attack: install stronger antivirus on the clerk's computer",
    ],
    e: [
      "Sending to the wrong recipient is a classic **human error or failure**. Module 2's key idea is to **design secure behavior to be easy and routine**, through training, checklists, change control, access review, usable procedures, and supervision.",
      "The module notes that many incidents begin with ordinary mistakes, not expert attackers. There was no intent, so espionage and theft do not fit.",
    ],
  },
  {
    t: NS,
    q: "Attackers steal a university's research data and threaten to publish it unless they are paid. Which threat category is this?",
    c: ["Information extortion", "Sabotage or vandalism", "Compromises to intellectual property", "Deviations in quality of service"],
    e: [
      "**Information extortion** happens when information, systems, or access are held hostage to demand payment or force action. Module 2's examples include ransomware, data theft with a threat to leak, DDoS extortion, and account lockout.",
      "“Extortion turns information value into leverage against the organization.” The research is IP, but the defining feature here is the demand for payment.",
    ],
  },
  {
    t: NS,
    q: "Which controls does Module 2 list for reducing **ransomware and information extortion** risk?",
    c: [
      "Backups, segmentation, endpoint protection, incident response, least privilege, and offline recovery copies",
      "Paying the ransom quickly, so that downtime stays as short as possible",
      "Software licensing, watermarking, and copyright notices",
      "Service-level agreements and alternate Internet providers",
    ],
    e: [
      "These controls limit spread (segmentation, least privilege), stop the malware (endpoint protection), and make recovery possible without paying (backups and **offline** recovery copies that ransomware cannot reach).",
      "Paying is not a control. The third and fourth choices are controls for IP compromise and for quality-of-service problems.",
    ],
  },
  {
    t: NS,
    q: "A former student defaces the department website with offensive images to embarrass the faculty. Which threat category is this?",
    c: ["Sabotage or vandalism", "Information extortion", "Human error or failure", "Forces of nature"],
    e: [
      "**Sabotage or vandalism** is deliberate action meant to damage systems, data, operations, or trust. Defacement is a standard example. Module 2 notes it can be technical, physical, or reputational.",
      "Nothing is demanded, so this is not extortion. It was deliberate, so it is not human error.",
    ],
  },
  {
    t: NS,
    q: "Which of these does Module 2 group under **software attacks**?",
    c: [
      "Malware, password attacks, DoS/DDoS, spoofing and phishing, and malicious code",
      "Defective hard drives, overheating, and damaged cables",
      "Outdated systems that no longer receive patches",
      "Fires, floods, and earthquakes",
    ],
    e: [
      "Module 2 lists five kinds of software attacks: **malware** (viruses, worms, Trojans, ransomware, spyware), **password attacks**, **service attacks** (DoS/DDoS), **deception** (spoofing, phishing, social engineering), and **code abuse** (buffer errors, scripts, malicious payloads).",
      "The other choices are hardware failures, technological obsolescence, and forces of nature.",
    ],
  },
  {
    t: NS,
    q: "A vendor pushes a faulty update to the payroll application, and the payroll stops calculating overtime correctly. Which threat category is this?",
    c: [
      "Technical software failures or errors",
      "Technical hardware failures or errors",
      "Software attacks",
      "Technological obsolescence",
    ],
    e: [
      "**Technical software failures or errors** include bugs, flawed updates, misconfiguration, compatibility problems, and insecure logic, any of which can cause outages or wrong results.",
      "No attacker was involved, so it is not a software attack. Module 2 notes that security includes **reliability**: systems must behave correctly and predictably.",
    ],
  },
  {
    t: NS,
    q: "A campus office still runs an operating system the vendor stopped supporting years ago. It gets no patches and cannot run modern endpoint protection. Which threat category is this?",
    c: ["Technological obsolescence", "Human error or failure", "Deviations in quality of service", "Theft"],
    e: [
      "**Technological obsolescence** means outdated, unsupported, or incompatible technology becomes unreliable and hard to defend, because it may lack patches, monitoring, or modern controls.",
      "Module 2 adds that **asset lifecycle management and inventory** are security controls.",
    ],
  },
  {
    t: NS,
    q: "A laptop holding unencrypted enrollment records is taken from a staff member's car. Which threat category is this?",
    c: ["Theft", "Espionage or trespass", "Forces of nature", "Technical hardware failures or errors"],
    e: [
      "**Theft** covers devices, storage media, printed records, credentials, IP, or data being stolen, physically or electronically.",
      "Espionage is about gathering confidential information through spying or unauthorized access. A device taken from a car is a direct physical theft.",
    ],
  },
  {
    t: NS,
    q: "Which of these is NOT one of Module 2's **12 categories of threats** to information assets?",
    c: [
      "Budget overruns on security projects",
      "Deviations in quality of service",
      "Technological obsolescence",
      "Information extortion",
    ],
    e: [
      "The 12 categories are: compromises to intellectual property, deviations in quality of service, espionage or trespass, forces of nature, human error or failure, information extortion, sabotage or vandalism, software attacks, hardware failures or errors, software failures or errors, technological obsolescence, and theft.",
      "Budget overruns are a project management problem, not a threat category. Module 2 says the categories make threat identification **systematic rather than random**.",
    ],
  },
  {
    t: NS,
    q: "On Module 2's map of threat categories to **CIA**, which threats mainly affect **availability**?",
    c: [
      "Quality-of-service loss, forces of nature, extortion, DoS, and hardware failure",
      "IP compromise, espionage, theft, data leaks, and shoulder surfing",
      "Human error, sabotage, software flaws, and unauthorized modification",
      "Copyright violations and trade secret leaks only",
    ],
    e: [
      "Module 2's map: **Confidentiality**: IP compromise, espionage, theft, data leak, shoulder surfing. **Integrity**: human error, sabotage, software flaws, unauthorized modification. **Availability**: quality-of-service loss, forces of nature, extortion, DoS, hardware failure. **All three**: software attacks, obsolescence, insider misuse, poor controls.",
      "The map also shows that a single threat category can affect more than one security goal.",
    ],
  },
  {
    t: NS,
    q: "Module 2 says “people are not the weakest link by nature.” What does it say instead about social engineering?",
    c: [
      "Unsupported people become an easy target, so defenses include awareness, verification, reporting, filtering, MFA, and a supportive culture",
      "People are always the weakest link, so organizations should remove users from security decisions entirely",
      "Social engineering only works on careless people, so training is a waste of resources",
      "Social engineering is purely a technical problem that email filters can solve on their own",
    ],
    e: [
      "Social engineers manipulate trust, urgency, curiosity, fear, authority, or helpfulness to get people to click, reveal, or approve something. Module 2's point is that **unsupported** people are easy targets.",
      "The defenses mix people and technology: awareness, verification, a reporting process, email filtering, MFA, and a supportive security culture.",
    ],
  },
  {
    t: NS,
    q: "A piece of malware copies itself from computer to computer across the campus network without anyone opening a file. Which malware type is this?",
    c: ["Worm", "Virus", "Trojan", "Spyware"],
    e: [
      "A **worm** self-replicates across systems or networks. A **virus** attaches to files or programs and spreads when they are run. A **Trojan** disguises itself as legitimate or useful software. **Spyware** collects information without consent.",
      "Spreading without anyone running a file is the mark of a worm.",
    ],
  },
  {
    t: NS,
    q: "A student downloads a free “grade calculator” app. It works as advertised, but it also quietly opens a back door for an attacker. Which malware type is this?",
    c: ["Trojan", "Worm", "Ransomware", "Virus"],
    e: [
      "A **Trojan** disguises itself as legitimate or useful software. The useful calculator is the disguise and the back door is the hidden payload.",
      "Nothing in the case says it self-replicates (worm), encrypts files for payment (ransomware), or attaches to other files (virus).",
    ],
  },
  {
    t: NS,
    q: "Attackers take usernames and passwords leaked from a shopping site and try them on the university's email login. Why does Module 2 say this kind of **password attack** works?",
    c: [
      "Passwords are often reused, weak, shared, poorly stored, or typed into fake pages",
      "University email systems do not allow passwords to be changed",
      "Encryption makes stolen passwords easier to use",
      "Strong passwords can be guessed faster than weak ones",
    ],
    e: [
      "This is **credential stuffing**, which relies on password reuse. Module 2 explains that password attacks work because passwords are reused, weak, shared, stored poorly, or entered into fake pages.",
      "The listed controls are MFA, password managers, account lockout, monitoring, user training, and least privilege. The goal is to protect identity before access is granted.",
    ],
  },
  {
    t: NS,
    q: "What separates a **DDoS** attack from a basic DoS attack?",
    c: [
      "In a DDoS the traffic comes from many systems, often compromised devices in a botnet",
      "A DDoS steals data, while a DoS only slows down a service",
      "A DDoS targets integrity, while a DoS targets availability",
      "A DDoS only works against wireless networks",
    ],
    e: [
      "Both aim to overwhelm, crash, or exhaust a service so legitimate users cannot reach it. **Distributed** DoS sends the traffic from **many systems**, often compromised devices or botnets, which makes it harder to filter.",
      "Module 2 says the main goal affected by both is **availability**. Controls include filtering, rate limiting, redundancy, monitoring, upstream provider support, and incident playbooks.",
    ],
  },
  {
    t: NS,
    q: "An attacker on a café's Wi-Fi quietly captures network traffic to collect login credentials, but does not change any of it. Which attack is this?",
    c: ["Sniffing", "Spoofing", "Man-in-the-middle", "Denial of service"],
    e: [
      "**Sniffing** is capturing network traffic to observe information or credentials. **Spoofing** is pretending to be another system, user, sender, or address. **Man-in-the-middle** is intercepting **or altering** communications between parties.",
      "The attacker only watches, so this is sniffing. Defenses include encryption, certificate validation, secure protocols, network segmentation, and user awareness.",
    ],
  },
  {
    t: NS,
    q: "In Module 2's defensive mindset of **prevent, detect, respond, recover**, which activities belong to **recover**?",
    c: [
      "Backups, restoration, lessons learned, and improvement",
      "Training, hardening, access control, patching, and filtering",
      "Logs, alerts, monitoring, reports, and anomaly review",
      "Triage, containment, communication, and investigation",
    ],
    e: [
      "Module 2's four stages: **Prevent**: training, hardening, access control, patching, filtering. **Detect**: logs, alerts, monitoring, reports, anomaly review. **Respond**: triage, containment, communication, investigation. **Recover**: backups, restoration, lessons learned, improvement.",
      "Controls are stronger when they work across the whole incident lifecycle.",
    ],
  },
  {
    t: NS,
    q: "Which **CIA characteristic** is the primary impact in this case?",
    x: "**Campus threat scenario** (Module 2 class activity): a faculty member receives an email claiming to contain updated class records. After the attachment is opened, the workstation slows down, shared folders become unavailable, and other users begin reporting similar symptoms.",
    c: ["Availability", "Confidentiality", "Integrity", "Authenticity"],
    e: [
      "The expected analysis names **availability** as the primary impact: the workstation slows, shared folders become unavailable, and the problem spreads to other users.",
      "Integrity and confidentiality are possible **secondary** impacts, since malware may alter or steal files, but the symptoms described are about loss of access.",
    ],
  },
  {
    t: NS,
    q: "What is the most likely threat, and which vulnerabilities let it succeed?",
    x: "**Campus threat scenario** (Module 2 class activity): a faculty member receives an email claiming to contain updated class records. After the attachment is opened, the workstation slows down, shared folders become unavailable, and other users begin reporting similar symptoms.",
    c: [
      "Email-borne malware or a worm; an awareness gap, weak filtering, weak endpoint control, and delayed reporting",
      "A force of nature; a server room without fire suppression, flood protection, or a UPS",
      "A hardware failure; old network cables and overheating switches in the faculty building",
      "A compromise to intellectual property; unlicensed copies of the class records being shared",
    ],
    e: [
      "The expected analysis: the likely threat is **email-borne malware or a worm** spreading through trusted-looking messages. The vulnerabilities are an **awareness gap, weak filtering, weak endpoint control, and delayed reporting**.",
      "Recommended first controls: training, filtering, endpoint protection, isolation, backup, reporting, and recovery.",
    ],
  },
  {
    t: NS,
    q: "Which of these is NOT one of the **attack outcomes** listed in Module 2?",
    c: ["Escalation", "Disclosure", "Disruption", "Loss of control"],
    e: [
      "Module 2's five attack outcomes are **disclosure, modification, disruption, destruction, and loss of control**. Attack impact is usually judged by CIA, mission impact, cost, and recovery effort.",
      "Privilege escalation is a technique an attacker may use, but it is not one of the outcomes on this list.",
    ],
  },
];

// ───────────────────────── Module 3: Information Security Management ─────────────────────────
const M3 = [
  {
    t: SM,
    q: "Which of these problems can be solved by **technology alone**?",
    x: "**Opening scenario** (Module 3): a department finds repeated unsafe use of shared passwords and unmanaged cloud storage. IT wants stronger controls. Users worry the controls will slow their work.",
    c: [
      "None of them completely: someone must define policy, authority, budget, roles, training, and enforcement",
      "All of them, as long as IT buys a strong enough password manager and cloud security tool",
      "The shared passwords, but not the cloud storage",
      "The cloud storage, but not the shared passwords",
    ],
    e: [
      "Module 3's likely answer is **none completely**. Management decisions shape how technology, people, and processes work together. Someone has to define policy, authority, budget, roles, training, and enforcement.",
      "Tools can help, but without management direction the users' concerns and the unsafe habits stay unresolved.",
    ],
  },
  {
    t: SM,
    q: "Module 3 lists four things management brings to security: direction, authority, resources, and accountability. Which one **makes policies enforceable across units**?",
    c: ["Authority", "Direction", "Resources", "Accountability"],
    e: [
      "**Direction** aligns security with mission and business needs. **Authority** makes policies enforceable across units. **Resources** fund tools, people, training, and continuity. **Accountability** clarifies ownership and consequences.",
    ],
  },
  {
    t: SM,
    q: "Which of these is NOT one of the **six Ps** of information security management?",
    c: ["Penetration", "Planning", "Programs", "Projects"],
    e: [
      "The six Ps are **Planning, Policy, Programs, Protection, People, and Projects**. Together they turn information security from an idea into a managed program.",
      "Penetration testing is a security activity, but it is not one of the six Ps.",
    ],
  },
  {
    t: SM,
    q: "A university runs a continuing security awareness campaign and maintains an incident response team. Among the six Ps, what are these examples of?",
    c: ["Programs", "Projects", "Protection", "Planning"],
    e: [
      "**Programs** are coordinated sets of activities such as SETA and incident response. They are ongoing.",
      "**Projects** are planned efforts to implement or improve a security capability, so they have an end. **Protection** is the controls and safeguards. **Planning** gives long-term, tactical, and operational direction.",
    ],
  },
  {
    t: SM,
    q: "The IT office runs a three-month effort to roll out MFA to all faculty accounts. Among the six Ps, which one is this?",
    c: ["Projects", "Programs", "Policy", "People"],
    e: [
      "A **project** is a planned effort to implement or improve a security capability. A three-month rollout with a clear goal fits.",
      "A program is continuing work, such as SETA. Policy is formal statements of rules and expectations. People covers roles, behavior, skills, awareness, and accountability.",
    ],
  },
  {
    t: SM,
    q: "What is the correct order in Module 3's path **from risk to a managed security program**?",
    c: [
      "Business need → risk → governance → policy → controls → measurement",
      "Controls → policy → risk → governance → business need → measurement",
      "Policy → controls → business need → measurement → risk → governance",
      "Risk → controls → measurement → policy → business need → governance",
    ],
    e: [
      "The flow starts with the **business need** (mission and legal obligations), then **risk** (threats, vulnerabilities, impact), **governance** (direction and accountability), **policy** (rules and expectations), **controls** (administrative, technical, physical), and **measurement** (review and improvement).",
      "Module 3 adds that a program must be repeatable, documented, resourced, and measurable.",
    ],
  },
  {
    t: SM,
    q: "How does Module 3 separate **planning** from **governance**?",
    c: [
      "Planning answers “What will we do?” Governance answers “Who decides, who is accountable, and how do we know it works?”",
      "Planning is done by IT staff, while governance is done only by outside auditors",
      "Planning covers technical controls, while governance covers physical controls",
      "Planning happens once, while governance must be repeated every year",
    ],
    e: [
      "**Planning** defines where the program is going, what priorities matter, and how work is organized over time. **Governance** defines who has authority, how decisions are made, how risks are managed, and how performance is monitored.",
    ],
  },
  {
    t: SM,
    q: "“Review access logs weekly and process account removals.” Which **planning level** is this?",
    c: ["Operational", "Tactical", "Strategic", "Contingency"],
    e: [
      "Module 3 uses this exact sentence as its operational example. **Operational** plans cover day-to-day procedures and tasks.",
      "**Strategic** plans set long-term direction (for example, adopting an institutional security governance program). **Tactical** plans are projects and initiatives that carry out the strategy (for example, deploying MFA and running university-wide awareness training).",
    ],
  },
  {
    t: SM,
    q: "“Deploy MFA and conduct university-wide awareness training.” Which **planning level** is this?",
    c: ["Tactical", "Strategic", "Operational", "Governance"],
    e: [
      "**Tactical** plans are the projects and initiatives that carry out the strategy. Rolling out MFA and a training campaign are concrete initiatives, more specific than long-term direction but larger than daily tasks.",
      "Governance is not a planning level. It is about who decides and who is accountable.",
    ],
  },
  {
    t: SM,
    q: "Which statement best describes the **CISO** as Module 3 presents the role?",
    c: [
      "A leader who connects security decisions with accountability and translates risk into language management can act on",
      "A senior technician whose main job is configuring firewalls and servers",
      "An outside auditor who checks the security program once a year",
      "A legal officer who decides which security laws apply to the organization",
    ],
    e: [
      "The CISO leads security strategy, risk management, policy development, and program coordination, working with senior management, the CIO, IT operations, legal, HR, auditors, and business units.",
      "Module 3 stresses that the CISO is **not merely a technical role**. Success depends on authority, communication, clear reporting lines, and measurable goals.",
    ],
  },
  {
    t: SM,
    q: "Among Module 3's **governance outcomes**, which one means that security investments provide measurable protection and resilience?",
    c: ["Value delivery", "Strategic alignment", "Resource management", "Performance measurement"],
    e: [
      "The five outcomes: **strategic alignment** (security supports the mission), **risk management** (risks are identified, evaluated, treated, monitored), **value delivery** (investments give measurable protection and resilience), **resource management** (people, tools, funds, and knowledge are used wisely), and **performance measurement** (progress and effectiveness are monitored and reported).",
      "Governance asks: are we doing the right security work, for the right reasons, with evidence that it works?",
    ],
  },
  {
    t: SM,
    q: "According to Module 3, what happens to security controls when there is **no policy** behind them?",
    c: [
      "They can appear arbitrary, because nothing makes them part of an authorized program",
      "They become stronger, because users cannot argue with a written rule",
      "They no longer need technical enforcement",
      "They automatically become legal requirements",
    ],
    e: [
      "Policy is the **foundation** for planning. It states what must be protected and why, makes expectations official and enforceable, and guides standards, procedures, training, and controls.",
      "Without policy, controls can appear arbitrary. With policy, they become part of an authorized program.",
    ],
  },
  {
    t: SM,
    q: "“Passwords must be at least 12 characters and include upper-case letters, numbers, and symbols.” Which kind of document is this?",
    c: ["Standard", "Policy", "Procedure", "Guideline"],
    e: [
      "A **standard** is a specific, mandatory requirement or rule. A precise length and complexity rule fits.",
      "Module 3's password example: Policy: users must protect authentication credentials. Standard: passwords must meet length and complexity requirements. Procedure: steps for resetting a forgotten password. Guideline: use a passphrase that is memorable but hard to guess.",
    ],
  },
  {
    t: SM,
    q: "“Use a passphrase that is memorable but hard to guess.” Which kind of document is this, and is it mandatory?",
    c: [
      "A guideline, which is recommended but not mandatory",
      "A standard, which is specific and mandatory",
      "A policy, which is high-level and mandatory",
      "A procedure, which gives mandatory step-by-step instructions",
    ],
    e: [
      "A **guideline** is recommended, non-mandatory advice. It suggests a good approach without making it a rule.",
      "Policies, standards, and procedures are all mandatory in Module 3's model. They differ in how general or detailed they are.",
    ],
  },
  {
    t: SM,
    q: "Which choice correctly matches each document type to its description?",
    c: [
      "Policy: high-level mandatory direction. Procedure: step-by-step instructions. Practice: a commonly accepted method",
      "Policy: optional advice. Standard: high-level direction. Guideline: step-by-step instructions",
      "Procedure: high-level direction. Guideline: specific mandatory rule. Standard: recommended advice",
      "Standard: commonly accepted method. Policy: step-by-step instructions. Practice: mandatory rule",
    ],
    e: [
      "Module 3's definitions: **Policy**: high-level mandatory statement of direction. **Standard**: specific mandatory requirement. **Procedure**: step-by-step instructions for compliance. **Guideline**: recommended, non-mandatory advice. **Practice**: commonly accepted action or method.",
    ],
  },
  {
    t: SM,
    q: "What is the **Enterprise Information Security Policy (EISP)**?",
    c: [
      "The broad organizational policy that sets direction for the entire security program",
      "A policy covering one issue, such as email or remote access",
      "A policy that holds the technical configuration rules for one system",
      "A list of the security tools the organization has purchased",
    ],
    e: [
      "The **EISP** is the broad, top-level policy. It communicates management commitment, defines responsibilities, and links security to the organization's mission.",
      "The second choice describes an ISSP and the third describes a SysSP.",
    ],
  },
  {
    t: SM,
    q: "Which of these is NOT a typical element of an **EISP**?",
    c: [
      "Firewall rule settings for each campus server",
      "A statement of purpose",
      "The need for information security",
      "Responsibilities and roles",
    ],
    e: [
      "Typical EISP elements: **statement of purpose, need for information security, information security elements, responsibilities and roles, and references to standards and guidelines**.",
      "Server-level technical settings belong in a **SysSP**. The EISP sets broad direction and leaves the details to other documents.",
    ],
  },
  {
    t: SM,
    q: "A university writes a policy stating how students and staff may use USB flash drives on campus computers. Which type of policy is this?",
    c: [
      "Issue-Specific Security Policy (ISSP)",
      "Enterprise Information Security Policy (EISP)",
      "Systems-Specific Security Policy (SysSP)",
      "Business Continuity Policy",
    ],
    e: [
      "An **ISSP** focuses on one issue, such as email, acceptable use, mobile devices, remote access, social media, or USB storage. It turns high-level expectations into practical rules for common activities.",
      "An EISP covers the whole program, and a SysSP covers one system or class of systems.",
    ],
  },
  {
    t: SM,
    q: "Which of these is NOT one of the common components of an **ISSP**?",
    c: [
      "The organization's long-term strategic plan",
      "Prohibited use",
      "Violations and consequences",
      "Limitations of liability",
    ],
    e: [
      "Module 3's ISSP components: **statement of policy, authorized access and usage, prohibited use, systems management requirements, violations and consequences, policy review and modification, and limitations of liability**.",
      "The strategic plan is a planning document, not part of an issue-specific policy.",
    ],
  },
  {
    t: SM,
    q: "A document states who may create courses in the LMS, who may enroll users, who may export grades, and who may view the LMS logs. Which type of policy is this?",
    c: [
      "Systems-Specific Security Policy (SysSP)",
      "Issue-Specific Security Policy (ISSP)",
      "Enterprise Information Security Policy (EISP)",
      "Security awareness guideline",
    ],
    e: [
      "Module 3 uses this LMS example for a **SysSP**. A SysSP covers one system, application, or class of systems. It can combine **managerial guidance** (what management expects) with **technical specifications** (access control, configuration, system behavior).",
    ],
  },
  {
    t: SM,
    q: "The payroll database has a list attached to it saying which users and roles may read it and which may change it. In a SysSP, what is this list called?",
    c: ["Access Control List (ACL)", "Capability table", "Configuration policy", "Issue-specific policy"],
    e: [
      "An **Access Control List** is attached to an **object** (a file, database, or service) and says who may access it.",
      "A **capability** works the other way round: it is attached to a **subject** (a user, process, or role) and lists what that subject may do. A **configuration policy** is the technical settings that enforce management decisions.",
    ],
  },
  {
    t: SM,
    q: "The access rules for the “Registrar Clerk” role list every file, database, and service the role may use and what it may do with each. Which access control approach is this?",
    c: ["Capabilities", "Access Control List", "Defense in depth", "Security perimeter"],
    e: [
      "**Capabilities** are rules associated with **subjects** (users, processes, roles) that say what they may do. This list is organized around one role, the subject.",
      "An ACL is organized around one object and lists who may access it.",
    ],
  },
  {
    t: SM,
    q: "What is the correct order of Module 3's steps for **developing effective security policy**?",
    c: [
      "Need → scope → draft → review → approve → communicate",
      "Draft → approve → need → scope → communicate → review",
      "Scope → communicate → draft → need → review → approve",
      "Approve → draft → review → scope → need → communicate",
    ],
    e: [
      "First establish **why** the policy is needed, then **scope** (who and what it covers), **draft** clear rules and roles, **review** with stakeholders and for legal fit, get **management approval**, and finally **communicate** it through training and distribution.",
    ],
  },
  {
    t: SM,
    q: "A new policy requires every staff member to change their password **every hour**. Which of Module 3's policy quality checks does it most clearly fail?",
    c: ["Technically realistic", "Legally defensible", "Consistent with other policies", "Clear and understandable"],
    e: [
      "Module 3's quality checks: **clear and understandable, technically realistic, legally defensible, consistent with other policies, and measurable and enforceable**.",
      "The rule is perfectly clear. It just cannot work in practice, so it fails the **technically realistic** check, and people would quickly ignore it.",
    ],
  },
  {
    t: SM,
    q: "A new acceptable use policy was emailed to every employee. A follow-up quiz shows most of them cannot explain what it requires. Which stage of Module 3's model has broken down?",
    c: ["Comprehension", "Distribution", "Compliance", "Approval"],
    e: [
      "Module 3 names three stages. **Distribution**: make the policy accessible to everyone affected. **Comprehension**: confirm users understand what it requires. **Compliance**: monitor adherence and enforce consistently.",
      "The policy reached everyone, so distribution worked. Understanding failed. Policies matter only when they are communicated, **understood**, and followed.",
    ],
  },
  {
    t: SM,
    q: "A department head punishes most staff who break the password policy but quietly excuses two close friends. Which **enforcement principle** is being broken?",
    c: [
      "Apply policy uniformly and impartially",
      "Assign a responsible policy owner",
      "Retire obsolete policy language",
      "Update training after revisions",
    ],
    e: [
      "Module 3's enforcement principles: apply policy **uniformly and impartially**, document violations and responses, provide due process when appropriate, connect consequences to approved policy, and avoid selective or informal enforcement.",
      "The other choices are **review** principles, not enforcement principles.",
    ],
  },
  {
    t: SM,
    q: "Module 3 warns that a policy that is never reviewed gradually becomes a **historical document instead of a working control**. Which practice prevents this?",
    c: [
      "Assigning a policy owner, setting review dates, and tracking changes and approvals",
      "Printing the policy and posting it in every office",
      "Making the policy longer so that it covers every possible future case",
      "Letting each department rewrite the policy whenever it wants",
    ],
    e: [
      "Module 3's review principles: assign a **responsible policy owner**, set **review dates** and revision procedures, track changes and approval history, retire obsolete language, and update training after revisions.",
      "Posting copies helps distribution but does not keep the content current. Uncontrolled rewrites break consistency.",
    ],
  },
  {
    t: SM,
    q: "What does **SETA** stand for?",
    c: [
      "Security Education, Training, and Awareness",
      "Security Evaluation, Testing, and Auditing",
      "Systems Engineering, Technology, and Architecture",
      "Security Enforcement, Tracking, and Accountability",
    ],
    e: [
      "**SETA** is Security Education, Training, and Awareness. Module 3 stresses that SETA is **not one lecture**. It is a continuing program that supports policy, compliance, and behavior change.",
    ],
  },
  {
    t: SM,
    q: "Posters, short videos, email reminders, and phishing alerts sent to every member of the university are examples of which part of SETA?",
    c: ["Awareness", "Training", "Education", "Governance"],
    e: [
      "**Awareness** gives basic information to all members and keeps them mindful of daily expectations and risks. Its aim is that people **remember** the right action at the moment of risk.",
      "Training builds role-specific skills (apply). Education builds conceptual depth (analyze and design).",
    ],
  },
  {
    t: SM,
    q: "Help desk staff practice a step-by-step procedure: identify a suspicious email, report it through the approved channel, isolate the affected device, document the details, and escalate to the security team. Which part of SETA is this?",
    c: ["Training", "Awareness", "Education", "Certification"],
    e: [
      "**Training** develops job-related skills for people with specific responsibilities, such as IT staff, help desk, faculty advisers, and data custodians. It is assessed with hands-on tasks, scenarios, checklists, and exercises.",
      "This sequence is Module 3's own example training exercise.",
    ],
  },
  {
    t: SM,
    q: "Module 3 sums up SETA in one line. Which part supports the **“why,”** which the **“how,”** and which the **“remember to do it”**?",
    c: [
      "Education supports the why, training the how, and awareness the remember to do it",
      "Awareness supports the why, education the how, and training the remember to do it",
      "Training supports the why, awareness the how, and education the remember to do it",
      "Education supports the how, awareness the why, and training the remember to do it",
    ],
    e: [
      "**Education** builds deeper understanding of why controls, policies, and frameworks matter, for professionals and future professionals. **Training** builds the how for specific roles. **Awareness** helps everyone remember to do it.",
    ],
  },
  {
    t: SM,
    q: "Who is the main audience for **security education**, as opposed to awareness or training?",
    c: [
      "Security professionals, IT leaders, policy developers, auditors, and students preparing for these roles",
      "Every member of the organization, including students, staff, contractors, and visitors",
      "Help desk staff and data custodians learning the step-by-step procedures for their jobs",
      "Only new employees during their first week, through posters and short orientation videos",
    ],
    e: [
      "Education aims at deeper professional understanding. It is assessed through interpretive questions, cases, essays, analysis, design tasks, and presentations.",
      "Everyone receives awareness, and role holders such as help desk staff receive training.",
    ],
  },
  {
    t: SM,
    q: "After a training campaign, the click rate on simulated phishing emails drops and more staff report suspicious messages. Which kind of SETA metric is this?",
    c: ["Behavior metric", "Completion metric", "Knowledge metric", "Compliance budget metric"],
    e: [
      "Module 3 lists three kinds of SETA metrics. **Completion**: who finished the required modules. **Knowledge**: can users answer or apply key concepts. **Behavior**: do users report incidents, avoid risky actions, and follow procedures.",
      "Phishing simulation click and report rates show what people **do**, so they are behavior metrics.",
    ],
  },
  {
    t: SM,
    q: "Module 3 defines **blueprint, model, and framework**. Which one is the organization-specific design for the security program?",
    c: ["Blueprint", "Model", "Framework", "Standard"],
    e: [
      "A **blueprint** is the organization-specific design. A **model** is a simplified representation used to reason about security. A **framework** is a recognized structure of categories, controls, or processes.",
    ],
  },
  {
    t: SM,
    q: "A school copies a large company's security framework word for word, including controls for systems the school does not even have. What is wrong with this, according to Module 3?",
    c: [
      "Frameworks are guides, not ready-made templates, and must be adapted to mission, risk, resources, and culture",
      "Frameworks are protected by copyright, so copying one is illegal",
      "Frameworks only apply to companies, never to schools",
      "Nothing is wrong: copying a proven framework exactly is the safest choice",
    ],
    e: [
      "Module 3 says frameworks are **guides, not magic templates**. They must be adapted to the organization's mission, risk, resources, and culture. The review questions ask why frameworks should be adapted rather than copied.",
    ],
  },
  {
    t: SM,
    q: "What is the difference between **ISO/IEC 27001** and **ISO/IEC 27002**?",
    c: [
      "27001 covers setting up, running, and improving an ISMS. 27002 gives control guidance and good practice",
      "27001 covers physical security only. 27002 covers network security only",
      "27001 is a US government framework. 27002 is a European privacy law",
      "27001 lists attack patterns. 27002 lists threat agents",
    ],
    e: [
      "**ISO/IEC 27001** is about establishing, implementing, maintaining, and improving an **Information Security Management System (ISMS)**. **ISO/IEC 27002** gives **control guidance** and good-practice recommendations.",
      "The ISO 27000 series helps organize governance, risk, controls, monitoring, and continual improvement.",
    ],
  },
  {
    t: SM,
    q: "The instructor says students do not need to memorize every NIST publication number. What **should** they understand about NIST guidance?",
    c: [
      "Frameworks give structure and a common language, and NIST documents are detailed implementation references",
      "NIST guidance is a law that every organization in the world must follow",
      "NIST guidance only covers encryption algorithms",
      "NIST guidance replaces the need for an organization to write its own policies",
    ],
    e: [
      "NIST guidance supports security program management, risk assessment and management, security and privacy controls, system security planning, incident response and contingency planning, and managers' responsibilities.",
      "The point is that frameworks provide **structure and a common language**.",
    ],
  },
  {
    t: SM,
    q: "In the **NIST Cybersecurity Framework** as Module 3 presents it, which function means knowing your assets, risks, and context?",
    c: ["Identify", "Protect", "Detect", "Recover"],
    e: [
      "Module 3's five functions: **Identify** (know assets, risk, and context), **Protect** (safeguard critical services), **Detect** (find anomalies and events), **Respond** (act after detection), and **Recover** (restore services and improve).",
      "Module 3 notes that the framework supports both prevention and resilience.",
    ],
  },
  {
    t: SM,
    q: "Which of these is NOT one of the NIST Cybersecurity Framework functions shown in Module 3?",
    c: ["Deter", "Respond", "Protect", "Identify"],
    e: [
      "Module 3 shows **Identify, Protect, Detect, Respond, and Recover**. Deterrence is discussed elsewhere in the course, but it is not one of these functions.",
    ],
  },
  {
    t: SM,
    q: "In Module 3's **spheres of security** diagram, what sits at the very center, protected by the other layers?",
    c: [
      "Protected information assets: data, systems, services, and mission processes",
      "The technology layer: firewalls, encryption, and backups",
      "The outer environment of internal and external threats",
      "The policy layer of rules, authority, and roles",
    ],
    e: [
      "From outside in: the **outer environment** (threats pressing on the organization), the **policy layer**, the **people layer**, the **technology layer**, and at the center the **protected information assets**.",
      "Module 3 says architecture should line up these layers instead of treating controls as isolated purchases.",
    ],
  },
  {
    t: SM,
    q: "Personnel security, physical security, procedures, continuity, and training belong to which **level of controls** in Module 3?",
    c: ["Operational controls", "Managerial controls", "Technical controls", "Compensating controls"],
    e: [
      "Module 3's three levels. **Managerial**: governance, policy, risk management, planning, audit, oversight. **Operational**: personnel security, physical security, procedures, continuity, training. **Technical**: authentication, encryption, firewalls, IDPS, backups, monitoring.",
    ],
  },
  {
    t: SM,
    q: "A university turns on MFA for all accounts, but it never writes an enrollment policy and never trains users, so many people get locked out and others find workarounds. Which teaching point from Module 3 does this show?",
    c: [
      "A control can fail if the control environment around it is weak, since MFA needs managerial and operational support",
      "MFA is really a managerial control, so it should have been rolled out by HR instead of IT",
      "Technical controls work on their own, so the lockouts must come from a faulty MFA product",
      "MFA is too strong a control for a university and should be replaced by longer passwords",
    ],
    e: [
      "Module 3's own example: **MFA is technical, but enrollment policy and user training are managerial and operational supports**. A control can fail when its surrounding control environment is weak.",
    ],
  },
  {
    t: SM,
    q: "Why does Module 3 recommend **defense in depth**?",
    c: [
      "No single control is perfect, so layered controls reduce likelihood, limit impact, and improve recovery",
      "One very strong firewall makes every other control unnecessary",
      "Layering controls is mainly a way to satisfy auditors, not to reduce risk",
      "Defense in depth focuses only on prevention, not on recovery",
    ],
    e: [
      "Module 3 shows layers of policy, awareness, access control, monitoring, and backups, with controls that **complement one another**.",
      "It also says defense in depth supports **resilience, not just prevention**, which is why backups appear as a layer.",
    ],
  },
  {
    t: SM,
    q: "A lecturer works from home on a personal laptop and opens the university's cloud services. What does Module 3's discussion of **deperimeterization** suggest?",
    c: [
      "The traditional inside/outside boundary is blurred, so policy and identity-based controls matter more than location",
      "The lecturer is inside the perimeter because they are a university employee",
      "The lecturer is outside the perimeter, so they should be blocked from all university systems",
      "The firewall alone decides whether the lecturer's access is safe",
    ],
    e: [
      "The traditional perimeter drew a clear line between a trusted internal network and an untrusted external one. Cloud, remote access, mobile devices, and partners **blur** that line.",
      "So **policy and identity-based controls** become more important than location alone.",
    ],
  },
  {
    t: SM,
    q: "What is the **governance gap** in this case?",
    x: "**Case activity** (Module 3): a department stores sensitive student records in shared cloud folders. Access is granted informally by link sharing. There is no review schedule and no data owner approval.",
    c: [
      "No data owner approval, no access review, and no accountable custodian",
      "The department picked the wrong cloud provider",
      "The cloud folders are not large enough for the records",
      "Students were not told their records were stored in the cloud",
    ],
    e: [
      "Governance is about who decides and who is accountable. The expected analysis names the governance gap as **no data owner approval, access review, or accountable custodian**.",
      "The **policy gap** is separate: there is no clear rule for storing and sharing sensitive records in cloud storage.",
    ],
  },
  {
    t: SM,
    q: "Which **control response** best fits this case?",
    x: "**Case activity** (Module 3): a department stores sensitive student records in shared cloud folders. Access is granted informally by link sharing. There is no review schedule and no data owner approval.",
    c: [
      "An ISSP for cloud storage, a SysSP for access permissions, and data classification rules",
      "A new EISP that replaces every existing policy",
      "Banning all cloud services across the university permanently",
      "Telling users to be more careful when sharing links",
    ],
    e: [
      "The expected control response: an **ISSP for cloud storage** (the issue), a **SysSP for access permissions** (the system), and **data classification rules**. It also adds SETA (training on student-data handling, link-sharing risks, and incident reporting) and monitoring (periodic access reviews, audit logs, and compliance checks).",
      "Module 3 says this case shows why security management is more than “telling users to be careful.”",
    ],
  },
  {
    t: SM,
    q: "Which **SETA action** fits this case?",
    x: "**Case activity** (Module 3): a department stores sensitive student records in shared cloud folders. Access is granted informally by link sharing. There is no review schedule and no data owner approval.",
    c: [
      "Training on student-data handling, link-sharing risks, and incident reporting",
      "Buying a larger cloud storage plan for the department",
      "Running periodic access reviews and checking audit logs",
      "Writing a new SysSP for the cloud folders",
    ],
    e: [
      "SETA addresses human behavior, so the SETA response is **training on student-data handling, link-sharing risks, and incident reporting**.",
      "Access reviews and audit logs are the **monitoring** response, and a SysSP is a **policy** control. Both are needed, but neither is SETA.",
    ],
  },
  {
    t: SM,
    q: "For this activity, which type of policy should students draft?",
    x: "**Mini-policy activity** (Module 3): the university wants to reduce account compromise in the LMS. Recent incidents involve password reuse, shared accounts, and delayed incident reporting. Students must write a short policy covering its purpose, who is covered, at least three user responsibilities, one reporting requirement, and one enforcement or compliance statement.",
    c: [
      "An Issue-Specific Security Policy for LMS account use",
      "An Enterprise Information Security Policy for the whole university",
      "A disaster recovery plan for the LMS servers",
      "A security awareness poster about strong passwords",
    ],
    e: [
      "The activity asks for a short **issue-specific** policy statement for LMS account use. It targets one issue (LMS accounts) with practical rules for users.",
      "An EISP is too broad. A DR plan is about restoring systems, not account use. A poster is an awareness tool, not a policy.",
    ],
  },
  {
    t: SM,
    q: "Which sentence would serve as the **reporting requirement** in this policy?",
    x: "**Mini-policy activity** (Module 3): the university wants to reduce account compromise in the LMS. Recent incidents involve password reuse, shared accounts, and delayed incident reporting. Students must write a short policy covering its purpose, who is covered, at least three user responsibilities, one reporting requirement, and one enforcement or compliance statement.",
    c: [
      "Users must report any suspected compromise of their LMS account to the IT help desk within 24 hours",
      "Users must not share their LMS account with any other person",
      "This policy applies to all students, faculty, and staff with LMS accounts",
      "Violations of this policy may lead to suspension of LMS access",
    ],
    e: [
      "A **reporting requirement** tells users what to report, to whom, and how fast. It also tackles the **delayed reporting** problem named in the scenario.",
      "The other sentences are a user responsibility, a statement of who is covered, and an enforcement statement.",
    ],
  },
  {
    t: SM,
    q: "Why is **top-down support** from management important for implementing information security?",
    c: [
      "It gives security the direction, authority, resources, and accountability to be enforced and sustained",
      "Senior managers are the only people with enough system rights to install security software",
      "Top-down support removes the need for user training, since staff simply follow orders",
      "Attackers can see when management is not involved, so they target those organizations first",
    ],
    e: [
      "Module 3 says security without management support often becomes **fragmented or ignored**. Management sets priorities and acceptable risk, approves policies, supports roles and staffing, requires reporting, and ensures consistency across the organization.",
    ],
  },
];

// ───────────────────────── Module 4: Risk Management ─────────────────────────
const M4 = [
  {
    t: RM,
    q: "How does Module 4 define **risk**?",
    c: [
      "The potential loss when a threat can exploit a vulnerability that affects an asset",
      "Any weakness found in a system, whether or not anything could exploit it",
      "The safeguard put in place to reduce likelihood or impact",
      "The loss that has already happened after an attack",
    ],
    e: [
      "Module 4 defines **risk** as the potential loss when a threat can exploit a vulnerability affecting an asset. The slide sums it up: risk exists where **value, weakness, and possible harm** meet.",
      "The second choice is a vulnerability and the third is a control. Risk is about **potential** loss, not loss that has already happened.",
    ],
  },
  {
    t: RM,
    q: "A university turns on MFA and encrypts its student database. Some chance of a breach still remains. What is this remaining risk called?",
    c: ["Residual risk", "Risk appetite", "Inherent vulnerability", "Transferred risk"],
    e: [
      "**Residual risk** is the risk that remains after controls are applied. Module 4 says it must be understood, monitored, and either accepted or treated further.",
      "The goal is **acceptable** risk, not an imaginary zero risk.",
    ],
  },
  {
    t: RM,
    q: "What is the correct order of the five steps in Module 4's **risk management framework**?",
    c: [
      "Prepare → assess → evaluate → treat → monitor",
      "Assess → prepare → treat → evaluate → monitor",
      "Treat → assess → prepare → monitor → evaluate",
      "Prepare → treat → assess → monitor → evaluate",
    ],
    e: [
      "**Prepare**: define context, scope, assets, assumptions, and criteria. **Assess**: identify and analyze risks using evidence. **Evaluate**: prioritize risks against appetite and tolerance. **Treat**: select and carry out risk responses. **Monitor**: review changes, controls, and residual risk.",
      "Module 4 adds that risk management is **not a one-time activity**. It is a continuing management cycle.",
    ],
  },
  {
    t: RM,
    q: "In which step of the risk management framework are risks **prioritized against risk appetite and tolerance**?",
    c: ["Evaluate", "Prepare", "Assess", "Monitor"],
    e: [
      "**Evaluate** compares the analyzed risks against the organization's appetite and tolerance to decide which matter most.",
      "**Assess** identifies and analyzes the risks before they are compared. **Prepare** sets the criteria in advance. **Monitor** comes after treatment.",
    ],
  },
  {
    t: RM,
    q: "Among Module 4's **communities of interest**, which group defines the mission, risk appetite, priorities, accountability, and resources?",
    c: ["Management", "Information security", "Information technology", "External auditors"],
    e: [
      "**Management** defines mission, risk appetite, priorities, accountability, and resources. **Information security** identifies risks, recommends controls, monitors risk posture, and reports findings. **Information technology** maintains systems, implements controls, provides technical evidence, and supports recovery.",
      "Risk decisions need business context, security expertise, and operational realism.",
    ],
  },
  {
    t: RM,
    q: "Which community of interest **maintains systems, implements controls, provides technical evidence, and supports recovery**?",
    c: ["Information technology", "Information security", "Management", "Legal counsel"],
    e: [
      "This is the **information technology** community. Information security identifies risks and recommends controls, but IT is usually the group that runs the systems and puts the controls in place.",
    ],
  },
  {
    t: RM,
    q: "A **risk management policy** lists the rating scales, documentation, review schedule, and escalation rules to use. Which part of the policy is this?",
    c: ["Method", "Purpose", "Scope", "Responsibilities"],
    e: [
      "Module 4's four parts. **Purpose**: why risk management is needed and how it supports the organization. **Scope**: covered systems, units, data, services, and third parties. **Responsibilities**: owners, assessors, approvers, custodians, and reporting lines. **Method**: rating scales, documentation, review schedule, and escalation rules.",
      "A policy makes risk management **repeatable instead of informal**.",
    ],
  },
  {
    t: RM,
    q: "What is the difference between **risk appetite** and **risk tolerance**?",
    c: [
      "Appetite is the general risk accepted to meet the mission. Tolerance is the threshold for one specific risk or asset",
      "Appetite is set by IT staff for each system. Tolerance is set for the whole sector by outside regulators",
      "Appetite applies only to financial risk. Tolerance applies only to technical and security risk",
      "They mean the same thing: both describe how much risk the organization will accept overall",
    ],
    e: [
      "**Risk appetite** is the broad, organization-wide willingness to accept risk. **Risk tolerance** is narrower: the acceptable variation or threshold for one particular risk, process, or asset.",
    ],
  },
  {
    t: RM,
    q: "A university can live with its news blog being down for a few hours, but not with the enrollment system being down during registration. Which concept does this example show?",
    c: [
      "Risk tolerance differs between assets, so not all systems deserve the same control strength",
      "The blog has a higher risk appetite than the enrollment system",
      "Both systems should get the same protection, since all downtime is equally harmful",
      "The blog should be terminated as a risk because it is less important",
    ],
    e: [
      "This is Module 4's own example of **risk tolerance**: the acceptable downtime threshold is different for each asset. The lesson is that **not all systems deserve the same control strength**.",
      "Appetite is organization-wide, not per system. Nothing in the example suggests getting rid of the blog.",
    ],
  },
  {
    t: RM,
    q: "When establishing the **risk context**, which question belongs under **criteria**?",
    c: [
      "How will likelihood, impact, and priority be rated?",
      "What system, process, unit, or data set is being assessed?",
      "Who owns the asset, uses it, or is affected if it fails?",
      "What staffing, budget, or deadline assumptions matter?",
    ],
    e: [
      "Module 4's four parts of risk context. **Boundaries**: what is being assessed. **Assumptions**: technology, staffing, budget, deadline, or compliance assumptions. **Criteria**: how likelihood, impact, and priority are rated. **Stakeholders**: who owns, uses, operates, or is affected.",
      "Good assessment begins with clear scope.",
    ],
  },
  {
    t: RM,
    q: "The enrollment, payroll, and grading **processes** are listed in a university's asset inventory. Which kind of asset does Module 4 call these?",
    c: ["Process assets", "Information assets", "System assets", "Physical assets"],
    e: [
      "Module 4 lists three kinds of assets. **Information assets**: student records, research data, credentials, reports, logs, IP. **System assets**: servers, endpoints, network devices, applications, databases, cloud services. **Process assets**: enrollment, payroll, grading, procurement, incident response, academic services.",
      "Module 4 adds: “You cannot protect what you have not identified.”",
    ],
  },
  {
    t: RM,
    q: "Which of these is NOT one of Module 4's **value factors** for valuing an asset?",
    c: [
      "How many employees personally enjoy using it",
      "Mission importance",
      "Legal exposure",
      "Replacement cost",
    ],
    e: [
      "The value factors are **mission importance, sensitivity, replacement cost, legal exposure, and reputation impact**.",
      "How much people like using a system does not measure the harm its loss would cause.",
    ],
  },
  {
    t: RM,
    q: "Under Module 4's asset classification, which level fits the **enrollment system during registration week**?",
    c: ["Critical", "Public", "Internal", "Confidential"],
    e: [
      "**Critical** assets are essential to mission, safety, compliance, continuity, or trust. Enrollment during registration is mission-essential.",
      "**Public** is for general release. **Internal** is operational information for authorized institutional use. **Confidential** is sensitive information that needs controlled access. Classification helps decide protection strength and handling rules.",
    ],
  },
  {
    t: RM,
    q: "A list of **individual students' grades and medical excuse letters** would most likely be classified as:",
    c: ["Confidential", "Public", "Internal", "Obsolete"],
    e: [
      "**Confidential** information is sensitive and requires controlled access and handling. Personal grades and medical documents fit.",
      "Public information is meant for general release. Internal information is routine operational data that still needs authorization but is not especially sensitive.",
    ],
  },
  {
    t: RM,
    q: "A faculty member leaves a university laptop on a jeepney. Which kind of threat is this in Module 4's threat identification?",
    c: ["Human accidental", "Human intentional", "Technical", "Environmental"],
    e: [
      "Module 4 lists four kinds of threats. **Human intentional**: fraud, theft, sabotage, misuse, espionage, unauthorized access. **Human accidental**: error, misconfiguration, lost devices, accidental disclosure. **Technical**: hardware failure, software defects, obsolescence, service outage. **Environmental**: fire, flood, power disruption, typhoon, facility damage.",
      "A lost device is a human accident. Threat lists should reflect the organization's real environment.",
    ],
  },
  {
    t: RM,
    q: "An audit finds that nobody has ever tested whether the backups can actually be restored, and system changes go live without any approval workflow. Which kind of **vulnerability** is this?",
    c: ["Process gaps", "Technical gaps", "People gaps", "Physical gaps"],
    e: [
      "Module 4's four kinds of vulnerabilities. **Technical**: unpatched systems, weak passwords, open ports, insecure configurations. **Process**: no approval workflow, no backup test, unclear reporting, weak change control. **People**: low awareness, excessive privilege, shared accounts, weak accountability. **Physical**: unlocked rooms, poor power protection, unsafe storage, weak access control.",
    ],
  },
  {
    t: RM,
    q: "Several office staff share one login, and many users have admin rights they do not need. Which kind of vulnerability is this?",
    c: ["People gaps", "Process gaps", "Technical gaps", "Environmental gaps"],
    e: [
      "Module 4 places **excessive privilege, shared accounts**, low awareness, and weak accountability under **people gaps**.",
      "Environmental is a kind of threat in Module 4, not a kind of vulnerability.",
    ],
  },
  {
    t: RM,
    q: "Module 4 warns that **vulnerabilities are not the same as threats**. Which item on a risk worksheet is a **vulnerability**?",
    c: [
      "The server room door has no lock",
      "A typhoon may hit the campus this season",
      "Ransomware gangs are targeting universities",
      "A disgruntled former employee",
    ],
    e: [
      "A **vulnerability** is a weakness or gap that can be exploited or triggered. An unlocked door is a physical gap.",
      "The typhoon, the ransomware gangs, and the former employee are all **threats** or threat agents, the possible causes of harm.",
    ],
  },
  {
    t: RM,
    q: "Logging, monitoring, intrusion detection, audit review, and alerts are examples of which type of control?",
    c: ["Detective", "Preventive", "Corrective", "Compensating"],
    e: [
      "Module 4's control types. **Preventive**: stop or reduce the chance of an event (MFA, training, patching, access rules). **Detective**: identify events (logging, monitoring, IDS, audit review, alerts). **Corrective**: limit damage and restore (backups, incident response, repair, account reset). **Compensating**: an alternative used when the preferred control is not feasible.",
    ],
  },
  {
    t: RM,
    q: "An old laboratory system cannot support MFA. Instead, the university places it on an isolated network segment and adds extra monitoring. What type of control is this?",
    c: ["Compensating", "Preventive", "Corrective", "Detective"],
    e: [
      "A **compensating** control is an alternative used when the preferred control is not feasible. MFA cannot be used, so other measures make up for it.",
      "Isolation and monitoring are preventive and detective in nature, but they are classed as compensating because they **replace** a control that could not be applied.",
    ],
  },
  {
    t: RM,
    q: "During a review, an assessor finds a written backup policy, but the backups have failed every night for six months. How should this affect the risk rating?",
    c: [
      "Rate the risk based on controls that actually work, so the backup control should count as ineffective",
      "Count the backup control as effective, since the policy exists",
      "Ignore backups entirely, since they are corrective rather than preventive",
      "Lower the risk rating, since the failures show monitoring is working",
    ],
    e: [
      "Module 4 says to **assess risk based on controls that actually work, not controls that merely exist on paper**. A policy for failing backups gives no real protection.",
    ],
  },
  {
    t: RM,
    q: "In Module 4, what two factors are combined to produce a **risk rating**?",
    c: ["Likelihood and impact", "Cost and benefit", "Appetite and tolerance", "Threat and control"],
    e: [
      "**Likelihood** is how probable it is that the threat exploits the vulnerability. **Impact** is the harm if it happens, across operations, finance, legal, safety, and trust. They are combined using qualitative or quantitative scales.",
      "High impact with high likelihood usually demands urgent action.",
    ],
  },
  {
    t: RM,
    q: "A small IT team rates each risk as Low, Medium, or High because it needs a fast, practical first assessment. Which analysis approach is this?",
    c: ["Qualitative", "Quantitative", "Hybrid", "Forensic"],
    e: [
      "**Qualitative** analysis uses descriptive ratings such as low, medium, and high. It is fast and practical for early assessment.",
      "**Quantitative** analysis uses numbers such as money, frequency, or expected loss. **Hybrid** combines numbers with professional judgment and business context.",
    ],
  },
  {
    t: RM,
    q: "An analyst estimates that a data breach would cost about ₱2,000,000 and might happen once every five years, then adjusts the estimate with the registrar's judgment about reputational damage. Which analysis approach is this?",
    c: ["Hybrid", "Qualitative", "Quantitative only", "Termination"],
    e: [
      "**Hybrid** analysis combines numeric estimates with professional judgment and business context. The analyst uses money and frequency figures and then adds the registrar's judgment.",
      "Module 4 says the best method is the one that supports clear, defensible decisions.",
    ],
  },
  {
    t: RM,
    q: "In this **risk register** row, which field is “No MFA for admins”?",
    x: "**Risk register example** (Module 4): Enrollment database. Unauthorized access. No MFA for admins. Medium / High. Implement MFA + review accounts. IT Director / end of term.",
    c: ["Vulnerability", "Threat", "Treatment", "Asset"],
    e: [
      "The register's fields are **Asset** (enrollment database), **Threat** (unauthorized access), **Vulnerability** (no MFA for admins), **Likelihood / Impact** (medium / high), **Treatment** (implement MFA and review accounts), and **Owner / Due date** (IT Director / end of term).",
      "“No MFA for admins” is the weakness that lets the threat succeed.",
    ],
  },
  {
    t: RM,
    q: "Why does a risk register include an **owner and due date** for each risk?",
    c: [
      "To make someone accountable for the treatment and set when it must be done",
      "To record who discovered the vulnerability so they can be rewarded",
      "To show which attacker is most likely to exploit the risk",
      "To replace the need for management approval",
    ],
    e: [
      "The owner and due date answer “**Who is accountable?**” The register documents the whole evidence chain, from asset to threat to vulnerability to rating to treatment, and ends with someone responsible for acting on it.",
    ],
  },
  {
    t: RM,
    q: "During **risk evaluation**, an assessor finds a risk that goes beyond the organization's tolerance and that IT cannot fix with its own budget. What should happen next?",
    c: [
      "Escalate it to decision-makers with evidence and options",
      "Accept the risk quietly, since IT cannot afford to fix it",
      "Delete it from the register so the report looks better",
      "Wait for an incident to prove the risk is real",
    ],
    e: [
      "Module 4's evaluation steps: **Compare** risks against appetite, tolerance, and priorities. **Prioritize** so resources go to the biggest exposures first. **Escalate** unacceptable risks to decision-makers with evidence and options. **Document** the decision, rationale, owner, action, and residual risk.",
      "Evaluation connects technical findings to management decisions.",
    ],
  },
  {
    t: RM,
    q: "A university buys cyber insurance to cover the financial losses of a possible data breach. Which **risk treatment** is this?",
    c: ["Transference", "Mitigation", "Acceptance", "Termination"],
    e: [
      "**Transference** shifts part of the risk to another party through insurance, contracts, outsourcing, SLAs, or warranties.",
      "Module 4 warns that **transferring risk does not transfer accountability completely**. The university is still responsible for protecting the data.",
    ],
  },
  {
    t: RM,
    q: "An old public web server runs software the vendor no longer supports. Instead of patching it again, the university shuts it down and moves its content elsewhere. Which **risk treatment** is this?",
    c: ["Termination", "Mitigation", "Transference", "Acceptance"],
    e: [
      "**Termination** avoids the risk by stopping the risky activity, system, or process when its value does not justify the exposure. Module 4 uses this case as its example: retiring an obsolete public server can be safer than patching an unsupported system.",
    ],
  },
  {
    t: RM,
    q: "A minor risk would cost far more to reduce than the harm it could cause, and it is within tolerance. Management signs off to live with it. Which **risk treatment** is this?",
    c: ["Acceptance", "Termination", "Mitigation", "Transference"],
    e: [
      "**Acceptance** means formally accepting a risk when it is within tolerance or not cost-effective to reduce. Management chooses to live with the residual risk because it is low, unavoidable, or not worth reducing further.",
      "Note the word **formally**: acceptance is a documented management decision, not just ignoring the risk.",
    ],
  },
  {
    t: RM,
    q: "Adding MFA, encryption, and staff training to lower the chance and impact of a breach is which **risk treatment**?",
    c: ["Mitigation", "Transference", "Acceptance", "Termination"],
    e: [
      "**Mitigation** reduces likelihood or impact through controls. These can be administrative (policies, training, audit), technical (MFA, encryption, patching, EDR, logging), or physical (locks, CCTV, guards, UPS).",
      "Module 4 notes that mitigation **reduces risk but rarely eliminates it**.",
    ],
  },
  {
    t: RM,
    q: "The university outsources payroll processing to a vendor, and the vendor is later breached. What does Module 4 say about the university's position?",
    c: [
      "Transferring risk does not transfer accountability completely, so the university still answers for the data",
      "The university has no responsibility at all, since the risk was fully transferred",
      "The breach proves outsourcing is always a form of risk termination",
      "Only the vendor's insurance company can be held accountable",
    ],
    e: [
      "Outsourcing shifts part of the financial or operational burden, but Module 4 says **“transferring risk does not transfer accountability completely.”** The data still belongs to the university's staff, and the university chose the vendor.",
    ],
  },
  {
    t: RM,
    q: "Module 4 groups mitigation controls into three types. Locks, CCTV, guards, fire suppression, UPS, and secure storage belong to which type?",
    c: ["Physical", "Administrative", "Technical", "Compensating"],
    e: [
      "**Administrative**: policies, standards, procedures, awareness, training, audit, governance. **Technical**: MFA, encryption, patching, filtering, EDR, logging, segmentation. **Physical**: locks, CCTV, guards, fire suppression, UPS, secure storage.",
    ],
  },
  {
    t: RM,
    q: "What does Module 4 say is the real **goal** of risk treatment?",
    c: [
      "Acceptable risk, not an imaginary zero risk",
      "Zero risk, reached by adding controls until nothing is left",
      "Transferring every risk to insurers and vendors",
      "Treating every risk the same way so the program is consistent",
    ],
    e: [
      "Module 4 says: **“The goal is acceptable risk, not imaginary zero risk.”** Residual risk always remains and must be understood, monitored, and accepted or treated further.",
    ],
  },
  {
    t: RM,
    q: "In a **cost-benefit analysis** for a new security control, which item belongs on the **cost** side?",
    c: [
      "Staff training time and the extra steps users must take to log in",
      "Faster recovery of services after an incident",
      "A lower likelihood of a data breach occurring",
      "Better compliance with data privacy regulations",
    ],
    e: [
      "Module 4's costs: purchase, implementation, staffing, **training**, downtime, maintenance, and **usability impact**. Benefits: reduced likelihood, reduced impact, faster recovery, compliance, trust, and continuity.",
      "The decision question: does the control reduce risk enough to justify its cost and operational effect? Security investment should be **defensible, not arbitrary**.",
    ],
  },
  {
    t: RM,
    q: "Which risk methodology uses a structured model to estimate **loss event frequency and loss magnitude**?",
    c: ["FAIR", "OCTAVE", "ISO 27005", "NIST RMF"],
    e: [
      "**FAIR** estimates loss event frequency and loss magnitude. **OCTAVE** focuses on organizational risk, assets, threats, vulnerabilities, and security practices. **ISO 27005** gives risk management guidance within an ISMS. **NIST RMF** organizes risk management through categorization, controls, assessment, authorization, and monitoring.",
      "Module 4 says these models organize the same goal: better risk-informed decisions.",
    ],
  },
  {
    t: RM,
    q: "Which methodology organizes security and privacy risk management through **categorization, controls, assessment, authorization, and monitoring**?",
    c: ["NIST RMF", "FAIR", "OCTAVE", "CAPEC"],
    e: [
      "This is the **NIST Risk Management Framework**.",
      "CAPEC is a catalog of attack patterns (from Module 2), not a risk management methodology.",
    ],
  },
  {
    t: RM,
    q: "Which methodology provides guidance for information security risk management **within an ISMS context**?",
    c: ["ISO 27005", "FAIR", "NIST RMF", "OCTAVE"],
    e: [
      "**ISO 27005** is the ISO standard for information security risk management. It fits inside the ISMS described by ISO/IEC 27001.",
    ],
  },
  {
    t: RM,
    q: "Module 4 says “a risk that is not communicated clearly often remains untreated.” What does good **risk communication** involve?",
    c: [
      "Translating technical findings into business impact, options, and recommendations",
      "Sending the full technical scan output to senior management without comment",
      "Sharing risks only with the IT team so as not to worry management",
      "Describing every risk as critical so that it gets funded",
    ],
    e: [
      "Risk communication turns technical findings into **business impact, options, and recommendations** that decision-makers can act on.",
      "Raw scan output is hard for managers to use. Hiding risks or exaggerating them both lead to poor decisions.",
    ],
  },
  {
    t: RM,
    q: "When should risks be **reassessed**, according to Module 4?",
    c: [
      "When systems, threats, regulations, or mission priorities change",
      "Only after a major breach has happened",
      "Only once, when the system is first installed",
      "Only when an external auditor requests it",
    ],
    e: [
      "Module 4 says to **review** and reassess risks when systems, threats, regulations, or mission priorities change, and to **monitor** control performance, environment changes, incidents, and emerging threats.",
      "This reflects the point that risk management is a continuing cycle.",
    ],
  },
  {
    t: RM,
    q: "What question does **risk management** help this university answer?",
    x: "**Opening scenario** (Module 4): the enrollment portal stores student information and supports enrollment transactions. It faces phishing, unauthorized access, ransomware, data leakage, and service outage. The university has limited staff, a limited budget, academic deadlines, and public trust to protect.",
    c: [
      "What matters most, what could go wrong, and what should be done first",
      "How to remove every threat before the next enrollment period",
      "Which single security product will solve all five threats",
      "Whether to stop offering online enrollment altogether",
    ],
    e: [
      "With limited staff and budget, the university cannot handle everything at once. Module 4 says risk management asks **what matters most, what could go wrong, and what should we do first**.",
      "The design principle: security spending should reduce **unacceptable** risk, not chase every possible fear.",
    ],
  },
  {
    t: RM,
    q: "Which is the best **risk statement** according to Module 4's risk-map debrief?",
    c: [
      "Because admin accounts on the enrollment database lack MFA, phishing attackers could take them over and expose student records",
      "The enrollment database is at high risk and needs better protection this term",
      "Hackers are dangerous, so the university needs more security tools and more staff",
      "Install MFA on every system and account in the university as soon as possible",
    ],
    e: [
      "A good risk statement names the **asset, threat, vulnerability, and impact in one clear sentence**. The first choice names all four: enrollment database, phishing attackers, no MFA, and exposed student records.",
      "The others are vague, or they jump straight to a control without stating the risk.",
    ],
  },
  {
    t: RM,
    q: "In the risk-map debrief, what makes a **good control** recommendation?",
    c: [
      "It matches the actual weakness and reduces likelihood or impact",
      "It is the most expensive option available",
      "It is the newest technology on the market",
      "It addresses a different asset from the one assessed",
    ],
    e: [
      "Module 4 says a good control **matches the actual weakness** and reduces likelihood or impact. Good documentation also includes the owner, priority, rationale, and residual risk.",
      "Professional risk analysis is evidence-based, prioritized, and understandable.",
    ],
  },
];

// ───────────────────────── Module 5: Incident Response and Contingency Planning ─────────────────────────
const M5 = [
  {
    t: IR,
    q: "Which four plans does Module 5 group under **contingency planning**?",
    c: [
      "Incident response, disaster recovery, business continuity, and crisis management",
      "Risk assessment, risk treatment, risk monitoring, and risk acceptance",
      "Awareness, training, education, and certification",
      "Prevention, detection, encryption, and authentication",
    ],
    e: [
      "Contingency planning covers **incident response** (detect, analyze, contain, recover from security incidents), **disaster recovery** (restore systems and infrastructure after major disruption), **business continuity** (keep essential operations going), and **crisis management** (communication, leadership, safety, and decisions under pressure).",
      "Module 5 says these plans must work together during a real disruption.",
    ],
  },
  {
    t: IR,
    q: "In one sentence, what is the difference between **incident response** and **contingency planning**?",
    x: "**Opening scenario** (Module 5): during enrollment week, several workstations display a ransom note and shared files become inaccessible. Enrollment documents, advising records, finance processing, and the help desk are all affected.",
    c: [
      "Incident response asks what to do now; contingency planning asks how to keep the mission alive",
      "Incident response is for natural disasters; contingency planning is for cyberattacks",
      "Incident response is written after an event; contingency planning is written during it",
      "Incident response is a management task; contingency planning is a purely technical task",
    ],
    e: [
      "Module 5's opening scenario ends with this line: **incident response asks what to do now; contingency planning asks how to keep the mission alive**.",
      "Here the IR team contains the ransomware, while the wider contingency plans keep enrollment, advising, and finance running and get systems back.",
    ],
  },
  {
    t: IR,
    q: "While IT restores the encrypted systems, staff switch to paper enrollment forms and a temporary email address so students can still enroll. Which plan does this belong to?",
    x: "**Opening scenario** (Module 5): during enrollment week, several workstations display a ransom note and shared files become inaccessible. Enrollment documents, advising records, finance processing, and the help desk are all affected.",
    c: ["Business continuity plan", "Disaster recovery plan", "Incident response plan", "Crisis management plan"],
    e: [
      "**Business continuity** keeps essential operations going when normal systems or facilities are unavailable, using workarounds such as manual processing, alternate tools, alternate locations, and alternate communication channels.",
      "Restoring the systems themselves is **disaster recovery**. Containing the ransomware is **incident response**.",
    ],
  },
  {
    t: IR,
    q: "Which plan answers the question **“How do we restore servers and networks?”**",
    c: ["Disaster Recovery Plan", "Business Continuity Plan", "Incident Response Plan", "Crisis Management Plan"],
    e: [
      "Module 5's table of plans. **Incident Response Plan**: security event detection and containment (“How do we handle malware or account compromise?”). **Disaster Recovery Plan**: IT system and infrastructure restoration (“How do we restore servers and networks?”). **Business Continuity Plan**: continuation of critical processes (“How do we continue teaching or enrollment?”). **Crisis Management Plan**: leadership, communication, safety, reputation (“Who communicates to stakeholders?”).",
    ],
  },
  {
    t: IR,
    q: "Which plan answers the question **“Who communicates to stakeholders?”**",
    c: ["Crisis Management Plan", "Disaster Recovery Plan", "Incident Response Plan", "Business Continuity Plan"],
    e: [
      "The **Crisis Management Plan** covers leadership, communication, safety, and reputation. It defines who decides, who approves messages, and who coordinates outside support.",
      "Module 5 warns that **poor communication can turn a technical incident into an institutional crisis**.",
    ],
  },
  {
    t: IR,
    q: "Module 5 says **“the worst time to write a plan is during the incident.”** Which benefit of contingency planning does this mainly support?",
    c: [
      "Reducing confusion, since roles and steps are set in advance",
      "Lowering the cost of security tools and services",
      "Removing the need for backups and restore tests",
      "Making incidents less likely to happen in the first place",
    ],
    e: [
      "Module 5 lists four reasons contingency planning matters: it **reduces confusion**, **protects the mission**, **preserves evidence**, and **supports trust**.",
      "A plan written in advance means people know their roles before stress and confusion take over. The roadmap's design principle says: plans must be written before emotions and confusion take over.",
    ],
  },
  {
    t: IR,
    q: "What is the correct order of the **contingency planning lifecycle**?",
    c: [
      "Develop → train → test → respond → improve",
      "Respond → develop → improve → train → test",
      "Test → develop → respond → train → improve",
      "Develop → respond → test → improve → train",
    ],
    e: [
      "**Develop** policies, procedures, roles, and recovery strategies. **Train** responders, users, managers, and communication teams. **Test** with tabletop, technical, and functional exercises. **Respond** during actual incidents. **Improve** based on lessons learned and changes.",
      "Module 5: a plan is only credible when it is **trained, tested, and maintained**.",
    ],
  },
  {
    t: IR,
    q: "What question does a **Business Impact Analysis (BIA)** answer?",
    c: [
      "What must be restored first, and why?",
      "Who caused the incident, and how should they be punished?",
      "Which security product should the organization buy next?",
      "How many employees completed security awareness training?",
    ],
    e: [
      "A BIA determines which business processes are critical and what happens when they fail. It looks at impacts on operations, finance, legal, safety, reputation, compliance, and trust, and identifies recovery time, recovery point, dependencies, workarounds, and priorities.",
    ],
  },
  {
    t: IR,
    q: "Which recovery objective measures **how much data loss is acceptable**, expressed in time?",
    c: [
      "Recovery Point Objective (RPO)",
      "Recovery Time Objective (RTO)",
      "Maximum Tolerable Downtime (MTD)",
      "Mean Time Between Failures (MTBF)",
    ],
    e: [
      "**RPO** is how much data loss is acceptable, measured in time. **RTO** is how long a process or system can be down before the impact becomes unacceptable. **MTD** is the longest outage the organization can withstand.",
      "MTBF is a reliability measure, not one of Module 5's recovery objectives.",
    ],
  },
  {
    t: IR,
    q: "The grading system is backed up **once a day at midnight**. The registrar decides the system must not lose more than **4 hours** of grade entries. What does this mean?",
    c: [
      "The RPO is 4 hours, so daily backups are not frequent enough to meet it",
      "The RTO is 4 hours, so the system must be restored within 4 hours",
      "The MTD is 4 hours, so daily backups are more than enough",
      "The RPO is 24 hours, since that matches the backup schedule",
    ],
    e: [
      "A limit on how much **data** can be lost is the **RPO**. If the system fails at 11 PM, the last backup is from midnight the night before, so almost 23 hours of grades would be lost, far more than 4 hours.",
      "To meet a 4-hour RPO, backups or replication must happen at least every 4 hours. The RPO comes from the business need, not from whatever the current backup schedule happens to be.",
    ],
  },
  {
    t: IR,
    q: "The BIA finds that the online payment system can be **down for at most 6 hours** before enrollment is seriously harmed. Which recovery objective is this?",
    c: [
      "Recovery Time Objective (RTO)",
      "Recovery Point Objective (RPO)",
      "Risk appetite",
      "Residual risk",
    ],
    e: [
      "**RTO** is how long a process or system can be down before the impact is unacceptable. It is a limit on **downtime**, not on data loss.",
      "Module 5 says recovery objectives translate mission needs into technical targets. A 6-hour RTO tells IT how fast restoration must be.",
    ],
  },
  {
    t: IR,
    q: "How should the **RTO** of a system relate to the organization's **Maximum Tolerable Downtime (MTD)** for the process it supports?",
    c: [
      "The RTO should be no longer than the MTD, so recovery ends before the outage becomes intolerable",
      "The RTO should be longer than the MTD, so the recovery team has room for unexpected delays",
      "The RTO and MTD are unrelated, since IT sets one and the business units set the other",
      "The MTD should always be set to zero, so the RTO does not need to be defined at all",
    ],
    e: [
      "**MTD** is the longest outage the organization can withstand. The **RTO** is the recovery target. If the target were longer than the MTD, the plan would accept an outage the organization cannot survive.",
    ],
  },
  {
    t: IR,
    q: "A **contingency planning policy** states who approves the plans and who may **activate emergency procedures**. Which part of the policy is this?",
    c: ["Authority", "Scope", "Roles", "Review"],
    e: [
      "Module 5's four parts. **Authority**: who approves plans and activates emergency procedures. **Scope**: which systems, processes, facilities, vendors, and units are covered. **Roles**: who leads, communicates, restores, documents evidence, and coordinates. **Review**: how often plans are tested, updated, audited, and communicated.",
      "Module 5: **policy gives response teams the authority to act**.",
    ],
  },
  {
    t: IR,
    q: "What is the correct order of Module 5's main **incident response phases**?",
    c: [
      "Prepare → detect → analyze → contain → recover",
      "Detect → prepare → contain → analyze → recover",
      "Analyze → detect → recover → prepare → contain",
      "Contain → detect → analyze → prepare → recover",
    ],
    e: [
      "**Prepare** (policies, tools, contacts, playbooks, training, logging), **Detect** (reports, alerts, logs, monitoring), **Analyze** (confirm scope, cause, affected assets, severity, evidence), **Contain** (limit spread), and **Recover** (restore trusted systems).",
      "Module 5 places **eradication** between containment and recovery, and ends with post-incident lessons learned.",
    ],
  },
  {
    t: IR,
    q: "The help desk suddenly gets many more calls, backups start failing, and the finance team notices numbers that do not match. Which type of incident **detection source** is this?",
    c: ["Operational indicators", "Technical alerts", "User reports", "Forensic reports"],
    e: [
      "Module 5 lists three detection sources. **User reports**: pop-ups, slow systems, missing files, suspicious emails, login alerts. **Technical alerts**: EDR, antivirus, IDS/IPS, firewall, SIEM, authentication anomalies. **Operational indicators**: help desk surge, service outage, unusual traffic, failed backups, data mismatch.",
      "Detection depends on both technology and people reporting quickly.",
    ],
  },
  {
    t: IR,
    q: "During **triage**, a responder asks: “Is this really an incident, a false alarm, or normal operation?” Which triage step is this?",
    c: ["Confirm", "Scope", "Severity", "Evidence"],
    e: [
      "Module 5's triage steps. **Confirm**: incident, false alarm, or normal operation. **Scope**: which users, systems, accounts, data, networks, and services are affected. **Severity**: rate urgency by impact, spread, sensitivity, safety, compliance, and mission. **Evidence**: preserve logs, screenshots, timestamps, files, and notes.",
      "Good triage prevents **overreaction and underreaction**.",
    ],
  },
  {
    t: IR,
    q: "Isolating infected hosts, disabling compromised accounts, and blocking malicious addresses are part of which incident response activity?",
    c: ["Containment", "Eradication", "Recovery", "Preparation"],
    e: [
      "**Containment** limits spread and prevents more damage: isolate hosts, disable accounts, block indicators, segment traffic, pause services if needed.",
      "**Eradication** removes the cause: malware, the vulnerability, compromised credentials, unauthorized access. **Recovery** restores trusted systems.",
    ],
  },
  {
    t: IR,
    q: "After containment, the team removes the malware, patches the exploited vulnerability, and resets all compromised passwords. Which activity is this?",
    c: ["Eradication", "Containment", "Recovery", "Detection"],
    e: [
      "**Eradication** removes malware, closes the vulnerability, resets credentials, patches systems, and removes unauthorized access, so the attacker's foothold is gone before systems return to service.",
    ],
  },
  {
    t: IR,
    q: "A technician wants to restart all the affected servers right away and declare the incident over. Why does Module 5 say this is not enough for **recovery**?",
    c: [
      "Recovery must restore trust: validate integrity, monitor closely, and return services carefully",
      "Servers should never be restarted after an incident, only replaced with new hardware",
      "Recovery must wait until law enforcement has identified and arrested the attacker",
      "Recovery is the job of the crisis management team, so IT should not touch the servers",
    ],
    e: [
      "Module 5: **“Recovery must restore trust, not merely turn systems back on.”** Recovery means restoring **trusted** systems, validating integrity, monitoring closely, and returning services carefully.",
      "Restarting without eradication or validation can bring the malware right back.",
    ],
  },
  {
    t: IR,
    q: "In the **post-incident** review, the team asks, “What weakness allowed this incident, and what made its impact worse?” Which activity is this?",
    c: ["Root cause analysis", "Containment", "Triage", "Chain of custody"],
    e: [
      "Module 5's post-incident activities. **Lessons learned**: what worked, what failed, what confused responders, what delayed recovery. **Root cause**: the weakness that allowed the incident and the conditions that made it worse. **Improvements**: update controls, playbooks, training, logging, backups, and communication.",
      "Every incident should improve future readiness.",
    ],
  },
  {
    t: IR,
    q: "What is the purpose of **digital forensics**, according to Module 5?",
    c: [
      "To discover the facts of an incident, support decisions, and preserve credible evidence",
      "To browse through users' files looking for anything suspicious",
      "To restore systems as quickly as possible, even if evidence is lost",
      "To decide which employees should be fired after an incident",
    ],
    e: [
      "Forensics **discovers facts** (what happened, when, how, and what was affected), **supports decisions** (containment, recovery, legal response, discipline, law enforcement), and **preserves evidence** so it stays credible.",
      "Module 5 stresses that forensics prioritizes careful evidence, **not curiosity-driven browsing**.",
    ],
  },
  {
    t: IR,
    q: "A record shows exactly who collected a hard drive, when it was handed to the next investigator, where it was stored, and who analyzed it. What is this record called?",
    c: ["Chain of custody", "Risk register", "Business impact analysis", "Access control list"],
    e: [
      "The **chain of custody** records who collected, handled, transferred, stored, and analyzed evidence. Without it, nobody can show the evidence was not tampered with, so it may not be trusted.",
      "Module 5: evidence is only useful when it can be trusted.",
    ],
  },
  {
    t: IR,
    q: "An investigator computes a **hash** of a seized disk image and uses a **write blocker** while copying it. Which evidence-handling essential does this support?",
    c: ["Integrity", "Chain of custody", "Minimum handling", "Crisis communication"],
    e: [
      "Module 5's evidence essentials. **Integrity**: hashes, write protection, and documented handling. **Chain of custody**: who handled the evidence and when. **Documentation**: dates, times, tools, commands, screenshots, observations, decisions. **Minimum handling**: avoid altering systems unless needed for containment or preservation.",
      "A hash proves the copy has not changed. A write blocker prevents changes while copying.",
    ],
  },
  {
    t: IR,
    q: "What is the correct order of Module 5's **digital forensic methodology**?",
    c: [
      "Identify → collect → preserve → analyze → report",
      "Collect → analyze → identify → report → preserve",
      "Analyze → identify → collect → preserve → report",
      "Report → identify → analyze → collect → preserve",
    ],
    e: [
      "**Identify** possible evidence sources and collection priority. **Collect** using approved, documented procedures. **Preserve** integrity and chain of custody. **Analyze** to answer the investigation's questions. **Report** findings clearly, objectively, and **with limitations**.",
      "Forensic work must be repeatable, documented, and objective.",
    ],
  },
  {
    t: IR,
    q: "While investigating a compromised account, a responder starts reading the user's personal photos and private chats, which have nothing to do with the incident. What principle is being broken?",
    c: [
      "Forensics prioritizes careful evidence, not curiosity-driven browsing",
      "Evidence should always be deleted after analysis",
      "Investigators must examine every file on a device",
      "Chain of custody only applies to physical evidence",
    ],
    e: [
      "Module 5 says forensics prioritizes **careful evidence, not curiosity-driven browsing**. The minimum handling principle also says to avoid altering or touching more than necessary.",
      "Module 6 adds that need-to-know and least privilege apply even to security staff.",
    ],
  },
  {
    t: IR,
    q: "When restoring many systems after a major disruption, how should **disaster recovery** decide what to restore first?",
    c: [
      "According to the BIA, the dependencies, and the recovery objectives",
      "Whichever system its administrator asks for loudest",
      "In alphabetical order of server names",
      "Newest systems first, since they are fastest to rebuild",
    ],
    e: [
      "Disaster recovery restores IT systems, infrastructure, data, and services **according to the BIA, dependencies, and recovery objectives**. Strategies include backups, replication, alternate sites, cloud recovery, redundant hardware, and documented rebuild procedures.",
      "Module 5: disaster recovery restores technology so the mission can continue.",
    ],
  },
  {
    t: IR,
    q: "Which question is at the heart of **business continuity planning**?",
    c: [
      "How do we keep serving stakeholders while recovery is underway?",
      "How do we collect evidence for a court case?",
      "Which employee caused the outage?",
      "How do we rebuild the server from scratch?",
    ],
    e: [
      "Business continuity keeps **essential operations** going when normal systems or facilities are down, through manual processing, alternate tools, locations, and communication channels. It looks at dependencies: people, systems, vendors, facilities, data, power, network, and decision authority.",
      "Rebuilding servers is disaster recovery. Evidence collection is forensics.",
    ],
  },
  {
    t: IR,
    q: "During a data breach, different offices give students conflicting stories on social media, and rumors spread that grades were deleted. What does Module 5 say about this?",
    c: [
      "Poor communication can turn a technical incident into an institutional crisis",
      "Communication does not matter as long as the systems are restored",
      "Each office should release its own statement to be transparent",
      "Breaches should never be discussed with stakeholders",
    ],
    e: [
      "**Crisis management** defines who decides and who approves messages, then gives **accurate, timely, and consistent** messages to stakeholders. Module 5 warns that **poor communication can turn a technical incident into an institutional crisis**.",
    ],
  },
  {
    t: IR,
    q: "In Module 5's **timing and sequence** of contingency planning, which activities belong **before** an incident?",
    c: [
      "Policy, training, BIA, backups, playbooks, contacts, tools, and testing",
      "Detection, activation, communication, containment, and evidence preservation",
      "Recovery validation, lessons learned, plan revision, and reporting",
      "Arresting the attacker and filing charges",
    ],
    e: [
      "**Before**: policy, training, BIA, backups, playbooks, contacts, tools, testing. **During**: detection, activation, communication, containment, continuity, evidence preservation. **After**: recovery validation, lessons learned, plan revision, reporting, control improvement.",
      "Preparation, response, and improvement must connect.",
    ],
  },
  {
    t: IR,
    q: "Department heads and IT responders sit around a table and talk through a ransomware scenario step by step, without touching any real systems. Which type of **plan test** is this?",
    c: ["Tabletop exercise", "Checklist review", "Functional test", "Full interruption test"],
    e: [
      "Module 5's test types. **Checklist review**: verify contact lists, procedures, roles, resources, dependencies. **Tabletop exercise**: discuss a scenario step by step with decision-makers and responders. **Functional test**: test specific capabilities such as restoring a backup or escalating an alert. **Full interruption**: more realistic but higher-risk, used carefully with strong planning.",
    ],
  },
  {
    t: IR,
    q: "Which type of plan test is the **most realistic but also the riskiest**, and so must be used carefully with strong planning?",
    c: ["Full interruption", "Tabletop exercise", "Checklist review", "Functional test"],
    e: [
      "A **full interruption** test actually stops normal operations to see whether the plan works. It is the most realistic test, but a failure could cause a real outage.",
      "Testing finds plan weaknesses **before** real incidents expose them.",
    ],
  },
  {
    t: IR,
    q: "IT restores the student database from last week's backup to a test server to confirm the backup actually works. Which type of plan test is this?",
    c: ["Functional test", "Tabletop exercise", "Checklist review", "Full interruption"],
    e: [
      "A **functional test** checks one specific capability, such as backup restoration or alert escalation, without shutting down operations.",
    ],
  },
  {
    t: IR,
    q: "Which **readiness indicator** checks whether a restore met the RTO and RPO and produced a trusted service?",
    c: ["Recovery success", "Response time", "Containment time", "Documentation quality"],
    e: [
      "Module 5's readiness indicators. **Response time**: how quickly alerts are recognized and escalated. **Containment time**: how quickly spread is stopped. **Recovery success**: whether the restore met RTO/RPO and produced trusted service. **Documentation quality**: whether decisions, evidence, and actions are traceable.",
      "Readiness should be **measured, not assumed**.",
    ],
  },
  {
    t: IR,
    q: "Which set of **first actions** matches the expected tabletop analysis?",
    x: "**Tabletop activity** (Module 5): a faculty member's email account is compromised, and suspicious emails are being sent from it to students.",
    c: [
      "Verify the report, secure or disable the account, preserve logs, warn users, and contain the spread",
      "Delete all emails the account sent, then reset the password without telling anyone",
      "Shut down the whole university email system for a week",
      "Wait to see whether students actually click on the links before acting",
    ],
    e: [
      "The expected first actions: **verify the report, disable or secure the account, preserve logs, warn users, contain spread**.",
      "Deleting the emails destroys evidence. Shutting everything down overreacts. Waiting underreacts. Good triage avoids both overreaction and underreaction.",
    ],
  },
  {
    t: IR,
    q: "What **evidence** should be preserved in this case?",
    x: "**Tabletop activity** (Module 5): a faculty member's email account is compromised, and suspicious emails are being sent from it to students.",
    c: [
      "Email headers, sign-in logs, timestamps, the user's report, and the suspicious links or attachments",
      "The faculty member's new password and the answers to their security questions",
      "The grades and enrollment records of the students who received the emails",
      "Nothing, since the account can simply be reset and the sent emails deleted",
    ],
    e: [
      "The expected analysis lists **email headers, sign-in logs, timestamps, user report, and suspicious links or attachments**. These show how the account was taken over and what was sent.",
    ],
  },
  {
    t: IR,
    q: "Which **prevention improvement** after recovery best matches the expected analysis?",
    x: "**Tabletop activity** (Module 5): a faculty member's email account is compromised, and suspicious emails are being sent from it to students.",
    c: [
      "MFA, awareness training, phishing reporting, login alerts, and better monitoring",
      "Banning faculty from using email with students",
      "Buying faster mail servers",
      "Publishing the faculty member's name as a warning to others",
    ],
    e: [
      "The expected improvements are **MFA, awareness training, phishing reporting, login alerts, and better monitoring**. They address how the account was compromised and how fast it would be noticed.",
      "Module 5: a good response protects users, preserves evidence, and restores trust.",
    ],
  },
];

// ───────────────────────── Module 6: Legal, Ethical, and Professional Issues ─────────────────────────
const M6 = [
  {
    t: LE,
    q: "Module 6 says security professionals must know three things. Which choice names them?",
    c: [
      "What they can do, what they should do, and what they must not do",
      "Which tools to buy, which vendors to trust, and which attacks to ignore",
      "How to hack, how to hide, and how to recover",
      "Who to blame, who to fire, and who to promote",
    ],
    e: [
      "Module 6's learning outcomes end with: security professionals must know **what they can do, what they should do, and what they must not do**. These map to law (can and must not) and ethics (should).",
    ],
  },
  {
    t: LE,
    q: "Which choice lists the three reasons Module 6 gives for why **law matters** in information security?",
    c: [
      "It defines obligations, sets consequences, and guides conduct",
      "It replaces policy, removes liability, and speeds up investigations",
      "It sets prices for security tools, licenses professionals, and runs audits",
      "It protects attackers, limits monitoring, and bans encryption",
    ],
    e: [
      "Law **defines obligations** (protect data, report incidents, retain records, follow standards), **sets consequences** (penalties, lawsuits, loss of trust, criminal liability), and **guides conduct** (authorized access, acceptable monitoring, evidence handling, response limits).",
      "Security professionals work inside legal and organizational boundaries.",
    ],
  },
  {
    t: LE,
    q: "What is the difference between **due care** and **due diligence**?",
    c: [
      "Due care is taking the reasonable steps expected. Due diligence is the ongoing effort to maintain and improve them",
      "Due care applies only to hardware and facilities. Due diligence applies only to software and data",
      "Due care is required by law. Due diligence is an optional extra that only large firms need",
      "Due care is done after an incident happens. Due diligence is done only before an incident",
    ],
    e: [
      "**Due care** is doing what a reasonable, responsible organization would do. **Due diligence** is the continuing effort to keep those practices maintained, reviewed, and improved over time.",
      "Module 6: management must show that security decisions are **responsible and documented**.",
    ],
  },
  {
    t: LE,
    q: "A university installed firewalls and encryption three years ago. Since then it has never reviewed them, updated them, or checked whether they still work. Which obligation has it most clearly failed?",
    c: ["Due diligence", "Due care", "Risk transference", "Chain of custody"],
    e: [
      "Installing reasonable controls was **due care**. Failing to maintain, review, and improve them over the years is a failure of **due diligence**, which is ongoing.",
    ],
  },
  {
    t: LE,
    q: "What role does **legal counsel** play in information security, according to Module 6?",
    c: [
      "Interpreting obligations, incident reporting, evidence, contracts, and risk",
      "Configuring firewalls and intrusion detection systems",
      "Running security awareness posters and phishing simulations",
      "Investigating malware samples in a forensic lab",
    ],
    e: [
      "Legal counsel helps interpret **obligations, incident reporting, evidence, contracts, and risk**. Counsel helps the organization avoid **liability**, which arises from harm, negligence, noncompliance, or failure to protect.",
    ],
  },
  {
    t: LE,
    q: "What is the difference between **law** and **policy** in Module 6?",
    c: [
      "Law is external rules set by government or regulators. Policy is internal rules set by the organization",
      "Law applies only to companies. Policy applies only to government agencies",
      "Law is optional guidance. Policy carries criminal penalties",
      "Law and policy are the same thing under different names",
    ],
    e: [
      "**Law**: external rules set by government or regulatory bodies, and violations may carry legal penalties. **Policy**: internal rules that guide behavior, access, discipline, and operations.",
      "Policies often **translate legal requirements into daily procedures**. Policy should support law, not contradict it.",
    ],
  },
  {
    t: LE,
    q: "A department's policy allows staff to share students' personal data with outside marketing firms, even though a data privacy law forbids this. What does Module 6 say about this?",
    c: [
      "Policy should support law, not contradict it, so the policy must be corrected",
      "The internal policy takes priority, since it was approved by management",
      "The law only applies if the students complain",
      "Policies and laws cover different topics, so there is no conflict",
    ],
    e: [
      "Module 6: **policy should support law, not contradict it**. An internal policy cannot authorize something the law forbids, and following it could expose the organization to penalties and liability.",
    ],
  },
  {
    t: LE,
    q: "A software company sues a former client to recover unpaid fees and damages under their contract. Which **type of law** mainly deals with this?",
    c: ["Civil law", "Criminal law", "Public law", "Regulatory law"],
    e: [
      "Module 6's types of law. **Civil**: disputes and compensation between parties. **Criminal**: offenses against society. **Public**: relationships between individuals and government. **Private**: relationships among private parties, including contracts. **Regulatory**: rules issued by agencies to implement legal requirements.",
      "A lawsuit for compensation between two parties is civil law. Because it involves a contract between private parties, it also touches private law.",
    ],
  },
  {
    t: LE,
    q: "A hacker who broke into a bank's systems is prosecuted by the state for unauthorized access. Which **type of law** applies?",
    c: ["Criminal law", "Civil law", "Private law", "Regulatory law"],
    e: [
      "**Criminal law** deals with acts considered **offenses against society**. The state prosecutes, and the penalty can include fines or prison, not just compensation.",
    ],
  },
  {
    t: LE,
    q: "A government agency issues detailed rules that banks must follow to protect customer data, putting a broader law into practice. Which **type of law** is this?",
    c: ["Regulatory law", "Civil law", "Private law", "Criminal law"],
    e: [
      "**Regulatory law** is the rules issued by agencies or authorities to implement legal requirements.",
      "Module 6 adds that one security incident may involve **several types of law at once**. A breach could bring regulatory penalties, civil lawsuits, and criminal charges against the attacker.",
    ],
  },
  {
    t: LE,
    q: "How does Module 6 separate **privacy** from **confidentiality**?",
    c: [
      "Confidentiality protects data. Privacy governs the responsible handling of people's information across its life",
      "Privacy applies only to paper records. Confidentiality applies only to digital records",
      "They mean exactly the same thing",
      "Confidentiality is a legal concept. Privacy is purely technical",
    ],
    e: [
      "Module 6: **“Confidentiality protects data; privacy governs responsible handling of people's information.”** Privacy covers how personal information is collected, accessed, used, shared, retained, and disposed of.",
      "So privacy is related to confidentiality but broader. Data can be kept confidential and still be collected or used irresponsibly.",
    ],
  },
  {
    t: LE,
    q: "A security administrator has technical access to every mailbox in the university. Out of curiosity, they read the president's emails, even though no investigation requires it. What principle is broken?",
    c: [
      "Need-to-know and least privilege apply even to security personnel",
      "Security staff may access anything their technical rights allow",
      "Only external attackers can violate privacy",
      "Reading email is acceptable as long as nothing is changed",
    ],
    e: [
      "Module 6's professional caution: **need-to-know and least privilege apply even to security personnel**. Being technically able to access data does not mean being authorized to.",
      "Module 6's conduct table also contrasts “browse private files” (poor) with “access only what is needed” (professional).",
    ],
  },
  {
    t: LE,
    q: "How does Module 6 define **identity theft**?",
    c: [
      "Using someone's personal information to impersonate them or commit fraud",
      "Stealing a computer that belongs to someone else",
      "Copying copyrighted software without a license",
      "Forgetting your own password and needing it reset",
    ],
    e: [
      "**Identity theft** is the use of personal information to impersonate someone or commit fraud. Controls include authentication, monitoring, encryption, awareness, reporting, and incident response.",
      "Module 6: protecting identity data protects **people**, not just systems.",
    ],
  },
  {
    t: LE,
    q: "Module 6 says “security protects both data subjects and creators.” Which area does the **creators** part refer to?",
    c: [
      "Intellectual property and copyright, such as software, research, and designs",
      "Financial reporting, separation of duties, and record retention",
      "PCI DSS and the protection of payment card data",
      "Export controls on cryptographic tools and software",
    ],
    e: [
      "**Data subjects** are protected by privacy controls. **Creators** are protected through **intellectual property and copyright** protection: preventing unauthorized copying, leakage, tampering, or misuse of creative works, software, research, designs, and trade secrets.",
    ],
  },
  {
    t: LE,
    q: "In handling **financial and administrative records**, what supports **accountability**, according to Module 6?",
    c: [
      "Access controls, approvals, logs, and separation of duties",
      "Letting one person handle every step of a transaction for speed",
      "Deleting old records as soon as possible to save space",
      "Keeping records only on paper",
    ],
    e: [
      "Module 6 lists three concerns for financial records. **Accuracy**: records stay trustworthy. **Accountability**: access, approvals, logs, and **separation of duties** support traceability. **Retention**: some records must be kept, protected, and produced when required.",
      "Integrity and accountability are **legal as well as security** concerns.",
    ],
  },
  {
    t: LE,
    q: "A university's online payment page passes its **PCI DSS** compliance check. Can it conclude that its payment environment is fully secure?",
    c: [
      "No: compliance supports security, but compliance alone is not the same as complete security",
      "Yes: passing PCI DSS proves that no breach can happen",
      "Yes: PCI DSS covers every type of data the university holds",
      "No: PCI DSS only applies to physical cash registers",
    ],
    e: [
      "**PCI DSS** is a payment card industry standard for protecting cardholder data and payment environments. Module 6's caution: **compliance supports security, but compliance alone is not the same as complete security**.",
      "Standards set a baseline of control requirements. Real risk can still exist beyond what the checklist covers.",
    ],
  },
  {
    t: LE,
    q: "A researcher wants to send a powerful encryption tool, developed on campus, to a partner in another country. What legal issue from Module 6 should they check first?",
    c: [
      "Export controls, since some cryptographic tools are controlled across borders",
      "Copyright, since encryption tools cannot be copyrighted",
      "PCI DSS, since encryption is a payment card topic",
      "Civil law, since the partner might sue",
    ],
    e: [
      "Module 6: **some technologies, software, and cryptographic tools may be controlled across borders**. Sensitive information and technology can have legal and national-security implications.",
    ],
  },
  {
    t: LE,
    q: "A Philippine university stores student data on cloud servers in another country, and some users access it from a third country. What challenge from Module 6 does this raise?",
    c: [
      "Jurisdiction: the Internet is global, but legal authority is often territorial",
      "None: only the university's home country laws ever apply",
      "Export controls ban all foreign cloud storage",
      "International treaties make every country's laws identical",
    ],
    e: [
      "Module 6: data, users, servers, and organizations may sit in **different legal environments**. Organizations must work out which rules apply to their data, services, and partners.",
      "Treaties and conventions support cooperation, but they do not make laws identical. **The Internet is global; legal authority is often territorial.**",
    ],
  },
  {
    t: LE,
    q: "A security analyst working with an overseas partner is unsure whether a certain kind of employee monitoring is acceptable in the partner's culture. What does Module 6 advise?",
    c: [
      "When uncertain, ask, document, and escalate rather than assuming",
      "Follow whatever is most common in the analyst's own culture",
      "Cultural differences remove the need to follow professional codes",
      "Go ahead with the monitoring, since technical capability means permission",
    ],
    e: [
      "Privacy, monitoring, copying, disclosure, and authority may be understood differently across cultures. Module 6's practical action: **ask, document, and escalate rather than assuming**.",
      "Module 6 also says: **cultural awareness does not remove professional responsibility**. Law, policy, and professional codes still apply.",
    ],
  },
  {
    t: LE,
    q: "What does **ethics** add to security beyond what the law requires?",
    c: [
      "Something may be possible, or not clearly illegal, yet still be irresponsible",
      "Ethics replaces law whenever the two disagree",
      "Ethics only matters for people without technical skill",
      "Ethics applies only after an incident has occurred",
    ],
    e: [
      "Module 6: ethics goes **beyond legality**. Security professionals often have **privileged access** and must protect that trust. Ethical practice requires honesty, confidentiality, restraint, competence, and accountability.",
      "**Powerful access requires stronger responsibility.**",
    ],
  },
  {
    t: LE,
    q: "A penetration tester's written authorization covers only the web server, but the tester also scans the HR database “to be thorough.” Which ethical principle is broken?",
    c: ["Authorization", "Competence", "Integrity", "Confidentiality"],
    e: [
      "Module 6's ethical principles. **Authorization**: act only within approved scope and permission. **Confidentiality**: protect sensitive information learned during work. **Integrity**: report honestly, never falsify evidence or results. **Competence**: know your limits and avoid reckless actions. **Minimize harm**: avoid unnecessary disruption, exposure, or embarrassment.",
      "Going outside the written scope breaks **authorization**, even with good intentions.",
    ],
  },
  {
    t: LE,
    q: "To make a vendor's product look better, a consultant leaves several critical findings out of the final assessment report. Which ethical principle is broken?",
    c: ["Integrity", "Authorization", "Minimize harm", "Competence"],
    e: [
      "**Integrity** in Module 6 means reporting findings honestly and never falsifying evidence or results. Leaving findings out deliberately misrepresents the results.",
    ],
  },
  {
    t: LE,
    q: "An IT student runs a powerful attack tool they barely understand against a live server, and it crashes the server. Which ethical principle is most directly broken?",
    c: ["Competence", "Confidentiality", "Integrity", "Authorization"],
    e: [
      "**Competence** means knowing your limits, using appropriate methods, and avoiding **reckless actions**. Using a tool you do not understand on a live system is reckless.",
      "It also failed to **minimize harm**. If the test was not approved, it broke authorization too, but the case centers on reckless use of the tool.",
    ],
  },
  {
    t: LE,
    q: "According to Module 6, **deterrence** of unethical and illegal behavior works best when which four elements line up?",
    c: [
      "Policy, awareness, detection, and enforcement",
      "Firewalls, antivirus, encryption, and backups",
      "Planning, budgeting, staffing, and procurement",
      "Identify, protect, detect, and recover",
    ],
    e: [
      "**Policy**: clear rules on acceptable use, access, monitoring, and consequences. **Awareness**: users understand risks, responsibilities, and how to report. **Detection**: logging, monitoring, audit, and review increase accountability. **Enforcement**: consistent consequences support fairness and credibility.",
      "People are deterred when they know the rules, expect to be caught, and expect consistent consequences.",
    ],
  },
  {
    t: LE,
    q: "What do **codes of ethics** and **professional organizations** provide, according to Module 6?",
    c: [
      "Principles such as honesty and confidentiality, plus certifications, training, and professional growth",
      "Legal immunity for members who make honest mistakes while doing authorized security work",
      "Free security software and tools for every organization whose staff are members",
      "Permission for certified members to test any system without first asking the owner",
    ],
    e: [
      "Codes of ethics give principles for **honesty, competence, confidentiality, legality, and the public interest**. Professional organizations support **standards, certifications, training, community, and continuing professional development**.",
      "A professional code helps guide decisions under pressure, and ethical behavior protects the individual, the organization, and the profession.",
    ],
  },
  {
    t: LE,
    q: "A system administrator discovers a serious vulnerability in the university portal. What is the **professional** way to handle it, according to Module 6's conduct table?",
    c: [
      "Report it through the approved channel",
      "Post screenshots publicly so the university is pressured to fix it",
      "Exploit it once to prove it is real, then report it",
      "Ignore it, since it is not in the administrator's job description",
    ],
    e: [
      "Module 6's conduct table: “Found a vulnerability”: poor conduct is **post screenshots publicly**, professional conduct is **report through approved channel**.",
      "Public disclosure before a fix exposes users to attackers. Exploiting the flaw without authorization is unauthorized access.",
    ],
  },
  {
    t: LE,
    q: "Which pairing correctly matches poor and professional conduct from Module 6's table?",
    c: [
      "Incident evidence: modifying or deleting logs is poor; preserving and documenting evidence is professional",
      "Penetration test: following written authorization is poor; testing outside scope is professional",
      "Admin access: accessing only what is needed is poor; browsing private files is professional",
      "Unclear request: asking and escalating is poor; proceeding without approval is professional",
    ],
    e: [
      "Module 6's table: **found a vulnerability** → report through approved channel. **Has admin access** → access only what is needed. **Incident evidence** → preserve and document. **Penetration test** → follow written authorization. **Unclear request** → ask, document, and escalate.",
      "The other three choices swap poor and professional conduct.",
    ],
  },
  {
    t: LE,
    q: "A manager emails an IT staff member: “Pull all of Professor Cruz's files for me, I'll explain later.” There is no ticket and no investigation on record. What is the professional response?",
    c: [
      "Ask for clarification, document the request, and escalate it for approval before acting",
      "Pull the files right away, since the request came from a manager",
      "Delete the email and do nothing",
      "Forward the professor's files to everyone in the department",
    ],
    e: [
      "Module 6's conduct table: for an **unclear request**, poor conduct is **proceed without approval**, and professional conduct is **ask, document, and escalate**.",
      "Accessing someone's files without proper authorization would also break need-to-know and least privilege.",
    ],
  },
  {
    t: LE,
    q: "A university suffers a large ransomware attack involving extortion and stolen identity data. Which outside party from Module 6 **may investigate the cybercrime**?",
    c: [
      "Law enforcement",
      "The university's cloud storage vendor",
      "A professional certification body",
      "The student council",
    ],
    e: [
      "Module 6's outside partners. **Law enforcement**: may investigate cybercrime, fraud, identity theft, extortion, or unauthorized access. **National security agencies**: may address national infrastructure, intelligence, and strategic threats. **Sector or incident partners**: CERTs, regulators, vendors, and institutional partners support response and advisories.",
      "Professionals must know **when and how to escalate beyond the organization**.",
    ],
  },
  {
    t: LE,
    q: "Which of these does Module 6 list among **sector or incident partners** that support response and advisories?",
    c: [
      "CERTs, regulators, vendors, and institutional partners",
      "Only the organization's own help desk",
      "Social media influencers and news outlets",
      "Competing universities' student organizations",
    ],
    e: [
      "Sector and incident partners include **CERTs** (computer emergency response teams), **regulators**, **vendors**, and **institutional partners**. They provide advisories and help with response.",
    ],
  },
  {
    t: LE,
    q: "Module 6 says professionalism shows in **routine habits**. Which choice lists the four daily practices it names?",
    c: [
      "Document, communicate, protect, and improve",
      "Hack, patch, report, and forget",
      "Prevent, detect, respond, and recover",
      "Plan, buy, install, and audit",
    ],
    e: [
      "**Document**: authorization, scope, findings, evidence, actions, and limitations. **Communicate**: explain risks clearly, without exaggeration or needless jargon. **Protect**: safeguard credentials, reports, logs, screenshots, and sensitive data. **Improve**: keep learning as laws, threats, tools, and responsibilities change.",
      "“Prevent, detect, respond, recover” is Module 2's defensive mindset, not Module 6's daily practices.",
    ],
  },
  {
    t: LE,
    q: "A security analyst tells management that a minor misconfiguration means “the whole university could be destroyed tomorrow,” to make sure the issue gets attention. Which professional practice does this go against?",
    c: [
      "Communicate risks clearly, without exaggeration or unnecessary jargon",
      "Document authorization and scope before testing",
      "Protect screenshots and sensitive reports",
      "Keep learning as threats and tools change",
    ],
    e: [
      "Module 6's **communicate** practice: explain risks clearly **without exaggeration** or unnecessary technical jargon. Exaggeration damages trust and leads to poor decisions, which matches Module 4's warning about chasing every possible fear.",
    ],
  },
  {
    t: LE,
    q: "Which **legal or policy concerns** does this action raise?",
    x: "**Opening scenario** (Module 6): “I was only testing security.” A student scans a public university server **without written permission** and then **posts screenshots of the results online**. No data is stolen.",
    c: [
      "Unauthorized testing, privacy risk, disruption risk, public disclosure, and reputational harm",
      "None, since no data was stolen",
      "Only copyright infringement, since the screenshots contain the university's logo",
      "Only a violation of PCI DSS",
    ],
    e: [
      "The expected analysis lists **unauthorized testing, privacy risk, disruption risk, public disclosure, and reputational harm**.",
      "Module 6 stresses that the action may violate policy, law, privacy, and professional ethics **even if no data is stolen**.",
    ],
  },
  {
    t: LE,
    q: "What would make this same security test **professional and authorized**?",
    x: "**Opening scenario** (Module 6): “I was only testing security.” A student scans a public university server **without written permission** and then **posts screenshots of the results online**. No data is stolen.",
    c: [
      "Getting written permission, defining the scope, minimizing impact, documenting evidence, and reporting privately",
      "Running the scan at night when fewer people are using the server",
      "Using a more expensive commercial scanning tool",
      "Posting the screenshots anonymously instead of under the student's name",
    ],
    e: [
      "The expected professional approach: **get written permission, define scope, minimize impact, document evidence, report privately**.",
      "Module 6's question for this case is what changes when the same test is **authorized, scoped, documented, and supervised**. The answer is that it becomes professional practice. **Intent matters, but authorization and conduct matter too.**",
    ],
  },
  {
    t: LE,
    q: "Which **institutional improvement** best fits this case?",
    x: "**Opening scenario** (Module 6): “I was only testing security.” A student scans a public university server **without written permission** and then **posts screenshots of the results online**. No data is stolen.",
    c: [
      "A responsible-disclosure process, lab rules, awareness, and a supervised practice lab",
      "Expelling the student and banning security tools from all campus computers",
      "Blocking all students from reaching university servers from the campus network",
      "Removing the server from public access permanently so it cannot be scanned again",
    ],
    e: [
      "The expected institutional improvement: a **clear responsible disclosure process, lab rules, awareness, and a supervised practice environment**. This gives curious students a legitimate way to practice and to report what they find.",
      "Module 6: ethical security protects people while improving systems.",
    ],
  },
  {
    t: LE,
    q: "The student realizes the action was a mistake. Which response best fits Module 6's principles?",
    x: "**Opening scenario** (Module 6): “I was only testing security.” A student scans a public university server **without written permission** and then **posts screenshots of the results online**. No data is stolen.",
    c: [
      "Take down the posts, stop testing, and report what happened through the proper channel",
      "Delete the scan logs and screenshots so there is no record that the test ever happened",
      "Keep the posts up, since the server is public and anyone could have seen the same results",
      "Run a few more scans to collect stronger proof of the problem before reporting it",
    ],
    e: [
      "The professional path combines **minimize harm** (remove the public screenshots), **authorization** (stop testing without permission), and **integrity** (report honestly through the approved channel).",
      "Deleting logs destroys evidence, and Module 6 lists modifying or deleting logs as poor conduct. Further scanning repeats the original violation.",
    ],
  },
];

export const RAW = [...M2, ...M3, ...M4, ...M5, ...M6];
