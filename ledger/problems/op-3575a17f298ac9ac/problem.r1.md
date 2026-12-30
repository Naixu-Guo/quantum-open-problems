---
id: "01MB2EZRHS6VGG0CGFX7PMDYMF"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-30T07:20:42.515Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-error-correction"]
topicIds: ["quantum-ldpc-codes","decoding-algorithms"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A positive decoding threshold from local parity constraints"
aliases: ["op-3575a17f298ac9ac","op_3575a17f298ac9ac","01MB2EZRHS6VGG0CGFX7PMDYMF"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_3575a17f298ac9ac.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_3575a17f298ac9ac","ulid":"01MB2EZRHS6VGG0CGFX7PMDYMF","aliases":["op_3575a17f298ac9ac","01MB2EZRHS6VGG0CGFX7PMDYMF","op-3575a17f298ac9ac"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.081Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-ldpc-codes","decoding-algorithms"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A positive decoding threshold from local parity constraints","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum LDPC codes","Decoding algorithms"],"statement":"A decoder for a qubit Calderbank–Shor–Steane (CSS) code can estimate bit flips and phase flips separately by solving two linear programs and rounding their solutions.\n\nConsider a family of such codes with unbounded block lengths $N$. The number of encoded qubits and the minimum weight of a nontrivial logical Pauli must each be at least positive constant multiples of $N$. A deterministic algorithm must produce the checks in time polynomial in $N$. The code is the joint $+1$ eigenspace of commuting checks that are products of Pauli $X$ alone or Pauli $Z$ alone. The checks generate the stabilizer group. A nontrivial logical Pauli commutes with all checks and acts as a nonscalar operator on the code. Its weight counts the qubits on which it acts nontrivially.\n\nRedundant checks of either type may be included. Every check must act on a bounded number of qubits and every qubit must belong to a bounded number of checks, with both bounds independent of $N$.\n\nOn each qubit let a bit flip $X$ and a phase flip $Z$ occur independently with probability $p$ each. All qubits are independent. Measure the check signs perfectly. For each flip type, the checks of the opposite type give the observed parity of the flips on their supports.\n\nFor each type separately, assign a real variable $x_i\\in[0,1]$ to qubit $i$ for $1\\leq i\\leq N$. Require the variables on each relevant check support to lie in the convex hull of all binary patterns on that support with the observed parity. Minimize $\\sum_{i=1}^N x_i$ subject to these constraints. Select one minimizer deterministically in polynomial time and round each coordinate to the nearest binary value, with a fixed rule for ties at $1/2$.\n\nUse the two rounded vectors as the Pauli correction. The block fails if the correction and the actual error together lie outside the stabilizer group up to phase. A positive threshold means that for some $p_0>0$ this failure probability tends to zero as $N\\to\\infty$ for every fixed $p\\in[0,p_0)$.\n\nIs there a family of codes satisfying these conditions for which some decoder of this form has a positive block threshold?","source":"Gu and Soleimanifar suggest using redundant checks to obtain provable thresholds for linear programming decoders \\sourcecite{ref:3575a17f-gu}{GS26}, Section~VI. This formulation fixes the local constraints and rounding rule, keeps both check weight and qubit degree bounded, and requires positive rate and linear distance.","progress":["Gu and Soleimanifar identify small patterns of errors for which a fractional vector costs less than the true error. In their example with five flips, assigning $1/2$ to eight coordinates and zero elsewhere satisfies the local constraints at cost $4$ \\sourcecite{ref:3575a17f-gu}{GS26}, Proposition~III.5 and Fig.~1(a). Proposition~III.6 gives a related obstruction from a cycle of overlapping stabilizers.","The same authors use ordered statistics decoding to turn fractional solutions into binary corrections that reproduce the measured syndrome \\sourcecite{ref:3575a17f-gu}{GS26}, Sections~IV and~V. This extra step couples the choices on different qubits and falls outside the prescribed nearest-coordinate rounding rule."],"references":[{"key":"GS26","label":"ref:3575a17f-gu","tex":"S. Gu and M. Soleimanifar, ``Power and Limitations of Linear Programming Decoder for Quantum LDPC Codes,'' \\emph{IEEE Transactions on Information Theory} \\textbf{72}, no.~10 (2026). \\href{https://doi.org/10.1109/TIT.2026.3715538}{doi:10.1109/TIT.2026.3715538}. \\href{https://arxiv.org/abs/2508.04769v2}{arXiv:2508.04769v2}."}],"comment":"A fractional optimum can round to a correction that differs from the true error by a stabilizer. A general impossibility proof must account for this freedom and for all permitted choices of redundant checks and minimizers. It must also show failure of the threshold criterion under independent noise, since an isolated bad pattern may have vanishing probability.","contributors":[]}}
---
## Source

Gu and Soleimanifar suggest using redundant checks to obtain provable thresholds for linear programming decoders [GS26](https://doi.org/10.1109/TIT.2026.3715538), Section VI. This formulation fixes the local constraints and rounding rule, keeps both check weight and qubit degree bounded, and requires positive rate and linear distance.

## Progress

Gu and Soleimanifar identify small patterns of errors for which a fractional vector costs less than the true error. In their example with five flips, assigning $1/2$ to eight coordinates and zero elsewhere satisfies the local constraints at cost $4$ [GS26](https://doi.org/10.1109/TIT.2026.3715538), Proposition III.5 and Fig. 1(a). Proposition III.6 gives a related obstruction from a cycle of overlapping stabilizers.

The same authors use ordered statistics decoding to turn fractional solutions into binary corrections that reproduce the measured syndrome [GS26](https://doi.org/10.1109/TIT.2026.3715538), Sections IV and V. This extra step couples the choices on different qubits and falls outside the prescribed nearest-coordinate rounding rule.

## Comment

A fractional optimum can round to a correction that differs from the true error by a stabilizer. A general impossibility proof must account for this freedom and for all permitted choices of redundant checks and minimizers. It must also show failure of the threshold criterion under independent noise, since an isolated bad pattern may have vanishing probability.

## References

**GS26** S. Gu and M. Soleimanifar, “Power and Limitations of Linear Programming Decoder for Quantum LDPC Codes,” *IEEE Transactions on Information Theory* **72**, no. 10 (2026). [doi:10.1109/TIT.2026.3715538](https://doi.org/10.1109/TIT.2026.3715538). [arXiv:2508.04769v2](https://arxiv.org/abs/2508.04769v2).
