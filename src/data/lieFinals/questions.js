// LIE Finals question bank.
// Grounded in the five group reports in "LIE_FINAL":
//   Group 1  Human-Computer Interaction: HCI, UI, UX, AR and VR
//   Group 2  Intellectual Property Rights Issues in ICT: copyright, patents, piracy, laws (Reynolds 2015, Baase 2013, RA 8293)
//   Group 3  ICT in Education
//   Group 4  ICT in Governance: e-government, e-governance, interaction models, risks
//   Group 5  Introduction to E-commerce and Social Networks
//
// Built so a student can learn the reports by answering, without reading the slides first:
// every explanation restates the full point from the report, including the list it belongs to,
// so wrong answers still teach. Scenario items put the case in the question or in x.
//
// Fields
//   t  topic (group report)
//   q  question text, supports **bold**
//   x  optional set-up shown above the question
//   h  optional hint, shown only when the student asks for it
//   c  four choices, the FIRST one is correct (shuffled at runtime)
//   e  explanation paragraphs: why the answer is right and why the traps are wrong

export const TOPICS = [
  "G1: HCI, UI/UX, AR and VR",
  "G2: Intellectual Property and Piracy",
  "G3: ICT in Education",
  "G4: ICT in Governance",
  "G5: E-commerce and Social Networks",
];

const [HC, IP, ED, GV, EC] = TOPICS;

// ───────────────────────── Group 1: Human-Computer Interaction ─────────────────────────
const G1 = [
  {
    t: HC,
    q: "What is **Human-Computer Interaction (HCI)**?",
    c: [
      "The study of how people interact with computers and other digital devices",
      "The study of how computers communicate with each other over a network",
      "The process of writing code for computer hardware",
      "The visual layout of buttons and icons on a screen",
    ],
    e: [
      "**HCI** is the study of how people interact with computers and other digital devices. It focuses on making technology **easy to use, efficient, and user-friendly**, and considers the needs, behavior, and experiences of users when designing systems.",
      "Computer-to-computer communication is networking. The visual layout of buttons and icons is the **UI**, which is only one part of what HCI studies.",
    ],
  },
  {
    t: HC,
    q: "What is the **goal** of HCI according to Group 1?",
    h: "Think of the two sides it connects.",
    c: [
      "To improve the interaction between humans and technology",
      "To replace human workers with computers",
      "To make computers run faster",
      "To reduce the cost of computer hardware",
    ],
    e: [
      "HCI's goal is to **improve the interaction between humans and technology**. It does this by designing systems around the needs, behavior, and experiences of users.",
      "Speed and cost are engineering concerns, not the purpose of HCI.",
    ],
  },
  {
    t: HC,
    q: "Which of these does HCI **consider** when designing computer systems?",
    c: [
      "The needs, behavior, and experiences of users",
      "Only the processing speed of the computer",
      "Only the price of the device",
      "Only the programming language used",
    ],
    e: ["HCI puts the **user** at the center: it considers users' **needs, behavior, and experiences** when designing computer systems, so technology becomes easy to use, efficient, and user-friendly."],
  },
  {
    t: HC,
    q: "Group 1 gave three examples of HCI. Which of these was **NOT** one of them?",
    h: "The examples were all a person directly using a device.",
    c: ["Printing a document from a server", "Using a laptop", "Using an ATM", "Using a voice assistant"],
    e: [
      "The three HCI examples were **using a laptop**, **using an ATM**, and **using a voice assistant**. Each one is a person interacting with a digital device.",
      "A voice assistant shows that HCI is not only about screens and keyboards: speaking to a device is also human-computer interaction.",
    ],
  },
  {
    t: HC,
    q: "A person asks their phone, \"What's the weather today?\" and it answers out loud. This is an example of:",
    c: ["Human-Computer Interaction", "Virtual Reality", "Software piracy", "E-governance"],
    e: ["Talking to a **voice assistant** was one of Group 1's examples of **HCI**: a person interacting with a digital device. HCI covers voice, touch, and keyboard interaction, not only screens."],
  },
  {
    t: HC,
    q: "What is a **User Interface (UI)**?",
    c: [
      "The visual and interactive parts of a digital product that users see and use",
      "The overall feeling a person has while using a product",
      "The hidden code that runs behind an application",
      "A computer-generated 3D world experienced through a headset",
    ],
    e: [
      "The **UI** is the visual and interactive parts of a digital product that users **see and use**: buttons, icons, menus, colors, text, and screen layouts.",
      "The overall feeling of using a product is **UX**. A computer-generated 3D world is **VR**.",
    ],
  },
  {
    t: HC,
    q: "Which of these is **NOT** listed as part of a User Interface?",
    h: "UI is only what you can see and click.",
    c: ["How satisfied the user feels after ordering", "Buttons and icons", "Menus and colors", "Text and screen layouts"],
    e: [
      "UI includes **buttons, icons, menus, colors, text, and screen layouts**: the parts you see and click.",
      "How satisfied a user feels is part of **UX** (user experience), not UI.",
    ],
  },
  {
    t: HC,
    q: "What is the **main goal** of a good UI?",
    c: [
      "To make the interface clear, organized, and easy to use",
      "To make the app load as many features as possible",
      "To collect as much user data as possible",
      "To make the app look as complex as possible",
    ],
    e: ["A good UI helps users **understand how to navigate and interact** with an application. Its main goal is to make the interface **clear, organized, and easy to use**."],
  },
  {
    t: HC,
    q: "Which set of examples did Group 1 give for **UI**?",
    c: [
      "Mobile app icons, website dashboard, food delivery app",
      "Easy online shopping, simple checkout, poor user experience",
      "AR mobile game, AR navigation, furniture preview",
      "VR gaming, virtual learning, VR training",
    ],
    e: [
      "**UI examples:** mobile app icons, a website dashboard, a food delivery app (its design).",
      "**UX examples:** easy online shopping, a simple checkout process, and poor user experience. **AR examples:** AR mobile game, AR navigation, virtual furniture preview. **VR examples:** VR gaming, virtual learning, VR training.",
    ],
  },
  {
    t: HC,
    q: "What is **User Experience (UX)**?",
    c: [
      "The overall experience a person has when using a website, application, or digital product",
      "The colors, icons, and menus of an application",
      "The study of how computers process user data",
      "Digital objects added to the real world through a phone camera",
    ],
    e: [
      "**UX** is the overall experience a person has when using a product. It includes how **easy, useful, efficient, and satisfying** the product is to use.",
      "Colors, icons, and menus are **UI**. Digital objects added to the real world are **AR**.",
    ],
  },
  {
    t: HC,
    q: "UX includes four qualities of using a product. Which one is **NOT** among them?",
    h: "The four describe how using the product feels, not how it looks.",
    c: ["Colorful", "Easy", "Useful", "Satisfying"],
    e: ["UX includes how **easy, useful, efficient, and satisfying** a product is to use. Colors belong to the **UI**."],
  },
  {
    t: HC,
    q: "What do **UX designers** do, according to Group 1?",
    c: [
      "Study users' needs and identify problems to improve the product",
      "Draw logos and choose brand colors only",
      "Write the database code for the product",
      "Sell the product to customers",
    ],
    e: ["UX designers **study users' needs and identify problems** to improve the product. A good UX lets users **complete their tasks smoothly with minimal frustration**."],
  },
  {
    t: HC,
    q: "What does a **good UX** allow users to do?",
    c: [
      "Complete their tasks smoothly with minimal frustration",
      "See virtual objects in their real surroundings",
      "Avoid paying for software licenses",
      "Use the product without any internet connection",
    ],
    e: ["A good UX allows users to **complete their tasks smoothly with minimal frustration**. A bad one, such as a confusing checkout, leaves users frustrated: Group 1 listed **poor user experience** as one of its UX examples."],
  },
  {
    t: HC,
    q: "Which example is about **UX** and not UI?",
    c: ["A simple checkout process", "The color of an app's icons", "The layout of a website dashboard", "The shape of a menu button"],
    e: [
      "A **simple checkout process** is about how easy the task is to finish, which is **UX**. Group 1's UX examples were easy online shopping, a simple checkout process, and poor user experience.",
      "Icon colors, dashboard layouts, and button shapes are visual parts of the **UI**.",
    ],
  },
  {
    t: HC,
    x: "Group 1's comparison: \"UI is the design of a food delivery app, while UX is ___.\"",
    q: "Which completes the comparison?",
    c: [
      "How easy it is to order food using that app",
      "The icons and buttons on the app's home screen",
      "The food delivery company's logo",
      "The code that connects the app to the restaurant",
    ],
    e: ["**UI** is what we see and click on an app: buttons, icons, and menus. **UX** is how easy and enjoyable the app is to use. So for a food delivery app, the UI is its design and the UX is **how easy it is to order food** with it."],
  },
  {
    t: HC,
    x: "A shopping app looks beautiful, with clean icons and nice colors, but it takes ten confusing steps to pay and users often give up.",
    q: "Which is the problem here?",
    c: ["Good UI but poor UX", "Good UX but poor UI", "Poor AR", "Poor VR"],
    e: ["The **UI** (icons, colors) is good. The **UX** (how easy the task is) is poor, because users cannot finish their purchase smoothly. Good UX means completing tasks with minimal frustration."],
  },
  {
    t: HC,
    q: "In one sentence, what is the difference between UI and UX?",
    c: [
      "UI is what we see and click on an app; UX is how easy and enjoyable the app is to use",
      "UI is how easy the app is to use; UX is what we see and click",
      "UI is for websites only; UX is for mobile apps only",
      "UI and UX are two names for the same thing",
    ],
    e: ["**UI** = what we see and click (buttons, icons, menus). **UX** = how easy and enjoyable the app is to use. They work together but are not the same."],
  },
  {
    t: HC,
    q: "What is **Augmented Reality (AR)**?",
    c: [
      "A technology that adds digital elements such as images, text, or 3D objects to the real-world environment",
      "A technology that creates a completely digital world the user is immersed in",
      "The study of how people interact with computers",
      "A legal right that protects digital works",
    ],
    e: [
      "**AR** adds digital elements (images, text, or 3D objects) to the **real-world environment**. Users see virtual objects **while still viewing their actual surroundings**.",
      "A completely digital world is **VR**.",
    ],
  },
  {
    t: HC,
    q: "Through which devices does AR **usually** work, according to Group 1?",
    h: "You do not need to block out the real world for AR.",
    c: ["Smartphones, tablets, or special glasses", "Only full VR headsets", "Only desktop computers", "Only game consoles"],
    e: ["AR usually works through **smartphones, tablets, or special glasses**. VR, by contrast, is typically experienced through a **headset**."],
  },
  {
    t: HC,
    q: "In which fields is AR **commonly** used, according to Group 1?",
    c: [
      "Education, gaming, shopping, and navigation",
      "Only military training",
      "Only medical surgery",
      "Only banking and finance",
    ],
    e: ["AR is commonly used in **education, gaming, shopping, and navigation**. VR is commonly used in **gaming, education, training, and simulation**."],
  },
  {
    t: HC,
    q: "Which of these is an example of **AR**?",
    c: [
      "An app that shows how a sofa would look in your actual living room",
      "A headset game where you are inside a fully computer-made castle",
      "A training simulator that replaces everything you see with a virtual cockpit",
      "A website dashboard with charts and buttons",
    ],
    e: [
      "**Virtual furniture preview** was one of Group 1's AR examples: the sofa is a digital object placed in your real room. Other AR examples: an **AR mobile game** (like Pokémon GO), **AR navigation**, and **AR filters**.",
      "A fully computer-made castle or cockpit is **VR**. A dashboard is **UI**.",
    ],
  },
  {
    t: HC,
    q: "Pokémon GO and camera filters that add effects to your face are examples of:",
    c: ["Augmented Reality", "Virtual Reality", "User Interface", "E-governance"],
    e: ["Group 1 named **Pokémon GO and AR filters** as AR examples: they add digital elements to the real world while you still see your surroundings."],
  },
  {
    t: HC,
    q: "What is **Virtual Reality (VR)**?",
    c: [
      "A technology that creates a computer-generated, three-dimensional environment",
      "A technology that adds digital text to the real world",
      "The overall experience of using a product",
      "A type of online shopping",
    ],
    e: [
      "**VR** creates a **computer-generated, three-dimensional environment**. Users typically wear a **headset** that makes them feel as if they are inside a virtual world.",
      "Adding digital elements to the real world is **AR**.",
    ],
  },
  {
    t: HC,
    q: "Besides a headset, what does VR **also** use to let users interact with virtual objects?",
    h: "These track and respond to how you move your hands and body.",
    c: ["Controllers and motion tracking", "Printed paper maps", "Voice calls", "Barcodes"],
    e: ["VR is typically experienced through a **headset**, and it can also use **controllers and motion tracking** so users can interact with virtual objects."],
  },
  {
    t: HC,
    q: "In which fields is VR **commonly** used, according to Group 1?",
    c: [
      "Gaming, education, training, and simulation",
      "Shopping, navigation, and photo filters",
      "Tax filing and permit approvals",
      "Copyright registration",
    ],
    e: [
      "VR is commonly used in **gaming, education, training, and simulation**. Its examples: **VR gaming, virtual learning, VR training**.",
      "Shopping and navigation are listed for **AR**.",
    ],
  },
  {
    t: HC,
    q: "What is the **key difference** between AR and VR?",
    c: [
      "AR adds digital elements to the real world; VR creates a completely digital environment",
      "AR needs a headset; VR only needs a phone",
      "AR is only for games; VR is only for education",
      "AR is older; VR is the newer name for the same thing",
    ],
    e: [
      "**AR** adds images, animations, and 3D objects **to the real world** while you still see your surroundings. **VR** creates a **completely digital environment** that immerses you, usually through a headset.",
      "Group 1 also noted what they share: **both improve user interaction** and provide engaging, interactive experiences.",
    ],
  },
  {
    t: HC,
    x: "A nursing student puts on a headset and practices a procedure inside a fully computer-generated hospital room.",
    q: "Which technology is this?",
    c: ["Virtual Reality", "Augmented Reality", "User Interface", "E-commerce"],
    e: ["The student is **inside a completely digital environment** through a headset, so this is **VR**. **VR training** was one of Group 1's examples."],
  },
  {
    t: HC,
    x: "A tourist holds up a phone and sees arrows drawn on the real street showing which way to walk.",
    q: "Which technology is this?",
    c: ["Augmented Reality", "Virtual Reality", "User Experience", "Digital rights management"],
    e: ["The arrows are digital elements on top of the **real street**, which the tourist still sees. **AR navigation** was one of Group 1's AR examples."],
  },
  {
    t: HC,
    q: "What do AR and VR have **in common**, according to Group 1?",
    c: [
      "Both improve user interaction and provide engaging, interactive experiences",
      "Both completely block out the real world",
      "Both only work on desktop computers",
      "Both are types of e-commerce",
    ],
    e: ["Group 1's comparison ends: **both technologies improve user interaction and provide engaging, interactive experiences**. Only VR blocks out the real world; AR keeps it in view."],
  },
];

