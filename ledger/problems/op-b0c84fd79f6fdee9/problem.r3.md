---
id: "01M91W5DVWZCH0J5STNWRWK318"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T22:51:47.576Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-complexity"]
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DWNDRN2HSPQW5PDERG6","01M91W5DXFF5S517C6TZ7DY2FH"]
title: "BPP versus BQP"
aliases: ["op-b0c84fd79f6fdee9","op_b0c84fd79f6fdee9","01M91W5DVWZCH0J5STNWRWK318"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_b0c84fd79f6fdee9.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_b0c84fd79f6fdee9","ulid":"01M91W5DVWZCH0J5STNWRWK318","aliases":["op_b0c84fd79f6fdee9","01M91W5DVWZCH0J5STNWRWK318","op-b0c84fd79f6fdee9"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.156Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-complexity"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DWNDRN2HSPQW5PDERG6","01M91W5DXFF5S517C6TZ7DY2FH"]},"title":"BPP versus BQP","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Computational complexity and computability"],"statement":"Does $\\mathsf{BPP}=\\mathsf{BQP}$ hold for total decision languages without an oracle?\n\nThe equality asserts that every language decidable by a uniform polynomial-time quantum algorithm with error at most $1/3$ on every input also admits a randomized polynomial-time classical algorithm with the same error guarantee.","source":"Bernstein and Vazirani introduced $\\mathsf{BQP}$ and compared its computational power with that of $\\mathsf{BPP}$ \\sourcecite{ref:cc27-bv97}{BV97}.","progress":["A quantum computer can sample random bits and simulate a classical randomized computation, so $\\mathsf{BPP}\\subseteq\\mathsf{BQP}$ \\sourcecite{ref:cc27-bv97}{BV97}. Shor’s factoring algorithm gives a quantum polynomial-time procedure to decide whether an integer $N$ has a divisor $d$ in the interval $2\\leq d\\leq K$, for a given bound $K$ \\sourcecite{ref:cc27-sho97}{Sho97}. It is open whether the same problem has a randomized polynomial-time algorithm.","Raz and Tal constructed an oracle $O$ for which $\\mathsf{BQP}^{O}\\not\\subseteq\\mathsf{PH}^{O}$ \\sourcecite{ref:cc27-rt18}{RT18}. Bouland and coauthors constructed an oracle relative to which $\\mathsf{BQP}$ contains a language outside $\\mathsf{IP}$ \\sourcecite{ref:cc27-bhnst26}{BHNST26}."],"references":[{"key":"BV97","label":"ref:cc27-bv97","tex":"E. Bernstein and U. Vazirani, ``Quantum Complexity Theory,'' \\emph{SIAM Journal on Computing} \\textbf{26}, 1411--1473 (1997). \\href{https://doi.org/10.1137/S0097539796300921}{doi:10.1137/S0097539796300921}."},{"key":"Sho97","label":"ref:cc27-sho97","tex":"Peter W. Shor, “Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer,” \\emph{SIAM Journal on Computing} 26, 1484–1509 (1997). \\href{https://arxiv.org/abs/quant-ph/9508027}{arXiv:quant-ph/9508027}."},{"key":"RT18","label":"ref:cc27-rt18","tex":"Ran Raz and Avishay Tal, “Oracle Separation of BQP and PH,” Electronic Colloquium on Computational Complexity, TR18-107 (2018). \\href{https://eccc.weizmann.ac.il/report/2018/107/}{ECCC report}."},{"key":"BHNST26","label":"ref:cc27-bhnst26","tex":"Adam Bouland, Andrew Huang, Anand Natarajan, Itay Shalit, and Avishay Tal, “$\\mathsf{BQP}\\subseteq\\mathsf{IP}$ Does Not Relativize,” preprint (2026). \\href{https://arxiv.org/abs/2609.25680}{arXiv:2609.25680}."}],"comment":"A separation for ordinary languages would require an unconditional lower bound against all randomized polynomial-time algorithms for at least one language in $\\mathsf{BQP}$.","contributors":[]}}
---
## Source

Bernstein and Vazirani introduced $\mathsf{BQP}$ and compared its computational power with that of $\mathsf{BPP}$ [BV97](https://doi.org/10.1137/S0097539796300921).

## Progress

A quantum computer can sample random bits and simulate a classical randomized computation, so $\mathsf{BPP}\subseteq\mathsf{BQP}$ [BV97](https://doi.org/10.1137/S0097539796300921). Shor’s factoring algorithm gives a quantum polynomial-time procedure to decide whether an integer $N$ has a divisor $d$ in the interval $2\leq d\leq K$, for a given bound $K$ [Sho97](https://arxiv.org/abs/quant-ph/9508027). It is open whether the same problem has a randomized polynomial-time algorithm.

Raz and Tal constructed an oracle $O$ for which $\mathsf{BQP}^{O}\not\subseteq\mathsf{PH}^{O}$ [RT18](https://eccc.weizmann.ac.il/report/2018/107/). Bouland and coauthors constructed an oracle relative to which $\mathsf{BQP}$ contains a language outside $\mathsf{IP}$ [BHNST26](https://arxiv.org/abs/2609.25680).

## Comment

A separation for ordinary languages would require an unconditional lower bound against all randomized polynomial-time algorithms for at least one language in $\mathsf{BQP}$.

## References

**BV97** E. Bernstein and U. Vazirani, “Quantum Complexity Theory,” *SIAM Journal on Computing* **26**, 1411–1473 (1997). [doi:10.1137/S0097539796300921](https://doi.org/10.1137/S0097539796300921).

**Sho97** Peter W. Shor, “Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer,” *SIAM Journal on Computing* 26, 1484–1509 (1997). [arXiv:quant-ph/9508027](https://arxiv.org/abs/quant-ph/9508027).

**RT18** Ran Raz and Avishay Tal, “Oracle Separation of BQP and PH,” Electronic Colloquium on Computational Complexity, TR18-107 (2018). [ECCC report](https://eccc.weizmann.ac.il/report/2018/107/).

**BHNST26** Adam Bouland, Andrew Huang, Anand Natarajan, Itay Shalit, and Avishay Tal, “$\mathsf{BQP}\subseteq\mathsf{IP}$ Does Not Relativize,” preprint (2026). [arXiv:2609.25680](https://arxiv.org/abs/2609.25680).
