---
id: "01MA4T95MPHQ5WAEP1RW8SHM8C"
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
areaIds: ["quantum-resource-theory"]
topicIds: ["quantum-magic"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Distillability of every single-qubit state outside the stabilizer octahedron"
aliases: ["op-3d9a918dfa1eb31c","op_3d9a918dfa1eb31c","01MA4T95MPHQ5WAEP1RW8SHM8C"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_3d9a918dfa1eb31c.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_3d9a918dfa1eb31c","ulid":"01MA4T95MPHQ5WAEP1RW8SHM8C","aliases":["op_3d9a918dfa1eb31c","01MA4T95MPHQ5WAEP1RW8SHM8C","op-3d9a918dfa1eb31c"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:14.774Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["quantum-magic"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Distillability of every single-qubit state outside the stabilizer octahedron","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Quantum magic"],"statement":"For every single-qubit density operator $\\rho=(I+xX+yY+zZ)/2$ with $|x|+|y|+|z|>1$, is\nthere a fixed pure nonstabilizer qubit state $\\ket{\\psi}$ that can be distilled to\narbitrarily high fidelity? Here $X,Y,Z$ are Pauli matrices and a pure nonstabilizer qubit\nis an eigenstate of none of them. For every $\\varepsilon>0$ a protocol may consume any\nfinite number of independent copies of $\\rho$, use stabilizer ancillas, Clifford\nunitaries, Pauli measurements, feedforward, discarding and postselection of positive\nprobability. Clifford unitaries normalize the Pauli group, and stabilizer ancillas are\nClifford images of all-zero states. The conditional output $\\sigma$ must satisfy\n$\\langle\\psi|\\sigma|\\psi\\rangle\\geq1-\\varepsilon$. The target may depend on $\\rho$ but is\nfixed as $\\varepsilon$ varies.","source":"The single-qubit branch is left open in the discussion following Corollary 3 of\n\\sourcecite{ref:1eb31c-source1}{KEK26}.","progress":["The examples in \\sourcecite{ref:1eb31c-source1}{KEK26} give bound magic on at least three\nqubits. The Wigner-negative counterexamples of \\sourcecite{ref:1eb31c-source2}{DZ26}\nconcern odd local dimensions."],"references":[{"key":"KEK26","label":"ref:1eb31c-source1","tex":"J. Kitzinger, J. Eisert, and R. Kunjwal,\n  “Bound magic in multi-qubit systems,” (2026).\n  \\href{https://arxiv.org/abs/2611.34872v1}{arXiv:2611.34872v1}.\n  \\href{https://doi.org/10.48550/arXiv.2611.34872}{doi:10.48550/arXiv.2611.34872}."},{"key":"DZ26","label":"ref:1eb31c-source2","tex":"N. de Silva and M. Zurel,\n  “Contextuality is not sufficient for magic state distillation,” (2026).\n  \\href{https://arxiv.org/abs/2612.01428v1}{arXiv:2612.01428v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.01428}{doi:10.48550/arXiv.2612.01428}."}],"comment":"No positive asymptotic yield is required. A counterexample must exclude arbitrarily\naccurate distillation for each fixed pure nonstabilizer target. The related\n\\href{https://qiqc-op.com/problem/op_ae968c5086f34fea/}{yield problem} fixes a noisy input\nfamily and optimizes an asymptotic rate.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The single-qubit branch is left open in the discussion following Corollary 3 of [KEK26](https://doi.org/10.48550/arXiv.2611.34872).

## Progress

The examples in [KEK26](https://doi.org/10.48550/arXiv.2611.34872) give bound magic on at least three qubits. The Wigner-negative counterexamples of [DZ26](https://doi.org/10.48550/arXiv.2612.01428) concern odd local dimensions.

## Comment

No positive asymptotic yield is required. A counterexample must exclude arbitrarily accurate distillation for each fixed pure nonstabilizer target. The related [yield problem](https://qiqc-op.com/problem/op_ae968c5086f34fea/) fixes a noisy input family and optimizes an asymptotic rate.

## References

**KEK26** J. Kitzinger, J. Eisert, and R. Kunjwal, “Bound magic in multi-qubit systems,” (2026). [arXiv:2611.34872v1](https://arxiv.org/abs/2611.34872v1). [doi:10.48550/arXiv.2611.34872](https://doi.org/10.48550/arXiv.2611.34872).

**DZ26** N. de Silva and M. Zurel, “Contextuality is not sufficient for magic state distillation,” (2026). [arXiv:2612.01428v1](https://arxiv.org/abs/2612.01428v1). [doi:10.48550/arXiv.2612.01428](https://doi.org/10.48550/arXiv.2612.01428).
