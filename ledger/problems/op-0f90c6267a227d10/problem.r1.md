---
id: "01MA4T94FC1XWHFQ3A17Q4XYTB"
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
areaIds: ["quantum-algorithms"]
topicIds: ["quantum-linear-algebra"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Full rank of the average mixing matrix on primitive distance-regular graphs"
aliases: ["op-0f90c6267a227d10","op_0f90c6267a227d10","01MA4T94FC1XWHFQ3A17Q4XYTB"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_0f90c6267a227d10.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_0f90c6267a227d10","ulid":"01MA4T94FC1XWHFQ3A17Q4XYTB","aliases":["op_0f90c6267a227d10","01MA4T94FC1XWHFQ3A17Q4XYTB","op-0f90c6267a227d10"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.580Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["quantum-linear-algebra"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Full rank of the average mixing matrix on primitive distance-regular graphs","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Quantum linear algebra"],"statement":"Is the average mixing matrix of every finite primitive distance-regular graph on at least\nthree vertices nonsingular? Take a connected simple undirected graph of diameter $D$.\nDistance regularity means that, for vertices $x,y$ at distance $i$, the number of\nneighbors of $y$ at distance $j$ from $x$ depends only on $i,j$. Primitivity requires that\nthe graph joining vertices at distance exactly $j$ be connected for every $1\\leq j\\leq D$.\nWrite the adjacency matrix as $A=\\sum_r\\theta_r E_r$, with distinct eigenvalues $\\theta_r$\nand orthogonal spectral projectors $E_r$. The average mixing matrix is $M:=\\sum_r E_r\\circ\nE_r$, where $\\circ$ denotes entrywise multiplication.","source":"This is Open Problem 4.1 in the average mixing discussion of\n\\sourcecite{ref:227d10-source1}{CG24}.","progress":["As explained in \\sourcecite{ref:227d10-source1}{CG24}, $M$ is positive semidefinite and is\nthe long-time average of the entrywise transition probabilities of the continuous-time\nwalk $e^{-itA}$."],"references":[{"key":"CG24","label":"ref:227d10-source1","tex":"G. Coutinho and K. Guo,\n  “Selected Open Problems in Continuous-Time Quantum Walks,” (2024).\n  \\href{https://arxiv.org/abs/2404.02236v1}{arXiv:2404.02236v1}.\n  \\href{https://doi.org/10.48550/arXiv.2404.02236}{doi:10.48550/arXiv.2404.02236}."}],"comment":"A zero eigenvalue would prevent recovery of all initial classical distributions from their\naveraged outputs. A counterexample must satisfy all distance-graph connectivity\nconditions.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is Open Problem 4.1 in the average mixing discussion of [CG24](https://doi.org/10.48550/arXiv.2404.02236).

## Progress

As explained in [CG24](https://doi.org/10.48550/arXiv.2404.02236), $M$ is positive semidefinite and is the long-time average of the entrywise transition probabilities of the continuous-time walk $e^{-itA}$.

## Comment

A zero eigenvalue would prevent recovery of all initial classical distributions from their averaged outputs. A counterexample must satisfy all distance-graph connectivity conditions.

## References

**CG24** G. Coutinho and K. Guo, “Selected Open Problems in Continuous-Time Quantum Walks,” (2024). [arXiv:2404.02236v1](https://arxiv.org/abs/2404.02236v1). [doi:10.48550/arXiv.2404.02236](https://doi.org/10.48550/arXiv.2404.02236).
