---
id: "01MA4T94K74WJTZ3QRNEJZBW3A"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T14:59:43.253Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-learning-and-tomography"]
topicIds: ["quantum-hypothesis-testing"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Optimal block measurements for testing fermionic Gaussian perturbations"
aliases: ["op-036aca09dbffed59","op_036aca09dbffed59","01MA4T94K74WJTZ3QRNEJZBW3A"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_036aca09dbffed59.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_036aca09dbffed59","ulid":"01MA4T94K74WJTZ3QRNEJZBW3A","aliases":["op_036aca09dbffed59","01MA4T94K74WJTZ3QRNEJZBW3A","op-036aca09dbffed59"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.703Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-learning-and-tomography"],"topicIds":["quantum-hypothesis-testing"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Optimal block measurements for testing fermionic Gaussian perturbations","status":"Unsolved","fields":["Quantum Learning and Tomography"],"topics":["Quantum hypothesis testing"],"statement":"Can nonadaptive measurements on blocks of at most $k$ copies test the maximally mixed\nstate of $m$ fermionic modes against quadratic Gibbs perturbations with\n$O(m^{3/2}/(\\sqrt{k}\\,r^2))$ copies? Let $m\\geq2$, $1\\leq k\\leq m$ and $0<r\\leq0.2/\\sqrt\nm$. On a $2^m$-dimensional space take fixed Hermitian Majorana operators\n$c_1,\\ldots,c_{2m}$ satisfying $c_ac_b+c_bc_a=2\\delta_{ab}I$. The null state is $I/2^m$\nand the alternatives are $\\rho_\\theta:=e^{H_\\theta}/\\operatorname{Tr}(e^{H_\\theta})$,\nwhere $H_\\theta:=\\sum_{a<b}\\theta_{ab}i c_ac_b$ with real coefficients satisfying\n$\\sum_{a<b}\\theta_{ab}^2=r^2$. Each error probability must be at most $1/3$ uniformly in\nthe alternative. Block measurements may share classical randomness and use independent\nancillas, with no quantum memory or adaptive choice across blocks. A classical decision\nmay use all outcomes.","source":"See Problem 3.1, Conjecture 7.1 and Appendix I of \\sourcecite{ref:ffed59-source1}{Rub26}.","progress":["Theorem 4.12 of \\sourcecite{ref:ffed59-source1}{Rub26} gives a lower bound of the\nindicated order. The single-copy measurement case has a matching upper bound."],"references":[{"key":"Rub26","label":"ref:ffed59-source1","tex":"R. Rubin,\n  “What joint measurements buy in testing and estimating invariants of fermionic Gaussian states,” (2026).\n  \\href{https://arxiv.org/abs/2612.19191v2}{arXiv:2612.19191v2}.\n  \\href{https://doi.org/10.48550/arXiv.2612.19191}{doi:10.48550/arXiv.2612.19191}."}],"comment":"A fully collective measurement using more than $k$ copies in one block falls outside the\nmodel even when $k=m$. The\n\\href{https://qiqc-op.com/problem/op_91c81ca77b99eebf/}{single-copy tomography problem}\nasks for a full state estimate. This test allows joint measurements in bounded blocks.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

See Problem 3.1, Conjecture 7.1 and Appendix I of [Rub26](https://doi.org/10.48550/arXiv.2612.19191).

## Progress

Theorem 4.12 of [Rub26](https://doi.org/10.48550/arXiv.2612.19191) gives a lower bound of the indicated order. The single-copy measurement case has a matching upper bound.

## Comment

A fully collective measurement using more than $k$ copies in one block falls outside the model even when $k=m$. The [single-copy tomography problem](https://qiqc-op.com/problem/op_91c81ca77b99eebf/) asks for a full state estimate. This test allows joint measurements in bounded blocks.

## References

**Rub26** R. Rubin, “What joint measurements buy in testing and estimating invariants of fermionic Gaussian states,” (2026). [arXiv:2612.19191v2](https://arxiv.org/abs/2612.19191v2). [doi:10.48550/arXiv.2612.19191](https://doi.org/10.48550/arXiv.2612.19191).
