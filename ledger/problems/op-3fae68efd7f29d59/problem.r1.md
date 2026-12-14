---
id: "01M91W5DJVRCCATQVHJ6TMXVAA"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-05T03:55:07.355Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["classical-capacity","quantum-coding-theory"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Simultaneous message identification versus transmission"
aliases: ["op-3fae68efd7f29d59","op_3fae68efd7f29d59","01M91W5DJVRCCATQVHJ6TMXVAA"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_3fae68efd7f29d59.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_3fae68efd7f29d59","ulid":"01M91W5DJVRCCATQVHJ6TMXVAA","aliases":["op_3fae68efd7f29d59","01M91W5DJVRCCATQVHJ6TMXVAA","op-3fae68efd7f29d59"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:43.867Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["classical-capacity","quantum-coding-theory"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Simultaneous message identification versus transmission","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Classical capacity","Quantum coding theory"],"statement":"Let $\\mathcal N$ be a completely positive, trace-preserving map from a finite-dimensional input system $A$ to a finite-dimensional output system $B$. Alice and Bob use $\\mathcal N$ independently $n$ times, without shared resources or an auxiliary communication channel. Alice may encode each label $i\\in\\{1,\\ldots,M_n\\}$ in an arbitrary density operator $\\rho_i$ on $A^{\\otimes n}$, including a mixed state or a state entangled across uses. Bob receives $\\sigma_i:=\\mathcal N^{\\otimes n}(\\rho_i)$.\n\nIn simultaneous identification, Bob wants to answer a query about whether label $j$ was sent. He performs one measurement $\\{F_y\\}_y$ on $B^{\\otimes n}$, with $F_y\\succeq0$ and $\\sum_y F_y=I$. The query changes only how he processes the outcome. If he answers yes to query $j$ with probability $q_j(y)$ given outcome $y$, the corresponding acceptance effect is $D_j:=\\sum_y q_j(y)F_y$. Equation~\\eqref{eq:q03-errors} gives the largest probabilities of rejecting a correct label and accepting a wrong label, respectively.\n\\begin{equation}\n\\alpha_n:=\\max_i\\bigl(1-\\operatorname{Tr}(\\sigma_iD_i)\\bigr),\n\\qquad\n\\beta_n:=\\max_{i\\ne j}\\operatorname{Tr}(\\sigma_iD_j).\n\\label{eq:q03-errors}\n\\end{equation}\nThe simultaneous identification capacity $C_{\\mathrm{ID}}^{\\mathrm{sim}}(\\mathcal N)$ is the supremum of positive rates $r$ for which a sequence of codes with $M_n\\geq2$ satisfies $\\lim_{n\\to\\infty}\\alpha_n=\\lim_{n\\to\\infty}\\beta_n=0$ and $\\liminf_{n\\to\\infty}n^{-1}\\log_2\\log_2 M_n\\geq r$. Its value is defined to be zero if no positive rate is achievable.\n\nFor ordinary unassisted classical transmission, the decoder must recover the entire label. Its capacity $C(\\mathcal N)$ is the supremum of achievable rates measured by $n^{-1}\\log_2 M_n$ with vanishing decoding error for a uniform label. Does $C_{\\mathrm{ID}}^{\\mathrm{sim}}(\\mathcal N)=C(\\mathcal N)$ hold for every finite-dimensional memoryless quantum channel?","source":"Löber introduced simultaneous identification for quantum channels. Colomer, Deppe, Boche and Winter explicitly ask whether its capacity coincides with the ordinary transmission capacity \\sourcecite{ref:q03-lob99}{Lob99} \\sourcecite{ref:q03-cdbw24}{CDBW24}.","progress":["A transmission code gives a simultaneous identification code at the same asymptotic rate. Colomer and coauthors proved that pure codewords attain the full simultaneous identification capacity \\sourcecite{ref:q03-cdbw24}{CDBW24}.","Singh proved a strong converse at the entanglement-assisted transmission capacity for general identification codes. That upper bound can exceed the unassisted transmission capacity \\sourcecite{ref:q03-sin26}{Sin26}."],"references":[{"key":"Lob99","label":"ref:q03-lob99","tex":"Peter Löber, \\emph{Quantum Channels and Simultaneous ID Coding}. Preprint (1999). \\href{https://arxiv.org/abs/quant-ph/9907019}{arXiv:quant-ph/9907019}."},{"key":"CDBW24","label":"ref:q03-cdbw24","tex":"Pau Colomer, Christian Deppe, Holger Boche, and Andreas Winter, \\emph{Zero-entropy encoders and simultaneous decoders in identification via quantum channels}. Preprint (2024). \\href{https://arxiv.org/abs/2402.09116}{arXiv:2402.09116}."},{"key":"Sin26","label":"ref:q03-sin26","tex":"Satvik Singh, \\emph{The entanglement-assisted transmission capacity is a strong converse bound for identification}. Preprint (2026). \\href{https://arxiv.org/abs/2608.11000}{arXiv:2608.11000}."}],"comment":"A converse at the unassisted transmission capacity, or a channel with a strict simultaneous identification advantage, would decide the equality.","contributors":[]}}
---
## Source

Löber introduced simultaneous identification for quantum channels. Colomer, Deppe, Boche and Winter explicitly ask whether its capacity coincides with the ordinary transmission capacity [Lob99](https://arxiv.org/abs/quant-ph/9907019) [CDBW24](https://arxiv.org/abs/2402.09116).

## Progress

A transmission code gives a simultaneous identification code at the same asymptotic rate. Colomer and coauthors proved that pure codewords attain the full simultaneous identification capacity [CDBW24](https://arxiv.org/abs/2402.09116).

Singh proved a strong converse at the entanglement-assisted transmission capacity for general identification codes. That upper bound can exceed the unassisted transmission capacity [Sin26](https://arxiv.org/abs/2608.11000).

## Comment

A converse at the unassisted transmission capacity, or a channel with a strict simultaneous identification advantage, would decide the equality.

## References

**Lob99** Peter Löber, *Quantum Channels and Simultaneous ID Coding*. Preprint (1999). [arXiv:quant-ph/9907019](https://arxiv.org/abs/quant-ph/9907019).

**CDBW24** Pau Colomer, Christian Deppe, Holger Boche, and Andreas Winter, *Zero-entropy encoders and simultaneous decoders in identification via quantum channels*. Preprint (2024). [arXiv:2402.09116](https://arxiv.org/abs/2402.09116).

**Sin26** Satvik Singh, *The entanglement-assisted transmission capacity is a strong converse bound for identification*. Preprint (2026). [arXiv:2608.11000](https://arxiv.org/abs/2608.11000).
