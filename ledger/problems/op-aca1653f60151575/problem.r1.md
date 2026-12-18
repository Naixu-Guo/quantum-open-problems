---
id: "01MA4T95F14Q7B6CYAQVE8YKP8"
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
areaIds: ["quantum-information-theory"]
topicIds: ["additivity-and-regularization","classical-capacity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Two-use Holevo superadditivity in input and output dimensions at most sixteen"
aliases: ["op-aca1653f60151575","op_aca1653f60151575","01MA4T95F14Q7B6CYAQVE8YKP8"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_aca1653f60151575.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_aca1653f60151575","ulid":"01MA4T95F14Q7B6CYAQVE8YKP8","aliases":["op_aca1653f60151575","01MA4T95F14Q7B6CYAQVE8YKP8","op-aca1653f60151575"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:14.593Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["additivity-and-regularization","classical-capacity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Two-use Holevo superadditivity in input and output dimensions at most sixteen","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Additivity and regularization","Classical capacity"],"statement":"Does there exist a quantum channel $\\mathcal{N}$ of input and output dimensions each at\nmost $16$ such that $\\chi(\\mathcal{N}^{\\otimes2})>2\\chi(\\mathcal{N})$? A channel is a\ncompletely positive trace-preserving linear map. Define $\\chi(\\mathcal{N})$ as the maximum\nof $S(\\sum_i p_i\\mathcal{N}(\\rho_i))-\\sum_i p_i S(\\mathcal{N}(\\rho_i))$ over finite\nprobability distributions $p_i$ and input density operators $\\rho_i$, using\n$S(\\rho):=-\\operatorname{Tr}\\rho\\log_2\\rho$ in bits. The two-use ensemble may contain\nentangled inputs across the uses. Sender and receiver have no prior entanglement.","source":"The final discussion in \\sourcecite{ref:151575-source1}{CLW26} asks about reducing the\nsize of a construction. The present version fixes a cap on both dimensions and allows\narbitrary channels under that cap.","progress":["Theorem 1 and equation (40) of \\sourcecite{ref:151575-source1}{CLW26} give a two-use\nseparation for input dimension $32$ and output dimension $30$."],"references":[{"key":"CLW26","label":"ref:151575-source1","tex":"H. Cheng, B. Lovitz, and P. Wu,\n  “Low dimensional constructions to superadditivity of classical communication over quantum channels,” (2026).\n  \\href{https://arxiv.org/abs/2612.22733v1}{arXiv:2612.22733v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.22733}{doi:10.48550/arXiv.2612.22733}."}],"comment":"A certified example needs a two-use ensemble beating twice a global one-use upper bound. A\npair of numerical lower bounds leaves the comparison open. The related\n\\href{https://qiqc-op.com/problem/op_25e23d6e92ebce9d/}{explicit nonadditivity problem}\npermits larger dimensions and other forms of violation.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The final discussion in [CLW26](https://doi.org/10.48550/arXiv.2612.22733) asks about reducing the size of a construction. The present version fixes a cap on both dimensions and allows arbitrary channels under that cap.

## Progress

Theorem 1 and equation (40) of [CLW26](https://doi.org/10.48550/arXiv.2612.22733) give a two-use separation for input dimension $32$ and output dimension $30$.

## Comment

A certified example needs a two-use ensemble beating twice a global one-use upper bound. A pair of numerical lower bounds leaves the comparison open. The related [explicit nonadditivity problem](https://qiqc-op.com/problem/op_25e23d6e92ebce9d/) permits larger dimensions and other forms of violation.

## References

**CLW26** H. Cheng, B. Lovitz, and P. Wu, “Low dimensional constructions to superadditivity of classical communication over quantum channels,” (2026). [arXiv:2612.22733v1](https://arxiv.org/abs/2612.22733v1). [doi:10.48550/arXiv.2612.22733](https://doi.org/10.48550/arXiv.2612.22733).
