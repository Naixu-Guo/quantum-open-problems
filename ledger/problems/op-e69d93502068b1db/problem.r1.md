---
id: "01MA4T93XF6MYGAKQGY5GGFYSR"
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
topicIds: ["quantum-circuit-complexity","quantum-state-preparation"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Exact constant-depth preparation of Dicke states at an intermediate weight"
aliases: ["op-e69d93502068b1db","op_e69d93502068b1db","01MA4T93XF6MYGAKQGY5GGFYSR"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_e69d93502068b1db.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_e69d93502068b1db","ulid":"01MA4T93XF6MYGAKQGY5GGFYSR","aliases":["op_e69d93502068b1db","01MA4T93XF6MYGAKQGY5GGFYSR","op-e69d93502068b1db"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.007Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-complexity"],"topicIds":["quantum-circuit-complexity","quantum-state-preparation"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Exact constant-depth preparation of Dicke states at an intermediate weight","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Quantum circuit complexity","Quantum state preparation"],"statement":"Can polynomial-size $\\mathsf{QAC}^0$ circuits exactly prepare the Dicke state of weight\n$k:=\\lfloor 2^{\\sqrt{\\log_2 n}}\\rfloor$ on $n$ output qubits for all sufficiently large\n$n$? The target is the unit vector\n$\\binom{n}{k}^{-1/2}\\sum_{\\mathbf{x}\\in\\{0,1\\}^n:\\,|\\mathbf{x}|=k}\\ket{\\mathbf{x}}$, where\n$|\\mathbf{x}|$ is Hamming weight. All qubits, including polynomially many allowed\nancillas, start in $\\ket{0}$. Each of a constant number of layers consists of disjoint\narbitrary one-qubit gates and Toffoli gates with any number of controls. The output\nmarginal must be exactly the pure target after any other qubits are discarded.","source":"Open Problem 8.2 of \\sourcecite{ref:68b1db-source1}{GMV26}, following Section 7.3,\nsuggests this weight scale as an example. This specialization fixes the rounding and\noutput convention.","progress":["The results discussed in \\sourcecite{ref:68b1db-source1}{GMV26} cover exact preparation\nfor polylogarithmic weights and exclude polynomial-size constant-depth preparation when\nboth $k$ and $n-k$ are at least $n^\\alpha$ for a fixed $\\alpha>0$."],"references":[{"key":"GMV26","label":"ref:68b1db-source1","tex":"D. Grier, J. Morris, and F. Vasconcelos,\n  “How OpenAI Proved Parity $\\notin$ QAC$^0$ and the State of Quantum Circuit Complexity,” (2026).\n  \\href{https://arxiv.org/abs/2612.13040v1}{arXiv:2612.13040v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.13040}{doi:10.48550/arXiv.2612.13040}."}],"comment":"This explicit weight grows faster than any fixed power of the logarithm and more slowly\nthan any positive power of $n$.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

Open Problem 8.2 of [GMV26](https://doi.org/10.48550/arXiv.2612.13040), following Section 7.3, suggests this weight scale as an example. This specialization fixes the rounding and output convention.

## Progress

The results discussed in [GMV26](https://doi.org/10.48550/arXiv.2612.13040) cover exact preparation for polylogarithmic weights and exclude polynomial-size constant-depth preparation when both $k$ and $n-k$ are at least $n^\alpha$ for a fixed $\alpha>0$.

## Comment

This explicit weight grows faster than any fixed power of the logarithm and more slowly than any positive power of $n$.

## References

**GMV26** D. Grier, J. Morris, and F. Vasconcelos, “How OpenAI Proved Parity $\notin$ QAC$^0$ and the State of Quantum Circuit Complexity,” (2026). [arXiv:2612.13040v1](https://arxiv.org/abs/2612.13040v1). [doi:10.48550/arXiv.2612.13040](https://doi.org/10.48550/arXiv.2612.13040).