// ───────────────────────── Group 2: Intellectual Property Rights Issues in ICT ─────────────────────────
const G2 = [
  {
    t: IP,
    q: "What is **intellectual property**?",
    c: [
      "Works of the mind, such as art, literature, music, inventions, and software, that are legally owned by their creators",
      "Physical property such as land and buildings owned by a company",
      "Any information that is freely available on the internet",
      "The hardware used to store digital files",
    ],
    e: [
      "**Intellectual property** refers to **works of the mind**: art, literature, music, inventions, and software, legally owned by their creators.",
      "Being online does not make a work free. Believing that online content is in the public domain is listed as a cause of plagiarism.",
    ],
  },
  {
    t: IP,
    q: "Why are intellectual property rights **harder to protect in ICT**, according to Group 2?",
    h: "Think about how much it costs to copy a file.",
    c: [
      "Low-cost digital reproduction makes copying easy",
      "Computers cannot store copyrighted files",
      "There are no laws about digital works",
      "Software cannot be owned by anyone",
    ],
    e: ["In ICT, **low-cost digital reproduction** makes IP rights considerably harder to protect: a digital file can be copied perfectly and shared almost for free."],
  },
  {
    t: IP,
    q: "What are the **three ways to protect intellectual property** in Group 2's report?",
    c: ["Copyright, patents, and trade secrets", "Copyright, piracy, and plagiarism", "Trademarks, DRM, and fair use", "Patents, licenses, and torrents"],
    e: [
      "**Copyright** protects authored works (art, books, film, music, software). **Patents** protect inventions, including processes. **Trade secrets** protect confidential business information of economic value.",
      "Trademarks are covered separately later in the report. Piracy and plagiarism are violations, not protections.",
    ],
  },
  {
    t: IP,
    q: "Copyright protects **the expression of an idea**. What does it NOT protect?",
    c: ["The idea itself", "A written novel", "Software code", "A recorded song"],
    e: [
      "Copyright protects the **expression of an idea, not the idea itself**. Two people can write different stories about the same idea; each owns only their own words.",
      "Copyright covers literary, musical, audiovisual, and graphic works, and software.",
    ],
  },
  {
    t: IP,
    q: "Two programmers who never met each wrote a simple tic-tac-toe game that looks similar. Is this copyright infringement?",
    c: [
      "No, independent creation does not constitute infringement",
      "Yes, any similarity is infringement",
      "Yes, whoever finished second must pay damages",
      "No, because games are not protected by copyright",
    ],
    e: [
      "Under copyright, **independent creation does not constitute infringement**. Group 2 used a simple tic-tac-toe game as the example: similar programs developed independently do not infringe.",
      "To prove infringement of software, the owner must show a **striking resemblance explicable only by copying**.",
    ],
  },
  {
    t: IP,
    q: "Which protection lets the owner stop others from making, using, or selling an invention **even if they invented it independently**?",
    h: "This is the one big difference from copyright.",
    c: ["Patent", "Copyright", "Trade secret", "Fair use"],
    e: [
      "A **patent** entitles the owner to exclude others from making, using, or selling the invention, **including independent inventors**.",
      "Copyright is the opposite: independent creation is not infringement.",
    ],
  },
  {
    t: IP,
    q: "Which protection **requires no registration and has no fixed term**, but only guards against misappropriation?",
    c: ["Trade secret", "Patent", "Copyright in the United States", "Trademark"],
    e: [
      "A **trade secret** safeguards confidential business information of economic value, such as **formulas and methods**. It needs no registration, has no fixed term, and lasts **as long as secrecy is maintained**, but it only guards against **misappropriation** (wrongful taking).",
    ],
  },
  {
    t: IP,
    q: "A soft-drink company keeps its recipe locked away and known only to a few staff. Which form of IP protection is this?",
    c: ["Trade secret", "Copyright", "Patent", "Fair use"],
    e: ["A secret formula is **confidential business information of economic value**, protected as a **trade secret** for as long as it stays secret."],
  },
  {
    t: IP,
    q: "What tension does Group 2 say **underlies many ethical debates** in ICT about IP?",
    c: [
      "Critics say protections inhibit innovation, while owners seek control and compensation",
      "Governments want more piracy, while creators want less",
      "Users want slower software, while companies want faster software",
      "Hardware makers and software makers disagree on prices",
    ],
    e: ["**Critics** contend that IP protections **inhibit innovation**, whereas **owners** seek **control and compensation**. This tension underlies many ethical debates in ICT."],
  },
  {
    t: IP,
    q: "What is **copyright**?",
    c: [
      "The exclusive legal right of creators to reproduce, distribute, and adapt their original works",
      "The right to use any work for free as long as it is online",
      "A secret business formula",
      "The registration of a company's domain name",
    ],
    e: ["**Copyright** is the exclusive legal right of creators to **reproduce, distribute, and adapt** their original works. It covers literary, musical, audiovisual, and graphic works, and software."],
  },
  {
    t: IP,
    q: "In the **United States**, how long does copyright generally last for an individual author?",
    h: "It is longer than the Philippine term.",
    c: ["The author's lifetime plus 70 years", "The author's lifetime plus 50 years", "95 years from creation", "20 years from registration"],
    e: [
      "**US:** generally the **author's lifetime plus 70 years**. **Corporate works** are protected for **95 years from publication**.",
      "**Philippines:** generally the **author's lifetime plus 50 years** (bills proposing 70 years have been filed).",
    ],
  },
  {
    t: IP,
    q: "In the US, how long are **corporate works** protected by copyright?",
    c: ["95 years from publication", "Author's life plus 70 years", "Author's life plus 50 years", "Forever, as long as the company exists"],
    e: ["Corporate works in the US are protected for **95 years from publication**. Individual authors get **life plus 70 years**."],
  },
  {
    t: IP,
    q: "In the **Philippines**, how long does copyright generally last?",
    c: ["The author's lifetime plus 50 years", "The author's lifetime plus 70 years", "95 years from publication", "Only while the author is alive"],
    e: ["Under the Philippine IP Code, copyright generally lasts the **author's lifetime plus 50 years**. Bills proposing an extension to **70 years** have been filed but this is not the general rule yet."],
  },
  {
    t: IP,
    q: "Which of these is **NOT** one of the copyright owner's exclusive rights listed by Group 2?",
    c: [
      "Preventing anyone from discussing the work's ideas",
      "Reproduction of the work",
      "Distribution of copies",
      "Preparation of derivative works",
    ],
    e: [
      "The owner's exclusive rights: **reproduction**, **distribution of copies**, **public display or performance**, **preparation of derivative works**, and **licensing** these rights to others.",
      "Ideas themselves are not protected, so the owner cannot stop people from discussing them.",
    ],
  },
  {
    t: IP,
    q: "What counts as **copyright infringement**?",
    c: [
      "Copying a substantial and material part of a work without permission",
      "Reading a book borrowed from a library",
      "Writing your own story on the same idea",
      "Quoting a short line for a news report",
    ],
    e: [
      "**Infringement** is copying a **substantial and material part** of a work **without permission**.",
      "Ideas are not protected, and using a work for news reporting can fall under fair use.",
    ],
  },
  {
    t: IP,
    q: "US courts award damages for infringement in a range. What is that range in Group 2's report?",
    h: "The low end is for innocent infringement, the high end for willful.",
    c: [
      "From $200 for innocent infringement to $100,000 for willful infringement",
      "From $1,000 for innocent infringement to $1,000,000 for willful infringement",
      "A fixed $500 for every case",
      "From $50 to $5,000 regardless of intent",
    ],
    e: ["US courts exercise wide discretion: from **$200 for innocent infringement** to **$100,000 for willful infringement**."],
  },
  {
    t: IP,
    q: "Which of these is **NOT protected** by copyright?",
    c: [
      "A unit conversion chart",
      "A published novel",
      "A computer program",
      "A recorded film",
    ],
    e: [
      "Not protected: **ideas themselves** (only their expression), **works not fixed in a tangible medium** (such as an improvised speech), and **common information lacking original authorship** (such as a unit conversion chart).",
      "Novels, programs, and films are all protected.",
    ],
  },
  {
    t: IP,
    q: "A speaker gives a completely improvised speech that nobody records or writes down. Why is it not protected by copyright?",
    c: [
      "It is not fixed in a tangible medium",
      "Speeches are always in the public domain",
      "It is common information lacking original authorship",
      "Only software is protected by copyright",
    ],
    e: ["Works **not fixed in a tangible medium**, such as an **improvised speech**, are not protected. Once it is recorded or written down, it becomes fixed."],
  },
  {
    t: IP,
    q: "What is the **fair use doctrine**?",
    c: [
      "A doctrine permitting limited use of a work without authorization, judged by four factors",
      "A rule that anything posted online can be used freely",
      "A law that makes all educational use automatically legal",
      "A system for registering patents",
    ],
    e: [
      "**Fair use** permits **limited use without authorization**. It seeks to balance the rights of authors against the **public's access** to creative works.",
      "It is judged case by case using four factors, so not every educational use is automatically fair. Group 2 lists **misunderstanding of fair use** as an issue: not all uses are permitted.",
    ],
  },
  {
    t: IP,
    q: "Which is **NOT** one of the four fair use factors?",
    h: "The four are about the use, the work, how much, and the market.",
    c: ["The popularity of the author", "Purpose and character of the use", "Proportion of the work used", "Effect on the market value of the original"],
    e: [
      "The four factors: **(1) purpose and character of the use** (commercial or nonprofit educational), **(2) nature of the copyrighted work**, **(3) proportion of the work used** relative to the whole, **(4) effect on the market value** of the original.",
      "How famous the author is is not a factor.",
    ],
  },
  {
    t: IP,
    x: "The Authors Guild sued in 2011 over the scanning of books by the HathiTrust Digital Library, a joint project of universities and Google.",
    q: "How did the court rule, and why?",
    c: [
      "For HathiTrust, because making texts searchable was transformative and served a new purpose",
      "For the Authors Guild, because any scanning of a book is infringement",
      "For HathiTrust, because books older than ten years are public domain",
      "For the Authors Guild, because Google is a commercial company",
    ],
    e: ["The court held that making the texts **searchable** was **transformative**, as it served a **new purpose**, and ruled **in favor of HathiTrust**. This is Group 2's real example of fair use."],
  },
  {
    t: IP,
    q: "Under the **Copyright Act of 1976**, how are computer programs classified?",
    c: ["As literary works", "As trade secrets", "As musical works", "As inventions that cannot be copyrighted"],
    e: [
      "Under the Copyright Act of 1976, computer programs are classified as **literary works**.",
      "Software has **also** been treated as a **patentable process**, which complicates its legal classification.",
    ],
  },
  {
    t: IP,
    q: "To prove that software was copied, what must the owner demonstrate?",
    c: [
      "A striking resemblance explicable only by copying",
      "That the two programs are written in the same language",
      "That both programs do the same task",
      "That the other program was released later",
    ],
    e: ["The owner must show a **striking resemblance explicable only by copying**. Similar programs developed independently, such as two simple tic-tac-toe games, do not infringe."],
  },
  {
    t: IP,
    q: "What is **reverse engineering**?",
    c: [
      "Analyzing software to understand, replicate, or improve it",
      "Selling counterfeit copies of software",
      "Registering a famous brand as a domain name",
      "Installing one licensed copy on many computers",
    ],
    e: [
      "**Reverse engineering** is the analysis of software to **understand, replicate, or improve** it. A common legitimate use is **migrating programs between database vendors**.",
      "Legal and ethical concerns arise when it is used to **replicate a competitor's product**.",
    ],
  },
  {
    t: IP,
    q: "When does reverse engineering raise **legal and ethical concerns**?",
    c: [
      "When it is used to replicate a competitor's product",
      "When it is used to move a program to a new database vendor",
      "Whenever a student studies how software works",
      "It never raises any concerns",
    ],
    e: ["A common, accepted use is **migrating programs between database vendors**. Concerns arise when it is used to **replicate a competitor's product**."],
  },
  {
    t: IP,
    q: "Which law governs intellectual property in the **Philippines**?",
    h: "It is a Republic Act from 1997.",
    c: [
      "The Intellectual Property Code, RA 8293 (1997), as amended by RA 10372 (2013)",
      "The Digital Millennium Copyright Act (1998)",
      "The PRO-IP Act (2008)",
      "The Anticybersquatting Consumer Protection Act (1999)",
    ],
    e: [
      "Philippine copyright is governed by the **Intellectual Property Code, RA 8293 (1997)**, as amended by **RA 10372 (2013)**. It is the principal statute for copyright, patents, and trademarks.",
      "The DMCA, PRO-IP Act, and Anticybersquatting Act are **US** laws.",
    ],
  },
  {
    t: IP,
    q: "In the Philippines, when does copyright protection **begin**?",
    c: [
      "From the moment of creation; registration is not required",
      "Only after registering with IPOPHL",
      "Only after the work is sold",
      "Fifty years after the author's death",
    ],
    e: ["Copyright protection is **automatic**: it subsists **from the moment of creation**, and registration is **not required** to enforce it."],
  },
  {
    t: IP,
    q: "Which office **enforces** copyright in the Philippines?",
    c: [
      "The Intellectual Property Office of the Philippines (IPOPHL), through its Bureau of Copyright and Other Related Rights",
      "The Business Software Alliance (BSA)",
      "ICANN",
      "The World Trade Organization",
    ],
    e: [
      "**IPOPHL** enforces copyright through its **Bureau of Copyright and Other Related Rights**.",
      "The BSA is an **industry body** that investigates software piracy. ICANN handles domain name disputes.",
    ],
  },
  {
    t: IP,
    q: "Under Philippine law, which use is **NOT** listed as a fair use purpose?",
    c: ["Reselling the work for profit", "Criticism", "News reporting", "Teaching, scholarship, or research"],
    e: ["Philippine fair use covers **criticism, news reporting, teaching, scholarship, or research**. Reselling a work for profit is not fair use."],
  },
  {
    t: IP,
    q: "What is **piracy**?",
    c: [
      "The unauthorized copying and distribution of copyrighted software, music, and films",
      "Presenting another person's words as your own",
      "Registering a famous brand as a domain name",
      "Analyzing software to understand how it works",
    ],
    e: [
      "**Piracy** is the **unauthorized copying and distribution** of copyrighted software, music, and films.",
      "Presenting others' words as your own is **plagiarism**. Registering a brand as a domain to resell it is **cybersquatting**. Analyzing software is **reverse engineering**.",
    ],
  },
  {
    t: IP,
    q: "Which is **NOT** one of the reasons for piracy listed by Group 2?",
    c: ["Software is too easy to buy legally", "High prices of software and media", "Low cost and ease of digital reproduction", "Weak enforcement of IP laws in some countries"],
    e: ["Why piracy happens: **high prices** of software and media, **low cost and ease of digital reproduction**, **weak enforcement** of IP laws in some countries, and **low incomes** in some economies."],
  },
  {
    t: IP,
    q: "Which is a **consequence of piracy** listed by Group 2?",
    c: [
      "Reduced investment in new products",
      "Lower prices for all software",
      "More money for creators",
      "Stronger copyright laws everywhere automatically",
    ],
    e: ["Consequences of piracy: **lost revenue** for creators and publishers, **legal penalties** for individuals and organizations, and **reduced investment in new products**."],
  },
  {
    t: IP,
    q: "Which industry body **investigates and reports software piracy**?",
    h: "Its initials are three letters.",
    c: ["Business Software Alliance (BSA)", "IPOPHL", "ICANN", "WIPO"],
    e: ["The **Business Software Alliance (BSA)** investigates and reports software piracy. It estimated that **42%** of PC software worldwide was pirated and that roughly **one-third** of unlicensed software contains malware."],
  },
  {
    t: IP,
    q: "What is **softlifting**?",
    c: [
      "Installing a single licensed copy on multiple computers, or sharing it with people not covered by the license",
      "A reseller preinstalling unlicensed software on computers it sells",
      "Producing fake copies that imitate the real product",
      "Allowing more users on a network copy than the license permits",
    ],
    e: [
      "**Softlifting:** one licensed copy installed on **multiple computers**, or shared with people not covered by the license.",
      "Preinstalling unlicensed software is **hard-disk loading**. Fake copies are **counterfeiting**. Too many network users is **client-server overuse**.",
    ],
  },
  {
    t: IP,
    x: "A school buys one license for a program, then installs it on all 30 computers in its lab.",
    q: "Which type of software piracy is this?",
    c: ["Softlifting", "Counterfeiting", "Hard-disk loading", "Online piracy"],
    e: ["Installing **one licensed copy on multiple computers** is **softlifting**."],
  },
  {
    t: IP,
    x: "A company's license allows 10 users on its networked accounting software, but 40 employees log in to it.",
    q: "Which type of software piracy is this?",
    c: ["Client-server overuse", "Softlifting", "Counterfeiting", "Hard-disk loading"],
    e: ["**Client-server overuse** is allowing **more users to access a networked copy** than the license permits."],
  },
  {
    t: IP,
    x: "A computer shop installs unlicensed copies of an office suite on every laptop before selling them to customers.",
    q: "Which type of software piracy is this?",
    c: ["Hard-disk loading", "Softlifting", "Client-server overuse", "Online piracy"],
    e: ["**Hard-disk loading** is when a **reseller preinstalls unlicensed software** on computers sold to customers."],
  },
  {
    t: IP,
    q: "Producing fake copies that imitate the genuine product and selling them at reduced prices is called:",
    c: ["Counterfeiting", "Softlifting", "Reverse engineering", "Cybersquatting"],
    e: ["**Counterfeiting** is producing counterfeit copies that **imitate the genuine product** and selling them at reduced prices."],
  },
  {
    t: IP,
    q: "Downloading a cracked program from a torrent site is which type of software piracy?",
    c: ["Online piracy", "Hard-disk loading", "Client-server overuse", "Counterfeiting"],
    e: ["**Online piracy** is selling, sharing, or acquiring unlicensed software **over the internet**, for example **cracked programs and torrents**."],
  },
  {
    t: IP,
    q: "The BSA estimated what percentage of personal computer software in use worldwide was **pirated**?",
    h: "A little under half.",
    c: ["42%", "12%", "77.6%", "95%"],
    e: ["The BSA estimated that **42%** of PC software in use worldwide was pirated, with the **highest rates in Central and Eastern Europe and Latin America**."],
  },
  {
    t: IP,
    q: "Where did the BSA find the **highest piracy rates**?",
    c: ["Central and Eastern Europe and Latin America", "North America and Western Europe", "Australia and New Zealand", "Japan and South Korea"],
    e: ["The highest rates were in **Central and Eastern Europe and Latin America**."],
  },
  {
    t: IP,
    q: "Which is **NOT** a reason piracy is widespread around the world, according to Group 2?",
    c: [
      "A strong domestic software industry lobbying for protection",
      "Some countries have historically not recognized foreign IP",
      "Pirated copies may be more accessible than authorized dealers",
      "Weak economies and low household incomes",
    ],
    e: [
      "Why piracy is widespread: some countries have not recognized **foreign IP**; pirated copies may be **more accessible** than authorized dealers; **weak economies and low incomes**; **lax enforcement** and the **absence** of a domestic software industry to lobby for protection.",
      "A strong domestic industry is listed as something that **helps reduce** piracy, not a cause.",
    ],
  },
  {
    t: IP,
    q: "Which of these **helps reduce piracy** worldwide, according to Group 2?",
    c: [
      "Pricing adapted to local markets",
      "Raising software prices everywhere",
      "Weaker enforcement",
      "Removing international agreements",
    ],
    e: ["What helps: **pricing adapted to local markets**, **stronger enforcement** and judicial action, **growth of domestic content industries** with an interest in protection, and **diplomatic pressure and international agreements**."],
  },
  {
    t: IP,
    q: "Which law **prohibits circumvention of copy protection** and lets owners seek removal of infringing online content?",
    c: ["DMCA (US, 1998)", "WTO TRIPS Agreement (1994)", "PRO-IP Act (US, 2008)", "RA 8293 (Philippines, 1997)"],
    e: [
      "The **Digital Millennium Copyright Act (DMCA, US, 1998)** prohibits circumvention of copy protection and enables owners to seek removal of infringing online content.",
      "**TRIPS** sets minimum IP standards for WTO members. **PRO-IP** strengthens enforcement and penalties. **RA 8293** is the Philippine IP Code.",
    ],
  },
  {
    t: IP,
    q: "What does the **WTO TRIPS Agreement (1994)** do?",
    c: [
      "Establishes minimum standards of IP protection for WTO member countries",
      "Extends copyright to digital works among member countries",
      "Prohibits circumvention of copy protection in the US",
      "Increases US penalties for infringement",
    ],
    e: ["**TRIPS (1994)** establishes **minimum standards of IP protection** for **WTO member countries**. The WIPO Copyright Treaty (1996) is the one that extends copyright to **digital works**."],
  },
  {
    t: IP,
    q: "Which agreement **extends copyright protection to digital works** among member countries?",
    c: ["WIPO Copyright Treaty (1996)", "WTO TRIPS Agreement (1994)", "PRO-IP Act (2008)", "Anticybersquatting Consumer Protection Act (1999)"],
    e: ["The **WIPO Copyright Treaty (1996)** extends copyright protection to **digital works** among member countries."],
  },
  {
    t: IP,
    q: "What does the **PRO-IP Act (US, 2008)** do?",
    c: [
      "Strengthens enforcement and increases penalties for infringement",
      "Establishes minimum IP standards for WTO members",
      "Grants safe harbor to websites",
      "Governs copyright in the Philippines",
    ],
    e: ["The **PRO-IP Act (2008)** **strengthens enforcement** and **increases penalties** for infringement."],
  },
  {
    t: IP,
    q: "Match the year to the law: **1994, 1996, 1997, 1998, 2008**.",
    h: "The trade agreement came first; the US enforcement act came last.",
    c: [
      "TRIPS, WIPO Copyright Treaty, RA 8293, DMCA, PRO-IP Act",
      "DMCA, TRIPS, PRO-IP Act, RA 8293, WIPO Copyright Treaty",
      "RA 8293, DMCA, TRIPS, WIPO Copyright Treaty, PRO-IP Act",
      "WIPO Copyright Treaty, TRIPS, DMCA, PRO-IP Act, RA 8293",
    ],
    e: ["**1994** TRIPS · **1996** WIPO Copyright Treaty · **1997** RA 8293 (PH IP Code) · **1998** DMCA · **2008** PRO-IP Act. Also: **1999** Anticybersquatting Act, **2013** RA 10372 amends RA 8293."],
  },
  {
    t: IP,
    q: "The DMCA, enacted in 1998, **implements** what?",
    c: ["Two 1996 WIPO treaties", "The Philippine IP Code", "The TRIPS Agreement", "The Copyright Act of 1976"],
    e: ["The DMCA implements **two 1996 WIPO treaties**. Its main parts: **anticircumvention**, **safe harbor**, and its connection to **digital rights management**."],
  },
  {
    t: IP,
    q: "What does the DMCA's **anticircumvention** provision prohibit?",
    c: [
      "Circumventing technological measures that protect works, and tampering with copyright management information",
      "Posting any user content on a website",
      "Reverse engineering for database migration",
      "Quoting a work for criticism",
    ],
    e: ["**Anticircumvention** prohibits **circumventing technological measures** that owners use to protect their works, and **tampering with copyright management information**."],
  },
  {
    t: IP,
    q: "Under the DMCA's **safe harbor** provisions, how can a website that hosts user-posted content avoid liability for infringement?",
    c: [
      "By removing infringing material when notified",
      "By charging users a monthly fee",
      "By hosting only content older than 50 years",
      "By registering with ICANN",
    ],
    e: ["**Safe harbor:** websites that host user-posted content may **avoid liability** if they comply, such as **removing infringing material when notified**."],
  },
  {
    t: IP,
    q: "What is **digital rights management (DRM)**?",
    c: [
      "Technologies that control how digital works, such as e-books and entertainment files, may be accessed and copied",
      "A government office that registers copyrights",
      "A type of software piracy",
      "A legal doctrine allowing limited use of works",
    ],
    e: ["**DRM** comprises **technologies** that control how digital works (e-books, entertainment files) may be **accessed and copied**."],
  },
  {
    t: IP,
    q: "What is **plagiarism**?",
    c: [
      "The appropriation of another person's ideas or words presented as one's own",
      "Copying and selling software without a license",
      "Registering a famous trademark as a domain name",
      "Using a short quote with proper citation",
    ],
    e: ["**Plagiarism** is the appropriation of another person's **ideas or words presented as one's own**. The fix: always cite and quote your sources."],
  },
  {
    t: IP,
    q: "Which is **NOT** a contributing factor to plagiarism listed by Group 2?",
    c: [
      "Detection software such as Turnitin",
      "Ease of copying and pasting content from the web",
      "Online paper mills that distribute completed essays",
      "Pressure to achieve high academic grades",
    ],
    e: [
      "Contributing factors: **ease of copy-paste** from the web, **online paper mills**, the **mistaken belief** that online content is in the public domain, and **pressure for high grades**.",
      "Detection software (**Turnitin, iThenticate, SafeAssign**) is a **countermeasure**, not a cause.",
    ],
  },
  {
    t: IP,
    q: "Which of these is a **countermeasure** against plagiarism?",
    c: [
      "Instructors' familiarity with students' writing style",
      "Online paper mills",
      "The belief that online content is public domain",
      "Pressure to get high grades",
    ],
    e: ["Countermeasures: **codes of ethics** with penalties from loss of credit to expulsion, **instructors' familiarity** with students' writing style, **detection software** (Turnitin, iThenticate, SafeAssign), and **proper citation and quotation**."],
  },
  {
    t: IP,
    q: "Turnitin, iThenticate, and SafeAssign are examples of:",
    c: ["Plagiarism detection software", "Digital rights management tools", "Software piracy methods", "Online paper mills"],
    e: ["Turnitin, iThenticate, and SafeAssign are **plagiarism detection software**, one of the countermeasures against plagiarism."],
  },
  {
    t: IP,
    q: "What is a **trademark**?",
    c: [
      "A logo, phrase, sound, or word that distinguishes one company's products from another's",
      "A secret recipe of economic value",
      "The exclusive right to an invention",
      "A copy-protection technology",
    ],
    e: [
      "A **trademark** is a logo, phrase, sound, or word that **distinguishes** one company's products from another's. The owner may prevent others from using the same or a **confusingly similar** mark.",
      "Registration may be **renewed indefinitely** while the mark remains in use.",
    ],
  },
  {
    t: IP,
    q: "How long can a trademark registration last?",
    c: ["It may be renewed indefinitely while the mark remains in use", "Life of the owner plus 70 years", "Exactly 20 years", "Only 5 years, with no renewal"],
    e: ["Trademark registration may be **renewed indefinitely** as long as the mark **remains in use**."],
  },
  {
    t: IP,
    q: "What is **cybersquatting**?",
    c: [
      "Registering a well-known trademark as a domain name in order to resell it to the owner",
      "Hacking into a company's website",
      "Sharing pirated files on a torrent site",
      "Using another person's essay as your own",
    ],
    e: ["**Cybersquatting** is registering a **well-known trademark as a domain name** in order to **resell it to the owner**."],
  },
  {
    t: IP,
    q: "Which is a **remedy or preventive measure** against cybersquatting?",
    c: [
      "Early registration of domain name variations",
      "Installing antivirus software",
      "Using Turnitin",
      "Applying the four fair use factors",
    ],
    e: ["Against cybersquatting: **early registration** of domain name variations (prevention), **ICANN's dispute resolution policy** (rapid, low-cost arbitration), and the US **Anticybersquatting Consumer Protection Act (1999)** (legal remedies)."],
  },
  {
    t: IP,
    q: "Which organization offers a **rapid, low-cost arbitration** policy for domain name disputes?",
    c: ["ICANN", "BSA", "IPOPHL", "WTO"],
    e: ["**ICANN's dispute resolution policy** provides rapid, low-cost arbitration for cybersquatting cases."],
  },
  {
    t: IP,
    q: "According to Group 2's \"Issues and responses\", what should you do with **open source code**?",
    c: [
      "Follow its license terms and credit its authors",
      "Use it freely without any conditions",
      "Never use it because it is illegal",
      "Sell it as your own product",
    ],
    e: ["Open source code is available for use **under a license**: its **terms must be followed** and **authors credited**. Other responses: cite sources (plagiarism), use licensed or open-source software (piracy), apply the four factors or seek permission (fair use)."],
  },
  {
    t: IP,
    q: "According to the BSA, roughly what share of **unlicensed software contains malware**?",
    h: "About one in three.",
    c: ["Roughly one-third", "Almost none", "Exactly half", "Nearly all"],
    e: ["The BSA reports that roughly **one-third** of unlicensed software contains **malware**. Other risks of pirated software: **fines and infringement claims**, **compatibility problems and data loss**."],
  },
  {
    t: IP,
    q: "Which is a **recommended practice** to stay protected, according to Group 2?",
    c: [
      "Adopt free and open-source alternatives",
      "Download cracked versions to save money",
      "Skip reading license terms",
      "Share one license with classmates",
    ],
    e: ["Recommended practices: **purchase licensed copies** or use **educational licenses**, adopt **free and open-source alternatives**, **review license terms** before installation, and **cite and credit** the work of others."],
  },
  {
    t: IP,
    q: "Why does respecting intellectual property matter in ICT, according to Group 2's conclusion?",
    c: [
      "It sustains creators' incentives and continued innovation",
      "It makes all software free",
      "It removes the need for licenses",
      "It allows reverse engineering of any product",
    ],
    e: ["Respect for IP rights **sustains creators' incentives** and **continued innovation** in ICT."],
  },
];

