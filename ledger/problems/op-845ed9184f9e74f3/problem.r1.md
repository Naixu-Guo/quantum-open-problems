---
id: "01MA4T94PYF5BFT2MZEF9VTQQS"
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
areaIds: ["quantum-resource-theory"]
topicIds: ["quantum-magic"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Minimum input count for fourth-order distillation of a magic state"
aliases: ["op-845ed9184f9e74f3","op_845ed9184f9e74f3","01MA4T94PYF5BFT2MZEF9VTQQS"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_845ed9184f9e74f3.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_845ed9184f9e74f3","ulid":"01MA4T94PYF5BFT2MZEF9VTQQS","aliases":["op_845ed9184f9e74f3","01MA4T94PYF5BFT2MZEF9VTQQS","op-845ed9184f9e74f3"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.822Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["quantum-magic"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Minimum input count for fourth-order distillation of a magic state","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Quantum magic"],"statement":"What is the least integer $t$ for which a fixed stabilizer protocol can distill one qubit\nfrom $t$ independently dephased magic states with conditional infidelity $O(x^4)$ as\n$x\\to0^+$? Write $\\ket{T}:=(\\ket{0}+e^{i\\pi/4}\\ket{1})/\\sqrt2$, $\\tau:=\\ket{T}\\bra{T}$ and\n$Z:=\\operatorname{diag}(1,-1)$. Each input is $(1-x)\\tau+xZ\\tau Z$ with the error\nunreported. The protocol is independent of $x$ and may use ideal stabilizer ancillas,\nClifford unitaries, Pauli measurements, classical feedforward, discarding and\npostselection. Clifford unitaries normalize the Pauli group and pure stabilizer ancillas\nare Clifford images of zero states. Acceptance must have positive probability at $x=0$.\nFor the decoded conditional output $\\rho_x$ the infidelity is $1-\\langle\nT|\\rho_x|T\\rangle$.","source":"This fixes the fourth-order optimization suggested by the sections on general protocols\nand higher orders in \\sourcecite{ref:9e74f3-source1}{GYY26}, with the adaptive scope of\nSupplementary Section XIV.","progress":["The bounds in \\sourcecite{ref:9e74f3-source1}{GYY26} place the fourth-order minimum\nbetween $20$ and $35$ inclusive and determine the third-order minimum as $15$."],"references":[{"key":"GYY26","label":"ref:9e74f3-source1","tex":"J. Gao, X. Yuan, and Y. Yao,\n  “Tight Bounds for Magic T-State Preparation,” (2026).\n  \\href{https://arxiv.org/abs/2612.10263v1}{arXiv:2612.10263v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.10263}{doi:10.48550/arXiv.2612.10263}."}],"comment":"An optimality proof must cover adaptive protocols outside any particular code family. This\nfinite input count is distinct from the\n\\href{https://qiqc-op.com/problem/op_ae968c5086f34fea/}{asymptotic yield} for a stream of\nnoisy states.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This fixes the fourth-order optimization suggested by the sections on general protocols and higher orders in [GYY26](https://doi.org/10.48550/arXiv.2612.10263), with the adaptive scope of Supplementary Section XIV.

## Progress

The bounds in [GYY26](https://doi.org/10.48550/arXiv.2612.10263) place the fourth-order minimum between $20$ and $35$ inclusive and determine the third-order minimum as $15$.

## Comment

An optimality proof must cover adaptive protocols outside any particular code family. This finite input count is distinct from the [asymptotic yield](https://qiqc-op.com/problem/op_ae968c5086f34fea/) for a stream of noisy states.

## References

**GYY26** J. Gao, X. Yuan, and Y. Yao, “Tight Bounds for Magic T-State Preparation,” (2026). [arXiv:2612.10263v1](https://arxiv.org/abs/2612.10263v1). [doi:10.48550/arXiv.2612.10263](https://doi.org/10.48550/arXiv.2612.10263).
