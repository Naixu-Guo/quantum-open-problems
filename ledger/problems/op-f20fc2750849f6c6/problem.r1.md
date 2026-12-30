---
id: "01MB2EZRPZDBGT26P9JJJJQ121"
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
topicIds: ["quantum-coding-theory","quantum-ldpc-codes"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M87VW3NC09EY0YTGXZ2Y29MC"]
title: "Deterministic quantum LDPC codes near the Gilbert–Varshamov distance at rate one half"
aliases: ["op-f20fc2750849f6c6","op_f20fc2750849f6c6","01MB2EZRPZDBGT26P9JJJJQ121"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_f20fc2750849f6c6.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_f20fc2750849f6c6","ulid":"01MB2EZRPZDBGT26P9JJJJQ121","aliases":["op_f20fc2750849f6c6","01MB2EZRPZDBGT26P9JJJJQ121","op-f20fc2750849f6c6"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.247Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory","quantum-ldpc-codes"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M87VW3NC09EY0YTGXZ2Y29MC"]},"title":"Deterministic quantum LDPC codes near the Gilbert–Varshamov distance at rate one half","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory","Quantum LDPC codes"],"statement":"Can a deterministic polynomial-time construction of qubit low-density parity-check (LDPC) codes approach the Gilbert–Varshamov distance arbitrarily closely at limiting rate $1/2$?\n\nFor $0<x<1$, let $h_2(x):=-x\\log_2 x-(1-x)\\log_2(1-x)$ be the binary entropy in bits. The target relative distance $\\delta_{\\mathrm{GV}}$ is the unique number in $(0,1/2)$ satisfying\n\\begin{equation}\n  h_2(\\delta_{\\mathrm{GV}})+\\delta_{\\mathrm{GV}}\\log_2 3=1/2.\n  \\label{eq:f20fc275-benchmark}\n\\end{equation}\n\nFor each fixed accuracy $\\varepsilon>0$, seek a deterministic algorithm that takes a positive integer $N$ specifying the desired scale of the block length. It must run in time polynomial in the value of $N$ and output a list of stabilizer generators on $n$ qubits. For all sufficiently large $N$, the length must satisfy $cN\\leq n\\leq CN$ for positive constants $c,C$ depending only on $\\varepsilon$.\n\nA stabilizer code on $n$ qubits is the nonzero joint $+1$ eigenspace of commuting Pauli checks. It encodes $k$ logical qubits if its dimension is $2^k$. The weight of a Pauli counts its nonidentity factors. The distance $d$ is the minimum weight of a Pauli that commutes with all checks and acts as a nonscalar operator on the code.\n\nThe degree of a qubit counts all listed checks that act nontrivially on it. For the output list, every check weight and every qubit degree must be at most a constant $w$ depending only on $\\varepsilon$. As $N\\to\\infty$, the rate must satisfy $k/n\\to 1/2$. The relative distance must satisfy $d/n\\geq\\delta_{\\mathrm{GV}}-\\varepsilon$ for all sufficiently large $N$.","source":"Mittal, Srivastava, Tulsiani and Wootters distinguish randomized constructions from explicit ones in Section 1 of \\sourcecite{ref:f20fc275-mstw}{MSTW26}. This question fixes the rate at $1/2$ and asks for a deterministic algorithm that produces sparse checks at every sufficiently large length scale.","progress":["For each fixed $\\varepsilon>0$, the randomized construction of Mittal et al. gives qubit LDPC codes at rate $1/2$ with relative distance above $\\delta_{\\mathrm{GV}}-\\varepsilon$ except with exponentially small probability. Its distance analysis uses independently sampled inner stabilizer codes (Theorem 1.2 and Section 5.2 of \\sourcecite{ref:f20fc275-mstw}{MSTW26}).","Larsen and Vdovina give a deterministic algorithm that constructs sparse check matrices in $O(n\\operatorname{polylog} n)$ bit operations. Their quantum Tanner codes have positive relative distance and can meet any prescribed lower bound on the rate below one. Their distance guarantee does not approach the Gilbert--Varshamov value at rate $1/2$ (Theorems B and 14.3 of \\sourcecite{ref:f20fc275-lv}{LV26})."],"references":[{"key":"MSTW26","label":"ref:f20fc275-mstw","tex":"T. Mittal, S. Srivastava, M. Tulsiani, and M. Wootters, ``Random Quantum LDPC Codes Approaching the Gilbert--Varshamov Bound,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2610.02648v1}{arXiv:2610.02648v1}."},{"key":"LV26","label":"ref:f20fc275-lv","tex":"N. S. Larsen and A. Vdovina, ``Quantum Tanner Codes from Cube Complexes and Quaternionic Lattices,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2612.14056v1}{arXiv:2612.14056v1}."}],"comment":"The \\href{https://qiqc-op.com/problem/op_787284adc73c8f63/}{question about attaining the Gilbert--Varshamov bound with sparse checks} asks for one family with a fixed sparsity bound all the way to the endpoint. Here the sparsity bound may grow as $\\varepsilon$ decreases. The challenge is to guarantee the distance deterministically in polynomial time for each fixed $\\varepsilon$.","contributors":[]}}
---
## Source

Mittal, Srivastava, Tulsiani and Wootters distinguish randomized constructions from explicit ones in Section 1 of [MSTW26](https://arxiv.org/abs/2610.02648v1). This question fixes the rate at $1/2$ and asks for a deterministic algorithm that produces sparse checks at every sufficiently large length scale.

## Progress

For each fixed $\varepsilon>0$, the randomized construction of Mittal et al. gives qubit LDPC codes at rate $1/2$ with relative distance above $\delta_{\mathrm{GV}}-\varepsilon$ except with exponentially small probability. Its distance analysis uses independently sampled inner stabilizer codes (Theorem 1.2 and Section 5.2 of [MSTW26](https://arxiv.org/abs/2610.02648v1)).

Larsen and Vdovina give a deterministic algorithm that constructs sparse check matrices in $O(n\operatorname{polylog} n)$ bit operations. Their quantum Tanner codes have positive relative distance and can meet any prescribed lower bound on the rate below one. Their distance guarantee does not approach the Gilbert–Varshamov value at rate $1/2$ (Theorems B and 14.3 of [LV26](https://arxiv.org/abs/2612.14056v1)).

## Comment

The [question about attaining the Gilbert–Varshamov bound with sparse checks](https://qiqc-op.com/problem/op_787284adc73c8f63/) asks for one family with a fixed sparsity bound all the way to the endpoint. Here the sparsity bound may grow as $\varepsilon$ decreases. The challenge is to guarantee the distance deterministically in polynomial time for each fixed $\varepsilon$.

## References

**MSTW26** T. Mittal, S. Srivastava, M. Tulsiani, and M. Wootters, “Random Quantum LDPC Codes Approaching the Gilbert–Varshamov Bound,” arXiv preprint (2026). [arXiv:2610.02648v1](https://arxiv.org/abs/2610.02648v1).

**LV26** N. S. Larsen and A. Vdovina, “Quantum Tanner Codes from Cube Complexes and Quaternionic Lattices,” arXiv preprint (2026). [arXiv:2612.14056v1](https://arxiv.org/abs/2612.14056v1).