// ───────────────────────── Group 3: ICT in Education ─────────────────────────
const G3 = [
  {
    t: ED,
    q: "How does Group 3 define **Information and Communication Technology (ICT)**?",
    c: [
      "The tools and resources used to create, store, process, share, and exchange information",
      "Only the computers inside a school laboratory",
      "The study of how people interact with computers",
      "The buying and selling of products online",
    ],
    e: [
      "**ICT** refers to the **tools and resources** used to **create, store, process, share, and exchange information**. It includes **hardware** (computers, phones), **software and online platforms**, and **networks** like the internet.",
      "HCI is the study of human-computer interaction. Buying and selling online is e-commerce.",
    ],
  },
  {
    t: ED,
    q: "In **education**, what does ICT mean?",
    c: [
      "Using technologies on purpose to support teaching, learning, assessment, and school management",
      "Replacing teachers with computers",
      "Buying the newest gadgets for every classroom",
      "Teaching only computer programming subjects",
    ],
    e: ["In education, ICT means **using these technologies on purpose** to support **teaching, learning, assessment, and school management**. The key word is *on purpose*: technology serves learning goals."],
  },
  {
    t: ED,
    q: "In the letters I-C-T, what does each part stand for in Group 3's breakdown?",
    c: [
      "Information: data, content, knowledge · Communication: connection, exchange, collaboration · Technology: devices, systems, networks",
      "Information: devices · Communication: data · Technology: collaboration",
      "Information: networks · Communication: content · Technology: knowledge",
      "Information: hardware · Communication: software · Technology: teachers",
    ],
    e: ["**I**nformation = data, content, and knowledge. **C**ommunication = connection, exchange, and collaboration. **T**echnology = digital devices, systems, and networks."],
  },
  {
    t: ED,
    q: "Arrange the **evolution of ICT in education** in order from the 1980s to today.",
    h: "It starts with a shared room of computers and ends with AI.",
    c: [
      "Computer labs → Internet access → LMS & multimedia → Mobile & cloud → AI-enabled learning",
      "Internet access → Computer labs → Mobile & cloud → LMS & multimedia → AI-enabled learning",
      "LMS & multimedia → Computer labs → Internet access → AI-enabled learning → Mobile & cloud",
      "Computer labs → Mobile & cloud → Internet access → AI-enabled learning → LMS & multimedia",
    ],
    e: ["**1980s** computer labs · **1990s** internet access · **2000s** LMS & multimedia · **2010s** mobile & cloud · **Today** AI-enabled learning. Today students can learn **anytime, anywhere, and at their own pace**."],
  },
  {
    t: ED,
    q: "In which decade did **learning management systems (LMS) and multimedia** become part of ICT in education?",
    c: ["2000s", "1980s", "1990s", "2010s"],
    e: ["**1980s** computer labs, **1990s** internet access, **2000s LMS & multimedia**, **2010s** mobile & cloud, today AI."],
  },
  {
    t: ED,
    q: "In which decade did **mobile devices and cloud services** shape ICT in education?",
    c: ["2010s", "1990s", "2000s", "1980s"],
    e: ["The **2010s** brought **mobile & cloud**. The 1990s brought internet access, the 2000s LMS & multimedia."],
  },
  {
    t: ED,
    q: "According to Group 3, why do schools integrate ICT?",
    c: [
      "To reach clear educational goals, not simply to use new gadgets",
      "To keep up with other schools that have new gadgets",
      "To reduce the number of teachers needed",
      "To make students spend more time on screens",
    ],
    e: ["Schools integrate ICT to **reach clear educational goals, not simply to use new gadgets**. ICT works best when **matched to what students need to learn**."],
  },
  {
    t: ED,
    q: "What are the **four objectives of ICT integration**?",
    c: ["Access, Quality, Agency, Efficiency", "Plan, Create, Deliver, Reflect", "Explore, Practice, Create, Connect", "Presence, Interaction, Transaction, Transformation"],
    e: [
      "**Access** (expand reach to resources), **Quality** (enrich instruction through multiple representations), **Agency** (active, personalized, self-directed learning), **Efficiency** (streamline assessment, feedback, and administration).",
      "Plan-Create-Deliver-Reflect is the **teaching cycle**. Explore-Practice-Create-Connect is **learning tools**. Presence-Interaction-Transaction-Transformation is **e-government maturity** (Group 4).",
    ],
  },
  {
    t: ED,
    q: "Which objective of ICT integration is about **enabling active, personalized, and self-directed learning**?",
    h: "It means students take control of their own learning.",
    c: ["Agency", "Access", "Quality", "Efficiency"],
    e: ["**Agency** = active, personalized, self-directed learning (more control for students). **Access** = reach. **Quality** = multiple representations. **Efficiency** = streamlined assessment and admin."],
  },
  {
    t: ED,
    q: "Which objective of ICT integration is about **streamlining assessment, feedback, and administration**?",
    c: ["Efficiency", "Agency", "Access", "Quality"],
    e: ["**Efficiency** = making school work faster: assessment, feedback, and administration."],
  },
  {
    t: ED,
    q: "Which objective of ICT integration means **enriching instruction through multiple representations**?",
    c: ["Quality", "Access", "Efficiency", "Agency"],
    e: ["**Quality** = enriching instruction through **multiple representations** (videos, simulations, images, text)."],
  },
  {
    t: ED,
    q: "A school uses online libraries so students in remote towns can read the same books as city students. Which ICT objective does this serve?",
    c: ["Access", "Efficiency", "Agency", "Quality"],
    e: ["**Access** = expanding reach to resources and learning opportunities."],
  },
  {
    t: ED,
    q: "Which is **NOT** one of the six **roles of ICT in education** listed by Group 3?",
    c: ["Replacing the teacher entirely", "Content & resources", "Assessment & feedback", "Inclusion & accessibility"],
    e: ["The six roles: **content & resources**, **instruction & visualization**, **communication**, **assessment & feedback**, **management & analytics**, and **inclusion & accessibility**. ICT supports the teacher; it does not replace them."],
  },
  {
    t: ED,
    q: "What are the four stages of the **teaching cycle** where teachers use ICT tools?",
    c: ["Plan, Create, Deliver, Reflect", "Explore, Practice, Create, Connect", "Access, Quality, Agency, Efficiency", "Synchronous, Asynchronous, Co-creation, Review"],
    e: [
      "**Plan** (curriculum mapping, digital lesson plans, resource curation) · **Create** (presentations, video, simulations, interactive media) · **Deliver** (interactive displays, conferencing, screen sharing) · **Reflect** (learning analytics, feedback records, portfolios).",
      "Explore-Practice-Create-Connect is how **students** use ICT tools.",
    ],
  },
  {
    t: ED,
    q: "A teacher looks at quiz analytics after a lesson to see which topics students struggled with. Which stage of the teaching cycle is this?",
    c: ["Reflect", "Plan", "Create", "Deliver"],
    e: ["**Reflect** uses **learning analytics, feedback records, and portfolios**. Plan is before the lesson, Create is making materials, Deliver is teaching it."],
  },
  {
    t: ED,
    q: "A teacher shares their screen during a video conference to present a lesson. Which stage of the teaching cycle is this?",
    c: ["Deliver", "Plan", "Reflect", "Create"],
    e: ["**Deliver** uses **interactive displays, conferencing, and screen sharing**."],
  },
  {
    t: ED,
    q: "Curriculum mapping, digital lesson plans, and resource curation belong to which stage of the teaching cycle?",
    c: ["Plan", "Create", "Deliver", "Reflect"],
    e: ["**Plan** = curriculum mapping, digital lesson plans, resource curation."],
  },
  {
    t: ED,
    q: "What is the difference between **synchronous** and **asynchronous** communication tools?",
    c: [
      "Synchronous tools allow live interaction in real time; asynchronous tools let learners take part on their own schedule",
      "Synchronous tools are free; asynchronous tools are paid",
      "Synchronous tools are for teachers; asynchronous tools are for parents",
      "Synchronous tools work offline; asynchronous tools need the internet",
    ],
    e: ["**Synchronous** = live, real time: video meetings, live chat, virtual classrooms. **Asynchronous** = on your own schedule: email, forums, announcements, recorded lessons. **Co-creation** = working on the same document together: shared documents, whiteboards, team workspaces."],
  },
  {
    t: ED,
    q: "Email, forums, announcements, and recorded lessons are examples of which type of tool?",
    h: "You can respond whenever you are free.",
    c: ["Asynchronous", "Synchronous", "Co-creation", "Assessment"],
    e: ["These are **asynchronous** tools: learners take part **on their own schedule**."],
  },
  {
    t: ED,
    q: "A group of students edits the same shared document at the same time for a project. Which type of collaboration tool is this?",
    c: ["Co-creation", "Asynchronous", "Synchronous", "Assessment"],
    e: ["**Co-creation** tools (shared documents, whiteboards, team workspaces) let groups **work on the same document or project at the same time**."],
  },
  {
    t: ED,
    q: "A live video meeting with a virtual classroom is which type of tool?",
    c: ["Synchronous", "Asynchronous", "Co-creation", "Reflection"],
    e: ["**Synchronous** tools allow **live interaction in real time**: video meetings, live chat, virtual classrooms."],
  },
  {
    t: ED,
    q: "What are the four ways **students** use ICT tools for learning?",
    c: ["Explore, Practice, Create, Connect", "Plan, Create, Deliver, Reflect", "Access, Quality, Agency, Efficiency", "Read, Write, Listen, Speak"],
    e: ["**Explore** (digital libraries & web inquiry) · **Practice** (adaptive exercises & simulations) · **Create** (multimedia, coding & design) · **Connect** (peer learning & communities). These help learners build knowledge and **21st-century skills**."],
  },
  {
    t: ED,
    q: "A student uses an adaptive math app that adjusts its exercises to their level. Which learning-tool category is this?",
    c: ["Practice", "Explore", "Create", "Connect"],
    e: ["**Practice** = adaptive exercises & simulations. Explore = digital libraries & web inquiry. Create = multimedia, coding & design. Connect = peer learning & communities."],
  },
  {
    t: ED,
    q: "Which is a **benefit of ICT for teachers** listed by Group 3?",
    c: ["Reusable resources", "Greater engagement", "Flexible access", "Digital capability"],
    e: [
      "**For teachers:** richer explanations, faster feedback, reusable resources, better learning insight.",
      "**For learners:** greater engagement, flexible access, collaboration, digital capability.",
    ],
  },
  {
    t: ED,
    q: "Which is a **benefit of ICT for learners** listed by Group 3?",
    c: ["Digital capability", "Reusable resources", "Better learning insight", "Faster feedback"],
    e: [
      "**For learners:** greater engagement, flexible access, collaboration, digital capability.",
      "**For teachers:** richer explanations, faster feedback, reusable resources, better learning insight.",
    ],
  },
  {
    t: ED,
    q: "What is the **digital divide**?",
    c: [
      "The gap between schools and learners who have access to technology and those who do not",
      "The difference between UI and UX",
      "The split between synchronous and asynchronous tools",
      "The line between copyright and patents",
    ],
    e: ["Not all schools and learners have equal access to technology. This gap is the **digital divide**. Group 3's four infrastructure causes: **connectivity, devices, power & maintenance, accessibility**."],
  },
  {
    t: ED,
    q: "Which is **NOT** one of the four **infrastructure and access challenges** in Group 3's report?",
    c: ["Tool-first practice", "Connectivity", "Devices", "Power & maintenance"],
    e: [
      "**Infrastructure challenges:** connectivity (unreliable or unaffordable internet), devices (insufficient, outdated, or shared), power & maintenance (unstable electricity, limited tech support), accessibility (tools not designed for diverse needs or languages).",
      "**Tool-first practice** is a **human and pedagogical** challenge.",
    ],
  },
  {
    t: ED,
    q: "Why does Group 3 say infrastructure problems **must be solved together**?",
    c: [
      "Because the problems are linked to each other",
      "Because each one is too small to matter alone",
      "Because only the government can fix them",
      "Because they only happen in cities",
    ],
    e: ["Poor internet, lack of devices, unstable electricity, and inaccessible tools are **linked**: a new laptop is useless without power or internet. So they **must be solved together**."],
  },
  {
    t: ED,
    q: "A learning app only comes in one language and cannot be used with a screen reader. Which infrastructure challenge is this?",
    c: ["Accessibility", "Connectivity", "Devices", "Power & maintenance"],
    e: ["**Accessibility** = tools not designed for diverse needs or languages."],
  },
  {
    t: ED,
    q: "Which is **NOT** one of the four **human and pedagogical challenges**?",
    c: ["Connectivity", "Capability gap", "Resistance & workload", "Quality assurance"],
    e: [
      "**Human and pedagogical challenges:** capability gap (uneven teacher confidence and digital competence), resistance & workload (change fatigue, planning time, support constraints), tool-first practice (technology without clear learning purpose), quality assurance (variable content, weak evaluation, limited evidence).",
      "**Connectivity** is an **infrastructure** challenge.",
    ],
  },
  {
    t: ED,
    q: "A school buys tablets for every class, but teachers use them without any clear lesson goal. Which challenge is this?",
    h: "The technology came before the purpose.",
    c: ["Tool-first practice", "Capability gap", "Quality assurance", "Connectivity"],
    e: ["**Tool-first practice** = technology added **without a clear learning purpose**. Group 3's first recommendation addresses it: **plan from learning goals**."],
  },
  {
    t: ED,
    q: "Some teachers are confident with digital tools while others are not. Which challenge is this?",
    c: ["Capability gap", "Tool-first practice", "Accessibility", "Quality assurance"],
    e: ["**Capability gap** = uneven teacher **confidence and digital competence**. The fix is to **develop educators continuously**."],
  },
  {
    t: ED,
    q: "Which is **NOT** one of the **ethical and social issues** of ICT in education listed by Group 3?",
    c: ["Faster feedback", "Privacy & data protection", "Bias & algorithmic fairness", "Screen time & displacement"],
    e: [
      "Ethical and social issues: **privacy & data protection**, **cybersecurity**, **online safety & wellbeing**, **bias & algorithmic fairness**, **academic integrity**, **screen time & displacement**.",
      "Faster feedback is a **benefit** for teachers.",
    ],
  },
  {
    t: ED,
    q: "What does **screen time & displacement** refer to as an issue of ICT in education?",
    c: [
      "The need to balance screen time with healthy offline activities",
      "Moving students to a different school",
      "Replacing old screens with new ones",
      "Displaying lessons on a projector",
    ],
    e: ["Responsible use means **balancing screen time with healthy offline activities**: too much screen time displaces (pushes out) other healthy activities."],
  },
  {
    t: ED,
    q: "What does Group 3 say successful ICT integration needs?",
    c: [
      "Long-term planning, not a one-time purchase of equipment",
      "A one-time purchase of the latest equipment",
      "Replacing all textbooks immediately",
      "Banning phones in schools",
    ],
    e: ["Successful ICT integration needs **long-term planning, not a one-time purchase** of equipment."],
  },
  {
    t: ED,
    q: "Which is the **first** of Group 3's six recommendations?",
    c: ["Plan from learning goals", "Invest for equitable access", "Evaluate, learn and scale", "Design inclusive content"],
    e: ["The six recommendations, in order: **(1) plan from learning goals**, (2) invest for equitable access, (3) develop educators continuously, (4) design inclusive content, (5) protect data and wellbeing, (6) evaluate, learn and scale."],
  },
  {
    t: ED,
    q: "Which is **NOT** one of Group 3's recommendations?",
    c: ["Buy the newest gadgets first, then find a use", "Invest for equitable access", "Develop educators continuously", "Protect data and wellbeing"],
    e: ["Recommendations: plan from learning goals, invest for equitable access, develop educators continuously, design inclusive content, protect data and wellbeing, evaluate, learn and scale. Buying gadgets first is the **tool-first practice** Group 3 warns against."],
  },
];

