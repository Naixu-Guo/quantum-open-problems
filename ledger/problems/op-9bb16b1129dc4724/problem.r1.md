---
id: "01MA4T93MT218GYPSR0PXAWZ4W"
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
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-separability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Two-qutrit de Finetti error with a square-root cutoff on partial transposes"
aliases: ["op-9bb16b1129dc4724","op_9bb16b1129dc4724","01MA4T93MT218GYPSR0PXAWZ4W"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_9bb16b1129dc4724.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_9bb16b1129dc4724","ulid":"01MA4T93MT218GYPSR0PXAWZ4W","aliases":["op_9bb16b1129dc4724","01MA4T93MT218GYPSR0PXAWZ4W","op-9bb16b1129dc4724"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.730Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-separability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Two-qutrit de Finetti error with a square-root cutoff on partial transposes","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum separability"],"statement":"What is the asymptotic order of the worst-case trace-norm distance $\\Delta_n$ to\nseparability for the two-qutrit marginals defined below?\n\nFor each positive integer $n$, let $A_1,\\ldots,A_n,B_1,\\ldots,B_n$ be copies of\n$\\mathbb{C}^3$. Let $\\mathcal{E}_n$ consist of density operators $X$ on their tensor\nproduct that are invariant under independent permutations of the $A$ systems and of the\n$B$ systems and satisfy the following condition. For every subset $S$ of the $A$ systems\nwith $|S|\\leq\\lfloor\\sqrt n\\rfloor$, require $X^{T_S}\\succeq 0$, where $T_S$ denotes\ntransposition in the standard basis on just the factors in $S$. No support condition on\nthe symmetric subspaces is imposed.\n\nWrite $X_{A_1B_1}$ for the marginal obtained by tracing out all other factors and let\n$\\mathrm{Sep}$ be the convex hull of product density operators on $A_1\\otimes B_1$. Define\n$\\Delta_n:=\\max_{X\\in\\mathcal{E}_n}\\min_{\\sigma\\in\\mathrm{Sep}}\\lVert\nX_{A_1B_1}-\\sigma\\rVert_1$, where $\\lVert M\\rVert_1:=\\operatorname{Tr}\\sqrt{M^\\dagger M}$.\nA resolution gives matching upper and lower bounds up to positive constants independent of\n$n$ as $n$ tends to infinity.","source":"Zeiss and Berta \\sourcecite{ref:dc4724-source1}{ZB26}, equation (1) and Section 5.1 after\nProposition 2, single out exactly this example in the open sublinear regime.","progress":["For this two-qutrit case Zeiss and Berta report $\\Delta_n=\\Omega(n^{-5/2})$ and\n$\\Delta_n=O(n^{-2})$. The upper bound follows by retaining $2\\lfloor\\sqrt n\\rfloor$ copies\non the first side for sufficiently large $n$ and applying their equation (12)\n\\sourcecite{ref:dc4724-source1}{ZB26}."],"references":[{"key":"ZB26","label":"ref:dc4724-source1","tex":"J. A. Zeiss and M. Berta,\n  “The Power of PPT in Quantum de Finetti Theorems,” (2026).\n  \\href{https://arxiv.org/abs/2612.25029v1}{arXiv:2612.25029v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.25029}{doi:10.48550/arXiv.2612.25029}."}],"comment":"The local dimensions stay fixed as $n$ grows. Proposition 2 allows dimensions that depend\non a fixed transpose cutoff, so substituting a growing cutoff there does not settle the\nproposed case.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

Zeiss and Berta [ZB26](https://doi.org/10.48550/arXiv.2612.25029), equation (1) and Section 5.1 after Proposition 2, single out exactly this example in the open sublinear regime.

## Progress

For this two-qutrit case Zeiss and Berta report $\Delta_n=\Omega(n^{-5/2})$ and $\Delta_n=O(n^{-2})$. The upper bound follows by retaining $2\lfloor\sqrt n\rfloor$ copies on the first side for sufficiently large $n$ and applying their equation (12) [ZB26](https://doi.org/10.48550/arXiv.2612.25029).

## Comment

The local dimensions stay fixed as $n$ grows. Proposition 2 allows dimensions that depend on a fixed transpose cutoff, so substituting a growing cutoff there does not settle the proposed case.

## References

**ZB26** J. A. Zeiss and M. Berta, “The Power of PPT in Quantum de Finetti Theorems,” (2026). [arXiv:2612.25029v1](https://arxiv.org/abs/2612.25029v1). [doi:10.48550/arXiv.2612.25029](https://doi.org/10.48550/arXiv.2612.25029).
