---
id: "01MA4T93Z82RRX1NX9D1M9GYZR"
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
areaIds: ["quantum-algorithms"]
topicIds: ["quantum-circuit-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Space-efficient constant-depth synthesis of one-qubit gates with fanout"
aliases: ["op-67510382aab0c9fe","op_67510382aab0c9fe","01MA4T93Z82RRX1NX9D1M9GYZR"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_67510382aab0c9fe.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_67510382aab0c9fe","ulid":"01MA4T93Z82RRX1NX9D1M9GYZR","aliases":["op_67510382aab0c9fe","01MA4T93Z82RRX1NX9D1M9GYZR","op-67510382aab0c9fe"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.064Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["quantum-circuit-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Space-efficient constant-depth synthesis of one-qubit gates with fanout","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Quantum circuit complexity"],"statement":"Can every one-qubit unitary channel be approximated to diamond norm error at most\n$\\varepsilon$ using constant depth and $\\operatorname{polylog}(1/\\varepsilon)$ ancillary\nqubits over Hadamard, $T$, controlled-NOT and unbounded fanout gates? Here\n$0<\\varepsilon<1/2$, $T:=\\operatorname{diag}(1,e^{i\\pi/4})$, and fanout maps\n$\\ket{b,\\mathbf{x}}$ to $\\ket{b,\\mathbf{x}\\oplus b\\mathbf{1}}$ for a bit $b$ and a bit\nstring of arbitrary length. Gates in a layer act on disjoint sets. Ancillas start in\n$\\ket{0}$, there are no intermediate measurements or supplied resource states, and all but\nthe output qubit may be discarded at the end. Compare the channels on arbitrary joint\ninputs with a reference qubit using the unhalved trace norm. The depth and space bounds\nmust hold uniformly over target gates and precisions.","source":"This takes the first part of Open Problem 8.6 in \\sourcecite{ref:b0c9fe-source1}{GMV26}\nand specifies the channel error after discarding ancillas.","progress":["The small-space construction in \\sourcecite{ref:b0c9fe-source2}{Vas26} exploits a\ndifferent gate set with unbounded controls. The discussion of Open Problem 8.6 in\n\\sourcecite{ref:b0c9fe-source1}{GMV26} explains the depth and space issue for the fanout\nbasis."],"references":[{"key":"GMV26","label":"ref:b0c9fe-source1","tex":"D. Grier, J. Morris, and F. Vasconcelos,\n  “How OpenAI Proved Parity $\\notin$ QAC$^0$ and the State of Quantum Circuit Complexity,” (2026).\n  \\href{https://arxiv.org/abs/2612.13040v1}{arXiv:2612.13040v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.13040}{doi:10.48550/arXiv.2612.13040}."},{"key":"Vas26","label":"ref:b0c9fe-source2","tex":"F. Vasconcelos,\n  “Depth-Optimal Quantum Compilation,” (2026).\n  \\href{https://arxiv.org/abs/2609.34659v1}{arXiv:2609.34659v1}.\n  \\href{https://doi.org/10.48550/arXiv.2609.34659}{doi:10.48550/arXiv.2609.34659}."}],"comment":"A simulation using large controlled gates must account for their cost over the stipulated\nbasis.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This takes the first part of Open Problem 8.6 in [GMV26](https://doi.org/10.48550/arXiv.2612.13040) and specifies the channel error after discarding ancillas.

## Progress

The small-space construction in [Vas26](https://doi.org/10.48550/arXiv.2609.34659) exploits a different gate set with unbounded controls. The discussion of Open Problem 8.6 in [GMV26](https://doi.org/10.48550/arXiv.2612.13040) explains the depth and space issue for the fanout basis.

## Comment

A simulation using large controlled gates must account for their cost over the stipulated basis.

## References

**GMV26** D. Grier, J. Morris, and F. Vasconcelos, “How OpenAI Proved Parity $\notin$ QAC$^0$ and the State of Quantum Circuit Complexity,” (2026). [arXiv:2612.13040v1](https://arxiv.org/abs/2612.13040v1). [doi:10.48550/arXiv.2612.13040](https://doi.org/10.48550/arXiv.2612.13040).

**Vas26** F. Vasconcelos, “Depth-Optimal Quantum Compilation,” (2026). [arXiv:2609.34659v1](https://arxiv.org/abs/2609.34659v1). [doi:10.48550/arXiv.2609.34659](https://doi.org/10.48550/arXiv.2609.34659).