// ───────────────────────── Group 4: ICT in Governance ─────────────────────────
const G4 = [
  {
    t: GV,
    q: "How does Group 4 define **ICT in governance**?",
    c: [
      "The strategic deployment of digital networks and data systems to transform how the state operates and serves society",
      "Posting government announcements on social media",
      "Buying computers for every government office",
      "The study of how citizens interact with computers",
    ],
    e: ["ICT in governance is the **strategic deployment of digital networks and data systems** to **transform how the state operates and serves society**."],
  },
  {
    t: GV,
    q: "What are the three **core objectives** of ICT in governance?",
    c: ["Systemic shift, Core mandate, Civic reach", "Identity, Payments, Data exchange", "Presence, Interaction, Transaction", "Access, Quality, Agency"],
    e: [
      "**Systemic shift:** re-engineers workflows **beyond digitizing paper forms**. **Core mandate:** delivers **faster, transparent, and accountable** administration. **Civic reach:** **connects public agencies directly with every citizen**.",
      "Identity-Payments-Data exchange are **DPI layers**. Presence-Interaction-Transaction is the **maturity progression**.",
    ],
  },
  {
    t: GV,
    q: "Which core objective means **re-engineering workflows beyond digitizing paper forms**?",
    h: "It is about changing the whole system, not copying it onto screens.",
    c: ["Systemic shift", "Core mandate", "Civic reach", "Transaction"],
    e: ["**Systemic shift** = re-engineering workflows, not just turning paper into PDFs. **Core mandate** = faster, transparent, accountable administration. **Civic reach** = connecting agencies directly with every citizen."],
  },
  {
    t: GV,
    q: "Which core objective means **delivering faster, transparent, and accountable administration**?",
    c: ["Core mandate", "Systemic shift", "Civic reach", "Presence"],
    e: ["**Core mandate** = faster, transparent, accountable administration."],
  },
  {
    t: GV,
    q: "Which core objective means **connecting public agencies directly with every citizen**?",
    c: ["Civic reach", "Core mandate", "Systemic shift", "Interaction"],
    e: ["**Civic reach** = connecting public agencies directly with every citizen."],
  },
  {
    t: GV,
    q: "What is the main difference between **e-government** and **e-governance**?",
    c: [
      "E-government has an operational focus on digitizing offices; e-governance is a systemic ecosystem that transforms accountability and public trust",
      "E-government is for businesses; e-governance is for citizens",
      "E-government is newer; e-governance is the older term",
      "They are two spellings of the same thing",
    ],
    e: [
      "**E-government (operational focus):** digitizes existing offices and forms; **one-way** service delivery from state to user; measured by **transaction speed and cost reduction**.",
      "**E-governance (systemic ecosystem):** transforms **institutional accountability and public trust**; **two-way participatory dialogue** with citizens; measured by **democratic inclusion and policy impact**.",
    ],
  },
  {
    t: GV,
    q: "Which describes **e-government**?",
    c: [
      "One-way service delivery from state to user, measured by transaction speed and cost reduction",
      "Two-way participatory dialogue with citizens",
      "Measured by democratic inclusion and policy impact",
      "Transforms institutional accountability and public trust",
    ],
    e: ["**E-government:** digitizes offices and forms, **one-way** (state → user), measured by **speed and cost**. The other three choices describe **e-governance**."],
  },
  {
    t: GV,
    q: "How is **e-governance** measured, according to Group 4?",
    h: "It is measured by its effect on democracy and policy, not by speed.",
    c: ["By democratic inclusion and policy impact", "By transaction speed and cost reduction", "By the number of websites built", "By the number of computers bought"],
    e: ["**E-governance** is measured by **democratic inclusion and policy impact**. **E-government** is measured by **transaction speed and cost reduction**."],
  },
  {
    t: GV,
    q: "What is the **direction** of e-governance?",
    c: ["Two-way participatory dialogue with citizens", "One-way delivery from state to user", "One-way from citizen to state", "No direction; it is internal only"],
    e: ["**E-governance** = **two-way** participatory dialogue. **E-government** = **one-way** service delivery from state to user."],
  },
  {
    t: GV,
    q: "Arrange the four stages of **digital maturity progression** in order.",
    c: [
      "Presence → Interaction → Transaction → Transformation",
      "Interaction → Presence → Transformation → Transaction",
      "Transaction → Presence → Interaction → Transformation",
      "Presence → Transaction → Interaction → Transformation",
    ],
    e: [
      "**1 Presence:** static informational websites publishing basic agency rules. **2 Interaction:** downloadable forms and basic digital inquiry portals. **3 Transaction:** end-to-end online tax payments and permit approvals. **4 Transformation:** proactive, unified agencies sharing real-time citizen data.",
    ],
  },
  {
    t: GV,
    q: "A government agency's website only shows static information and basic rules. Which maturity stage is this?",
    c: ["Presence", "Interaction", "Transaction", "Transformation"],
    e: ["**Presence** (stage 1) = static informational websites publishing basic agency rules."],
  },
  {
    t: GV,
    q: "Citizens can **download forms** and send basic inquiries online, but must still submit them in person. Which maturity stage is this?",
    c: ["Interaction", "Presence", "Transaction", "Transformation"],
    e: ["**Interaction** (stage 2) = downloadable forms and basic digital inquiry portals. Paying or getting approval fully online would be **Transaction**."],
  },
  {
    t: GV,
    q: "Citizens can pay taxes and get permits approved **completely online**, from start to finish. Which maturity stage is this?",
    c: ["Transaction", "Interaction", "Presence", "Transformation"],
    e: ["**Transaction** (stage 3) = **end-to-end** online tax payments and permit approvals."],
  },
  {
    t: GV,
    q: "Which describes the **Transformation** stage of digital maturity?",
    h: "It is the highest stage, where agencies act together and before you ask.",
    c: [
      "Proactive, unified agencies sharing real-time citizen data",
      "Static websites publishing agency rules",
      "Downloadable forms and inquiry portals",
      "Online tax payments and permit approvals",
    ],
    e: ["**Transformation** (stage 4, highest) = **proactive, unified agencies** sharing **real-time** citizen data."],
  },
  {
    t: GV,
    q: "Which are the **core interaction models** of ICT in governance?",
    c: ["G2C, G2B, and G2G & G2E", "B2C, B2B, and C2C", "Presence, Interaction, Transaction", "Identity, Payments, Data exchange"],
    e: [
      "**G2C** (government to citizen): citizen-centric service delivery. **G2B** (government to business): accelerating economic activity. **G2G & G2E** (government to government and to employees): the internal backbone.",
      "B2C, B2B, C2C are **e-commerce** types (Group 5).",
    ],
  },
  {
    t: GV,
    q: "Which interaction model is described as **citizen-centric service delivery**?",
    c: ["G2C", "G2B", "G2G & G2E", "B2G"],
    e: ["**G2C** = citizen-centric service delivery: **digital identity** (biometric national IDs), **tax & civil records** (automated tax filing, vital certificate requests), **direct disbursements** (instant mobile welfare transfers that eliminate middlemen)."],
  },
  {
    t: GV,
    q: "Instant mobile welfare transfers that **eliminate middlemen** belong to which interaction model?",
    c: ["G2C (direct disbursements)", "G2B (open e-procurement)", "G2G (interoperable registries)", "G2E (workforce analytics)"],
    e: ["**Direct disbursements** are part of **G2C**: welfare goes straight from government to the citizen's phone."],
  },
  {
    t: GV,
    q: "Which interaction model is described as **accelerating economic activity**?",
    c: ["G2B", "G2C", "G2G & G2E", "C2C"],
    e: ["**G2B** = accelerating economic activity: **one-stop registration** (business incorporation from weeks to hours), **open e-procurement** (transparent digital bidding), **automated customs** (electronic trade single-windows clear cargo before port arrival)."],
  },
  {
    t: GV,
    q: "A unified portal cuts business incorporation from **weeks to hours**. Which G2B service is this?",
    c: ["One-stop registration", "Open e-procurement", "Automated customs", "Once-only principle"],
    e: ["**One-stop registration** = unified portals that cut business incorporation from weeks to hours."],
  },
  {
    t: GV,
    q: "Transparent digital bidding that levels competition for public contracts is called:",
    c: ["Open e-procurement", "One-stop registration", "Participatory budgeting", "Paperless routing"],
    e: ["**Open e-procurement** (G2B) = transparent digital bidding that **levels competition** for public contracts."],
  },
  {
    t: GV,
    q: "Electronic trade single-windows that **clear cargo before it arrives at port** are part of:",
    c: ["Automated customs (G2B)", "Direct disbursements (G2C)", "Interoperable registries (G2G)", "Urban digital twins"],
    e: ["**Automated customs** (G2B) uses electronic trade single-windows to clear cargo **before port arrival**."],
  },
  {
    t: GV,
    q: "Which interaction model is called **the internal backbone**?",
    c: ["G2G & G2E", "G2C", "G2B", "B2B"],
    e: ["**G2G & G2E** = the internal backbone: **interoperable registries**, the **once-only principle**, **paperless routing**, and **workforce analytics**."],
  },
  {
    t: GV,
    q: "What is the **once-only principle**?",
    h: "It saves citizens from filling in the same details again and again.",
    c: [
      "Citizens submit personal data once across all government agencies",
      "Citizens may only use a government website once a year",
      "Each agency keeps its own separate copy of every record",
      "Businesses may only register once in their lifetime",
    ],
    e: ["The **once-only principle** (G2G) = citizens **submit personal data once** across all government agencies, which then share it."],
  },
  {
    t: GV,
    q: "Tax, health, and civil databases that **exchange verified records securely** are called:",
    c: ["Interoperable registries", "Fragmented silos", "Sovereign cloud", "Open budget portals"],
    e: [
      "**Interoperable registries** (G2G) exchange verified records securely between tax, health, and civil databases.",
      "**Fragmented silos** are the opposite: isolated databases that block cross-agency verification.",
    ],
  },
  {
    t: GV,
    q: "Digital signatures that authorize inter-departmental memos **in minutes** are part of:",
    c: ["Paperless routing", "Workforce analytics", "One-stop registration", "E-petitions"],
    e: ["**Paperless routing** (G2G) = digital signatures authorize inter-departmental memos in minutes."],
  },
  {
    t: GV,
    q: "Centralized HR portals that optimize civil servant deployment and training are part of:",
    c: ["Workforce analytics (G2E)", "Direct disbursements (G2C)", "Open e-procurement (G2B)", "Civic tech"],
    e: ["**Workforce analytics** (G2E, government to employee) = centralized HR portals that optimize civil servant deployment and training."],
  },
  {
    t: GV,
    q: "What are the three layers of **Digital Public Infrastructure (DPI)**?",
    c: ["Identity, Payments, Data exchange", "Presence, Interaction, Transaction", "G2C, G2B, G2G", "Hardware, Software, Networks"],
    e: ["**Identity layer:** verifiable digital credentials for every resident. **Payments layer:** real-time interoperable money transfer networks. **Data exchange layer:** consent-based APIs linking public and private registries."],
  },
  {
    t: GV,
    q: "Which DPI layer provides **consent-based APIs linking public and private registries**?",
    c: ["Data exchange layer", "Identity layer", "Payments layer", "Transformation layer"],
    e: ["**Data exchange layer** = consent-based APIs. **Identity** = verifiable digital credentials. **Payments** = real-time interoperable money transfers."],
  },
  {
    t: GV,
    q: "Which DPI layer provides **verifiable digital credentials for every resident**?",
    c: ["Identity layer", "Payments layer", "Data exchange layer", "Civic layer"],
    e: ["The **identity layer** gives every resident **verifiable digital credentials**."],
  },
  {
    t: GV,
    q: "What are the three **essential legal frameworks** for ICT in governance?",
    c: [
      "Data privacy acts, e-signature laws, freedom of information",
      "DMCA, TRIPS, PRO-IP Act",
      "Copyright, patents, trade secrets",
      "Identity, payments, data exchange",
    ],
    e: ["**Data privacy acts:** strict consent rules on citizen data collection. **E-signature laws:** legal equivalence between digital and wet-ink signatures. **Freedom of information:** mandated public release of machine-readable state datasets."],
  },
  {
    t: GV,
    q: "Which legal framework gives **digital signatures the same legal value as wet-ink signatures**?",
    c: ["E-signature laws", "Data privacy acts", "Freedom of information", "Copyright law"],
    e: ["**E-signature laws** = legal equivalence between digital and wet-ink signatures."],
  },
  {
    t: GV,
    q: "Which legal framework requires the **public release of machine-readable state datasets**?",
    c: ["Freedom of information", "Data privacy acts", "E-signature laws", "The DMCA"],
    e: ["**Freedom of information** = mandated public release of machine-readable state datasets."],
  },
  {
    t: GV,
    q: "Match the governance pillar **Anti-corruption** to its digital mechanism and outcome.",
    c: [
      "Automated digital audit trails → eliminates discretionary gatekeepers",
      "Unified mobile super-apps → zero physical office queues",
      "Real-time dashboards → evidence-based resource allocation",
      "Open budget portals → verifiable public expenditure",
    ],
    e: [
      "**Service efficiency:** unified mobile super-apps → zero physical office queues.",
      "**Anti-corruption:** automated digital audit trails → eliminates discretionary gatekeepers.",
      "**Policy agility:** real-time fiscal & health dashboards → evidence-based resource allocation.",
      "**Civic trust:** open budget tracking portals → verifiable public expenditure.",
    ],
  },
  {
    t: GV,
    q: "Which governance pillar uses **unified mobile super-apps** to achieve **zero physical office queues**?",
    c: ["Service efficiency", "Anti-corruption", "Policy agility", "Civic trust"],
    e: ["**Service efficiency** = super-apps → zero queues. Anti-corruption = audit trails. Policy agility = dashboards. Civic trust = open budget portals."],
  },
  {
    t: GV,
    q: "Which governance pillar uses **open budget tracking portals** to achieve **verifiable public expenditure**?",
    h: "Seeing where the money goes makes people believe in government.",
    c: ["Civic trust", "Policy agility", "Service efficiency", "Anti-corruption"],
    e: ["**Civic trust** = open budget tracking portals → verifiable public expenditure."],
  },
  {
    t: GV,
    q: "Which governance pillar uses **real-time fiscal and health dashboards** for **evidence-based resource allocation**?",
    c: ["Policy agility", "Civic trust", "Service efficiency", "Anti-corruption"],
    e: ["**Policy agility** = real-time dashboards → evidence-based resource allocation."],
  },
  {
    t: GV,
    q: "According to the UN E-Government Survey 2024, what share of the global population lives in countries with **High or Very High** e-government scores?",
    c: ["77.6%", "42%", "99%", "5%"],
    e: ["**77.6%** of the global population lives in countries with High or Very High UN E-Government Development scores (UN E-Government Survey 2024)."],
  },
  {
    t: GV,
    q: "Which country ranked **first** in the UN E-Government Development Index (2024) shown by Group 4?",
    h: "A Nordic country scoring 0.985.",
    c: ["Denmark", "Estonia", "Singapore", "Saudi Arabia"],
    e: ["EGDI 2024 top five shown: **Denmark 0.985**, **Estonia 0.973**, **Singapore 0.969**, **South Korea 0.968**, **Saudi Arabia 0.950**."],
  },
  {
    t: GV,
    q: "Which list shows the UN EGDI 2024 top five **in order**, as presented by Group 4?",
    c: [
      "Denmark, Estonia, Singapore, South Korea, Saudi Arabia",
      "Estonia, Denmark, South Korea, Singapore, Saudi Arabia",
      "Singapore, Denmark, Estonia, Saudi Arabia, South Korea",
      "Saudi Arabia, South Korea, Singapore, Estonia, Denmark",
    ],
    e: ["**Denmark 0.985 · Estonia 0.973 · Singapore 0.969 · South Korea 0.968 · Saudi Arabia 0.950.**"],
  },
  {
    t: GV,
    q: "Which country's **X-Road** makes **99%** of state services accessible online 24/7 through decentralized data exchange?",
    c: ["Estonia", "India", "Saudi Arabia", "Denmark"],
    e: ["**Estonia X-Road:** 99% of state services online 24/7 via decentralized data exchange. **India Stack:** 1.3B+ residents connected via Aadhaar ID and UPI payments. **Saudi Absher:** 97% of national services digitized."],
  },
  {
    t: GV,
    q: "**India Stack** connects over 1.3 billion residents through which two systems?",
    c: ["Biometric Aadhaar ID and instant UPI payments", "X-Road and Absher", "PayPal and eBay", "Facebook and WhatsApp"],
    e: ["**India Stack:** 1.3B+ residents connected via **biometric Aadhaar ID** and **instant UPI payments**."],
  },
  {
    t: GV,
    q: "Which platform has digitized **97%** of national services through proactive government platforms?",
    c: ["Saudi Absher", "Estonia X-Road", "India Stack", "Singapore e-Citizen"],
    e: ["**Saudi Absher:** 97% of national services digitized. Estonia X-Road: 99% online 24/7. India Stack: 1.3B+ residents."],
  },
  {
    t: GV,
    q: "Which is **NOT** one of the civic tech tools for participatory democracy in Group 4's report?",
    c: ["Automated customs", "Participatory budgeting", "Crowd-sourced reporting", "E-petitions"],
    e: [
      "Civic tech for co-designing public policy: **participatory budgeting** (residents vote directly on municipal project funds), **crowd-sourced reporting** (geo-tagged apps track local infrastructure repairs), **e-petitions** (verified citizen proposals trigger mandatory legislative review).",
      "Automated customs is a **G2B** service.",
    ],
  },
  {
    t: GV,
    q: "Residents vote directly on how municipal project funds are spent. This is:",
    c: ["Participatory budgeting", "E-petitions", "Open e-procurement", "Crowd-sourced reporting"],
    e: ["**Participatory budgeting** = residents vote directly on municipal project funds."],
  },
  {
    t: GV,
    q: "A resident uses a geo-tagged app to report a broken streetlight, and the city tracks the repair. This is:",
    c: ["Crowd-sourced reporting", "Participatory budgeting", "E-petitions", "Workforce analytics"],
    e: ["**Crowd-sourced reporting** = geo-tagged apps track local infrastructure repairs."],
  },
  {
    t: GV,
    q: "What happens with **e-petitions** in Group 4's report?",
    c: [
      "Verified citizen proposals trigger mandatory legislative review",
      "Citizens pay taxes through an app",
      "Businesses bid for public contracts",
      "Agencies share citizen data in real time",
    ],
    e: ["**E-petitions** = verified citizen proposals that trigger **mandatory legislative review**."],
  },
  {
    t: GV,
    q: "Why does centralizing citizen registries create a **cybersecurity** risk?",
    c: [
      "It creates high-value targets requiring zero-trust resilience",
      "It makes the data impossible to back up",
      "It means citizens can no longer see their records",
      "It removes the need for passwords",
    ],
    e: ["Centralizing sensitive citizen registries creates **high-value targets** requiring **zero-trust resilience**. Defenses: **ransomware defense** (offline backups, threat monitoring), **cryptographic logs**, and **sovereign cloud**."],
  },
  {
    t: GV,
    q: "Which defense provides **immutable access trails that show citizens who viewed their records**?",
    c: ["Cryptographic logs", "Sovereign cloud", "Ransomware defense", "Assisted digital kiosks"],
    e: [
      "**Cryptographic logs** = immutable access trails showing citizens who viewed their records.",
      "**Ransomware defense** = offline backups and continuous threat monitoring protect uptime. **Sovereign cloud** = national control over critical compute and citizen storage.",
    ],
  },
  {
    t: GV,
    q: "What does **sovereign cloud** mean in Group 4's report?",
    c: [
      "National control over critical compute and citizen storage",
      "Storing government data with any foreign provider",
      "A cloud only the president can access",
      "Offline backups kept on paper",
    ],
    e: ["**Sovereign cloud** = **national control** over critical compute and citizen storage, part of cybersecurity and data sovereignty."],
  },
  {
    t: GV,
    q: "Offline backups and continuous threat monitoring that protect uptime are part of:",
    c: ["Ransomware defense", "Cryptographic logs", "Algorithmic fairness", "Open APIs"],
    e: ["**Ransomware defense** = offline backups and continuous threat monitoring protect uptime."],
  },
  {
    t: GV,
    q: "Which is **NOT** one of Group 4's measures for **bridging the digital divide**?",
    c: ["Vendor lock-in", "Last-mile connectivity", "Assistive interfaces", "Assisted digital kiosks"],
    e: [
      "Bridging the divide: **last-mile connectivity** (rural broadband prevents geographic exclusion), **assistive interfaces** (voice-guided, multilingual portals for elderly and disabled), **assisted digital kiosks** (physical hubs for residents without smartphones), **algorithmic fairness** (regular audits prevent bias in automated welfare scoring).",
      "**Vendor lock-in** is a **legacy pitfall** under institutional inertia.",
    ],
  },
  {
    t: GV,
    q: "Physical community hubs that help residents **who lack smartphones** are called:",
    c: ["Assisted digital kiosks", "Assistive interfaces", "Last-mile connectivity", "Urban digital twins"],
    e: ["**Assisted digital kiosks** = physical community hubs for residents lacking smartphones. **Assistive interfaces** = voice-guided and multilingual portals for elderly and disabled citizens."],
  },
  {
    t: GV,
    q: "Regular audits to **prevent bias in automated welfare scoring** are part of:",
    c: ["Algorithmic fairness", "Cryptographic logs", "Business process re-engineering", "Open e-procurement"],
    e: ["**Algorithmic fairness** = regular audits that prevent bias in automated welfare scoring."],
  },
  {
    t: GV,
    q: "Which is a **legacy pitfall** under \"overcoming institutional inertia\"?",
    c: ["Automating red tape", "Open APIs", "Business process re-engineering", "Civil service upskilling"],
    e: [
      "**Legacy pitfalls:** fragmented silos (isolated databases block cross-agency verification), **automating red tape** (digitizing broken rules without process reform), vendor lock-in (proprietary contracts inflate maintenance costs).",
      "**Modern standards:** open APIs (modular microservices connect ministries), business process re-engineering (simplifies legal rules before coding), civil service upskilling (continuous digital training).",
    ],
  },
  {
    t: GV,
    q: "Digitizing broken rules **without process reform** is called:",
    h: "Putting a slow paper process on a computer without fixing it.",
    c: ["Automating red tape", "Vendor lock-in", "Fragmented silos", "Systemic shift"],
    e: ["**Automating red tape** = digitizing broken rules without process reform. The fix is **business process re-engineering**, which simplifies rules **before coding begins**."],
  },
  {
    t: GV,
    q: "Proprietary contracts that **inflate long-term maintenance costs** describe which pitfall?",
    c: ["Vendor lock-in", "Fragmented silos", "Automating red tape", "Sovereign cloud"],
    e: ["**Vendor lock-in** = proprietary contracts inflate long-term maintenance costs. The modern standard against it is **open APIs**."],
  },
  {
    t: GV,
    q: "Which modern standard **simplifies legal rules before coding begins**?",
    c: ["Business process re-engineering", "Open APIs", "Civil service upskilling", "Cryptographic logs"],
    e: ["**Business process re-engineering** simplifies rules before coding, the cure for **automating red tape**. **Open APIs** connect ministries with modular microservices. **Civil service upskilling** = continuous digital training for public staff."],
  },
  {
    t: GV,
    q: "Which is **NOT** one of the emerging horizons (AI & digital twins) in Group 4's report?",
    c: ["Static informational websites", "Urban digital twins", "Proactive AI agents", "Climate early warning"],
    e: [
      "Emerging horizons: **urban digital twins** (virtual city replicas simulate traffic, flooding, and energy grids), **proactive AI agents** (multilingual assistants guide citizens through complex benefits), **climate early warning** (IoT sensor networks automate disaster response dispatch).",
      "Static websites are the lowest maturity stage, **Presence**.",
    ],
  },
  {
    t: GV,
    q: "Virtual city replicas that simulate traffic, flooding, and energy grids are called:",
    c: ["Urban digital twins", "Proactive AI agents", "Sovereign cloud", "Interoperable registries"],
    e: ["**Urban digital twins** = virtual city replicas that simulate traffic, flooding, and energy grids."],
  },
  {
    t: GV,
    q: "IoT sensor networks that automate disaster response dispatch are part of:",
    c: ["Climate early warning", "Urban digital twins", "Crowd-sourced reporting", "Ransomware defense"],
    e: ["**Climate early warning** = IoT sensor networks that automate disaster response dispatch."],
  },
  {
    t: GV,
    q: "What is Group 4's **key takeaway** for public sector leaders?",
    c: [
      "Technology is only an accelerator; true e-governance succeeds when anchored in public trust, legal safeguards, and universal inclusion",
      "Technology alone guarantees good government",
      "The country with the most computers has the best government",
      "E-governance is only about putting forms online",
    ],
    e: ["\"**Technology is only an accelerator.** True e-Governance succeeds when digital infrastructure is anchored in **public trust, legal safeguards, and universal inclusion**.\""],
  },
];

