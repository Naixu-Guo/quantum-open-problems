---
id: "01MA4T93K44MABNP39XZ6NXDJ0"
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
topicIds: ["entanglement-distillation","bound-entanglement"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Minimum overlap with a tensor power of a complementary entangled projection"
aliases: ["op-d7f21d8e16ddf58d","op_d7f21d8e16ddf58d","01MA4T93K44MABNP39XZ6NXDJ0"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_d7f21d8e16ddf58d.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_d7f21d8e16ddf58d","ulid":"01MA4T93K44MABNP39XZ6NXDJ0","aliases":["op_d7f21d8e16ddf58d","01MA4T93K44MABNP39XZ6NXDJ0","op-d7f21d8e16ddf58d"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.676Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["entanglement-distillation","bound-entanglement"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Minimum overlap with a tensor power of a complementary entangled projection","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Entanglement distillation","Bound entanglement"],"statement":"For all integers $d\\geq3$ and $n\\geq1$, is the minimum of $\\langle v|(I-\\Phi_d)^{\\otimes\nn}|v\\rangle$ over unit vectors $\\ket{v}$ of Schmidt rank at most two equal to\n$(1-2/d)(1-1/d)^{n-1}$? Each factor acts on a pair $A_i B_i$ of $d$-dimensional systems,\n$I$ is the identity on a pair, and $\\Phi_d:=\\ket{\\phi_d}\\bra{\\phi_d}$ for\n$\\ket{\\phi_d}:=d^{-1/2}\\sum_{j=0}^{d-1}\\ket{j}\\otimes\\ket{j}$. The rank is the number of\nnonzero Schmidt coefficients across all the $A$ systems versus all the $B$ systems\ntogether.","source":"The supplement to \\sourcecite{ref:ddf58d-source1}{DBH26} states this minimum in Open\nProblem S5 and Conjecture S1. Equation (S50) gives a related partial-trace inequality.","progress":["The candidate value in \\sourcecite{ref:ddf58d-source1}{DBH26} is attained by\n$(\\ket{00}+\\ket{11})/\\sqrt{2}$ on the first pair and $\\ket{00}$ on each other pair."],"references":[{"key":"DBH26","label":"ref:ddf58d-source1","tex":"S. Das, S. B\\\"auml, and K. Horodecki, ``The composition of any two PPT\n  channels is key breaking,'' arXiv:2612.02372v1 (2026), preliminary\n  preprint, 1 December 2026.\n  \\href{https://arxiv.org/abs/2612.02372v1}{arXiv:2612.02372v1}."}],"comment":"The missing direction is a lower bound for vectors with correlations between copies. The\noptimization fixes a projector and a copy number, whereas the related\n\\href{https://qiqc-op.com/problem/op_74c4ffb5b042baf2/}{bound entanglement question} asks\nfor a state undistillable at every copy number. At the\n\\href{https://qiqc-op.com/problem/op_fc663252f5664f40/}{Werner endpoint} the corresponding\ntensor factor is proportional to $I-(d/2)\\Phi_d$, which has a negative eigenvalue.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The supplement to [DBH26](https://arxiv.org/abs/2612.02372v1) states this minimum in Open Problem S5 and Conjecture S1. Equation (S50) gives a related partial-trace inequality.

## Progress

The candidate value in [DBH26](https://arxiv.org/abs/2612.02372v1) is attained by $(\ket{00}+\ket{11})/\sqrt{2}$ on the first pair and $\ket{00}$ on each other pair.

## Comment

The missing direction is a lower bound for vectors with correlations between copies. The optimization fixes a projector and a copy number, whereas the related [bound entanglement question](https://qiqc-op.com/problem/op_74c4ffb5b042baf2/) asks for a state undistillable at every copy number. At the [Werner endpoint](https://qiqc-op.com/problem/op_fc663252f5664f40/) the corresponding tensor factor is proportional to $I-(d/2)\Phi_d$, which has a negative eigenvalue.

## References

**DBH26** S. Das, S. Bäuml, and K. Horodecki, “The composition of any two PPT channels is key breaking,” arXiv:2612.02372v1 (2026), preliminary preprint, 1 December 2026. [arXiv:2612.02372v1](https://arxiv.org/abs/2612.02372v1).
