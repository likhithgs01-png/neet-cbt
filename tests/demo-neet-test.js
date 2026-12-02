window.NEET_TESTS.push({
  id: "demo-neet-01",
  title: "Demo NEET Mini Test (Sample Check)",
  durationMinutes: 180,
  questions: [
    {
      subject: "Physics",
      question: "A particle moves along a straight line such that its displacement at any time $t$ is given by $s = t^3 - 6t^2 + 3t + 4$ metres. The velocity when the acceleration is zero is:",
      options: ["$3\\text{ m/s}$", "$-12\\text{ m/s}$", "$42\\text{ m/s}$", "$-9\\text{ m/s}$"],
      answer: 3,
      explanation: "Velocity $v = \\frac{ds}{dt} = 3t^2 - 12t + 3$. Acceleration $a = \\frac{dv}{dt} = 6t - 12$. Setting $a = 0 \\Rightarrow t = 2\\text{ s}$. At $t = 2\\text{ s}$, $v = 3(4) - 12(2) + 3 = -9\\text{ m/s}$."
    },
    {
      subject: "Chemistry",
      question: "Which of the following species has the highest bond order?",
      options: ["$\\text{O}_2$", "$\\text{O}_2^+$", "$\\text{O}_2^-$", "$\\text{O}_2^{2-}$"],
      answer: 1,
      explanation: "According to Molecular Orbital Theory, bond orders are: $\\text{O}_2 = 2.0$, $\\text{O}_2^+ = 2.5$, $\\text{O}_2^- = 1.5$, and $\\text{O}_2^{2-} = 1.0$. Hence $\\text{O}_2^+$ has the highest bond order."
    },
    {
      subject: "Botany",
      question: "In which stage of Meiosis I does crossing over take place?",
      options: ["Leptotene", "Zygotene", "Pachytene", "Diplotene"],
      answer: 2,
      explanation: "Crossing over (exchange of genetic material between non-sister chromatids of homologous chromosomes) occurs during the Pachytene stage of Prophase I, mediated by the enzyme recombinase."
    },
    {
      subject: "Zoology",
      question: "Which of the following antibodies is most abundant in colostrum and provides passive immunity to the newborn?",
      options: ["IgG", "IgA", "IgM", "IgE"],
      answer: 1,
      explanation: "Yellowish fluid colostrum secreted by the mother during the initial days of lactation has abundant IgA antibodies to protect the infant."
    }
  ]
});
