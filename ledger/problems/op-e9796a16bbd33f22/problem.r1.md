---
id: "01MA4T96SX0YF34NDTQMT9M0W3"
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
areaIds: ["quantum-complexity"]
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Perfect completeness for two unentangled quantum witnesses"
aliases: ["op-e9796a16bbd33f22","op_e9796a16bbd33f22","01MA4T96SX0YF34NDTQMT9M0W3"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_e9796a16bbd33f22.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_e9796a16bbd33f22","ulid":"01MA4T96SX0YF34NDTQMT9M0W3","aliases":["op_e9796a16bbd33f22","01MA4T96SX0YF34NDTQMT9M0W3","op-e9796a16bbd33f22"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.965Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-complexity"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Perfect completeness for two unentangled quantum witnesses","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Computational complexity and computability"],"statement":"Does every promise problem with a bounded-error $\\mathsf{QMA}(2)$ verifier over the fixed\ngate set $\\{H,X,\\mathrm{Toffoli},S\\}$ admit a verifier over the same set with perfect\ncompleteness and soundness at most $1/3$? Here $H$ is Hadamard, $X$ is the bit flip,\n$S:=\\operatorname{diag}(1,i)$, and Toffoli is the doubly controlled bit flip. The verifier\nis a polynomial-time uniform family of polynomial-size quantum circuits with ancillas\ninitialized to $\\ket{0}$ and a final acceptance-bit measurement. The two witness registers\nhave polynomially many qubits, must arrive in a product state across the registers, and\nmay be processed jointly. In the original model the best acceptance probability over\nproduct witnesses is at least $2/3$ on yes instances and at most $1/3$ on no instances.\nPerfect completeness requires acceptance with probability exactly one for some product\nwitness pair on each yes instance.","source":"This is the two-witness question in Open problems (a) of\n\\sourcecite{ref:d33f22-source1}{LV26}, using the paper's fixed gate set.","progress":["The single-witness construction of \\sourcecite{ref:d33f22-source1}{LV26} uses a spectral\ntransformation of the acceptance operator to achieve perfect completeness."],"references":[{"key":"LV26","label":"ref:d33f22-source1","tex":"Y. Liu and T. Vidick,\n  “Achieving perfect completeness for one- and two-message quantum proof systems,” (2026).\n  \\href{https://arxiv.org/abs/2609.15926v3}{arXiv:2609.15926v3}.\n  \\href{https://doi.org/10.48550/arXiv.2609.15926}{doi:10.48550/arXiv.2609.15926}."}],"comment":"The top eigenvector can be entangled across the two witness registers. The required\noptimization is over product witnesses even when the verifier makes a joint measurement.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the two-witness question in Open problems (a) of [LV26](https://doi.org/10.48550/arXiv.2609.15926), using the paper’s fixed gate set.

## Progress

The single-witness construction of [LV26](https://doi.org/10.48550/arXiv.2609.15926) uses a spectral transformation of the acceptance operator to achieve perfect completeness.

## Comment

The top eigenvector can be entangled across the two witness registers. The required optimization is over product witnesses even when the verifier makes a joint measurement.

## References

**LV26** Y. Liu and T. Vidick, “Achieving perfect completeness for one- and two-message quantum proof systems,” (2026). [arXiv:2609.15926v3](https://arxiv.org/abs/2609.15926v3). [doi:10.48550/arXiv.2609.15926](https://doi.org/10.48550/arXiv.2609.15926).
