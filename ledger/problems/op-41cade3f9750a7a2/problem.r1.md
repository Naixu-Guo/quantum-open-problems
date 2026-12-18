---
id: "01MA4T941245EKW4M9K9FNZMET"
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
topicIds: ["quantum-circuit-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Quantum advice for total functions in constant-depth quantum circuits"
aliases: ["op-41cade3f9750a7a2","op_41cade3f9750a7a2","01MA4T941245EKW4M9K9FNZMET"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_41cade3f9750a7a2.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_41cade3f9750a7a2","ulid":"01MA4T941245EKW4M9K9FNZMET","aliases":["op_41cade3f9750a7a2","01MA4T941245EKW4M9K9FNZMET","op-41cade3f9750a7a2"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.122Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-complexity"],"topicIds":["quantum-circuit-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Quantum advice for total functions in constant-depth quantum circuits","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Quantum circuit complexity"],"statement":"Is there a family of total functions $f_n:\\{0,1\\}^n\\to\\{0,1\\}$ computable with\npolynomial-size quantum advice in nonuniform $\\mathsf{QAC}^0$ with bounded error but\noutside bounded-error nonuniform $\\mathsf{QAC}^0$ without advice? In both models a\npolynomial-size circuit of constant depth acts on a computational basis input and\npolynomially many ancillas initialized to $\\ket{0}$, with disjoint gates in each layer.\nThe gates are arbitrary one-qubit unitaries and Toffoli gates with any number of controls.\nA designated output qubit measured in the computational basis must give $f_n$ with\nprobability at least $2/3$ for every input. The advised circuit additionally receives a\nstate on polynomially many qubits that depends only on $n$.","source":"See Section 7.6 and Open Problem 8.9 of \\sourcecite{ref:50a7a2-source1}{GMV26}.","progress":["The parity lower bound in \\sourcecite{ref:50a7a2-source1}{GMV26} persists with quantum\nadvice, ruling out parity as a separating family."],"references":[{"key":"GMV26","label":"ref:50a7a2-source1","tex":"D. Grier, J. Morris, and F. Vasconcelos,\n  “How OpenAI Proved Parity $\\notin$ QAC$^0$ and the State of Quantum Circuit Complexity,” (2026).\n  \\href{https://arxiv.org/abs/2612.13040v1}{arXiv:2612.13040v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.13040}{doi:10.48550/arXiv.2612.13040}."}],"comment":"The requirement of correctness on all strings excludes a separation that holds only on a\npromise.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

See Section 7.6 and Open Problem 8.9 of [GMV26](https://doi.org/10.48550/arXiv.2612.13040).

## Progress

The parity lower bound in [GMV26](https://doi.org/10.48550/arXiv.2612.13040) persists with quantum advice, ruling out parity as a separating family.

## Comment

The requirement of correctness on all strings excludes a separation that holds only on a promise.

## References

**GMV26** D. Grier, J. Morris, and F. Vasconcelos, “How OpenAI Proved Parity $\notin$ QAC$^0$ and the State of Quantum Circuit Complexity,” (2026). [arXiv:2612.13040v1](https://arxiv.org/abs/2612.13040v1). [doi:10.48550/arXiv.2612.13040](https://doi.org/10.48550/arXiv.2612.13040).
