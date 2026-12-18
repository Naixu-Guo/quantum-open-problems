---
id: "01MA4T95WXW0GFWP1WV9NNXA9K"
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
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A weight-independent query bound for exact minimum-weight triangle search"
aliases: ["op-f39037ea277bb8be","op_f39037ea277bb8be","01MA4T95WXW0GFWP1WV9NNXA9K"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_f39037ea277bb8be.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_f39037ea277bb8be","ulid":"01MA4T95WXW0GFWP1WV9NNXA9K","aliases":["op_f39037ea277bb8be","01MA4T95WXW0GFWP1WV9NNXA9K","op-f39037ea277bb8be"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.037Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A weight-independent query bound for exact minimum-weight triangle search","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Computational complexity and computability"],"statement":"Can a quantum algorithm find a minimum-weight triangle in a weighted graph on $n$ vertices\nwith $O(n^{5/4})$ queries uniformly in the weight range? The graph is simple and\nundirected. Each edge has an integer weight from $1$ to $M$, where $M\\geq2$, and a missing\nedge has a separate infinity symbol. A query on a vertex pair XORs the complete binary\nencoding of its weight or missing-edge symbol into an answer register, coherently on\nsuperpositions. On every input the algorithm must, with probability at least $2/3$, return\nthree mutually adjacent vertices minimizing the sum of the three edge weights together\nwith that sum, or correctly report that no triangle exists. Only oracle calls are charged.","source":"The dependence on $M$ is raised in Sections 1.1 and 8 of\n\\sourcecite{ref:7bb8be-source1}{Goy26} following Corollary 2.","progress":["The threshold search of \\sourcecite{ref:7bb8be-source1}{Goy26} uses $O(n^{5/4})$ queries\nindependently of $M$. Binary search yields an optimization bound of $O(n^{5/4}\\log M)$."],"references":[{"key":"Goy26","label":"ref:7bb8be-source1","tex":"N. Goyal,\n  “Quantum Query Complexity of Weighted Triangle Problems,” (2026).\n  \\href{https://arxiv.org/abs/2612.25266v1}{arXiv:2612.25266v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.25266}{doi:10.48550/arXiv.2612.25266}."}],"comment":"The issue is uniformity of the query constant as the weight alphabet grows. Bit costs of\nprocessing a returned weight are outside this model. The\n\\href{https://qiqc-op.com/problem/op_0c17d9fef967858d/}{unweighted problem} accepts any\ntriangle.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The dependence on $M$ is raised in Sections 1.1 and 8 of [Goy26](https://doi.org/10.48550/arXiv.2612.25266) following Corollary 2.

## Progress

The threshold search of [Goy26](https://doi.org/10.48550/arXiv.2612.25266) uses $O(n^{5/4})$ queries independently of $M$. Binary search yields an optimization bound of $O(n^{5/4}\log M)$.

## Comment

The issue is uniformity of the query constant as the weight alphabet grows. Bit costs of processing a returned weight are outside this model. The [unweighted problem](https://qiqc-op.com/problem/op_0c17d9fef967858d/) accepts any triangle.

## References

**Goy26** N. Goyal, “Quantum Query Complexity of Weighted Triangle Problems,” (2026). [arXiv:2612.25266v1](https://arxiv.org/abs/2612.25266v1). [doi:10.48550/arXiv.2612.25266](https://doi.org/10.48550/arXiv.2612.25266).
