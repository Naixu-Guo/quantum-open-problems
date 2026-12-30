---
id: "01MB2EZRG30M40G5Z6WHQCNSEA"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-30T07:20:42.515Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-error-correction"]
topicIds: ["quantum-coding-theory","quantum-recovery"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Coherent rotations in the rotated planar surface code of even distance"
aliases: ["op-d090aa03202d903d","op_d090aa03202d903d","01MB2EZRG30M40G5Z6WHQCNSEA"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_d090aa03202d903d.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_d090aa03202d903d","ulid":"01MB2EZRG30M40G5Z6WHQCNSEA","aliases":["op_d090aa03202d903d","01MB2EZRG30M40G5Z6WHQCNSEA","op-d090aa03202d903d"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.027Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory","quantum-recovery"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Coherent rotations in the rotated planar surface code of even distance","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory","Quantum recovery"],"statement":"In a rotated planar surface code of even distance, every data qubit undergoes the same coherent rotation before the syndrome is measured.\n\nFor each even integer $d\\geq 2$, put one qubit at each site of a $d\\times d$ square grid. Use the rotated planar surface code with products of Pauli $X$ and products of Pauli $Z$ on alternating square plaquettes. Each plaquette check acts on its four corners. Take the northwest plaquette to be of type $Z$. Continue the checkerboard one plaquette beyond each boundary. Keep the exterior $X$ checks along the top and bottom and the exterior $Z$ checks along the left and right, each restricted to the two sites it shares with the grid. The common $+1$ eigenspace of these checks encodes one qubit. Its distance $d$ is the minimum number of qubits supporting a Pauli that commutes with the checks and acts nontrivially on the encoded qubit.\n\nFix $\\theta\\in[0,\\pi/4)$. Apply the unitary $\\exp(i\\theta Z)$ to every data qubit, where $i$ is the imaginary unit and $Z$ is the Pauli phase operator. Immediately measure all these checks perfectly. The recovery chooses a physical Pauli using only the measured signs and $\\theta$.\n\nStart with the encoded qubit maximally entangled with a reference qubit. Let $F_d(\\theta)$ be the maximum, over allowed recoveries, of the probability of passing the projection onto this initial state, averaged over the measurement outcomes. Asymptotically perfect recovery at a fixed angle means that\n\\begin{equation}\n  \\lim_{d\\to\\infty,\\ d\\ \\mathrm{even}}F_d(\\theta)=1.\n  \\label{eq:d090aa03-fidelity}\n\\end{equation}\n\nDoes optimal Pauli recovery achieve this limit for every fixed $\\theta\\in[0,\\pi/4)$?","source":"Dai and coauthors explicitly ask whether optimal Pauli decoding succeeds for every fixed $\\theta\\in[0,\\pi/4)$ in their discussion of even distances \\sourcecite{ref:d090aa03-dai}{DWDZ26}, Section~VIII.","progress":["At even distance, the two logical error amplitudes for a given syndrome have a common phase up to signs. Dai and coauthors use this property to show that a Pauli correction attains the best entanglement fidelity among all recovery channels applied after the syndrome measurement \\sourcecite{ref:d090aa03-dai}{DWDZ26}, Section~III.2.3.","Han and coauthors bound the error of optimal recovery after syndrome measurement \\sourcecite{ref:d090aa03-han}{HZXWL26}, Theorem~14 and Eqs.~(101)--(103). For a single layer of one-qubit rotations and check weight and degree at most $4$, their bound vanishes as $d$ grows whenever $24\\mathrm{e}\\sin\\theta<1$, where $\\mathrm{e}$ is Euler's number. Pauli optimality at even distance then gives $F_d(\\theta)\\to1$ throughout this small-angle interval \\sourcecite{ref:d090aa03-dai}{DWDZ26}."],"references":[{"key":"DWDZ26","label":"ref:d090aa03-dai","tex":"X.-D. Dai, Z.-Q. Wan, X. Dai, and G.-Y. Zhu, ``Surface codes with coherent errors: optimal decoding and finite-size crossovers,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2611.13098v1}{arXiv:2611.13098v1}."},{"key":"HZXWL26","label":"ref:d090aa03-han","tex":"Z. Han, Y. Zhao, Y. Xu, Y. Wang, and Z.-W. Liu, ``Coherent error threshold for quantum LDPC codes,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2609.20537v1}{arXiv:2609.20537v1}."}],"comment":"The missing step is to control the large-distance limit for every fixed angle arbitrarily close to $\\pi/4$ from below. A failure of convergence to one at a single fixed angle in the interval would suffice for a negative answer. A sequence of angles approaching the endpoint as $d$ grows would leave the question open.","contributors":[]}}
---
## Source

Dai and coauthors explicitly ask whether optimal Pauli decoding succeeds for every fixed $\theta\in[0,\pi/4)$ in their discussion of even distances [DWDZ26](https://arxiv.org/abs/2611.13098v1), Section VIII.

## Progress

At even distance, the two logical error amplitudes for a given syndrome have a common phase up to signs. Dai and coauthors use this property to show that a Pauli correction attains the best entanglement fidelity among all recovery channels applied after the syndrome measurement [DWDZ26](https://arxiv.org/abs/2611.13098v1), Section III.2.3.

Han and coauthors bound the error of optimal recovery after syndrome measurement [HZXWL26](https://arxiv.org/abs/2609.20537v1), Theorem 14 and Eqs. (101)–(103). For a single layer of one-qubit rotations and check weight and degree at most $4$, their bound vanishes as $d$ grows whenever $24\mathrm{e}\sin\theta<1$, where $\mathrm{e}$ is Euler’s number. Pauli optimality at even distance then gives $F_d(\theta)\to1$ throughout this small-angle interval [DWDZ26](https://arxiv.org/abs/2611.13098v1).

## Comment

The missing step is to control the large-distance limit for every fixed angle arbitrarily close to $\pi/4$ from below. A failure of convergence to one at a single fixed angle in the interval would suffice for a negative answer. A sequence of angles approaching the endpoint as $d$ grows would leave the question open.

## References

**DWDZ26** X.-D. Dai, Z.-Q. Wan, X. Dai, and G.-Y. Zhu, “Surface codes with coherent errors: optimal decoding and finite-size crossovers,” arXiv preprint (2026). [arXiv:2611.13098v1](https://arxiv.org/abs/2611.13098v1).

**HZXWL26** Z. Han, Y. Zhao, Y. Xu, Y. Wang, and Z.-W. Liu, “Coherent error threshold for quantum LDPC codes,” arXiv preprint (2026). [arXiv:2609.20537v1](https://arxiv.org/abs/2609.20537v1).
