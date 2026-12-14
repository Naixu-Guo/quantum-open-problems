---
id: "01M91W5DMKJW5X57HY6EVYZ0RB"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["classical-capacity","quantum-channel-structure"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DJ0RRKXB6SBD7RSXKMJ","01M20868D5Z2B0W2KKC7QGRGRR"]
title: "Highest depolarizing noise admitting a classical feedback advantage"
aliases: ["op-4971360439c39226","op_4971360439c39226","01M91W5DMKJW5X57HY6EVYZ0RB"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_4971360439c39226.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_4971360439c39226","ulid":"01M91W5DMKJW5X57HY6EVYZ0RB","aliases":["op_4971360439c39226","01M91W5DMKJW5X57HY6EVYZ0RB","op-4971360439c39226"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:43.923Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["classical-capacity","quantum-channel-structure"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DJ0RRKXB6SBD7RSXKMJ","01M20868D5Z2B0W2KKC7QGRGRR"]},"title":"Highest depolarizing noise admitting a classical feedback advantage","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Classical capacity","Quantum channel structure"],"statement":"Alice sends classical messages through a memoryless qubit depolarizing channel. On an input state $\\rho$, one use acts as $\\mathcal D_p(\\rho):=(1-p)\\rho+pI_2/2$, where $p$ is the probability of replacing the input with the maximally mixed qubit state $I_2/2$.\n\nIn a code using the channel $n$ times, Alice is given a uniform message $m\\in\\{1,\\ldots,M_n\\}$. The parties start without shared entanglement. They can retain local quantum memories, and Bob may send unlimited noiseless classical feedback to Alice between channel uses. Alice can adapt later inputs to this feedback. Her only forward communication is through $\\mathcal D_p$. After the last use, Bob produces an estimate $\\widehat m$. The average decoding error is $\\varepsilon_n:=\\Pr\\{\\widehat m\\ne m\\}$.\n\nLet $C_{\\leftarrow}(p)$ be the supremum of rates $r$ in bits per channel use for which such codes satisfy $\\lim_{n\\to\\infty}\\varepsilon_n=0$ and $\\liminf_{n\\to\\infty}n^{-1}\\log_2 M_n\\geq r$. Without feedback, the classical capacity is $C(p)=1-h_2(p/2)$, where $h_2(x):=-x\\log_2 x-(1-x)\\log_2(1-x)$ is the binary entropy with $0\\log_2 0:=0$.\n\nThe threshold for a strict feedback advantage is\n\\begin{equation}\np_*:=\\sup\\bigl(\\{0\\}\\cup\\{p\\in(0,2/3):C_{\\leftarrow}(p)>C(p)\\}\\bigr).\n\\label{eq:q07-threshold}\n\\end{equation}\nIncluding zero sets $p_*=0$ when no noise level in $(0,2/3)$ gives such an advantage.\nWhat is the value of $p_*$ for this channel?","source":"Ding and coauthors asked whether classical feedback can increase the classical capacity of the qubit depolarizing channel. The supremum specifies the largest noise level at which an advantage is possible \\sourcecite{ref:q07-dkq23}{DKQ23}.","progress":["King determined the unassisted capacity. In the entanglement-breaking range $2/3\\leq p\\leq1$, feedback leaves it unchanged \\sourcecite{ref:q07-king02}{King02} \\sourcecite{ref:q07-dkq23}{DKQ23}.","Wilde obtained a tighter converse for the feedback-assisted rate. At $p=1/2$ the upper bound still exceeds the rate achieved without feedback \\sourcecite{ref:q07-wil26}{Wil26}."],"references":[{"key":"DKQ23","label":"ref:q07-dkq23","tex":"Dawei Ding, Sumeet Khatri, Yihui Quek, Peter W. Shor, Xin Wang, and Mark M. Wilde, \\emph{Bounding the forward classical capacity of bipartite quantum channels}. IEEE Transactions on Information Theory, Volume 69, Issue 5, Pages 3034--3061, May 2023. \\href{https://arxiv.org/abs/2010.01058}{arXiv:2010.01058}. \\href{https://doi.org/10.1109/TIT.2022.3233924}{doi:10.1109/TIT.2022.3233924}."},{"key":"King02","label":"ref:q07-king02","tex":"C. King, ``The Capacity of the Quantum Depolarizing Channel,'' \\emph{IEEE Transactions on Information Theory} \\textbf{49}, 221--229 (2003). \\href{https://doi.org/10.1109/TIT.2002.806153}{doi:10.1109/TIT.2002.806153}; \\href{https://arxiv.org/abs/quant-ph/0204172}{arXiv:quant-ph/0204172}."},{"key":"Wil26","label":"ref:q07-wil26","tex":"Mark M. Wilde, \\emph{Entanglement-of-formation potentials for feedback-assisted classical communication and randomness distillation}. Preprint (2026). \\href{https://arxiv.org/abs/2610.04831}{arXiv:2610.04831}."}],"comment":"A strict advantage at any noise level in the specified interval would make the supremum positive.","contributors":[]}}
---
## Source

Ding and coauthors asked whether classical feedback can increase the classical capacity of the qubit depolarizing channel. The supremum specifies the largest noise level at which an advantage is possible [DKQ23](https://doi.org/10.1109/TIT.2022.3233924).

## Progress

King determined the unassisted capacity. In the entanglement-breaking range $2/3\leq p\leq1$, feedback leaves it unchanged [King02](https://doi.org/10.1109/TIT.2002.806153) [DKQ23](https://doi.org/10.1109/TIT.2022.3233924).

Wilde obtained a tighter converse for the feedback-assisted rate. At $p=1/2$ the upper bound still exceeds the rate achieved without feedback [Wil26](https://arxiv.org/abs/2610.04831).

## Comment

A strict advantage at any noise level in the specified interval would make the supremum positive.

## References

**DKQ23** Dawei Ding, Sumeet Khatri, Yihui Quek, Peter W. Shor, Xin Wang, and Mark M. Wilde, *Bounding the forward classical capacity of bipartite quantum channels*. IEEE Transactions on Information Theory, Volume 69, Issue 5, Pages 3034–3061, May 2023. [arXiv:2010.01058](https://arxiv.org/abs/2010.01058). [doi:10.1109/TIT.2022.3233924](https://doi.org/10.1109/TIT.2022.3233924).

**King02** C. King, “The Capacity of the Quantum Depolarizing Channel,” *IEEE Transactions on Information Theory* **49**, 221–229 (2003). [doi:10.1109/TIT.2002.806153](https://doi.org/10.1109/TIT.2002.806153); [arXiv:quant-ph/0204172](https://arxiv.org/abs/quant-ph/0204172).

**Wil26** Mark M. Wilde, *Entanglement-of-formation potentials for feedback-assisted classical communication and randomness distillation*. Preprint (2026). [arXiv:2610.04831](https://arxiv.org/abs/2610.04831).