// ───────────────────────── Group 5: E-commerce and Social Networks ─────────────────────────
const G5 = [
  {
    t: EC,
    q: "What is **e-commerce**?",
    c: [
      "The buying and selling of products and services over the Internet",
      "Any business that uses a computer",
      "Only paying bills at a bank",
      "Online platforms where people share photos",
    ],
    e: [
      "**E-commerce** (electronic commerce) is the **buying and selling of products and services over the Internet**. It covers the whole online transaction: **browsing, ordering, paying, delivery, and customer service**.",
      "Everyday examples: online stores (**Amazon**), auction sites (**eBay**), payment services (**PayPal**), and **online banking**.",
    ],
  },
  {
    t: EC,
    q: "Which steps does an e-commerce transaction cover, according to Group 5?",
    c: [
      "Browsing, ordering, paying, delivery, and customer service",
      "Only paying",
      "Only advertising",
      "Only delivery",
    ],
    e: ["E-commerce covers the **whole** online transaction: **browsing, ordering, paying, delivery, and customer service**."],
  },
  {
    t: EC,
    q: "In the **early 1990s**, how did many Web users feel about commercial sites?",
    h: "The Web started as a place for research.",
    c: [
      "They disliked them; the Web was for research and online communities",
      "They loved them and shopped online every day",
      "They did not know the Web existed",
      "They used them only for online banking",
    ],
    e: ["In the early 1990s, **many Web users disliked commercial sites**: the Web was seen as being for **research and online communities**."],
  },
  {
    t: EC,
    q: "Which companies were **early adopters** that let customers check the status of packages online?",
    c: ["UPS and FedEx", "Amazon and eBay", "PayPal and Visa", "Facebook and Google"],
    e: ["Early adopters **UPS and FedEx** let customers **track packages online**, a novelty and a helpful service."],
  },
  {
    t: EC,
    q: "When did **Amazon** and **eBay** start, and what did each first do?",
    c: [
      "Amazon (1994) sold books; eBay (1995) brought online auctions",
      "Amazon (1995) ran auctions; eBay (1994) sold books",
      "Both started in 2000 as social networks",
      "Amazon (1998) sold phones; eBay (1999) sold cars",
    ],
    e: ["**Amazon (1994)** started by **selling books**. **eBay (1995)** brought **online auctions**. Many Web businesses followed."],
  },
  {
    t: EC,
    q: "What helped **build trust** in e-commerce from the late 1990s onward?",
    c: [
      "PayPal, encryption, and secure servers",
      "Paper catalogs and phone orders",
      "Social media influencers",
      "Banning online payments",
    ],
    e: ["From the late 1990s, **PayPal, encryption, and secure servers** built trust, and **traditional businesses went online**."],
  },
  {
    t: EC,
    q: "What helped e-commerce **grow rapidly during the 1990s**?",
    c: ["The World Wide Web", "Television shopping channels", "Mail-order catalogs", "Smartwatches"],
    e: ["The **World Wide Web** helped e-commerce grow rapidly in the 1990s. Businesses created websites to sell online, Amazon (1994) became an early success, and eBay introduced online auctions."],
  },
  {
    t: EC,
    q: "Which are the three **key elements** of e-commerce in Group 5's report?",
    c: ["Marketplaces, payments, trust and service", "Hardware, software, networks", "Copyright, patents, trade secrets", "Presence, interaction, transaction"],
    e: [
      "**Marketplaces:** online stores (Amazon) and auction sites (eBay) connect many sellers with buyers.",
      "**Payments:** a trusted go-between like **PayPal** lets buyers pay **without giving card numbers to strangers**.",
      "**Trust and service:** ratings, order confirmation emails, and easy returns help customers feel confident.",
    ],
  },
  {
    t: EC,
    q: "Why is a payment go-between like **PayPal** a key element of e-commerce?",
    c: [
      "It lets buyers pay without giving card numbers to strangers",
      "It makes every product free",
      "It delivers the products to the buyer",
      "It writes product reviews",
    ],
    e: ["A trusted go-between like **PayPal** lets buyers pay **without giving card numbers to strangers**."],
  },
  {
    t: EC,
    q: "Ratings, order confirmation emails, and easy returns belong to which key element of e-commerce?",
    c: ["Trust and service", "Marketplaces", "Payments", "Logistics"],
    e: ["**Trust and service:** ratings, order confirmation emails, and easy returns help customers **feel confident**."],
  },
  {
    t: EC,
    q: "What does **B2C** mean, and what is Group 5's example?",
    c: [
      "Business to consumer: companies sell directly to shoppers, such as Amazon",
      "Business to company: companies sell to other companies, such as eBay",
      "Buyer to consumer: individuals trade with each other, such as PayPal",
      "Business to country: companies sell to the government",
    ],
    e: [
      "**B2C** = business to consumer, e.g. Amazon. **B2B** = business to business. **C2C** = consumer to consumer, e.g. eBay auctions.",
      "Other types: **C2B** (individuals sell to businesses) and **B2G** (businesses sell to government).",
    ],
  },
  {
    t: EC,
    q: "Individuals trading with each other, such as on **eBay auctions**, is which type of e-commerce?",
    c: ["C2C", "B2C", "B2B", "B2G"],
    e: ["**C2C** = consumer to consumer: individuals trade with each other, e.g. **eBay auctions**."],
  },
  {
    t: EC,
    q: "A software company sells its accounting system to other companies. Which type of e-commerce is this?",
    c: ["B2B", "B2C", "C2C", "C2B"],
    e: ["**B2B** = business to business: companies sell products and services **to other companies**."],
  },
  {
    t: EC,
    q: "A freelance photographer sells their photos to a company for an ad campaign. Which type of e-commerce is this?",
    h: "The individual is the seller and the business is the buyer.",
    c: ["C2B", "B2C", "B2G", "C2C"],
    e: ["**C2B** = consumer to business: **individuals sell to businesses**."],
  },
  {
    t: EC,
    q: "A company sells office supplies to a government agency through an online portal. Which type of e-commerce is this?",
    c: ["B2G", "B2B", "C2B", "G2C"],
    e: [
      "**B2G** = business to government: **businesses sell to government**.",
      "Do not confuse it with **G2C/G2B** from Group 4, where **government** is the one serving citizens or businesses.",
    ],
  },
  {
    t: EC,
    q: "Which is **NOT** one of the four advantages of e-commerce listed by Group 5?",
    c: ["Lack of physical inspection", "Lower prices", "Wider reach", "Convenience"],
    e: [
      "Advantages: **lower prices** (lower overhead, easy comparison shopping), **wider reach** (small sellers reach customers without big middleman fees), **convenience** (saved carts, personalized recommendations), **more choice** (many products and sellers, even far away).",
      "**Lack of physical inspection** is one of the **challenges**.",
    ],
  },
  {
    t: EC,
    q: "Group 5 gives an example of e-commerce's **lower prices**. How much could shoppers save on contact lenses?",
    c: ["10-40%", "1-2%", "50-90%", "Nothing"],
    e: ["**Lower prices:** lower overhead and easy comparison shopping save money, such as **10-40% on contact lenses**."],
  },
  {
    t: EC,
    q: "Saved carts and personalized recommendations are examples of which e-commerce advantage?",
    c: ["Convenience", "Lower prices", "Wider reach", "More choice"],
    e: ["**Convenience:** saved carts and personalized recommendations make buying easy."],
  },
  {
    t: EC,
    q: "A small home baker sells to customers across the country online, without paying big middleman fees. Which advantage is this?",
    c: ["Wider reach", "Convenience", "Lower prices", "Personalization"],
    e: ["**Wider reach:** small businesses and individual sellers reach customers **without big middleman fees**."],
  },
  {
    t: EC,
    q: "Which is **NOT** one of the five major trends in e-commerce listed by Group 5?",
    c: ["Paper catalog ordering", "Social shopping", "Online payments", "Peer-to-peer selling"],
    e: ["Major trends: **online shopping** (buy without visiting stores), **social shopping** (discover, share, and recommend products through social networks), **online payments** (PayPal made transactions convenient and trustworthy), **personalization** (recommendations and ads based on customer activity), **peer-to-peer selling** (individuals sell directly to others)."],
  },
  {
    t: EC,
    q: "A website shows you product suggestions based on what you viewed before. Which e-commerce trend is this?",
    c: ["Personalization", "Social shopping", "Peer-to-peer selling", "Online payments"],
    e: ["**Personalization** = websites use customer activity to provide personalized recommendations and advertisements."],
  },
  {
    t: EC,
    q: "Friends discover and recommend products to each other through a social networking site. Which trend is this?",
    c: ["Social shopping", "Personalization", "Online payments", "Peer-to-peer selling"],
    e: ["**Social shopping** = social networking lets users **discover, share, and recommend** products."],
  },
  {
    t: EC,
    q: "Which is a **positive impact** of e-commerce listed by Group 5?",
    c: [
      "Access to customers from different locations",
      "Privacy and data collection",
      "Online security and fraud",
      "Intellectual property issues",
    ],
    e: [
      "**Positive impacts:** more choices, convenient and faster shopping, lower prices for some products, more opportunities for small businesses, access to customers from different locations.",
      "**Challenges:** privacy and data collection, online security and fraud, consumer trust, intellectual property issues.",
    ],
  },
  {
    t: EC,
    q: "What are **social networks**?",
    c: [
      "Online platforms where people connect, share, and communicate",
      "Websites that only sell products",
      "Government portals for paying taxes",
      "Private networks inside one company",
    ],
    e: ["**Social networks** are online platforms where people **connect, share, and communicate** (also create content and interact). Group 5: **5B+** people use social media worldwide."],
  },
  {
    t: EC,
    q: "About how many people use social media worldwide, according to Group 5?",
    h: "More than the number of billions on one hand.",
    c: ["5 billion+", "500 million", "1.3 billion", "77.6 million"],
    e: ["**5B+** people use social media worldwide. (1.3B+ is India Stack from Group 4.)"],
  },
  {
    t: EC,
    q: "What are the four **main types of social networks**?",
    c: ["Relationship, Media sharing, Professional, Discussion", "B2C, B2B, C2C, C2B", "Synchronous, Asynchronous, Co-creation, Live", "Presence, Interaction, Transaction, Transformation"],
    e: ["**Relationship** (keep up with friends and family: Facebook, WhatsApp) · **Media sharing** (photos and video: Instagram, TikTok, YouTube) · **Professional** (network and find work: LinkedIn) · **Discussion** (talk news and topics: Reddit, X)."],
  },
  {
    t: EC,
    q: "LinkedIn is which type of social network?",
    c: ["Professional", "Relationship", "Media sharing", "Discussion"],
    e: ["**Professional** networks are for networking and finding work, e.g. **LinkedIn**."],
  },
  {
    t: EC,
    q: "Instagram, TikTok, and YouTube are which type of social network?",
    c: ["Media sharing", "Discussion", "Professional", "Relationship"],
    e: ["**Media sharing** = share photos and video: Instagram, TikTok, YouTube."],
  },
  {
    t: EC,
    q: "Reddit and X are which type of social network?",
    c: ["Discussion", "Relationship", "Media sharing", "Professional"],
    e: ["**Discussion** = talk news and topics: Reddit, X."],
  },
  {
    t: EC,
    q: "Facebook and WhatsApp are which type of social network, according to Group 5?",
    c: ["Relationship", "Professional", "Discussion", "Media sharing"],
    e: ["**Relationship** = keep up with friends and family: Facebook, WhatsApp."],
  },
  {
    t: EC,
    q: "Which is a **benefit** of social networks listed by Group 5?",
    c: ["Instant global communication", "Misinformation and fake news", "Privacy and data exposure", "Screen time and mental health"],
    e: [
      "**Benefits:** instant global communication, business and marketing reach, community and access to information.",
      "**Risks:** misinformation and fake news, privacy and data exposure, screen time and mental health.",
    ],
  },
  {
    t: EC,
    q: "Which Philippine-relevant platforms does Group 5 mention as letting businesses reach customers **without a physical store**?",
    c: ["Shopee, Lazada, Facebook, and TikTok", "Aadhaar, UPI, X-Road, and Absher", "Turnitin, iThenticate, and SafeAssign", "UPS and FedEx"],
    e: ["Through platforms such as **Shopee, Lazada, Facebook, and TikTok**, businesses can reach customers without a physical store. But these technologies also bring issues that affect customers, businesses, and society."],
  },
  {
    t: EC,
    q: "Which is **NOT** one of the six common issues in **e-commerce** listed by Group 5?",
    c: ["Cyberbullying", "Security and privacy issues", "Delivery and logistics problems", "Lack of physical inspection"],
    e: [
      "**E-commerce issues:** security and privacy, online scams and fraud, delivery and logistics problems, lack of physical inspection, payment issues, competition and business challenges.",
      "**Cyberbullying** is a **social network** issue.",
    ],
  },
  {
    t: EC,
    q: "A buyer orders shoes online, but the photos looked different from the actual shoes, and the buyer could not try them on first. Which e-commerce issue is this?",
    c: ["Lack of physical inspection", "Payment issues", "Competition and business challenges", "Security and privacy issues"],
    e: ["**Lack of physical inspection:** customers cannot touch, test, or examine products first; **pictures may look different** from actual items; descriptions may be misleading."],
  },
  {
    t: EC,
    q: "A fake online store collects payments but never delivers any products. Which issue is this?",
    c: ["Online scams and fraud", "Delivery and logistics problems", "Lack of physical inspection", "Negative social influence"],
    e: ["**Online scams and fraud:** fake stores collect payments without delivering, sellers advertise products that do not exist, and scammers use fake promotions."],
  },
  {
    t: EC,
    q: "An order arrives late, damaged, and missing one item. Which e-commerce issue is this?",
    c: ["Delivery and logistics problems", "Online scams and fraud", "Payment issues", "Lack of physical inspection"],
    e: ["**Delivery and logistics problems:** late arrival from transportation problems, damage during delivery, incorrect or incomplete orders. The seller is real, so this is not fraud."],
  },
  {
    t: EC,
    q: "A customer's online payment fails, then they find an unauthorized charge on their card. Which e-commerce issue is this?",
    c: ["Payment issues", "Delivery and logistics problems", "Competition and business challenges", "Social media addiction"],
    e: ["**Payment issues:** payment systems may have technical problems, transactions may fail or be delayed, and customers may encounter **unauthorized charges**."],
  },
  {
    t: EC,
    q: "A small online shop struggles to attract buyers because thousands of sellers offer the same product and ads are expensive. Which issue is this?",
    c: ["Competition and business challenges", "Lack of physical inspection", "Online scams and fraud", "Trust issues"],
    e: ["**Competition and business challenges:** many online sellers compete, small businesses struggle to attract customers, and advertising can become expensive."],
  },
  {
    t: EC,
    q: "Hackers steal customers' passwords and credit card details from a shopping site. Which issue is this?",
    c: ["Security and privacy issues", "Payment issues", "Lack of physical inspection", "Fake news"],
    e: ["**Security and privacy issues:** online transactions need personal and financial information, **hackers may steal** passwords and card details, and some sites may collect or misuse customer information."],
  },
  {
    t: EC,
    q: "Which is **NOT** one of the six common issues in **social networks** listed by Group 5?",
    c: ["Delivery and logistics problems", "Cyberbullying", "Fake news and misinformation", "Social media addiction"],
    e: [
      "**Social network issues:** cyberbullying, fake news and misinformation, privacy and data security, social media addiction, online scams and identity theft, negative social influence.",
      "Delivery problems are an **e-commerce** issue.",
    ],
  },
  {
    t: EC,
    q: "People use social media to insult, threaten, or embarrass others. Which issue is this?",
    c: ["Cyberbullying", "Negative social influence", "Fake news", "Identity theft"],
    e: ["**Cyberbullying:** using social media to insult, threaten, or embarrass others. Negative comments and harassment can affect confidence and emotional well-being."],
  },
  {
    t: EC,
    q: "A false post spreads quickly because people share it without checking the source. Which issue is this?",
    c: ["Fake news and misinformation", "Cyberbullying", "Social media addiction", "Negative social influence"],
    e: ["**Fake news and misinformation:** false information spreads quickly; people share without checking its source; it causes confusion and misunderstanding. The fix: **think before sharing**."],
  },
  {
    t: EC,
    q: "A student spends more time scrolling than studying and stays up late on their phone. Which issue is this?",
    c: ["Social media addiction", "Cyberbullying", "Privacy and data security", "Online scams"],
    e: ["**Social media addiction:** excessive use affects productivity; students may **scroll more than study**; it affects sleep and time management. The fix: **manage screen time**."],
  },
  {
    t: EC,
    q: "A scammer creates a fake account pretending to be a user's friend and asks for money. Which issue is this?",
    c: ["Online scams and identity theft", "Cyberbullying", "Fake news", "Negative social influence"],
    e: ["**Online scams and identity theft:** scammers create fake accounts and pretend to be **friends, businesses, or legitimate organizations**; stolen personal information is used for fraud."],
  },
  {
    t: EC,
    q: "A teenager feels insecure after comparing themselves with edited photos of influencers' perfect lifestyles. Which issue is this?",
    h: "It is about how others' posts affect how you see yourself.",
    c: ["Negative social influence", "Cyberbullying", "Social media addiction", "Privacy and data security"],
    e: ["**Negative social influence:** people compare themselves with others online; **unrealistic lifestyles and edited pictures** create pressure; users feel insecure."],
  },
  {
    t: EC,
    q: "Which is **NOT** one of the six **common challenges in both** e-commerce and social networks?",
    c: ["Lack of physical inspection", "Security risks", "Trust issues", "Digital literacy"],
    e: [
      "Shared challenges: **security risks** (accounts hacked or stolen), **privacy concerns** (data collected, shared, misused), **online scams** (fake accounts, sites, ads), **trust issues** (hard to identify legitimate businesses and reliable information), **technical problems** (interruptions, errors, downtime), **digital literacy** (some users lack knowledge to spot threats).",
      "Lack of physical inspection is specific to **e-commerce**.",
    ],
  },
  {
    t: EC,
    q: "Some users do not know how to recognize online threats or use platforms safely. Which shared challenge is this?",
    c: ["Digital literacy", "Technical problems", "Trust issues", "Privacy concerns"],
    e: ["**Digital literacy** = some users lack the knowledge to identify online threats and use platforms safely."],
  },
  {
    t: EC,
    q: "Users have difficulty telling legitimate businesses and reliable information apart from fake ones. Which shared challenge is this?",
    c: ["Trust issues", "Digital literacy", "Security risks", "Technical problems"],
    e: ["**Trust issues** = users may have difficulty identifying **legitimate businesses and reliable information**."],
  },
  {
    t: EC,
    q: "Internet interruptions, system errors, and platform downtime are which shared challenge?",
    c: ["Technical problems", "Security risks", "Privacy concerns", "Online scams"],
    e: ["**Technical problems** = internet interruptions, system errors, and platform downtime."],
  },
  {
    t: EC,
    q: "Which is **NOT** one of Group 5's eight ways to overcome e-commerce and social network issues?",
    c: ["Reuse one simple password everywhere", "Verify online sellers", "Use secure payment methods", "Keep devices updated"],
    e: ["The eight ways: (1) **use strong passwords** (unique, plus two-factor authentication), (2) **verify online sellers** (reviews, ratings, history), (3) **protect personal information**, (4) **use secure payment methods** (avoid suspicious links), (5) **think before sharing**, (6) **practice responsible social media use** (avoid cyberbullying, report harmful content), (7) **manage screen time**, (8) **keep devices updated**."],
  },
  {
    t: EC,
    q: "Before buying from a new online shop, a shopper checks its customer reviews, ratings, and seller history. Which tip is this?",
    c: ["Verify online sellers", "Think before sharing", "Manage screen time", "Keep devices updated"],
    e: ["**Verify online sellers:** check customer reviews, ratings, and seller history before purchasing."],
  },
  {
    t: EC,
    q: "Group 5's tip \"use strong passwords\" includes creating unique passwords and also enabling what?",
    c: ["Two-factor authentication", "Auto-fill on public computers", "Sharing passwords with friends", "Disabling updates"],
    e: ["**Use strong passwords:** create **unique** passwords and enable **two-factor authentication**."],
  },
  {
    t: EC,
    q: "Before forwarding a shocking news post, you check whether the source is real. Which tip is this?",
    c: ["Think before sharing", "Verify online sellers", "Protect personal information", "Use secure payment methods"],
    e: ["**Think before sharing:** verify information before posting or forwarding it. This fights **fake news and misinformation**."],
  },
];

export const RAW = [...G1, ...G2, ...G3, ...G4, ...G5];
