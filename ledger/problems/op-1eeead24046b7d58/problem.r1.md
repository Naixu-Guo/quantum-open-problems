---
id: "01MA4T93PHCDGR3Q20XVQ9W33P"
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
areaIds: ["quantum-many-body-theory"]
topicIds: ["matrix-and-entropy-inequalities"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Finite-size optimality of the pairing state for four-fermion reductions"
aliases: ["op-1eeead24046b7d58","op_1eeead24046b7d58","01MA4T93PHCDGR3Q20XVQ9W33P"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_1eeead24046b7d58.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_1eeead24046b7d58","ulid":"01MA4T93PHCDGR3Q20XVQ9W33P","aliases":["op_1eeead24046b7d58","01MA4T93PHCDGR3Q20XVQ9W33P","op-1eeead24046b7d58"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.785Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-many-body-theory"],"topicIds":["matrix-and-entropy-inequalities"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Finite-size optimality of the pairing state for four-fermion reductions","status":"Unsolved","fields":["Quantum Many-Body Theory"],"topics":["Matrix and entropy inequalities"],"statement":"Does the uniform pairing state maximize the largest eigenvalue of the four-particle\nreduced density matrix of $N$ fermions in $M$ modes for every pair of even integers $4\\leq\nN\\leq M$? A state $\\rho$ is any density operator on $\\bigwedge^N\\mathbb{C}^M$, embedded in\nthe tensor power by normalized antisymmetrization. Its reduction is\n$\\Gamma_4:=\\binom{N}{4}\\operatorname{Tr}_{5,\\ldots,N}\\rho$, with no trace taken when\n$N=4$. Pair an orthonormal mode basis in order as $(1,2),(3,4),\\ldots,(M-1,M)$. The\npairing vector is the normalized equal positive superposition of the $\\binom{M/2}{N/2}$\nSlater determinants occupying exactly $N/2$ complete pairs, each determinant written in\nincreasing mode order.","source":"This is the four-particle specialization of the finite-size Yang problem in\n\\sourcecite{ref:6b7d58-source1}{Reu26}, Section II.1, the discussion following Theorem 8\nand Appendix D.6.","progress":["Theorem 8 of \\sourcecite{ref:6b7d58-source1}{Reu26} gives the leading asymptotics in a\nregime with filling bounded away from one."],"references":[{"key":"Reu26","label":"ref:6b7d58-source1","tex":"R. Reuvers,\n  “A quantitative de Finetti theorem for fermion pairs,” (2026).\n  \\href{https://arxiv.org/abs/2612.22877v1}{arXiv:2612.22877v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.22877}{doi:10.48550/arXiv.2612.22877}."}],"comment":"The target is the exact finite-size inequality against arbitrary fermionic states,\nincluding states with singly occupied pairs.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the four-particle specialization of the finite-size Yang problem in [Reu26](https://doi.org/10.48550/arXiv.2612.22877), Section II.1, the discussion following Theorem 8 and Appendix D.6.

## Progress

Theorem 8 of [Reu26](https://doi.org/10.48550/arXiv.2612.22877) gives the leading asymptotics in a regime with filling bounded away from one.

## Comment

The target is the exact finite-size inequality against arbitrary fermionic states, including states with singly occupied pairs.

## References

**Reu26** R. Reuvers, “A quantitative de Finetti theorem for fermion pairs,” (2026). [arXiv:2612.22877v1](https://arxiv.org/abs/2612.22877v1). [doi:10.48550/arXiv.2612.22877](https://doi.org/10.48550/arXiv.2612.22877).
