---
id: "01MA4T93SZY92ZVXJQBK24GAK2"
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
topicIds: ["clifford-hierarchy","computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Single-exponential scalar query complexity of diagonal Clifford hierarchy testing"
aliases: ["op-86b0be5c7c08ce3f","op_86b0be5c7c08ce3f","01MA4T93SZY92ZVXJQBK24GAK2"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_86b0be5c7c08ce3f.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_86b0be5c7c08ce3f","ulid":"01MA4T93SZY92ZVXJQBK24GAK2","aliases":["op_86b0be5c7c08ce3f","01MA4T93SZY92ZVXJQBK24GAK2","op-86b0be5c7c08ce3f"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.895Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["clifford-hierarchy","computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Single-exponential scalar query complexity of diagonal Clifford hierarchy testing","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Clifford hierarchy","Computational complexity and computability"],"statement":"Can a randomized algorithm identify the least finite Clifford hierarchy level $K$ of an\nunknown diagonal $n$-qubit unitary $U$ with error at most $\\varepsilon$ using\n$2^{O(K)}\\operatorname{poly}(n,\\log(2/\\varepsilon))$ scalar queries, without a prior bound\non $K$? Here $0<\\varepsilon<1/2$. Level one consists of Pauli operators up to global\nphase, and level $j+1$ consists of unitaries conjugating every Pauli into level $j$.\nCombine levels one and two into a single output class. Each query chooses a known\nstabilizer state $\\ket{\\psi}$, the image under a level-two unitary of $\\ket{0}^{\\otimes\nn}$, and returns only the exact number $\\sum_{P\\in\\{I,X,Y,Z\\}^{\\otimes\nn}}|\\langle\\psi|U^\\dagger P U|\\psi\\rangle|^4$, where $I,X,Y,Z$ are the one-qubit Pauli\nbasis. Queries may be adaptive.","source":"The query-dependence question is posed in \\sourcecite{ref:08ce3f-source1}{LK26}, Section\n1.5, with the observable in equation (2) and the model in Section 2.5.","progress":["The algorithm in \\sourcecite{ref:08ce3f-source1}{LK26} uses a number of queries linear in\n$n$ at fixed level and error, with a doubly exponential dependence on the level."],"references":[{"key":"LK26","label":"ref:08ce3f-source1","tex":"H. Lu and E. Kuo,\n  “Identifying Diagonal Clifford-Hierarchy Levels from Stabilizer Rényi Entropy,” (2026).\n  \\href{https://arxiv.org/abs/2612.10212v1}{arXiv:2612.10212v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.10212}{doi:10.48550/arXiv.2612.10212}."}],"comment":"The cost counts exact scalar responses. Access to all individual Pauli expectations would\ngive a stronger oracle. Classical computation and the physical cost of estimating a\nresponse are outside the model.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The query-dependence question is posed in [LK26](https://doi.org/10.48550/arXiv.2612.10212), Section 1.5, with the observable in equation (2) and the model in Section 2.5.

## Progress

The algorithm in [LK26](https://doi.org/10.48550/arXiv.2612.10212) uses a number of queries linear in $n$ at fixed level and error, with a doubly exponential dependence on the level.

## Comment

The cost counts exact scalar responses. Access to all individual Pauli expectations would give a stronger oracle. Classical computation and the physical cost of estimating a response are outside the model.

## References

**LK26** H. Lu and E. Kuo, “Identifying Diagonal Clifford-Hierarchy Levels from Stabilizer Rényi Entropy,” (2026). [arXiv:2612.10212v1](https://arxiv.org/abs/2612.10212v1). [doi:10.48550/arXiv.2612.10212](https://doi.org/10.48550/arXiv.2612.10212).
