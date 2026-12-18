---
id: "01MA4T974BBJ9104QEQHBQXFTB"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T14:59:43.253Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-complexity"]
topicIds: ["quantum-circuit-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Second-order growth of the worst-case controlled-NOT depth of Clifford unitaries"
aliases: ["op-c6dcfffec763e06a","op_c6dcfffec763e06a","01MA4T974BBJ9104QEQHBQXFTB"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c6dcfffec763e06a.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c6dcfffec763e06a","ulid":"01MA4T974BBJ9104QEQHBQXFTB","aliases":["op_c6dcfffec763e06a","01MA4T974BBJ9104QEQHBQXFTB","op-c6dcfffec763e06a"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:16.299Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-complexity"],"topicIds":["quantum-circuit-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Second-order growth of the worst-case controlled-NOT depth of Clifford unitaries","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Quantum circuit complexity"],"statement":"What is the limit, if it exists, of $(D(n)-4n/b)b^2/(n\\log_2 b)$ as $n\\to\\infty$, where\n$b:=\\log_2 n$ and $D(n)$ is the worst-case minimum controlled-NOT depth for $n$-qubit\nClifford unitaries? A Clifford unitary normalizes the Pauli group. Maximize over all such\nunitaries up to global phase, minimizing for each over exact circuits of controlled-NOT\ngates with arbitrary connectivity and free one-qubit Clifford gates. Each counted layer\nconsists of controlled-NOT gates on disjoint pairs. No ancillas or intermediate\nmeasurements are allowed. The expression is used for $n\\geq3$. A proof of nonconvergence\nalso resolves the question.","source":"The main depth bound and the discussion after equation (4.12) of\n\\sourcecite{ref:63e06a-source1}{Tam26} motivate this normalization of the second-order\nterm for optimal circuits.","progress":["The depth estimates in Section 2.2 and the construction in\n\\sourcecite{ref:63e06a-source1}{Tam26} give $D(n)=4n/b+O(n\\log_2 b/b^2)$."],"references":[{"key":"Tam26","label":"ref:63e06a-source1","tex":"S. Tamiya,\n  “The worst-case depth of Clifford circuits is asymptotically $4n/\\log_2 n$,” (2026).\n  \\href{https://arxiv.org/abs/2612.11583v1}{arXiv:2612.11583v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.11583}{doi:10.48550/arXiv.2612.11583}."}],"comment":"The second-order term of a particular synthesis algorithm need not be optimal. A zero\nlimit would settle this normalization while leaving smaller scales open.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The main depth bound and the discussion after equation (4.12) of [Tam26](https://doi.org/10.48550/arXiv.2612.11583) motivate this normalization of the second-order term for optimal circuits.

## Progress

The depth estimates in Section 2.2 and the construction in [Tam26](https://doi.org/10.48550/arXiv.2612.11583) give $D(n)=4n/b+O(n\log_2 b/b^2)$.

## Comment

The second-order term of a particular synthesis algorithm need not be optimal. A zero limit would settle this normalization while leaving smaller scales open.

## References

**Tam26** S. Tamiya, “The worst-case depth of Clifford circuits is asymptotically $4n/\log_2 n$,” (2026). [arXiv:2612.11583v1](https://arxiv.org/abs/2612.11583v1). [doi:10.48550/arXiv.2612.11583](https://doi.org/10.48550/arXiv.2612.11583).
