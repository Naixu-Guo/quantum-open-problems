---
id: "01MA4T96H97YQPP3GXC9FEQ25H"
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
topicIds: ["random-quantum-circuits","entanglement-measures"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Uniform volume-law entanglement in a monitored Haar circuit at finite local dimension"
aliases: ["op-c153ba5816080c35","op_c153ba5816080c35","01MA4T96H97YQPP3GXC9FEQ25H"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c153ba5816080c35.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c153ba5816080c35","ulid":"01MA4T96H97YQPP3GXC9FEQ25H","aliases":["op_c153ba5816080c35","01MA4T96H97YQPP3GXC9FEQ25H","op-c153ba5816080c35"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.689Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-many-body-theory"],"topicIds":["random-quantum-circuits","entanglement-measures"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Uniform volume-law entanglement in a monitored Haar circuit at finite local dimension","status":"Unsolved","fields":["Quantum Many-Body Theory"],"topics":["Random quantum circuits","Entanglement measures"],"statement":"Do there exist a fixed finite integer $d\\geq2$, a measurement threshold $p_0>0$ and a\nconstant $c>0$ for which the expected conditional half-chain entropy of the following\nmonitored circuit is at least $cL$ for all sufficiently large even $L$, every $0\\leq\np<p_0$ and every integer time $t\\geq L$? Start an open chain of $L$ sites in\n$\\ket{0}^{\\otimes L}$, each site of dimension $d$. In successive layers alternate bonds\nwith odd and even left endpoints, starting with odd. Use independent Haar unitaries on the\ntwo sites of each active bond. After every layer measure each site independently with\nprobability $p$ in its computational basis and retain the results. Let $\\rho_A(t)$ be the\nleft-half reduction of the normalized conditional pure state after layer $t$ and its\nmeasurements. The expectation of $-\\operatorname{Tr}\\rho_A(t)\\log_2\\rho_A(t)$ in bits\naverages over gates, measurement positions and Born outcomes.","source":"The Outlook on page 42 of the preprint \\sourcecite{ref:080c35-source1}{FKN+22} raises\nstability of volume-law entanglement. This formulation chooses the circuit, finite\ndimension, time window and uniform expectation bound.","progress":["The review \\sourcecite{ref:080c35-source1}{FKN+22} describes volume-law behavior in\nmonitored systems and the large-local-dimension geometric limit."],"references":[{"key":"FKN+22","label":"ref:080c35-source1","tex":"M. P. A. Fisher, V. Khemani, A. Nahum, and S. Vijay,\n  “Random Quantum Circuits,” (2022).\n  \\href{https://arxiv.org/abs/2207.14280v1}{arXiv:2207.14280v1}.\n  \\href{https://doi.org/10.1146/annurev-conmatphys-031720-030658}{doi:10.1146/annurev-conmatphys-031720-030658}."}],"comment":"The entropy is evaluated on each recorded trajectory before averaging. The constants must\npersist at one fixed finite local dimension and for arbitrarily late times.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The Outlook on page 42 of the preprint [FKN+22](https://doi.org/10.1146/annurev-conmatphys-031720-030658) raises stability of volume-law entanglement. This formulation chooses the circuit, finite dimension, time window and uniform expectation bound.

## Progress

The review [FKN+22](https://doi.org/10.1146/annurev-conmatphys-031720-030658) describes volume-law behavior in monitored systems and the large-local-dimension geometric limit.

## Comment

The entropy is evaluated on each recorded trajectory before averaging. The constants must persist at one fixed finite local dimension and for arbitrarily late times.

## References

**FKN+22** M. P. A. Fisher, V. Khemani, A. Nahum, and S. Vijay, “Random Quantum Circuits,” (2022). [arXiv:2207.14280v1](https://arxiv.org/abs/2207.14280v1). [doi:10.1146/annurev-conmatphys-031720-030658](https://doi.org/10.1146/annurev-conmatphys-031720-030658).
