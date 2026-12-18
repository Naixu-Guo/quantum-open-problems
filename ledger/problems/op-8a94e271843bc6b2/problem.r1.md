---
id: "01MA4T95QT4WQ4ZTQNMSKQR0Q8"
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
topicIds: ["quantum-magic","quantum-channel-structure"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Stabilizer outputs of entanglement-breaking Pauli channels"
aliases: ["op-8a94e271843bc6b2","op_8a94e271843bc6b2","01MA4T95QT4WQ4ZTQNMSKQR0Q8"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_8a94e271843bc6b2.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_8a94e271843bc6b2","ulid":"01MA4T95QT4WQ4ZTQNMSKQR0Q8","aliases":["op_8a94e271843bc6b2","01MA4T95QT4WQ4ZTQNMSKQR0Q8","op-8a94e271843bc6b2"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:14.874Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["quantum-magic","quantum-channel-structure"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Stabilizer outputs of entanglement-breaking Pauli channels","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Quantum magic","Quantum channel structure"],"statement":"Does every entanglement-breaking Pauli channel on $n$ qubits send every input state into\nthe stabilizer polytope for all $n\\geq1$? Let $\\mathcal{E}(\\rho):=\\sum_P p_P P\\rho\nP^\\dagger$ for a probability distribution on $P\\in\\{I,X,Y,Z\\}^{\\otimes n}$. Entanglement\nbreaking means that $(\\operatorname{id}\\otimes\\mathcal{E})(\\ket{\\Phi}\\bra{\\Phi})$ is\nseparable across the two registers, where\n$\\ket{\\Phi}:=2^{-n/2}\\sum_{j=0}^{2^n-1}\\ket{j}\\otimes\\ket{j}$. The stabilizer polytope is\nthe convex hull of pure states obtained from $\\ket{0}^{\\otimes n}$ by unitaries\nnormalizing the Pauli group.","source":"This is the containment direction of Conjecture 4 in\n\\sourcecite{ref:3bc6b2-source1}{KEK26}. The reverse inclusion for the convex hull of all\noutputs follows by dephasing in stabilizer bases.","progress":["The discussion around Conjecture 4 of \\sourcecite{ref:3bc6b2-source1}{KEK26} treats a\nstronger positive-partial-transpose condition for up to two qubits. The related\nWeyl-channel construction in \\sourcecite{ref:3bc6b2-source2}{Luo26} concerns odd prime\ndimensions."],"references":[{"key":"KEK26","label":"ref:3bc6b2-source1","tex":"J. Kitzinger, J. Eisert, and R. Kunjwal,\n  “Bound magic in multi-qubit systems,” (2026).\n  \\href{https://arxiv.org/abs/2611.34872v1}{arXiv:2611.34872v1}.\n  \\href{https://doi.org/10.48550/arXiv.2611.34872}{doi:10.48550/arXiv.2611.34872}."},{"key":"Luo26","label":"ref:3bc6b2-source2","tex":"Y. Luo,\n  “Wigner-negative bound magic states under exact correlated catalysis,” (2026).\n  \\href{https://arxiv.org/abs/2611.41046v4}{arXiv:2611.41046v4}.\n  \\href{https://doi.org/10.48550/arXiv.2611.41046}{doi:10.48550/arXiv.2611.41046}."}],"comment":"A counterexample requires a separable Choi state and an output separated from the\nstabilizer polytope. Positivity of the partial transpose alone does not certify\nseparability in general.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the containment direction of Conjecture 4 in [KEK26](https://doi.org/10.48550/arXiv.2611.34872). The reverse inclusion for the convex hull of all outputs follows by dephasing in stabilizer bases.

## Progress

The discussion around Conjecture 4 of [KEK26](https://doi.org/10.48550/arXiv.2611.34872) treats a stronger positive-partial-transpose condition for up to two qubits. The related Weyl-channel construction in [Luo26](https://doi.org/10.48550/arXiv.2611.41046) concerns odd prime dimensions.

## Comment

A counterexample requires a separable Choi state and an output separated from the stabilizer polytope. Positivity of the partial transpose alone does not certify separability in general.

## References

**KEK26** J. Kitzinger, J. Eisert, and R. Kunjwal, “Bound magic in multi-qubit systems,” (2026). [arXiv:2611.34872v1](https://arxiv.org/abs/2611.34872v1). [doi:10.48550/arXiv.2611.34872](https://doi.org/10.48550/arXiv.2611.34872).

**Luo26** Y. Luo, “Wigner-negative bound magic states under exact correlated catalysis,” (2026). [arXiv:2611.41046v4](https://arxiv.org/abs/2611.41046v4). [doi:10.48550/arXiv.2611.41046](https://doi.org/10.48550/arXiv.2611.41046).
