// Ethics Finals question bank.
// Grounded in the finals reports in "ethics finals" (Group 8 Deontology, Group 9 Virtue Ethics,
// Group 10 Contractarianism, Feminist Ethics, Applied Ethics, Social Justice and Accountability),
// with the instructor's slides in "Ethics Material" on the same topics (Deontology parts 1 to 3,
// Virtue Ethics, Contractarianism, Beneficence and Non-maleficence) filling in detail.
//
// These are exam-level items: most give a case or a claim and ask the reader to analyze it,
// apply a theory to it, or connect it to another theory, rather than recall a definition.
//
// Fields
//   t  topic
//   q  question text, supports **bold**
//   x  optional case set-up shown above the question
//   c  four choices, the FIRST one is correct (shuffled at runtime)
//   e  explanation paragraphs: why the answer is right and why the traps are wrong

export const TOPICS = [
  "Deontology",
  "Virtue Ethics",
  "Contractarianism",
  "Feminist Ethics",
  "Applied Ethics",
  "Social Justice and Accountability",
  "Comparing the Theories",
];

const [DE, VI, SC, FE, AP, SJ, XT] = TOPICS;

export const RAW = [
  // ───────────────────────── Deontology ─────────────────────────
  {
    t: DE,
    q: "A shopkeeper always gives customers the correct change, but only because cheating would ruin the shop's reputation. Kant held that the source of good lies only in the **good will**, which acts **from duty**. How would Kant judge the shopkeeper's honesty?",
    c: [
      "The act agrees with duty but has no moral worth, since it comes from self-interest and not from duty",
      "The act has full moral worth, since giving correct change is the outcome the moral law requires",
      "The act is morally wrong, since any act done from a selfish motive breaks the categorical imperative",
      "The act has moral worth, since the maxim “give correct change” can be willed as a universal law",
    ],
    e: [
      "Kant judges the will behind the act, not the act's outcome. Honest change given for profit matches what duty requires, but the shopkeeper is not acting from duty, so the act lacks moral worth.",
      "The third choice overshoots: Kant does not call the act wrong, only lacking in worth. The last choice confuses passing the universalizability test with acting from duty: a maxim can pass while the motive is still self-interest.",
    ],
  },
  {
    t: DE,
    q: "A guidance counselor tells students: “If you want people to trust you, don't lie.” Why would Kant say a morality built on commands like this one cannot be the real moral law?",
    c: [
      "It binds only those who want trust, so morality becomes conditional on desire and therefore relative",
      "It focuses on the act of lying, while the real moral law focuses only on the consequences of acts",
      "It cannot be universalized, because a world where nobody lies would make trust meaningless",
      "It treats the listener merely as a means, because it uses trust to manipulate how they behave",
    ],
    e: [
      "This is a **hypothetical imperative**: “If you desire A, do B.” Kant's complaint is that such commands bind only on condition of a desire. Someone who does not care about trust is let off the hook, which destroys the absolutely binding nature of morality and makes it relative or subjective.",
      "The moral law for Kant is the **categorical imperative**, “Do A for the sake of A itself,” which binds unconditionally. The second choice reverses Kant, who rejects judging by consequences.",
    ],
  },
  {
    t: DE,
    q: "Kant (as reported by Montemayor) says the hypothetical imperative is “shared by Christian ethics.” What is the most accurate reading of this charge?",
    c: [
      "Doing good to gain heaven or avoid punishment makes morality a means to another end, not an end in itself",
      "Christian ethics commands good acts unconditionally, which makes it too rigid to handle conflicts of duty",
      "Christian ethics judges acts by their consequences for the soul, which makes it a form of utilitarianism",
      "Christian ethics bases duty on reason alone, so it cannot explain why anyone should obey God's commands",
    ],
    e: [
      "A hypothetical imperative has the form “do B if you want A.” If the reason to be good is reward or escaping punishment, the moral act becomes a tool for something else. Kant wants duty done for its own sake, which is why he excludes God, pleasure and happiness as the motive.",
      "The second choice describes the categorical imperative, the opposite of what Kant is accusing Christian ethics of.",
    ],
  },
  {
    t: DE,
    q: "A student's maxim is: “When I am short of money, I will borrow and promise to repay, even though I know I cannot.” Using Kant's **second test** for universalizability, why does this maxim fail?",
    c: [
      "If everyone made false promises when in need, nobody would believe promises, so the maxim would defeat itself",
      "If everyone made false promises when in need, lenders would lose money, and this harm outweighs the benefit",
      "The borrower treats the lender merely as a means, since the lender's money is used without real consent",
      "The maxim breaks Ross's duty of fidelity, which is the strongest of the seven prima facie duties",
    ],
    e: [
      "The second test asks you to imagine everyone doing the act at the same time. A false promise only works because promises are generally trusted. Universalize it and the practice of promising collapses, so the maxim cannot even be acted on. That is a failure of willing, not a tally of harms.",
      "The second choice turns Kant into a consequentialist. The third choice is a correct Kantian verdict, but it comes from the **Formula of the End in Itself**, not the universalizability test. Ross does not rank his duties, so the last choice is false twice.",
    ],
  },
  {
    t: DE,
    x: "**The case of Mrs. X** (Articulo and Florendo): a widowed state auditor, sole earner for six children, has never exploited her position. Her daughter needs an expensive brain operation. An administrator offers her far more than the operation costs if she certifies a falsehood clearing him of an anomaly.",
    q: "The instructor resolves this case with the universalizability formula. Which line of reasoning matches that analysis?",
    c: [
      "Picture everyone acting dishonestly at once: no one could trust anyone, cooperation ends, and we cannot will such a world",
      "Weigh the daughter's life against the harm of one false certificate, and choose whichever produces the greater good",
      "Ask whether certifying the falsehood degrades her own dignity, since she would be treating herself merely as a means",
      "Rank her duty of beneficence to her daughter against her duty of fidelity, and let her intuition decide the actual duty",
    ],
    e: [
      "The instructor applies the second test of the **Formula of the Law of Nature**: imagine all people acting dishonestly at the same time. In that world nobody trusts anyone, including family, institutions lose all trust, and society as we know it could not exist. We cannot will that, so the act is wrong.",
      "The third choice is the reasoning used for the Mr. Y case (Formula of the End in Itself). The last choice is Ross's method, and the second is consequentialist, which Kant rejects.",
    ],
  },
  {
    t: DE,
    x: "**The case of Mr. Y**: a government researcher confirms that a popular product causes serious health problems. A high official tells him to write a “better” report to protect a “very benevolent” corporation, or start looking for another job.",
    q: "Applying the **Formula of the End in Itself**, what does Kantian ethics conclude, and what role do the consequences to Mr. Y play?",
    c: [
      "He must write the truthful report regardless of the consequence, since a false report uses the public merely as a means",
      "He may write the false report if losing his job would harm his family more than the product would harm consumers",
      "He must write the truthful report, but only because the long-term harm of a cover-up outweighs the loss of his job",
      "He may refuse to write any report at all, since the conflict between his job and the truth releases him from duty",
    ],
    e: [
      "The instructor's conclusion: writing an erroneous report is unethical, and the most ethical course is to write the truth **regardless of its consequence**. A false report would treat consumers as tools for the corporation's image, and degrade Mr. Y's own dignity too.",
      "The third choice reaches the right verdict for the wrong reason: once the reason is the balance of harms, the theory being used is consequentialism, not Kant.",
    ],
  },
  {
    t: DE,
    q: "A student pays a tutor to help them pass Calculus. A classmate claims this breaks Kant's Formula of the End in Itself, since the student “uses” the tutor. What is the strongest Kantian reply?",
    c: [
      "The formula forbids treating people merely as a means; a tutor who freely agrees and is fairly paid is also treated as an end",
      "The formula forbids treating people as a means only when the act also fails the universalizability test, which this does not",
      "The formula applies only to how we treat strangers, so ordinary paid services between people are outside its scope",
      "The formula is satisfied because payment cancels every obligation that the student would otherwise owe the tutor",
    ],
    e: [
      "The key word is **merely**: “never simply as a means, but always at the same time as an end.” We rely on each other constantly. What the formula forbids is using someone in a way that ignores their own will and dignity, such as deceiving or coercing them.",
      "The last choice is the trap. Payment does not cancel respect: paying someone to be humiliated would still violate the formula.",
    ],
  },
  {
    t: DE,
    q: "The Formula of the End in Itself says to respect humanity “whether in your own person or in the person of any other.” Which act would this formula condemn **even if nobody else were affected**?",
    c: [
      "Agreeing, for money, to be publicly degraded in a video that strips away one's own dignity",
      "Refusing to lend money to a friend who would certainly have paid the debt back on time",
      "Choosing a career one dislikes because it pays better than the work one actually enjoys",
      "Spending a holiday alone instead of visiting relatives who had hoped to see one that day",
    ],
    e: [
      "The instructor's test is the question: “Will my action degrade my dignity as a person or the dignity of others?” Selling one's own dignity treats one's own humanity as a mere tool for cash, which the formula forbids even when no one else is harmed.",
      "The other choices may be unwise or unkind, but none degrades the person's dignity or uses anyone merely as a means.",
    ],
  },
  {
    t: DE,
    q: "Benjamin Constant argued that if truth-telling is a universal duty, you must tell a known murderer where their intended victim is hiding. Which weakness does this expose, and which other critique of Kant does it **coincide** with?",
    c: [
      "Absolutism: an exceptionless duty can demand a terrible act, which matches the charge that Kant cannot resolve conflicting duties",
      "Hidden religion: duty is Christian morality in disguise, which matches Nietzsche's charge that Kant devalues the individual",
      "Self-contradiction: the maxim of lying cannot be willed, which matches the charge that Kant's ethics is meant for saints only",
      "Consequentialism: Kant secretly judges acts by outcomes, which matches the charge that Kant ignores motives like love and pity",
    ],
    e: [
      "Constant's case sets the duty of truth against the duty to protect a life. Because Kant's duties are absolute, there is no way to let one give way. This is the same problem the instructor lists (the theory cannot address situations where moral duties conflict) and that W.D. Ross raised (Kant is overly rigid and absolutist on duties).",
      "The second choice describes Nietzsche's separate critique. The others pair real criticisms with the wrong case.",
    ],
  },
  {
    t: DE,
    q: "Kant faulted Christian ethics for treating morality as a means to reward. Nietzsche turned a similar charge back on Kant himself. Which statement captures Nietzsche's reversal?",
    c: [
      "Kant's supposedly purely rational, secular duty is really Christian morality wearing a philosophical disguise",
      "Kant's ethics makes morality a tool for social order, which is exactly the hypothetical imperative he condemned",
      "Kant's universal law is really a contract between self-interested people, which he hides behind talk of duty",
      "Kant's ethics depends on God to reward the dutiful, which makes it a form of divine command theory after all",
    ],
    e: [
      "Group 8 reports that Nietzsche saw Kantianism as **disguising Christian values as secular philosophy**, and as devaluing humanity and the individual. The irony is that Kant claimed to have freed duty from religion, and Nietzsche says the religion was still there in a new form.",
      "The other choices invent charges not attributed to Nietzsche in the material.",
    ],
  },
  {
    t: DE,
    q: "Montemayor points out that dying a martyr's death cannot be universalized, and that Kant himself stayed single all his life, which also cannot be universalized. What is the logical force of these examples?",
    c: [
      "Some good or permissible acts fail the test, so failing universalizability cannot be what makes an act wrong",
      "Kant was a hypocrite, so his theory is false, since a moral theory is only valid if its author follows it",
      "Martyrdom and celibacy are wrong after all, since any act that cannot be universalized is forbidden by duty",
      "The test works only for acts involving other people, so private choices like marriage fall outside morality",
    ],
    e: [
      "These are counterexamples. If martyrdom is admirable and staying single is harmless, yet neither can be willed for everyone, then the universalizability test gives wrong verdicts. Babor makes the same point: many moral actions cannot be universalized.",
      "The second choice is an ad hominem: Kant's personal life would not by itself refute the theory. The point is that the test condemns acts that are plainly not wrong.",
    ],
  },
  {
    t: DE,
    q: "Babor calls it “sordid” that Kant posits God has nothing to do with man's moral duty. How would a defender of Kant answer, using Kant's own system?",
    c: [
      "If the motive for duty were God or religion, duty would become a means to another end, and the will would no longer be autonomous",
      "Kant believed God does not exist, so a moral law grounded in God's will could not bind any rational being at all",
      "Kant held that God's commands are too vague to guide action, so reason must fill in the details that God leaves out",
      "Kant agreed that God is the source of duty but kept this private so that his theory would appeal to non-believers",
    ],
    e: [
      "Kant's ethics excludes God, happiness and pleasure as the motive because each would turn the categorical imperative into a hypothetical one. The **Formula of Autonomy** says the will gives the moral law to itself. Obeying a law because an outside authority commands it, even God, is what Kant calls heteronomy.",
      "The material never says Kant denied God's existence. The point is about the motive for duty, not about God.",
    ],
  },
  {
    t: DE,
    q: "Divine Command Theory and Kantianism are both listed as deontological theories. What is the deepest difference between them?",
    c: [
      "Divine Command places the source of duty in God's will; Kant places it in the reason of the autonomous agent",
      "Divine Command judges acts by their consequences; Kant judges acts only by whether they follow a rule",
      "Divine Command allows duties to conflict and be weighed; Kant treats every duty as a prima facie duty",
      "Divine Command applies only to believers, while Kant's duties apply only to people who have signed the contract",
    ],
    e: [
      "Both say morality is about following binding rules, which is what makes them deontological. They disagree about where the rule comes from. For Divine Command Theory, morality is contingent on divine will. For Kant, reason binds itself, and the good will obeys a law the autonomous person freely gives itself.",
      "Divine Command Theory is deontological, so the second choice is wrong. Prima facie duties belong to Ross.",
    ],
  },
  {
    t: DE,
    q: "Montemayor praises Kant for saving morality from “the destructiveness and insanity of moral relativity and skepticism.” Which feature of Kant's theory does that work?",
    c: [
      "The categorical imperative binds every rational being unconditionally, so moral truth does not depend on culture or personal approval",
      "The hypothetical imperative lets each person choose their own goals, so every culture can still keep its own moral code",
      "The emphasis on good consequences shows that some practices really do produce more happiness than others do",
      "The appeal to God's will gives morality an objective source that stands above every human society and its customs",
    ],
    e: [
      "Cultural relativism makes right and wrong depend on a society's code; subjectivism makes it depend on the speaker's approval. Kant's categorical imperative is absolute and immutable: it binds by reason alone, whatever one's culture or feelings, which blocks both.",
      "The second choice is the hypothetical imperative, which Kant says makes morality relative. The last choice describes Divine Command Theory, not Kant.",
    ],
  },
  {
    t: DE,
    q: "According to Articulo and Florendo, the categorical imperative judges an act “solely on the basis of the nature of the motive and the means used.” A man steals medicine from a rich pharmacy to give to sick children who cannot afford it. How does this standard judge him?",
    c: [
      "The act is not good: the motive may be good, but the means used is bad, and both must be good",
      "The act is good: the motive is compassion, and Kant judges acts by the motive behind them alone",
      "The act is good: the outcome saves children, which outweighs the property loss of a rich pharmacy",
      "The act is not good: the children are treated merely as means to make the man feel righteous",
    ],
    e: [
      "The standard has two parts. If the motive **and** the means are good, the act is good regardless of its consequences. Stealing is a bad means, so a kind motive cannot rescue the act.",
      "The second choice drops the “means” half of the standard. The third judges by consequences, which this standard explicitly sets aside.",
    ],
  },
  {
    t: DE,
    q: "A doctor promised to meet a friend for lunch. On the way, she sees a road accident and stops to give first aid, missing the lunch. How does **W.D. Ross** analyze what happened?",
    c: [
      "Both duties were real; beneficence weighed more and became her actual duty, but she still owes amends",
      "Only beneficence was a real duty, because a promise stops binding the moment a more important duty appears",
      "She did wrong by breaking the promise, because promise-keeping is absolute and allows no exceptions",
      "She did right only because helping the victim produced more total happiness than keeping the lunch date did",
    ],
    e: [
      "For Ross, prima facie duties always carry moral weight. When they conflict, one becomes the **actual duty** through careful judgment, but the other does not vanish. That is why the duty of **reparation** (making amends) still applies to the broken promise: an apology is owed.",
      "The third choice is Kant-style absolutism, which Ross rejected. The last choice is utilitarian reasoning: Ross decides by intuition about duties, not by summing happiness.",
    ],
  },
  {
    t: DE,
    q: "A critic says: “Ross gives no formula for settling conflicts between prima facie duties, so his theory is useless.” Which reply is most faithful to Ross?",
    c: [
      "We cannot be certain of our actual duty, but acting on our most carefully considered judgment is the best anyone can do",
      "Ross does give a formula: the duty that appears first on his list of seven always overrides those after it",
      "Conflicts are settled by asking which choice produces the best consequences, so Ross never needs a formula",
      "Conflicts are settled by Kant's universalizability test, which Ross kept as a tie-breaker between duties",
    ],
    e: [
      "Ross admits that we cannot be certain about our actual duties and that acting on intuition means taking a risk. His claim is that we cannot do better than our most carefully considered judgment, “what we really think” is right.",
      "Ross's list is not ranked, so the second choice is false. The last two import methods from utilitarianism and Kant that Ross did not adopt.",
    ],
  },
  {
    t: DE,
    q: "Match each act to the Ross duty it fulfills: (1) helping a neighbor move after they helped you last month, (2) paying for the vase you broke at a friend's house, (3) practicing every night to master public speaking.",
    c: [
      "(1) Gratitude, (2) Reparation, (3) Self-improvement",
      "(1) Beneficence, (2) Justice, (3) Self-improvement",
      "(1) Fidelity, (2) Reparation, (3) Beneficence",
      "(1) Gratitude, (2) Non-maleficence, (3) Fidelity",
    ],
    e: [
      "Returning a favor to someone who benefited you is **gratitude**. Making amends for a wrong you did is **reparation**. Improving yourself is **self-improvement**.",
      "Beneficence is helping people in general, not repaying a benefit. Non-maleficence is avoiding harm in the first place; once the harm is done, the duty to fix it is reparation.",
    ],
  },
  {
    t: DE,
    q: "What did W.D. Ross **keep** from Kant, and what did he **reject**?",
    c: [
      "He kept the view that morality is a matter of duty, not outcomes; he rejected reducing it to one absolute rule",
      "He kept the categorical imperative as the supreme rule; he rejected Kant's claim that duty excludes God",
      "He kept the idea that duties never conflict; he rejected Kant's claim that the motive must be duty",
      "He kept the focus on good consequences; he rejected the claim that persons must be treated as ends",
    ],
    e: [
      "Ross agreed that ethics is deontological. He opposed Kantianism's **oversimplification of morals** and **absolutism of duties**, replacing the single categorical imperative with seven prima facie duties that can give way to each other.",
      "Ross's whole point is that duties do conflict, so the third choice is backwards.",
    ],
  },
  {
    t: DE,
    q: "A student does not cheat on an online quiz even though there is no proctor, saying: “It's a rule I would want every student to live by, and I am the one choosing it.” Which formulation does the second half of this statement most directly express?",
    c: [
      "The Formula of Autonomy: the will regards itself as making universal law through its own maxims",
      "The Formula of the End in Itself: never treat humanity merely as a means to an end",
      "The hypothetical imperative: if you want to pass honestly, then you should not cheat",
      "Ross's duty of self-improvement: strive to improve your own character and well-being",
    ],
    e: [
      "“I want every student to live by it” echoes universalizability, but “I am the one choosing it” is **autonomy**: acting as a legislator of universal laws, so the law is self-given rather than imposed by a proctor or rule book.",
      "The hypothetical imperative attaches the rule to a desire, which is exactly what the student does not do.",
    ],
  },

  // ───────────────────────── Virtue Ethics ─────────────────────────
  {
    t: VI,
    q: "Three students return a lost wallet with ₱1,000. Ana does it because the school rule requires it. Ben does it hoping for a reward. Carla does it because she wants to be an honest and trustworthy person. Which analysis fits virtue ethics?",
    c: [
      "Carla's reason best shows virtue, because the act flows from the kind of person she is trying to be",
      "Ana's reason best shows virtue, because following the rule is what makes an act morally right",
      "Ben's reason best shows virtue, because a good outcome for both sides is the mark of a good act",
      "All three acts are equally virtuous, because virtue ethics judges acts only by what was done",
    ],
    e: [
      "Virtue ethics asks not “What rules should I follow?” or “What will bring the best results?” but “What kind of person should I be?” Group 9's own wallet example makes this point: returning it from a wish to be honest, not from a school rule or fear of getting caught.",
      "Ana's reason belongs to deontology and Ben's to self-interest or consequences. Virtue ethics cares about character, so the last choice is wrong.",
    ],
  },
  {
    t: VI,
    q: "A classmate argues: “You can only learn what goodness is by thinking about the perfect idea of the Good, apart from everyday life.” Whose view is this, and how would Aristotle answer?",
    c: [
      "Plato and Socrates; Aristotle would say morality is built into everyday activity and learned through experience",
      "Aristotle; Plato and Socrates would answer that goodness is learned by building habits in daily life",
      "Plato and Socrates; Aristotle would agree, adding only that the Good must be reached by prayer and faith",
      "Aristotle; Kant would answer that goodness depends on duty, which is learned from experience",
    ],
    e: [
      "Group 9 contrasts the two: Plato and Socrates saw goodness as a theoretical, perfect concept independent of experience, personality and circumstance. Aristotle rooted morality in daily experience, human desires and action.",
      "That difference is why Aristotle's ethics centers on habit and practical wisdom rather than contemplation of an ideal.",
    ],
  },
  {
    t: VI,
    q: "A business student says: “My ultimate goal in life is wealth.” Aristotle says the ultimate end must be **self-sufficient, final, and attainable**. Which reply best uses this test?",
    c: [
      "Wealth is not final: we seek it for something else, and chasing it can build bad habits instead of a flourishing life",
      "Wealth is not attainable: only a few people ever become rich, so it cannot be the goal of every human being",
      "Wealth is not self-sufficient: it requires a job, while happiness can be had without doing anything at all",
      "Wealth is the ultimate end after all, since it can buy every other good that people want for themselves",
    ],
    e: [
      "A final end is wanted for its own sake, never as a means. Money is wanted for what it buys, so it cannot be the ultimate end. Group 9 adds that chasing temporary goods like wealth or status can lead to bad habits, while virtuous living brings lasting fulfillment.",
      "The third choice misreads eudaimonia: for Aristotle, happiness is an activity of striving and achieving, not something had without effort.",
    ],
  },
  {
    t: VI,
    q: "Group 9 asked whether binge-watching the night before a deadline or submitting a project you worked hard on “makes you proud at the end of the semester.” What point about **eudaimonia** were they making?",
    c: [
      "Flourishing comes from striving and achieving difficult goods, not from the quick pleasure of the moment",
      "Flourishing is the same as pleasure, so whichever choice feels better at the moment is the virtuous one",
      "Flourishing is impossible for students, since schoolwork never brings pleasure of any kind",
      "Flourishing depends only on the result, so a project done well by a friend counts just as much",
    ],
    e: [
      "Group 9 defines eudaimonia as happiness or flourishing that comes from striving, pushing your limits, and achieving difficult goals, rather than relying on shortcuts. A pleasant evening is not the same as a well-lived life.",
      "This is why Aristotle's happiness is not the pleasure that a simple hedonist would add up.",
    ],
  },
  {
    t: VI,
    q: "Aristotle defines virtue as the **excellence of a thing in the exercise of its proper function**. A knife that cuts well is a good knife. What does the analogy imply about a good human being?",
    c: [
      "Being good means doing well what humans are for, so goodness is a matter of realizing one's nature well",
      "Being good means being useful to others, since a person, like a knife, is valuable only as a tool",
      "Being good means following the rules a society sets, just as a knife follows the shape its maker gives it",
      "Being good means feeling pleasure, since a knife that cuts well gives satisfaction to the person using it",
    ],
    e: [
      "For Aristotle, a thing's virtue (**arete**, excellence) is how well it performs its proper function. A good person is one who lives the human life excellently. Morality is about becoming the best version of ourselves, not obeying outside rules.",
      "The second choice twists the analogy into treating people as tools, which neither Aristotle nor Kant would accept.",
    ],
  },
  {
    t: VI,
    q: "With regard to giving and taking of money, the instructor's triad is **meanness, liberality, prodigality**. A student spends their entire weekly allowance treating friends to milk tea, leaving nothing for meals. Identify the vice and the mean.",
    c: [
      "Prodigality (excess); the mean is liberality, giving appropriately when able",
      "Meanness (deficiency); the mean is prodigality, giving freely to everyone",
      "Liberality (excess); the mean is meanness, keeping one's money for oneself",
      "Recklessness (excess); the mean is courage, giving without fear of loss",
    ],
    e: [
      "Prodigality is giving or spending wastefully: too much. Meanness (stinginess) is too little. Liberality, giving appropriately when able, is the virtue.",
      "Recklessness and courage belong to the feeling of confidence, a different triad.",
    ],
  },
  {
    t: VI,
    q: "A summa cum laude graduate refuses to list any achievements on their resume, saying “I'm nothing special,” and keeps losing jobs to weaker applicants. With regard to honor and dishonor, how does Aristotle's triad classify this?",
    c: [
      "Undue humility, the deficiency; the mean is proper pride",
      "Proper pride, the mean; the excess would be undue humility",
      "Empty vanity, the excess; the mean is undue humility",
      "Undue humility, the mean; the excess is proper pride",
    ],
    e: [
      "The instructor's triad: proper pride is the mean, empty vanity is the excess, and undue humility is the deficiency. Refusing to claim honors one has actually earned is too little.",
      "Humility sounds like a virtue, which is the trap: in Aristotle's scheme, undervaluing oneself is a vice just as overvaluing is.",
    ],
  },
  {
    t: VI,
    q: "A student jokes: “I'll practice moderate greed, so I'm at the golden mean of greed.” Which note on the golden mean shows the error?",
    c: [
      "There is no mean for an excess or a deficiency: greed is already an extreme, so it has no middle form",
      "The mean is relative to the individual, so moderate greed may be the virtue for this particular student",
      "The mean applies only to sports and academics, so it says nothing about whether greed is good or bad",
      "The mean is the exact arithmetic middle, so half-greed is the virtue between greed and generosity",
    ],
    e: [
      "The instructor's first note: there is no mean for an excess or a deficiency, such as greed or cowardice. Group 9 makes the same point in its limitations: some actions are wrong in themselves, and stealing is not made acceptable by doing it only a little.",
      "The third choice reverses the instructor's third note, which says the mean should **not** be extended to sports and academics.",
    ],
  },
  {
    t: VI,
    q: "A child is drowning. A trained lifeguard and a non-swimmer are both on the shore. Since the golden mean is **relative to the individual and circumstance**, which analysis is correct?",
    c: [
      "For the lifeguard, swimming out is courage; for the non-swimmer, calling for help is the brave act",
      "For both, jumping in is courage, because courage is a single fixed act that applies to everyone the same way",
      "For both, calling for help is courage, because the golden mean always picks the safest of the options",
      "For the non-swimmer, jumping in is courage, because the greater the personal risk, the greater the virtue",
    ],
    e: [
      "Group 9: the mean differs for an expert and a novice in an emergency. What counts as courage depends on who you are and what you can actually do. Their mugger example says the same: courage means acting bravely with good judgment, not taking unnecessary risk.",
      "The last choice confuses courage with recklessness, which is the excess.",
    ],
  },
  {
    t: VI,
    q: "Someone argues: “Since honesty lies between hiding the truth and saying everything, the virtuous person tells exactly half of the truth.” What is wrong with this reading of the golden mean?",
    c: [
      "The mean is not an arithmetic middle; here it is truthful and considerate speech",
      "Nothing is wrong: Aristotle defines every virtue as the exact numerical midpoint between its two vices",
      "Honesty has no mean at all, because it is a deficiency and the virtue in this area is brutal honesty",
      "The mean only applies to feelings, so it cannot guide anything a person actually says to another person",
    ],
    e: [
      "Group 9 stresses that the mean is **not always the exact middle**; it depends on what is appropriate in the situation. For honesty, the deficiency is hiding the truth when it matters, the excess is brutal honesty that needlessly hurts, and the virtue is truthful and considerate communication.",
      "Brutal honesty is the excess in Group 9's chart, not the virtue.",
    ],
  },
  {
    t: VI,
    q: "A student says: “Aristotle teaches us to aim for the mean, so I'll aim for a grade of 85 instead of 100.” Which note on the golden mean answers this?",
    c: [
      "The mean guides character traits only; academics and sports have their own standards of excellent performance",
      "The mean is relative to the individual, so 85 is indeed the virtuous target for an average student",
      "There is no mean for a deficiency, so aiming for a grade below 100 is the vice of laziness",
      "The mean is the exact middle, so the correct target is 50, halfway between zero and a perfect score",
    ],
    e: [
      "The instructor's third note: the principle of the mean is intended solely as a guide for the appropriate character trait. Extending it to sports, academics and other endeavors, which have different standards for excellence, is inaccurate.",
      "The virtue involved here is diligence, the mean between laziness and being a workaholic. Diligence can mean striving for a high score.",
    ],
  },
  {
    t: VI,
    q: "Maria is known to be honest but lies once out of panic. Jose is known to cheat but once returns extra change he was given. According to the instructor's virtue ethics slides (following Hursthouse), how should we judge these acts?",
    c: [
      "Maria's lie is wrong and out of character; Jose's act is right but out of character, so neither act alters who they are",
      "Maria's lie is right, since it was done by a virtuous person; Jose's act is wrong, since it was done by a vicious person",
      "Both acts are morally neutral, since virtue ethics evaluates only character and never single actions",
      "Maria's lie proves she was never honest; Jose's honest act proves he has become a virtuous person",
    ],
    e: [
      "Virtue ethics says an act is good if done by a virtuous person, but only on the assumption that the person acts **in character**. A virtuous person can do wrong by acting out of character, and a vicious person can do right the same way.",
      "Group 9 adds that one mistake does not define a person. Virtue grows through reflection, learning and repeated practice, so a single act neither creates nor destroys character.",
    ],
  },
  {
    t: VI,
    q: "Aristotle wrote: “We become builders by building and lyre players by playing the lyre; so too we become just by doing just acts.” What does this imply for someone who says, “I don't feel brave, so I can't act bravely yet”?",
    c: [
      "They should do brave acts repeatedly; courage becomes part of character through practice, not before it",
      "They should wait until they feel brave, since an act done without the feeling has no value",
      "They should study the definition of courage first, since virtue is acquired by knowing the Good",
      "They should accept that courage is inborn, since some people simply have a brave temperament",
    ],
    e: [
      "This is **habituation**: moral virtue is acquired through practice. Doing a virtuous thing again and again makes it part of your character. You act your way into the virtue.",
      "The third choice is closer to the Platonic idea Aristotle moved away from. The last choice contradicts the claim that virtue is learned.",
    ],
  },
  {
    t: VI,
    q: "Group 9 admits that copying a moral exemplar “will feel fake” at first. A critic calls this hypocrisy. How does Aristotle's account answer the critic?",
    c: [
      "Imitation is how habituation begins; repeated good acts gradually become one's own genuine character",
      "The critic is right, and so virtue ethics recommends acting only once the feeling is already genuine",
      "Hypocrisy does not matter, since virtue ethics judges only the outcome of an act, never the agent",
      "Copying is fine because the exemplar's goodness transfers directly to the person who imitates them",
    ],
    e: [
      "Group 9's line: “You will learn virtue by watching it, and then doing it.” At the start you are copying someone better than you; with repetition the act stops being an imitation and becomes character.",
      "Hypocrisy is pretending to a virtue while having no wish to acquire it. The learner is doing the opposite: practicing so that the virtue becomes real.",
    ],
  },
  {
    t: VI,
    q: "A student memorized every virtue and vice and topped the quiz. When a grieving friend asks for support, the student lectures them on the stages of grief at a funeral. What does the student lack, according to Aristotle?",
    c: [
      "Phronesis: knowing how, when and why to do what is good, not merely knowing what is good",
      "Arete: the student does not know the definitions of the virtues well enough to act on them",
      "Eudaimonia: the student is not flourishing, so they cannot recognize what their friend needs",
      "Habituation: the student has never acted at all, so the student has no character to speak of",
    ],
    e: [
      "Group 9 defines practical wisdom as “not simply knowing what is good. It is knowing how, when, and why to do what is good.” Knowing the right theory and applying it at the right time, toward the right person, are different abilities.",
      "The student's problem is not missing knowledge, so the second choice fails.",
    ],
  },
  {
    t: VI,
    q: "A politician donates large sums to typhoon victims, but only in the weeks before an election, to win votes. Of the characteristics of practical wisdom Group 9 listed, which one is most clearly missing?",
    c: ["Right intention", "Experience", "Balanced decisions", "Good judgement"],
    e: [
      "Group 9 lists good judgement, experience, balanced decisions and **right intention** (making decisions with good reasons and purposes). The act helps people, but the purpose is self-serving.",
      "This also shows why virtue ethics, like Kant, looks beyond the act itself: the same donation means something different depending on why it is made.",
    ],
  },
  {
    t: VI,
    q: "In Group 9's mugger example, the listed considerations include **Consequences**: “Which option is most likely to protect the victim's safety?” Does weighing consequences turn this into utilitarianism?",
    c: [
      "No: consequences are one input for practical wisdom; the standard is still what a courageous, prudent person would do",
      "Yes: once outcomes are weighed at all, the theory being applied is consequentialism by definition",
      "No: virtue ethics forbids looking at consequences, so this item was a mistake in the group's slides",
      "Yes: courage is defined by Aristotle as whichever act produces the greatest happiness for the greatest number",
    ],
    e: [
      "Practical wisdom means thinking about the circumstances, the people involved and **what may happen next**. Virtue ethics does not ignore outcomes; it makes character the standard of right action, and a wise person naturally considers effects.",
      "What would make it utilitarian is treating the best total outcome as the definition of right. Here the goal is to act as courage with good judgment requires.",
    ],
  },
  {
    t: VI,
    q: "Group 9 asked: “Must a moral exemplar be morally perfect?” Based on the rest of their report and the instructor's slides, what is the best answer?",
    c: [
      "No: a person of settled good character can still act out of character, and one mistake does not define them",
      "Yes: anyone who has ever acted wrongly shows that they never really had the virtue in the first place",
      "Yes: since the exemplar is a living standard, only a perfect person could serve as that standard",
      "No: exemplars are chosen by popularity, so their moral character does not matter at all to virtue ethics",
    ],
    e: [
      "The idea of acting **out of character** allows a virtuous person to sometimes do wrong. Group 9 also says one mistake does not define a person. An exemplar is someone of exceptional character, not someone who has never erred.",
      "The last choice goes too far: an exemplar must have exceptional character; popularity alone is not enough.",
    ],
  },
  {
    t: VI,
    q: "Group 9's Vices as Extremes chart lists **disregard – respect – idolatry** and **laziness – diligence – workaholic**. A student skips meals and sleep for a week to finish a project that was not due for a month. Which analysis fits?",
    c: [
      "This is the excess (workaholism); diligence is the mean, working steadily in a way that suits the situation",
      "This is the mean (diligence); the more effort a person gives, the more virtuous the person becomes",
      "This is the deficiency (laziness), since the student failed to plan well and so worked badly",
      "This is idolatry, the excess of respect, since the student treats the project as more important than people",
    ],
    e: [
      "Virtue is the appropriate amount for the situation. Wrecking one's health for a deadline a month away is too much: a workaholic excess.",
      "The second choice repeats the mistake of thinking that more of a good quality is always better. For Aristotle, too much of it becomes a vice.",
    ],
  },

  // ───────────────────────── Contractarianism ─────────────────────────
  {
    t: SC,
    q: "Hobbes set aside three traditional supports for morality: God, natural purpose, and altruism. He did not call them false. What is the strategic point of building ethics without them?",
    c: [
      "Morality can then be justified even to someone who accepts none of them, using only self-interest",
      "Morality can then be shown to be a lie, since without God nothing could be truly right or wrong",
      "Morality can then be reduced to natural kindness, since people help each other without any reason",
      "Morality can then be grounded in one absolute duty that every rational person must obey",
    ],
    e: [
      "Hobbes's question was whether morality can stand without these props. His answer: morality is the solution to a practical problem that self-interested people face when living together. That foundation works even for a skeptic about God, nature's purposes, or human kindness.",
      "Building ethics on self-interest is what separates contractarianism from Kant's duty-based ethics, even though both arrive at binding rules.",
    ],
  },
  {
    t: SC,
    q: "In the state of nature, why can't even the strongest person simply take everything and live in safety? Which of Hobbes's four facts explains this?",
    c: [
      "Essential equality of human power: nobody wins every time, and the weak can team up against the strong",
      "Equality of need: the strongest person also needs food, clothing and shelter just like everyone else",
      "Scarcity: there are not enough resources for the strongest person to take everything they want",
      "Limited altruism: the strongest person cares mostly about themselves and not about the weak",
    ],
    e: [
      "Group 10: “Nobody is strong enough to win every time. The weak can team up.” Because no one can dominate for good, everyone remains a threat to everyone, which is why the war is one that no one can win.",
      "The other facts explain why people compete. Only equality of power explains why no one can end the competition by force.",
    ],
  },
  {
    t: SC,
    q: "Imagine an island where food grows faster than anyone can eat it, but people are still self-centered and equally strong. Which of Hobbes's four facts has been removed, and what follows?",
    c: [
      "Scarcity is gone, so people would no longer be forced to compete, and the war of all against all loses its main cause",
      "Equality of need is gone, so people would no longer need the same things, and so they would never cooperate",
      "Limited altruism is gone, so people would help each other freely, and so a contract would be pointless",
      "Equality of power is gone, so one ruler would take control, and so the state of nature would become a monarchy",
    ],
    e: [
      "The war follows from same needs plus not enough to go around, so everyone must compete. Remove scarcity and the conflict over resources disappears even if people stay selfish.",
      "This kind of thought experiment shows that Hobbes's conclusion depends on all four facts together, which is how a professor tests whether you understand the argument and not just the list.",
    ],
  },
  {
    t: SC,
    q: "Hobbes's “war of all against all” does not mean nonstop fighting. Group 10 compared it to bad weather. Why does no one farm, trade, or build in the state of nature, even on days when no one is attacking?",
    c: [
      "The constant threat means anything you produce can be taken tomorrow, so no one can relax, plan or build",
      "Everyone is too busy fighting every single day to have any time left over for farming or building",
      "There are no tools in the state of nature, since tools can only be invented after government exists",
      "People in the state of nature are not yet rational, so they cannot think about planning for the future",
    ],
    e: [
      "Like bad weather, it is the **constant threat** that counts. Hobbes: “there would be no place for industry, because the fruit thereof is uncertain.” Why farm if anyone can take the harvest?",
      "Group 10's dead traffic light makes the same point: no one is attacking anyone, but without an enforcer, every driver pushes forward and nobody moves.",
    ],
  },
  {
    t: SC,
    q: "A barangay agrees on rules against stealing but provides no tanods, courts, or any way to check who follows the rules. Why would Hobbes predict this will fail?",
    c: [
      "Each obeys only if others do; with no enforcer, no one can risk being the sucker",
      "People are naturally evil, so they will break any rule no matter how clearly it is written",
      "Rules without enforcement are hypothetical imperatives, which Kant showed have no binding force",
      "The rules do not mention God, and without divine backing no rule can bind self-interested people",
    ],
    e: [
      "The social contract has two parts: rules everyone accepts, and a way to enforce them (the law, and the court of public opinion). The rules rest on reciprocity: “I follow if you follow.” With no guarantee, keeping the rule while others break it is the worst outcome for you, so everyone drifts back toward the state of nature.",
      "Hobbes's people are self-interested, not evil, so the second choice misstates the premise.",
    ],
  },
  {
    t: SC,
    x: "**Prisoner's Dilemma** (Group 10): both stay silent, 1 year each. Both confess, 5 years each. If one confesses and the other stays silent, the confessor goes free and the silent one gets 10 years.",
    q: "You reason: “Whatever Smith does, confessing is better for me.” Smith reasons the same way. What does the result show?",
    c: [
      "Rational self-interest, followed by each person alone, leaves both worse off than if they had cooperated",
      "Rational self-interest always produces the best outcome for both, since each gets their best option",
      "Smith and you are irrational, since a rational person would always choose silence regardless of the other",
      "Cooperation is never rational, since staying silent risks the 10-year sentence in every possible case",
    ],
    e: [
      "Check the logic: if Smith is silent, confessing gives you freedom instead of 1 year; if Smith confesses, confessing gives you 5 instead of 10. So confessing is better either way. But when both confess, each gets 5 years when silence would have cost only 1.",
      "Group 10's lesson: **self-interest alone fails**. Each acts rationally, and both lose. The social contract is the guarantee that makes mutual cooperation safe.",
    ],
  },
  {
    t: SC,
    q: "In a group project, everyone else does their share while you contribute nothing and still get the group grade. In Group 10's ranking of four possible worlds, where are you, and why does the contract aim for a different world?",
    c: [
      "The free rider, best for you; if all try it, all sink, so the contract aims for ordinary morality",
      "The sucker, worst for you alone; the contract aims to make everyone a free rider so no one is exploited",
      "Ordinary morality, second best; the contract aims for the free-rider world, since it is the best one",
      "The state of nature, third best; the contract aims for the sucker world, since it is the most generous",
    ],
    e: [
      "Ranked for you alone: free rider (you selfish, others kind) is best, ordinary morality (all kind) second, state of nature (all selfish) third, sucker (you kind, others selfish) worst. Everyone wants row 1 and fears row 4. With no guarantee, everyone acts selfishly and lands in row 3.",
      "The contract cannot deliver row 1 to everyone, since the free rider depends on others not free riding. It lifts everyone to row 2.",
    ],
  },
  {
    t: SC,
    q: "Rousseau wrote that the passage from the state of nature to the civil state turns man from “a stupid and unimaginative animal” into “an intelligent being and a man.” How does contract theory explain why people become **more caring** under the contract?",
    c: [
      "Freed from constant fear, people can afford to care about others, since helping no longer risks their own survival",
      "The contract forces people to love one another, since kindness is one of the rules that everyone signs",
      "People are naturally caring, and the contract only removes the government that had made them selfish",
      "Caring about others is a hypothetical imperative, which only becomes binding after the contract is signed",
    ],
    e: [
      "The instructor: “The social contract makes us beneficent beings, because the contract creates the conditions under which we can afford to care about others.” In the state of nature, helping others puts your own survival at risk.",
      "The third choice reverses Hobbes: the state of nature is a condition **without** government.",
    ],
  },
  {
    t: SC,
    q: "Someone proposes a rule: every person must give away all income beyond basic needs to strangers in need. How would contractarianism most likely evaluate this rule?",
    c: [
      "It is too demanding: rational people would not sign rules too heavy for anyone to keep, so morality cannot ask this much",
      "It is required: since everyone benefits from the contract, everyone owes all their surplus to the contract",
      "It is required: limited altruism means people must be forced to give, and this rule is how they are forced",
      "It is forbidden: the contract allows only rules about not harming others, never rules about helping them",
    ],
    e: [
      "Group 10's fourth strength: “How much can morality ask of us? Not everything. Rational people would not sign rules too heavy for anyone to keep.” A rational person accepts a rule only if they can expect to gain from it.",
      "Compare the ethical egoism lesson's question about luxuries and starving children. Contractarianism gives a principled limit to what morality demands.",
    ],
  },
  {
    t: SC,
    q: "Under contractarianism, why may society punish a thief without violating the thief's rights?",
    c: [
      "The deal is conditional: whoever breaks the rules loses the protection the rules provide",
      "The thief has acted from self-interest, which contractarianism treats as morally wrong in itself",
      "Punishment produces more happiness than it causes harm, so the balance of consequences permits it",
      "The thief has broken a command of God, and only God's law can justify human punishment",
    ],
    e: [
      "Group 10's third strength: rules may be broken against someone who breaks them first. “My obedience is the price of yours.” A rule-breaker steps out of the reciprocal arrangement and forfeits its protection.",
      "Contractarianism assumes everyone is self-interested, so self-interest itself cannot be the crime.",
    ],
  },
  {
    t: SC,
    q: "On contract theory, which case gives the **strongest** justification for civil disobedience?",
    c: [
      "A group barred by law from voting and from public services, yet still made to obey and pay taxes",
      "A group fully protected by the law that dislikes a new tax rate it was able to vote against",
      "A group that wants to keep a privilege that the law has just extended to other citizens too",
      "A group of individuals who find a traffic rule inconvenient for their daily route to work",
    ],
    e: [
      "Group 10: we obey because we share in society's benefits. If one group is denied those benefits, the contract with them is broken, and they are released from its burdens. That is the logic of Gandhi's salt march (1930), the Montgomery bus boycott (1955), and Cory Aquino's call for strikes and boycotts (1986).",
      "The other groups still receive the benefits of the contract, so on this theory they remain bound by it.",
    ],
  },
  {
    t: SC,
    q: "A student says: “I never signed any social contract, so I don't owe society anything.” What is the contractarian reply to this **historical fiction** objection?",
    c: [
      "The contract is implicit: by accepting the benefits of society, you accept its rules, like joining a game",
      "The contract was really signed in 1651 when Hobbes published Leviathan, so it binds everyone after him",
      "The objection is correct, so contractarians admit that the theory binds only those who signed a document",
      "The contract binds you because God commanded obedience to rulers, whether or not you ever agreed to it",
    ],
    e: [
      "Group 10 lists the reply: the contract is **implicit**. Using roads, schools and police protection is like joining a game; by playing, you accept the rules.",
      "The last choice imports Divine Command Theory, which Hobbes deliberately set aside.",
    ],
  },
  {
    t: SC,
    q: "A company dumps toxic waste that will poison people living 100 years from now. Why does this case reveal what Group 10 called the **root** problem of contractarianism?",
    c: [
      "Future people can neither benefit us nor threaten us, so a theory built on self-interest and reciprocity gives them no claim",
      "Future people have not yet signed the contract, but they will sign it when born, so the company is bound already",
      "The company is a free rider, and the contract was designed exactly to punish free riders like it",
      "The harm is not certain to happen, and contractarianism judges acts only by their certain outcomes",
    ],
    e: [
      "The second difficulty: the theory leaves out those who cannot bargain, such as animals, future generations and oppressed people. Since obligation comes from mutual benefit, those who cannot offer benefits or threats get no claim. Group 10 calls this serious because it goes to the root of the theory.",
      "Their verdict: contractarianism is right about why basic rules exist, but incomplete about who counts.",
    ],
  },
  {
    t: SC,
    q: "Match each claim to the thinker: (1) people may replace a government that betrays their rights; (2) choose the rules without knowing who you will be; (3) people hand power to an absolute ruler to end the war; (4) the people rule themselves through the general will.",
    c: [
      "(1) Locke, (2) Rawls, (3) Hobbes, (4) Rousseau",
      "(1) Rousseau, (2) Rawls, (3) Hobbes, (4) Locke",
      "(1) Locke, (2) Hobbes, (3) Rawls, (4) Rousseau",
      "(1) Hobbes, (2) Rawls, (3) Locke, (4) Rousseau",
    ],
    e: [
      "Group 10: Hobbes (1651) on **safety**, an absolute ruler; Locke (1689) on **rights**, limited government that can be replaced; Rousseau (1762) on **freedom**, the general will; Rawls (1971) on **fairness**, choosing rules without knowing who you will be.",
      "One idea, the social contract, led to four very different conclusions about government.",
    ],
  },
  {
    t: SC,
    q: "Group 10 distinguishes **contractarianism** from **contractualism**. Where does John Rawls belong, and why?",
    c: [
      "Contractualism, the Kant line: his contract is built on fairness, not on each person's bargaining self-interest",
      "Contractarianism, the Hobbes line: his contract is built on self-interest, like the original Leviathan",
      "Contractarianism, because any theory that uses the idea of a social contract belongs to the Hobbes line",
      "Contractualism, the Locke line: his contract is built on the right to replace a government that fails",
    ],
    e: [
      "“Strictly speaking, contractarianism is the Hobbes line, built on self-interest. Contractualism is the Kant line, built on fairness, as in Rawls and Scanlon.”",
      "Choosing rules without knowing who you will be removes the bargaining advantage of the strong, which is why it is about fairness, not self-interest.",
    ],
  },
  {
    t: SC,
    q: "According to the instructor's reading of Rachels, what is the purpose of **morality**, and what is the purpose of **government**, in social contract theory?",
    c: [
      "Morality makes social living possible; government enforces the most vital moral rules",
      "Morality maximizes total happiness; government distributes that happiness equally to all",
      "Morality expresses God's will; government interprets that will for ordinary citizens",
      "Morality makes each individual flourish; government trains citizens in good habits",
    ],
    e: [
      "“The purpose of morality is to make social living possible; the purpose of government is to enforce vital moral rules.” Morality is the set of rules rational people accept on the condition that others accept them too.",
      "The last choice describes an Aristotelian picture of the state, not Hobbes's.",
    ],
  },
  {
    t: SC,
    q: "Article II, Section 1 of the 1987 Philippine Constitution says sovereignty resides in the people and all government authority emanates from them. Which version of the social contract does this fit **least** well?",
    c: [
      "Hobbes, since he had people hand power permanently to an absolute ruler",
      "Locke, since he held that leaders get their power from the people",
      "Rousseau, since he held that the people rule through the general will",
      "Rawls, since he held that institutions must be fair to every citizen",
    ],
    e: [
      "The Constitution's language keeps authority with the people, in line with Locke's limited government that the people may replace, and Rousseau's self-rule. Hobbes's people hand power over to an absolute ruler to escape the war, which is the opposite of sovereignty staying with the people.",
      "The Social Justice report quotes Locke along the same lines: leaders get their power from the people, so they must answer to the people.",
    ],
  },
  {
    t: SC,
    q: "During the March 2020 panic buying, shoppers emptied shelves until the DTI set purchase limits. In contract terms, what do the shoppers and the DTI limits represent?",
    c: [
      "A small state of nature driven by scarcity and limited altruism, ended by an enforcer setting rules for everyone",
      "A perfect social contract, since each shopper freely agreed to buy only what they needed for their family",
      "The sucker world, since the DTI made everyone kind while some shoppers remained selfish",
      "Civil disobedience, since the shoppers broke a rule that denied them the benefits of society",
    ],
    e: [
      "Group 10 lists this as a small version of the state of nature: fear of scarcity plus people looking out for themselves first leads to hoarding. The purchase limits are the rule plus enforcement that lift everyone out of it.",
      "There was no prior agreement or exclusion from benefits, so the other choices do not fit.",
    ],
  },
  {
    t: SC,
    q: "Rachels's one-sentence summary: morality is the set of rules “that rational people will accept, on the condition that others accept them as well.” Which part of that sentence carries the idea of **reciprocity**?",
    c: [
      "“On the condition that others accept them”",
      "“Rules that rational people will accept”",
      "“Morality is the set of rules”",
      "“The rules for how we treat one another”",
    ],
    e: [
      "Group 10 breaks the sentence into three ideas: **rational** (I accept a rule only if I gain), **mutual benefit** (everyone gains), and **reciprocity** (I follow if you follow). The conditional clause is reciprocity.",
      "That conditional clause is also why the Prisoner's Dilemma matters: it shows what happens when no one can be sure the condition holds.",
    ],
  },

  // ───────────────────────── Feminist Ethics ─────────────────────────
  {
    t: FE,
    q: "Feminist ethics aims “to understand, criticize, and correct” how gender operates in our moral beliefs and practices (Norlock, quoting Lindemann). Which project best fits that aim?",
    c: [
      "Examining why a classic moral theory treats housework and child-rearing as having no moral importance",
      "Proving that women are naturally more moral than men by measuring how often each sex tells lies",
      "Writing a separate code of ethics that applies only to women and not to anyone else in society",
      "Defending the traditional view that moral reasoning should set feelings and relationships aside",
    ],
    e: [
      "The aim is to find where gender has shaped moral thinking unfairly and fix it. Ignoring the home as a moral space is one of Jaggar's five charges against traditional ethics.",
      "Feminist ethics is not ethics for women only, and it does not simply claim that women are morally superior, so the second and third choices miss.",
    ],
  },
  {
    t: FE,
    q: "On Kohlberg's six-stage scale of moral development, women rarely rose above Stage 3, while men routinely reached Stages 4 or 5. What conclusion do feminist ethicists draw?",
    c: [
      "The scale was built on male-centered assumptions, so it measured one moral voice and ranked another as immature",
      "Women really are less morally developed than men, which is why Freud reached the same conclusion",
      "The scale is accurate, but women catch up to Stage 5 later in life once they enter public work",
      "Moral development cannot be studied at all, so all of Kohlberg's stages should simply be discarded",
    ],
    e: [
      "The report's thesis is that feminist ethics challenges these male-centered assumptions. Gilligan's response (the Heinz dilemma) is that women often reason in a **different voice**, focused on relationships and care, that Kohlberg's scale scored lower.",
      "This coincides with Jaggar's third charge: traditional ethics implies women are less morally mature than men.",
    ],
  },
  {
    t: FE,
    q: "In the Heinz dilemma, Jake says Heinz should steal the drug because life outweighs property. Amy says he should not, since if he goes to prison his wife is left worse off, and he should talk it through with the druggist. What does Amy's reasoning focus on?",
    c: [
      "Keeping the relationships intact and finding a solution through the people involved, not ranking abstract principles",
      "Following the law strictly, since stealing is always wrong no matter what the circumstances happen to be",
      "Maximizing the total happiness of everyone involved, including the druggist's profit from selling the drug",
      "Protecting her own interests, since helping Heinz could make her partly responsible for the theft",
    ],
    e: [
      "Jake applies a universal rule impartially (the justice voice). Amy looks at the people and how the choice affects their ties, and looks for a way to keep everyone connected (the care voice).",
      "Amy does not say stealing is always wrong; she says it would leave the wife worse off. That is a relational reason, not a rule.",
    ],
  },
  {
    t: FE,
    q: "Kohlberg scored answers like Jake's higher than answers like Amy's. Which **two** of Jaggar's charges against traditional ethics does this scoring illustrate most directly?",
    c: [
      "It favors rules and impartiality over relationships, and it implies women are less morally mature",
      "It treats home and family problems as trivial, and it shows less concern for women's interests",
      "It prizes feminine traits over masculine ones, and it favors relationships over rules",
      "It ignores the public sphere, and it treats emotions as the main source of moral knowledge",
    ],
    e: [
      "Scoring the rule-based answer higher reflects the fifth charge (favoring rules and impartiality over relationships). Ranking Amy lower reflects the third charge (implying women are less morally mature).",
      "The third choice reverses the fourth charge, which says traditional ethics prizes **masculine** traits over feminine ones.",
    ],
  },
  {
    t: FE,
    q: "An older ethics textbook says abuse within a marriage is “a private family matter, not a moral question for outsiders.” Which charge and which key term does this most directly illustrate?",
    c: [
      "It treats home and family problems as trivial; it ignores that both public and private life raise moral questions",
      "It favors masculine traits over feminine ones; it shows how intersectionality hides discrimination",
      "It implies women are less morally mature; it shows that patriarchy is a matter of biology",
      "It shows less concern for men's interests; it proves that the ethics of care is too vague",
    ],
    e: [
      "Jaggar's second charge: traditional ethics treats moral problems in the home and family as trivial. The report's term **public vs. private** says both politics and the home raise moral questions.",
      "This is also why the report links feminist ethics to laws like RA 9262, the Anti-Violence Against Women and Their Children Act (2004).",
    ],
  },
  {
    t: FE,
    q: "Jaggar's second goal is to **resist** practices that keep women subordinate “in morally justified ways.” A group protests workplace harassment by doxxing employees at random. Why does this fall short of Jaggar's goal?",
    c: [
      "The cause may be just, but the means are not morally justified, and resistance must be justified in how it is done",
      "The cause is not a feminist concern, since workplace harassment is a matter for business ethics only",
      "Feminist ethics forbids every form of protest, since it prefers care and dialogue over resistance",
      "The protest is not focused on women's moral experience, which is the only goal Jaggar actually lists",
    ],
    e: [
      "The qualifier matters: resist **in morally justified ways**. Harming random people does not meet that standard, whatever the cause.",
      "Kant's standard that both motive and means must be good makes the same point from another theory.",
    ],
  },
  {
    t: FE,
    q: "Jaggar's fourth goal is to take women's moral experience seriously, “though not uncritically.” Why the qualifier?",
    c: [
      "Women's experience may itself be shaped by oppression, such as learned self-sacrifice, so it must also be examined",
      "Women's experience is less reliable than men's, so it must be checked against traditional theories first",
      "Only women who have formally studied philosophy have moral experience that is worth taking seriously",
      "Moral experience is purely emotional, and emotions must always be set aside by reason before judging",
    ],
    e: [
      "If women have been taught to sacrifice themselves, treating that habit as a moral ideal could keep oppression going. That is the same worry behind the criticism that praising care may keep women in unpaid, self-sacrificing roles.",
      "The second choice repeats the male-centered assumption that feminist ethics rejects.",
    ],
  },
  {
    t: FE,
    q: "A company praises its female staff as “naturally nurturing” and gives them the unpaid work of planning office events and mentoring new hires. How would feminist ethics respond, given what it says it is **not**?",
    c: [
      "It does not just praise “feminine” traits; it asks why those traits are linked to women and who benefits",
      "It welcomes the praise, since feminist ethics exists to celebrate the traits traditionally linked to women",
      "It has no view on the matter, since feminist ethics applies only to laws and not to private workplaces",
      "It demands that men be given the same tasks, since equal treatment is the only goal feminist ethics has",
    ],
    e: [
      "The report: feminist ethics is not just “feminine” ethics. “It asks why they are linked to women, and who benefits.” Here, calling care “natural” gets unpaid labor out of women.",
      "This also shows the **essentialism** criticism of care ethics: linking care to women can reinforce stereotypes.",
    ],
  },
  {
    t: FE,
    q: "In the history of feminist ethics, which pair stood on the **same side** of the question “Is virtue the same for both sexes?”",
    c: [
      "Wollstonecraft and Mill: one human virtue, with women's apparent differences due to education and conditioning",
      "Wollstonecraft and Gilman: women's virtues differ, and a society of women would have a superior morality",
      "Mill and Beecher: women's virtues differ, since homemaking is skilled work that society depends on",
      "Beecher and Mill: one human virtue, since women's moral nature is only a product of social conditioning",
    ],
    e: [
      "Wollstonecraft (1792): women only seem weaker because they are denied education. Mill (1869): women's “moral nature” is a product of social conditioning. Both answer **yes, one human virtue**.",
      "Beecher (1869) and Gilman (1915, Herland) answered **no**: women's virtues differ.",
    ],
  },
  {
    t: FE,
    q: "Traditional ethics models moral relationships on **a contract between equal strangers**; feminist ethics uses **a parent and a young child**. Why is the second model a direct challenge to Hobbesian contract theory?",
    c: [
      "A young child cannot bargain or return benefits, yet the relationship is morally central, which reciprocity cannot explain",
      "A young child can sign a contract through the parent, so the model simply extends contract theory to families",
      "A parent and a young child are equals in power, which confirms Hobbes's fact of essential equality",
      "A parent cares only for their own interest in the child, which confirms Hobbes's fact of limited altruism",
    ],
    e: [
      "Contract theory grounds obligations in mutual benefit between equals. The parent and child are unequal, did not choose each other, and the child offers nothing in return, yet the duty of care is among the strongest we know.",
      "This is the same gap Group 10 admitted: the theory leaves out those who cannot bargain.",
    ],
  },
  {
    t: FE,
    q: "Virginia Held (2006) argued: “There can be no justice without care,” since without care no child would survive to become a person we respect. What is the structure of her argument?",
    c: [
      "Care comes first: the independent persons that justice assumes exist only because someone cared for them",
      "Care replaces justice: once people truly care for each other, rights and fairness are no longer needed at all",
      "Justice is a precondition of care: people cannot care for each other until a fair society already exists",
      "Care and justice are opposites: every society must choose one of them as its single basic value",
    ],
    e: [
      "Justice-based ethics pictures independent, rational adults. Held points out that every such adult was once a dependent child who survived only through care. So care is the more basic value.",
      "The report's conclusion: feminist ethics does not ask us to choose between justice and care. Many care ethicists treat them as **partners, not rivals**.",
    ],
  },
  {
    t: FE,
    q: "Which study would belong to the **power-focused (status-oriented)** branch of feminist ethics rather than the care-focused branch?",
    c: [
      "An analysis of how laws and wage practices keep women in a lower social and economic status",
      "An analysis of how a mother's attention to her child's needs is itself a form of moral reasoning",
      "An analysis of how nurses' relationships with dependent patients create special responsibilities",
      "An analysis of how care for the elderly shows that dependency is a normal part of human life",
    ],
    e: [
      "The power-focused branch starts from domination and women's lower social status (liberal, radical, Marxist/socialist, postmodern). The care-focused branch starts from relationships, dependency and caring (Gilligan, Noddings, Ruddick, Held, Kittay, Tronto).",
      "The three wrong choices all start from caring relationships.",
    ],
  },
  {
    t: FE,
    q: "A company says it does not discriminate against indigenous women because it hires many indigenous men and many non-indigenous women. Which concept shows the flaw in this defense?",
    c: [
      "Intersectionality: indigenous women can face a barrier that neither group alone faces",
      "Ethics of care: the company should simply care more for all its workers, whatever their gender or group",
      "Public vs. private: hiring is a public matter, so the company's private views do not count morally",
      "Patriarchy: the company is run by men, so every one of its hiring choices must be discriminatory",
    ],
    e: [
      "Crenshaw (1989) coined **intersectionality** for exactly this: looking at gender alone or ethnicity alone can hide discrimination against people at the intersection of both.",
      "The last choice draws a conclusion without evidence; intersectionality is about how identities combine, not about who runs a company.",
    ],
  },
  {
    t: FE,
    q: "A critic says: “If women are naturally more caring, they should be the ones who stay home with children.” Which criticism of care ethics does this remark show, and why is it ironic?",
    c: [
      "Essentialism: linking care to women can reinforce the very stereotypes that feminist ethics set out to challenge",
      "Vagueness: care ethics gives no firm rules, so it cannot say who should stay home with the children",
      "Parochialism: care ethics favors people close to us, so it cannot justify caring for children at home",
      "Thin evidence: Gilligan's samples were too small to show that women prefer to stay at home",
    ],
    e: [
      "Essentialism is the worry that linking care to women treats a social role as a fixed feature of women. The irony: a theory meant to correct gender bias gets used to justify keeping women in unpaid, self-sacrificing roles (the related criticism, exploiting caregivers).",
      "The other criticisms are real but do not fit this remark.",
    ],
  },
  {
    t: FE,
    q: "The **parochialism** criticism says that favoring people close to us can excuse neglect of distant strangers. Which earlier lesson raises the same problem?",
    c: [
      "The ethical egoism lesson asking whether affluent people have a duty to help starving strangers far away",
      "The virtue ethics lesson on the golden mean between the vices of cowardice and recklessness",
      "The deontology lesson on the maxim of making a false promise in order to borrow money",
      "The contract lesson on the free rider in a group project who lets everyone else do the work",
    ],
    e: [
      "The Chapter 6 slides ask why we spend on luxuries while millions die of malnutrition. Part of the answer is that distant people seem like statistics. Care ethics, which starts from close relationships, faces the same challenge: how far does care reach?",
      "This is a good example of how a criticism of one theory echoes a problem raised elsewhere in the course.",
    ],
  },
  {
    t: FE,
    q: "Critics say ethics should not start from one group's point of view (the **“female bias”** criticism). What is the strongest feminist reply, based on the report's own opening?",
    c: [
      "Traditional ethics already started from men's view, so feminist ethics corrects a bias, not adds one",
      "The criticism is correct, so feminist ethics should apply only to women and leave general ethics alone",
      "Women's point of view is the only correct one, so starting from it cannot count as a bias at all",
      "Point of view never matters in ethics, since moral truths are discovered by pure reason alone",
    ],
    e: [
      "The report opens with “Ethics was long written by men” and calls traditional theories ones “built mainly from men's experience.” The goal is a moral theory “that counts everyone's experience,” not one that replaces men's view with women's.",
      "The third choice would commit the very bias the critics allege.",
    ],
  },
  {
    t: FE,
    q: "Gilligan's early studies were criticized as **thin evidence** because they used small, narrow samples such as 29 women. What does this criticism, if correct, actually show?",
    c: [
      "The claim about how women reason is weakly supported, but care may still be a valid moral view",
      "Care ethics is false, since a theory based on a small study cannot be morally correct in any way",
      "Kohlberg's scale was accurate after all, since it was based on a sample of men and boys instead",
      "Women do not reason differently from men, since a small study proves the opposite of what it claims",
    ],
    e: [
      "A weak sample undercuts the **empirical** claim about how women reason. It does not refute the **normative** claim that care and relationships carry moral weight, which can be defended on its own grounds (as Held does).",
      "A small sample means the evidence is weak, not that the opposite is proven, so the last choice overreaches.",
    ],
  },
  {
    t: FE,
    q: "The ILO (2018) reports that women do 76% of all unpaid care work hours worldwide, more than three times as much as men. Which feminist claim does this statistic most directly support?",
    c: [
      "The private sphere raises real moral and justice questions, since unpaid care work is so unequally divided",
      "Women are naturally more caring than men, since they choose to do most of the care work themselves",
      "Care ethics is vague, since it cannot tell us how many hours of care each person should give",
      "Care and justice are rivals, since time spent caring is time taken away from public life",
    ],
    e: [
      "Unequal division of care work is a justice issue inside the home, which traditional ethics treated as trivial. It also gives weight to the worry about exploiting caregivers.",
      "The second choice reads a social pattern as a natural fact, which is the essentialism trap.",
    ],
  },
  {
    t: FE,
    q: "On the **role of emotion**, traditional ethics sets emotion aside so reason can rule, while feminist ethics treats it as a source of moral insight. Which theory from this term sits closest to the **traditional** side?",
    c: [
      "Kant's ethics, which warns against relying on emotions and tells us to tame our passions through reason",
      "Aristotle's ethics, which says virtue requires feeling and acting at the right time toward the right people",
      "Ross's ethics, which says actual duties are known by intuition about what we really think is right",
      "Care ethics, which starts from the feelings involved in relationships between a parent and a child",
    ],
    e: [
      "The instructor's slides credit Kant with reminding us “about the dangers of relying too much on our emotions,” and say he advises us to “tame our passions through the proper training of reason.” That is the traditional side of the comparison.",
      "Aristotle is closer to the feminist side: Group 9 says virtue requires feeling and acting at the right time toward the right people.",
    ],
  },

  // ───────────────────────── Applied Ethics ─────────────────────────
  {
    t: AP,
    q: "Classify these three questions: (1) “Is ‘good’ a real property, or just a feeling we express?” (2) “Is the right act the one that follows a universal duty?” (3) “Should a hospital tell a patient about a terminal diagnosis when the family begs it not to?”",
    c: [
      "(1) Meta-ethics, (2) Normative ethics, (3) Applied ethics",
      "(1) Normative ethics, (2) Meta-ethics, (3) Applied ethics",
      "(1) Meta-ethics, (2) Applied ethics, (3) Normative ethics",
      "(1) Applied ethics, (2) Normative ethics, (3) Meta-ethics",
    ],
    e: [
      "**Meta-ethics** asks what morality itself is (“What is good?”). **Normative ethics** builds the rules or standards for behavior (Kant's duty, Aristotle's virtue). **Applied ethics** applies them to act in a specific situation.",
      "Question 2 names a theory of right action, so it is normative, not applied.",
    ],
  },
  {
    t: AP,
    q: "The report lists three **necessary conditions** for applied ethical inquiry: public controversy, distinct moral stakes, and an action-guiding focus. Which question **fails** the first condition?",
    c: [
      "Is it wrong to torture animals purely for entertainment?",
      "Should hospitals allow euthanasia for terminally ill patients who request it?",
      "Should the government require social media platforms to verify users' identities?",
      "Should companies be allowed to sell anonymized customer data to advertisers?",
    ],
    e: [
      "Public controversy means **significant disagreement among reasonable moral agents**. Virtually no reasonable person defends torturing animals for fun, so there is nothing to inquire into. The other three are debated by reasonable people.",
      "The question still has moral stakes; what it lacks is real disagreement.",
    ],
  },
  {
    t: AP,
    q: "An ethics board judges a new case by comparing it with clear, well-settled earlier cases, reasoning: “This case is like that one in these ways, so the same judgment applies.” Which method is this?",
    c: [
      "Bottom-up casuistry, which draws moral insights from concrete paradigm cases",
      "Top-down deduction, which applies universal moral rules to specific cases",
      "Reflective equilibrium, which balances principles against considered intuitions",
      "Ethical subjectivism, which treats the board's approval as what makes the act right",
    ],
    e: [
      "Casuistry works from the bottom up: it starts with paradigm cases and reasons by comparison. Top-down deduction starts with a principle, such as the categorical imperative, and derives the verdict.",
      "Reflective equilibrium goes back and forth between principles and intuitions, adjusting both.",
    ],
  },
  {
    t: AP,
    q: "A student holds the principle “Always tell the truth,” but then meets Constant's case of the murderer at the door. Instead of handing over the victim, the student revises the principle to “Always tell the truth, except to someone using it to kill.” Which method of applied ethics is this?",
    c: [
      "Reflective equilibrium: adjusting a general principle when it clashes with a strong considered intuition",
      "Top-down deduction: applying the principle exactly as stated to reach the verdict in the case",
      "Bottom-up casuistry: ignoring principles and comparing the case to other paradigm cases",
      "Shareholder theory: choosing whichever answer brings the best return to those involved",
    ],
    e: [
      "Reflective equilibrium balances general principles against considered moral intuitions. When they clash, one or the other gets revised until they fit.",
      "Kant would refuse the revision, which is the rigid, top-down approach his critics objected to.",
    ],
  },
  {
    t: AP,
    q: "The Nuremberg Code (1947) came out of trial verdicts and required **informed consent** for human research. Which bioethics principle does it embody, and which formulation of Kant's does it echo?",
    c: [
      "Autonomy; the Formula of the End in Itself, since subjects are not to be used merely as means",
      "Beneficence; the Formula of the Law of Nature, since research must benefit all humanity",
      "Justice; the Formula of the Kingdom of Ends, since research burdens must be shared equally",
      "Non-maleficence; the hypothetical imperative, since researchers want to avoid punishment",
    ],
    e: [
      "Autonomy means respecting a person's right to make informed, uncoerced decisions. Experimenting on people without consent uses them merely as means for a research goal, which is what the Formula of the End in Itself forbids.",
      "The tech ethics slide draws the same link: under deontology, treating humans merely as data points without informed consent violates human dignity.",
    ],
  },
  {
    t: AP,
    q: "In the instructor's Case 4, a doctor offers kidney surgery even though the illness could be treated with supplementary medicine and proper diet, because the doctor needs money. Which specification of **non-maleficence** does this violate most directly?",
    c: [
      "Alternatives: if the good can be reached with less evil or less risk, that alternative must be chosen",
      "Certitude: the good intended must be certain, while the evil risked may only be probable",
      "Causal influence: since many causes produce every effect, the doctor is never solely responsible",
      "Level of good and evil: all goods are equal, so any surgery is justified if it brings some good",
    ],
    e: [
      "The first specification: if there are alternative ways to attain the good with less evil or less risk, common sense says choose them. Diet and medicine reach the same good without surgery's risks.",
      "The doctor's motive also breaks the professional ethics principle of **fiduciary duty**: putting the patient's interest ahead of personal financial gain.",
    ],
  },
  {
    t: AP,
    q: "In Case 2, a doctor with two patients, one gravely ill and one wanting only a check-up, sees the check-up patient first because they are a close friend and benefactor. Which bioethics principle is most clearly violated?",
    c: [
      "Justice, since scarce care is distributed by personal ties instead of by need",
      "Autonomy, since the gravely ill patient was not asked to consent to waiting",
      "Non-maleficence, since the check-up itself directly harms the friend",
      "Beneficence, since the friend gets no medical benefit from a check-up at all",
    ],
    e: [
      "Bioethical **justice** is the fair and equitable distribution of scarce healthcare resources. Favoring a benefactor over a gravely ill patient distributes care by connection, not need.",
      "It also fits professional ethics: a **conflict of interest** compromising objective judgment.",
    ],
  },
  {
    t: AP,
    q: "In Case 1, five patients arrive in an emergency room with only one top doctor available, and two patients die. The instructor's slides say “We are not superman” and “We cannot do all good.” What follows from this?",
    c: [
      "Since time, talent and resources are limited, we need specifications and guidelines to decide what good to do first",
      "Since the doctor could not save everyone, the doctor violated the duty of beneficence and is to blame",
      "Since we cannot do all good, the duty of beneficence does not apply in emergencies at all",
      "Since two patients died, the principle of non-maleficence shows the doctor did something evil",
    ],
    e: [
      "The slides: we cannot do all good because of limited time, space, talents and resources, and we cannot avoid all evil because everything has side effects. So “we need specifications, principles, guidelines” to decide.",
      "Failing to save everyone when that is impossible is not a moral failure; the question is whether the limited good was distributed well.",
    ],
  },
  {
    t: AP,
    q: "A woman donates one of her kidneys to save her brother, accepting real risk to her own health. Which **specification of beneficence** from the instructor's slides addresses this?",
    c: [
      "Humans are generally free to sacrifice even basic goods for themselves to preserve basic goods for others",
      "A healthcare provider is not a sage capable of solving all problems, and should not try to",
      "The societies we belong to are among the most necessary goods that we must protect",
      "Respect for human dignity requires respect for the individual human being as a criterion",
    ],
    e: [
      "The third specification: humans are generally free to sacrifice even basic goods for themselves (here, part of her health) in order to preserve basic good for others.",
      "The other choices are real specifications but do not address self-sacrifice.",
    ],
  },
  {
    t: AP,
    q: "A competent adult patient refuses a blood transfusion for religious reasons, even though the doctor is sure it would save their life. Which two bioethics principles are in direct conflict?",
    c: [
      "Autonomy against beneficence",
      "Justice against non-maleficence",
      "Beneficence against justice",
      "Non-maleficence against justice",
    ],
    e: [
      "**Autonomy**: the patient's right to informed, uncoerced decisions, including refusal of care. **Beneficence**: the duty to act in the patient's best interest. Here they point in opposite directions.",
      "The fifth beneficence specification adds that a healthcare provider is not a sage who should solve all problems even if the patient would let him, which warns against overriding the patient.",
    ],
  },
  {
    t: AP,
    q: "A town protects its mangrove forest **because it shelters the fish that local families eat and guards the coast from storms**. Which view of nature does this reasoning express?",
    c: [
      "Anthropocentrism, valuing nature instrumentally for what it gives human beings",
      "Ecocentrism, valuing the whole ecosystem for its own sake, apart from human use",
      "Biocentrism, valuing every individual living thing as having inherent worth",
      "Pathocentrism, valuing beings because they are capable of suffering pain",
    ],
    e: [
      "Every reason given points back to human benefit: food and storm protection. Anthropocentrism says duties to the environment are ultimately duties to other humans, and the value here is **instrumental**.",
      "The same policy could be defended ecocentrically, but the stated reasons decide which view is being used.",
    ],
  },
  {
    t: AP,
    q: "Match each claim to the non-anthropocentric view: (1) “A fish deserves moral concern because it can feel pain.” (2) “Even a moss or a bacterium has inherent moral worth.” (3) “A watershed as a whole system has moral importance, even if some individual animals must be culled to protect it.”",
    c: [
      "(1) Pathocentrism, (2) Biocentrism, (3) Ecocentrism",
      "(1) Biocentrism, (2) Pathocentrism, (3) Ecocentrism",
      "(1) Pathocentrism, (2) Ecocentrism, (3) Biocentrism",
      "(1) Ecocentrism, (2) Biocentrism, (3) Pathocentrism",
    ],
    e: [
      "**Pathocentrism**: moral consideration for beings capable of suffering. **Biocentrism**: all individual living organisms have inherent moral worth. **Ecocentrism**: moral importance belongs to whole systems such as ecosystems and species.",
      "Claim 3 is the tell for ecocentrism: it can sacrifice individuals for the system, which a biocentrist focused on individual organisms would resist.",
    ],
  },
  {
    t: AP,
    q: "A profitable company closes a plant, laying off a town's main workforce with no notice, only to raise its quarterly dividend. Which business ethics view would condemn this, and which formulation of Kant supports that view?",
    c: [
      "Stakeholder theory; the Formula of the End in Itself, since workers are treated merely as tools for profit",
      "Shareholder theory; the Formula of the Law of Nature, since not every company could close plants at once",
      "Stakeholder theory; the hypothetical imperative, since the company should want a good reputation",
      "Shareholder theory; the Formula of Autonomy, since investors freely chose to buy the shares",
    ],
    e: [
      "Shareholder theory focuses on maximizing returns for owners within legal bounds, so it would likely approve. Stakeholder theory says companies must balance the interests and rights of all affected parties, including workers.",
      "Using workers' livelihoods merely as a means to dividends is what Kant's second formula forbids. A hypothetical “protect your reputation” reason would make the duty conditional.",
    ],
  },
  {
    t: AP,
    q: "A bank's AI rejects a loan application. When the applicant asks why, the bank says even its own staff cannot tell what the model based the decision on. Which technology ethics principle is most directly violated?",
    c: [
      "Explainability and transparency",
      "Algorithmic fairness",
      "Privacy and data sovereignty",
      "Human agency and oversight",
    ],
    e: [
      "Explainability means automated decisions can be **understood, audited, and contested** by humans. A decision no one can explain cannot be contested.",
      "If the model were shown to reject a certain group unfairly, that would be algorithmic fairness. Here the stated problem is that nobody can see why.",
    ],
  },
  {
    t: AP,
    q: "An AI cancer-screening tool could save many lives, but only by training on huge sets of patient records collected without the patients' informed consent. Which framework would condemn the data collection **even if the net benefit is large**?",
    c: [
      "Deontology, since using people's data without consent treats them merely as data points and violates dignity",
      "Utilitarianism, since the harm to privacy always outweighs the benefit of any medical technology",
      "Virtue ethics, since it ignores intentions and looks only at the final outcome of the technology",
      "Contractarianism, since patients who are already sick cannot bargain and so they have no rights",
    ],
    e: [
      "The report: under a deontological lens, harvesting data without genuine informed consent, or treating humans merely as data points, violates human dignity, regardless of outcomes.",
      "Utilitarianism is the framework that **weighs** the life-saving benefit against the privacy risk, so it might approve. Virtue ethics examines character and intentions, so the third choice reverses it.",
    ],
  },
  {
    t: AP,
    q: "A structural engineer is pressured by the client to sign off on a building design that fails safety checks, or lose the contract. Which professional ethics principle governs, and why does it override the client's wishes?",
    c: [
      "Public safety and welfare, which engineering holds paramount over corporate or client demands",
      "Confidentiality, which requires the engineer to keep the client's design decisions private",
      "Fiduciary duty, which requires the engineer to put the client's wishes ahead of personal gain",
      "Impartiality, which requires the engineer to treat the client exactly like every other client",
    ],
    e: [
      "The report: public safety and welfare is especially central in engineering, holding the safety, health and welfare of the public as paramount over corporate or client demands.",
      "Fiduciary duty is to the client's **legitimate** interest. An unsafe building is not a legitimate interest, so the trap fails.",
    ],
  },
  {
    t: AP,
    q: "A senator's family members are exempted from traffic rules that bind all other citizens. Which principle of political ethics is most directly at stake?",
    c: [
      "Rule of law and equality, since no status puts anyone above the law",
      "Just war criteria, since the state may use force only under strict moral limits",
      "Distributive justice, since wealth and opportunities must be fairly allocated",
      "Human agency and oversight, since humans must keep control over decisions",
    ],
    e: [
      "Rule of law and equality: everyone, regardless of status or position, is subject to the same laws and entitled to equal treatment and protection.",
      "Human agency and oversight is a technology ethics principle, not a political ethics one.",
    ],
  },
  {
    t: AP,
    q: "Justice Potter Stewart: “Ethics is knowing the difference between what you have a right to do and what is right to do.” Which case best illustrates the gap he describes?",
    c: [
      "A landlord legally evicts a family during a typhoon because the lease technically allows it",
      "A thief steals a phone, an act that is both illegal and plainly unethical",
      "A nurse follows hospital rules and treats every patient with respect and care",
      "A citizen pays all their taxes on time, as both the law and morality require",
    ],
    e: [
      "Having the legal right to do something does not make it right. The instructor's “The Good and the Right” slides draw the same line: “legal” means following rules and regulations, which is narrower than “moral.”",
      "In the other choices, the legal and the moral point the same way, so there is no gap.",
    ],
  },
  {
    t: AP,
    q: "During a pandemic, the government wants to use phone location data for contact tracing. Which goal of applied ethics is most central to working through this?",
    c: [
      "Clarifying competing values and trade-offs, such as individual privacy against public safety",
      "Resolving a meta-ethical question about whether “good” is a natural property or not",
      "Proving that one normative theory is correct, so that it can be applied to every case",
      "Showing that the issue has no moral stakes, since it is purely a technical question",
    ],
    e: [
      "The report names exactly this: real-world issues are rarely black and white, and weighing competing rights, such as **individual privacy vs. public safety**, is the core analytical skill of the field.",
      "Applied ethics seeks justifiable practical judgment, not a final verdict on meta-ethics or on which normative theory is true.",
    ],
  },
  {
    t: AP,
    q: "Put these stages in the report's history of applied ethics in order: (A) corporations establish formal workplace ethics codes; (B) trial verdicts require informed consent for research; (C) new technologies require algorithmic governance; (D) social movements spark modern bioethics.",
    c: ["B, D, A, C", "D, B, A, C", "B, A, D, C", "A, B, D, C"],
    e: [
      "1947, the Nuremberg Code (B); 1960s to 1970s, the applied turn and bioethics (D); 1980s to 1990s, institutionalization in corporate codes (A); 2000s to present, the digital and AI era (C). Classical roots go back to Aristotle's civic virtue.",
    ],
  },

  // ───────────────────────── Social Justice and Accountability ─────────────────────────
  {
    t: SJ,
    q: "Every clerk in a government office is polite and well-meaning, yet the office's rules mean that people without internet access almost never get their permits approved. What does this case show about why **social justice** is needed?",
    c: [
      "Good intentions among individuals are not enough if the system they work in produces unfair outcomes",
      "The clerks are secretly acting in bad faith, since fair people could never be part of an unfair outcome",
      "Nothing is wrong, since morality judges only individual choices, and every clerk chose kindly",
      "The applicants are to blame, since access to the internet is a personal choice and not a social issue",
    ],
    e: [
      "The report: good intentions among individuals are not enough if the systems they operate in produce unfair outcomes. Social justice goes **beyond individual morality** to examine how laws and institutions protect human dignity.",
      "The third choice is exactly the individual-only view that social justice was introduced to correct.",
    ],
  },
  {
    t: SJ,
    q: "The term **social justice** was coined in the 1840s by Luigi Taparelli in his Theoretical Treatise on Natural Law. Which earlier topic in the course does its origin connect to most closely?",
    c: [
      "Supernaturalism and natural law, since the idea is rooted in Christian theology",
      "Ethical egoism, since the idea was built to defend each person's self-interest",
      "Cultural relativism, since the idea holds that justice is whatever a society approves",
      "Emotivism, since the idea treats justice claims as expressions of feeling",
    ],
    e: [
      "The report says the concept was rooted in **Christian theology** and natural law, the same family of ideas as the supernaturalism and natural law topics from the midterms.",
      "Social justice claims that everyone deserves fair treatment, which is the opposite of relativism or emotivism.",
    ],
  },
  {
    t: SJ,
    q: "Match each policy to the social justice pillar it best shows: (1) extra tutoring offered only to students with learning disabilities; (2) free public Wi-Fi hubs so poor students can attend online classes; (3) an indigenous community voting on a mining project on its ancestral land.",
    c: [
      "(1) Equity, (2) Access, (3) Participation",
      "(1) Access, (2) Equity, (3) Rights",
      "(1) Diversity, (2) Access, (3) Participation",
      "(1) Equity, (2) Participation, (3) Diversity",
    ],
    e: [
      "**Equity** is needs-based support. **Access** is opening essential resources. **Participation** is shared decision-making. The other two pillars are **rights** (inherent legal protection) and **diversity** (valuing lived differences).",
      "The vote is about having a say in the decision, which is participation, not simply respect for difference.",
    ],
  },
  {
    t: SJ,
    q: "Every student gets exactly 60 minutes for a written exam, including a visually impaired student who must use a screen reader. Why is this **equal** but not **equitable**?",
    c: [
      "It gives identical resources while presuming equal starting positions, overlooking a real barrier",
      "It gives more support to the visually impaired student than to others, which is unfair to them",
      "It is equitable already, since equity means everyone receives exactly the same treatment",
      "It is neither equal nor equitable, since the other students should also be given extra time",
    ],
    e: [
      "Equality gives everyone identical resources, presumes equal starting positions, and overlooks structural disadvantages. Equity matches support to individual barriers to deliver genuinely equal opportunity.",
      "The report's point: identical treatment does not guarantee fair outcomes.",
    ],
  },
  {
    t: SJ,
    q: "A critic says equity is unfair because it treats people differently, violating Aristotle's rule to “treat equal cases equally.” What is the best reply?",
    c: [
      "The cases are not equal in a relevant way, so treating them differently is consistent with Aristotle's rule",
      "Aristotle's rule applies only to courts, so it has nothing to do with how resources are distributed",
      "Equity does violate the rule, but social justice simply ranks compassion above consistency",
      "The rule means everyone must always receive the same thing, so equity must be rejected",
    ],
    e: [
      "“Treat equal cases equally” implies that unequal cases may be treated differently, as long as the difference is **relevant**. A student who cannot see the page is not in the same position as one who can.",
      "This echoes Rachels's argument against ethical egoism: different treatment is justified only by a relevant factual difference.",
    ],
  },
  {
    t: SJ,
    q: "A mayor publicly explains why public funds were misused, but nothing happens to anyone afterward. Of the three elements of accountability, which is clearly present and which is clearly missing?",
    c: [
      "Answerability is present; consequence is missing",
      "Consequence is present; responsibility is missing",
      "Responsibility is present; answerability is missing",
      "All three are present, since the mayor gave an explanation",
    ],
    e: [
      "The three elements are **answerability**, **consequence**, and **responsibility**. Explaining is answerability. Accountability also requires accepting results, and here no consequence follows.",
      "The word comes from Old French **acont**, to calculate, count or explain, but explaining alone is not full accountability.",
    ],
  },
  {
    t: SJ,
    q: "Students demand that their university explain a sudden tuition increase. In the report's terms, who are the duty-bearers, who are the rights-holders, and which thinker grounds the students' demand?",
    c: [
      "School leaders are duty-bearers, students are rights-holders, and Locke grounds it: power comes from the people it serves",
      "Students are duty-bearers, school leaders are rights-holders, and Hobbes grounds it: an absolute ruler owes no answers",
      "School leaders are rights-holders, students are duty-bearers, and Rawls grounds it: justice is the first duty of institutions",
      "Both sides are rights-holders, and Montesquieu grounds it: power must always be shared equally by everyone",
    ],
    e: [
      "Duty-bearers have the power and the responsibility, and must answer: government, school leaders, employers. Rights-holders are those affected, who may ask and demand answers: citizens, students, workers.",
      "Locke: leaders get their power from the people, so they must answer to the people. Under Hobbes's absolute ruler, there would be no such demand.",
    ],
  },
  {
    t: SJ,
    q: "A country's anti-corruption office is headed by someone the president alone appoints and can remove at any time. Which challenge does this illustrate, and which thinker's principle does it violate?",
    c: [
      "Weak accountability mechanisms; Montesquieu, since power must be checked by an independent power",
      "Cultural and historical barriers; Arendt, since forgiveness lets people begin again",
      "Marginalization and exclusion; Rawls, since rules must be chosen before knowing one's place",
      "Systemic inequality; Aristotle, since equal cases must be treated equally",
    ],
    e: [
      "The challenge “weak accountability mechanisms” means no independent way to hold leaders or institutions accountable. A watchdog that its target can fire is not independent.",
      "Montesquieu: power must be checked by other power, so no one can use it without limits.",
    ],
  },
  {
    t: SJ,
    q: "Police strictly enforce a city ordinance that fines poor sidewalk vendors heavily, while large firms that break the same zoning rules are never fined. The report says: “Without justice, accountability can be unfair.” How does this case show it?",
    c: [
      "Rules are being enforced, but without fairness in who is held to them, so enforcement itself becomes unjust",
      "There is no accountability at all here, since accountability only applies to leaders and never to citizens",
      "The case shows justice without accountability, since fair rules exist but no one enforces them on anyone",
      "The case shows that accountability should be dropped, since all enforcement eventually becomes unfair",
    ],
    e: [
      "Social justice **sets the standard**; accountability **enforces** it. When the standard is applied selectively, people are held answerable unequally, which is accountability without justice.",
      "The reverse problem, “without accountability, justice stays only an idea,” would be fair rules that nobody enforces.",
    ],
  },
  {
    t: SJ,
    q: "Match each response to a dimension of social justice: (1) every accused person gets a hearing with no bias; (2) a community program where an offender meets the victim and repairs the harm; (3) public schools and health care for all.",
    c: [
      "(1) Procedural, (2) Restorative, (3) Distributive",
      "(1) Distributive, (2) Procedural, (3) Restorative",
      "(1) Procedural, (2) Distributive, (3) Restorative",
      "(1) Restorative, (2) Procedural, (3) Distributive",
    ],
    e: [
      "**Distributive**: who gets what (fair sharing of goods and chances). **Procedural**: is the process fair (everyone heard, no bias). **Restorative**: how do we repair harm (admit, repair, heal together).",
      "The report pairs them with thinkers: Rawls (distributive), Aristotle (procedural), and Hannah Arendt (restorative, “forgiveness lets people begin again”).",
    ],
  },
  {
    t: SJ,
    q: "Rawls says to “choose fair rules before you know your place in society.” Why does this procedure tend to produce fair rules?",
    c: [
      "Not knowing whether you will be rich or poor, you cannot tailor the rules to your own advantage",
      "Not knowing your place, you will choose rules that let the strongest people protect themselves",
      "Not knowing your place, you will choose rules at random, and random rules are fair by definition",
      "Not knowing your place, you will follow whatever rules God has already set for society",
    ],
    e: [
      "Behind this kind of ignorance, a self-interested chooser has to consider the possibility of being among the worst-off, so the rules come out impartial.",
      "This is why Group 10 put Rawls on the **fairness** (contractualist) side rather than the Hobbesian self-interest side.",
    ],
  },
  {
    t: SJ,
    q: "Classify the challenge: “For generations, a certain ethnic group has been portrayed as lazy in jokes and stories, and employers still hesitate to hire its members.”",
    c: [
      "Cultural and historical barriers: deep-seated prejudices passed down through time",
      "Corruption and lack of transparency: those in power prioritize personal gain",
      "Weak accountability mechanisms: no independent way to hold leaders to account",
      "Systemic inequality only: barriers formally written into an institution's rules",
    ],
    e: [
      "The key phrase is **passed down through time**: prejudice carried in culture across generations. That is the report's cultural and historical barriers.",
      "The prejudice could feed into systemic inequality, but the case as described comes from inherited attitudes, not written institutional rules.",
    ],
  },
  {
    t: SJ,
    q: "The report says that without answers and consequences, “rights are only words on paper.” Which reason accountability matters does this line express?",
    c: [
      "It protects rights",
      "It stops misuse of power",
      "It builds trust",
      "It ensures diversity",
    ],
    e: [
      "The three reasons: it **stops misuse** (leaders think twice when they know they will be checked), it **builds trust** (people trust leaders who admit mistakes and fix them), and it **protects rights** (without answers and consequences, rights are only words on paper).",
    ],
  },
  {
    t: SJ,
    q: "The report cites Kant: “We should do what is right because it is our duty, not because someone is watching.” If every official truly lived this way, would accountability mechanisms become pointless?",
    c: [
      "No: Kant describes the ideal motive, but since people do not reliably act from duty, checks are still needed",
      "Yes: Kant's ethics proves that outside checks are immoral, since they make people act from fear",
      "Yes: accountability is only about punishing people, and dutiful people never need punishment",
      "No: Kant believed duty depends entirely on being watched, so mechanisms are the source of duty",
    ],
    e: [
      "Kant states the ideal: right action done from duty, which is the same as the Formula of Autonomy. Montesquieu states the safeguard: power checked by power, because real people with power do not reliably act from duty.",
      "The two fit together: the inner motive makes an act morally worthy; the outer check protects the people affected when that motive is missing.",
    ],
  },
  {
    t: SJ,
    q: "The report ends with the goal: **“Leave no one behind. Everyone matters.”** Which difficulty of an earlier theory does this goal directly challenge?",
    c: [
      "Contractarianism's admission that those who cannot bargain get no claim on us",
      "Virtue ethics' admission that the golden mean is not always the exact middle between two extremes",
      "Kantian ethics' claim that persons must never be treated merely as a means to an end",
      "Ross's claim that we can never be fully certain about what our actual duty is in a case",
    ],
    e: [
      "Group 10 concluded that contractarianism is incomplete about **who counts**: those who cannot benefit or threaten us fall outside the contract. Social justice insists on dignity and inclusion for everyone.",
      "Kant's formula agrees with the social justice goal rather than conflicting with it, so the third choice fails.",
    ],
  },
  {
    t: SJ,
    q: "The report pairs the two ideas this way: social justice **sets the standard**, and accountability **enforces the standard**. Which pair of statements correctly completes the report's line?",
    c: [
      "Without accountability, justice stays only an idea; without justice, accountability can be unfair",
      "Without accountability, justice becomes unfair; without justice, accountability stays only an idea",
      "Without accountability, justice still works; without justice, accountability still works",
      "Without accountability, justice turns into revenge; without justice, accountability turns into corruption",
    ],
    e: [
      "Fair rules that no one enforces remain ideals. Enforcement without a fair standard can punish people unequally. The two reinforce each other.",
      "The second choice swaps the two halves, which is a common exam trap.",
    ],
  },

  // ───────────────────────── Comparing the Theories ─────────────────────────
  {
    t: XT,
    q: "The instructor's deontology slides list **contractarianism** as a deontological theory, while Group 10 says contractarianism is “the Hobbes line, built on self-interest” and that the **Kant** line is contractualism. What is the best way to reconcile them?",
    c: [
      "Once agreed, the rules bind as duties, but Hobbes justifies them by self-interest, not by reason as Kant does",
      "The instructor is simply mistaken, since contract theory judges acts only by their consequences",
      "Group 10 is mistaken, since Hobbes, like Kant, said the motive for obeying rules must be duty alone",
      "There is nothing to reconcile, since contractarianism and contractualism are two names for the same theory",
    ],
    e: [
      "The instructor's definition says an action is right if it follows the rules rational agents would agree to for mutual benefit, which is a rule-based (deontological) test of action. Group 10's point is about the foundation: Hobbes grounds the rules in self-interest; Kant and Rawls ground them in fairness and reason.",
      "So the theory is deontological in how it judges acts, but its justification is closer to ethical egoism than to Kant.",
    ],
  },
  {
    t: XT,
    q: "In the ethical egoism lesson, Hobbes argued that egoism leads to the Golden Rule: “do unto others” because others will then do unto us. How does this connect to Hobbes's contract theory?",
    c: [
      "Both start from self-interest; the contract secures the cooperation the Golden Rule describes",
      "Both reject self-interest; the contract replaces egoism with pure altruism that is enforced by government",
      "They contradict each other, since the contract requires that people stop caring about their own interest",
      "They are unrelated, since Hobbes's contract theory was based on God's commands, not on self-interest",
    ],
    e: [
      "The same Hobbes appears in both lessons. Treating others well because it pays to have them treat you well is the seed of the contract: rational, self-interested people accept rules on the condition that others accept them too.",
      "Contractarianism adds what egoism lacks: enforcement, which the Prisoner's Dilemma shows is needed.",
    ],
  },
  {
    t: XT,
    x: "J.J.C. Smart's case (from the instructor's virtue ethics slides): “I have promised a dying man on a desert island, from which subsequently I alone am rescued, to give his hoard of gold to the South Australian Jockey Club. On my return I give it to the Royal Adelaide Hospital, which badly needs it for a new X-ray machine.”",
    q: "Which theory treats this as a **genuine conflict between two real duties**, to be settled by careful judgment rather than by a single rule or a calculation?",
    c: [
      "Ross's pluralism: fidelity and beneficence both bind, and one must judge which is the actual duty",
      "Kant's ethics: the promise must be kept absolutely, so there is no conflict to settle at all",
      "Utilitarianism: the hospital produces more good, so the answer follows from a calculation",
      "Contractarianism: the dead man can no longer return benefits, so the promise no longer binds",
    ],
    e: [
      "Ross: fidelity (keep promises) and beneficence (improve others' well-being) are both prima facie duties. Neither automatically wins; we form our best considered judgment about the actual duty.",
      "Kant and the utilitarian each make the case easy in opposite directions. The contractarian answer is a real implication of that theory, and it is exactly the “who counts” weakness Group 10 admitted.",
    ],
  },
  {
    t: XT,
    q: "In the Heinz dilemma, Jake reasons: “Life outweighs property, so any reasonable person would agree he should steal.” Which feature of **traditional** ethics does Jake's reasoning share with Kant's universalizability test?",
    c: [
      "Applying an impartial rule that any rational person should accept, whoever is involved",
      "Attending to the people and context involved, and treating emotion as a source of moral insight",
      "Looking for a solution that keeps relationships intact by talking things through with the druggist",
      "Grounding morality in care for dependent others, modeled on the bond between a parent and a child",
    ],
    e: [
      "The report's comparison table: traditional ethics applies universal rules impartially; feminist ethics attends to the people and context involved. Jake's “any reasonable person would agree” is the same move as asking whether a maxim could be a law for every rational being.",
      "The other choices describe Amy's care voice.",
    ],
  },
  {
    t: XT,
    q: "Kant says the only thing good without qualification is the **good will**. The social justice report says **good intentions are not enough** if systems produce unfair outcomes. Do these claims contradict each other?",
    c: [
      "No: Kant judges the worth of a person's will; social justice judges whether institutions are fair",
      "Yes: Kant says outcomes never matter at all, so he would deny that unfair systems are a moral problem",
      "Yes: social justice proves Kant wrong, since a good will that produces unfair outcomes cannot be good",
      "No: both claims say the same thing, since Kant also judged acts only by their social consequences",
    ],
    e: [
      "They answer different questions. Kant asks what makes a person's act morally worthy: acting from duty. Social justice asks whether laws and institutions treat people fairly. A clerk can have a good will while working inside an unjust system, and both claims stay true.",
      "The last choice misrepresents Kant, who explicitly set consequences aside.",
    ],
  },
  {
    t: XT,
    q: "Ross's actual duty is known by “intuition,” virtue ethics relies on **phronesis**, and care ethics attends to “the people and context involved.” Which objection do all three face?",
    c: [
      "They give less concrete guidance, since the final decision rests on judgment instead of a clear rule or formula",
      "They ignore duty entirely, since none of them accepts that people have moral obligations to others",
      "They are too rigid, since each one demands that a single rule be applied the same way in every case",
      "They are forms of egoism, since judgment, wisdom and care all serve the agent's own interest",
    ],
    e: [
      "Ross admits we cannot be certain of our actual duty. Virtue ethics says the mean depends on the situation and must be found by practical wisdom. Care ethics is criticized for **vagueness**: without firm rules it gives less concrete guidance.",
      "Their shared defense is also the same: real moral life is too varied for one rule, which is the charge they all bring against Kant's rigidity.",
    ],
  },
  {
    t: XT,
    q: "Group 9's limitation of the golden mean says “some actions are wrong in themselves; stealing is not made acceptable by doing it only a little.” Which theory does this limitation **coincide** with most closely?",
    c: [
      "Deontology, which judges the act itself and whether it complies with duty, not how much of it is done",
      "Utilitarianism, which judges acts only by the total amount of happiness they produce",
      "Contractarianism, which allows any act the parties to the contract happen to agree to",
      "Cultural relativism, which says an act's rightness depends on the customs of a society",
    ],
    e: [
      "Group 8: deontology focuses purely on the act itself and whether it complies with rules and duty. Saying certain acts are wrong in themselves, regardless of degree, is a deontological thought inside virtue ethics.",
      "A utilitarian might say a small theft that does little harm is less wrong or even right, which is what the limitation rejects.",
    ],
  },
  {
    t: XT,
    q: "In the Mrs. X case, the instructor imagines a world where everyone is dishonest: no one trusts anyone, “unity and cooperation will no longer be possible.” This picture resembles Hobbes's state of nature. What is the key difference in **how** each theory uses such a picture?",
    c: [
      "For Kant, the maxim cannot be willed; for Hobbes, it is why self-interested people agree to rules",
      "For Kant it shows the act has bad consequences; for Hobbes it shows the act breaks a duty given by God",
      "For Kant it shows we must obey an absolute ruler; for Hobbes it shows we must test every maxim",
      "There is no difference: both theories condemn dishonesty only because of the suffering it causes",
    ],
    e: [
      "Kant's test is about the **maxim**: can I will this as a universal law? The collapse of trust shows the maxim cannot be willed. Hobbes uses the same kind of collapse as the **problem** that makes a social contract rational for self-interested people.",
      "Same picture, different foundations: reason and duty for Kant, self-interest for Hobbes.",
    ],
  },
  {
    t: XT,
    q: "Group 10's free rider (you selfish, everyone else kind) is the best world for you alone. How would **Kant's universalizability test** judge the free rider's maxim?",
    c: [
      "It fails: if everyone free-rode, no one would be left doing the work, so the maxim defeats itself",
      "It passes: the free rider gains the most, and Kant approves of any maxim that brings personal benefit",
      "It passes: since the others choose to be kind, the free rider is not treating anyone as a means",
      "It does not apply: Kant's test can only judge acts done between two people, not within groups",
    ],
    e: [
      "Free riding only works because others do not free ride. Universalize it and the benefit disappears, like the false promise. Kant and Hobbes agree the free rider is a problem, for different reasons: Kant because the maxim cannot be universalized, Hobbes because free riding drags everyone to the state of nature.",
      "The free rider also uses the hard workers merely as means to his own grade, which fails the second formula too.",
    ],
  },
  {
    t: XT,
    q: "Ross's prima facie duties include beneficence, non-maleficence, and justice. Which of the four core **bioethics** principles has no direct counterpart in Ross's list, and which theory supplies it instead?",
    c: [
      "Autonomy, which is best supplied by Kant's respect for persons as self-governing ends in themselves",
      "Justice, which is best supplied by Hobbes's account of the social contract and its enforcement",
      "Beneficence, which is best supplied by Aristotle's account of eudaimonia and the golden mean",
      "Non-maleficence, which is best supplied by the ethics of care and its concern for relationships",
    ],
    e: [
      "Bioethics' four principles are autonomy, non-maleficence, beneficence and justice. Ross covers the last three by name. **Autonomy**, the patient's right to self-determination, maps onto Kant's Formula of Autonomy and the Formula of the End in Itself.",
      "Applied ethics often borrows like this: principles from different normative theories meet in one field.",
    ],
  },
  {
    t: XT,
    q: "Mr. Y (the researcher told to falsify a report on a harmful product) is also a case in **professional ethics**. Which professional principle reaches the same verdict as Kant's Formula of the End in Itself?",
    c: [
      "Public safety and welfare, held paramount over the demands of employers or clients",
      "Confidentiality, which requires keeping the findings within the research team",
      "Fiduciary duty to the employer, which requires following the official's request",
      "Impartiality, which requires the researcher to give no opinion on the product",
    ],
    e: [
      "Both say write the true report. Kant: a false report treats the public merely as means. Professional ethics: the public's safety, health and welfare come before corporate demands.",
      "This is the convergence that makes a verdict strong: two theories with different foundations reach the same answer.",
    ],
  },
  {
    t: XT,
    q: "Which **applied ethics method** best describes the instructor's analysis of the Mrs. X and Mr. Y cases?",
    c: [
      "Top-down deduction: a universal formula of the categorical imperative is applied to each case",
      "Bottom-up casuistry: each case is compared with earlier paradigm cases to find a verdict",
      "Reflective equilibrium: the formula is revised whenever it clashes with an intuition in the case",
      "Stakeholder analysis: the interests of everyone affected are balanced against each other",
    ],
    e: [
      "The instructor starts from a formulation (universalizability for Mrs. X, the End in Itself for Mr. Y) and deduces the verdict. That is top-down: universal rules applied to specific cases.",
      "Nothing in the analysis revises the principle, so it is not reflective equilibrium.",
    ],
  },
  {
    t: XT,
    q: "Contractarianism gives no claim to beings who cannot bargain, such as animals and future generations. Which view from **environmental ethics** would object most strongly, and why?",
    c: [
      "Non-anthropocentrism, since moral standing does not depend on what a being can offer us",
      "Anthropocentrism, since it says nature's value is entirely independent of any human use",
      "Shareholder theory, since it says all affected parties must be considered in every decision",
      "Instrumental value, since it says things are valuable in themselves, regardless of their use",
    ],
    e: [
      "Pathocentrism, biocentrism and ecocentrism all grant moral consideration on grounds (suffering, life, being part of a system) that have nothing to do with bargaining power.",
      "Anthropocentrism is actually closer to contractarianism: duties to the environment are ultimately duties to other humans. The other choices misdefine their terms.",
    ],
  },
  {
    t: XT,
    q: "John Locke appears in Group 10's report (government is limited and may be replaced) and in the Social Justice report (leaders must answer to the people). What single idea links the two appearances?",
    c: [
      "Authority comes from the consent of the people, so it is conditional and must answer to them",
      "Authority comes from God, so rulers answer only to God and never to their people",
      "Authority comes from strength, so whoever can enforce the rules holds legitimate power",
      "Authority comes from tradition, so the customs of a society decide who must answer to whom",
    ],
    e: [
      "Locke argued that power comes from the consent of the people. That is why a government that betrays their rights can be replaced, and why duty-bearers must answer to rights-holders.",
      "This is also the logic of civil disobedience in Group 10: authority whose conditions are broken loses its claim.",
    ],
  },
  {
    t: XT,
    q: "John Rawls appears in Group 10's report and in the Social Justice report. Why does Rawls fit **social justice** better than Hobbes does?",
    c: [
      "Hobbes's rules reflect bargaining power, while Rawls's procedure makes everyone consider the worst-off",
      "Hobbes rejected any form of government, while Rawls said government must enforce the most vital moral rules",
      "Hobbes based his contract on God's will, while Rawls based his contract on the self-interest of the strong",
      "Hobbes believed in equity for every citizen, while Rawls believed only in strict equality of treatment",
    ],
    e: [
      "Hobbes's contract leaves out those who cannot bargain. Rawls has people choose rules before they know their place, so no one can rig the rules for the strong, and everyone must consider ending up disadvantaged.",
      "That is why the Social Justice report quotes Rawls: justice is the first duty of the rules and institutions of a society.",
    ],
  },
  {
    t: XT,
    q: "On the role of emotion, which theory is **closest to feminist ethics** and furthest from Kant?",
    c: [
      "Aristotle's virtue ethics, since virtue involves feeling and acting at the right time, toward the right people",
      "Ross's pluralism, since it holds that duties are known through pure reason, with feelings set aside",
      "Hobbes's contract theory, since it treats emotions like fear as irrelevant to morality",
      "Kant's own Formula of Autonomy, since autonomy means following one's feelings freely",
    ],
    e: [
      "Group 9 says virtue requires feeling and acting at the right time, toward the right people. Feelings are part of virtue, not obstacles to it. Feminist ethics likewise treats emotion as a source of moral insight, while Kant warns against relying on emotion.",
      "Fear is central to Hobbes's state of nature, so the third choice is false. Kant's autonomy is reason legislating for itself, not following feelings.",
    ],
  },
  {
    t: XT,
    q: "Three people refuse a bribe. Ana says, “I would not want everyone taking bribes.” Ben says, “An honest person doesn't do that, and that's who I want to be.” Carla says, “If officials take bribes, nobody can trust the system, and we all end up worse off.” Which theory does each reason fit best?",
    c: [
      "Ana: Kantian deontology; Ben: virtue ethics; Carla: contractarianism",
      "Ana: virtue ethics; Ben: Kantian deontology; Carla: contractarianism",
      "Ana: contractarianism; Ben: virtue ethics; Carla: Kantian deontology",
      "Ana: Kantian deontology; Ben: contractarianism; Carla: virtue ethics",
    ],
    e: [
      "Ana applies universalizability. Ben asks what kind of person to be. Carla argues that breaking the shared rules lands everyone back in a war where no one can trust anyone, which is the contract argument.",
      "Exam questions often hide theories inside ordinary reasons like these. Look for the test each person is using.",
    ],
  },
  {
    t: XT,
    q: "Ethical egoism (Chapter 6) says each person ought to pursue their own interest exclusively. Feminist ethics models the person as **relational**. What would a care ethicist say is mistaken in egoism's picture of a person?",
    c: [
      "It treats the self as independent, when every person exists through relationships of dependency and care",
      "It treats the self as too dependent on others, when people are naturally self-sufficient individuals",
      "It treats the self as rational, when care ethics holds that people never act for reasons at all",
      "It treats the self as equal to others, when care ethics holds that women's interests count for more",
    ],
    e: [
      "The report's comparison: traditional ethics pictures an independent, rational individual; feminist ethics pictures a relational person who depends on others. Egoism takes the independent self to the extreme.",
      "The last choice misrepresents feminist ethics, which aims to count everyone's experience.",
    ],
  },
];
