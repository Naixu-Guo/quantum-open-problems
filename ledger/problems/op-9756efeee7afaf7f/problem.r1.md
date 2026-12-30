---
id: "01MB2EZRKGQNRKF3HN13XZS543"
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
topicIds: ["quantum-ldpc-codes","clifford-hierarchy"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M2JD0QDEDZ78QV24WQ3VS9BN"]
title: "Transversal CCZ on every matching logical triple of three identical CSS LDPC blocks"
aliases: ["op-9756efeee7afaf7f","op_9756efeee7afaf7f","01MB2EZRKGQNRKF3HN13XZS543"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_9756efeee7afaf7f.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_9756efeee7afaf7f","ulid":"01MB2EZRKGQNRKF3HN13XZS543","aliases":["op_9756efeee7afaf7f","01MB2EZRKGQNRKF3HN13XZS543","op-9756efeee7afaf7f"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.136Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-ldpc-codes","clifford-hierarchy"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M2JD0QDEDZ78QV24WQ3VS9BN"]},"title":"Transversal CCZ on every matching logical triple of three identical CSS LDPC blocks","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum LDPC codes","Clifford hierarchy"],"statement":"Apply a controlled-controlled-$Z$ gate at each physical coordinate of three identical blocks of a qubit Calderbank–Shor–Steane (CSS) code.\n\nConsider a family of such codes with unbounded block lengths $n$. Each code encodes $k$ qubits with distance $d$. Here $d$ is the minimum weight of a Pauli preserving the code and acting as a nonscalar operator on it. The weight of a Pauli is the number of its nonidentity factors. Require uniform positive lower bounds on $k/n$ and $d/n$. The code is the joint $+1$ eigenspace of commuting Pauli checks. These stabilizer generators must be products of $X$ operators or products of $Z$ operators, with uniformly bounded weight and uniformly bounded number of generators per qubit. These are low-density parity-check (LDPC) codes.\n\nFor each code fix an encoding isometry $V$ from $k$ qubits onto the codespace. Each logical $Z$ must have a physical Pauli representative of pure $Z$ type. Write $\\mathrm{CCZ}$ for the three-qubit gate that multiplies $\\ket{111}$ by $-1$ and fixes the other computational basis states. For $1\\leq r\\leq n$ and $1\\leq i\\leq k$, let $U_r$ apply $\\mathrm{CCZ}$ to qubit $r$ of each block, and let $L_i$ apply it to logical qubit $i$ of each block.\n\nFor some real phase $\\phi$, with $\\mathrm{i}$ the imaginary unit, require\n\\begin{equation}\n  \\left(\\prod_{r=1}^n U_r\\right)V^{\\otimes 3}=e^{\\mathrm{i}\\phi}V^{\\otimes 3}\\left(\\prod_{i=1}^k L_i\\right).\n  \\label{eq:9756efee-ccz}\n\\end{equation}\nThis identity must hold on the whole logical space, including inputs entangled with a reference, without extra blocks, measurements or corrections.\n\nCan a family of such codes and encodings implement all the matching logical gates simultaneously in this way?","source":"The parallel logical gates of Li, Li, Han, and Liu \\sourcecite{ref:9756efee-llhl}{LLHL26}, Theorem~3.11, motivate a stronger requirement. Here the same code and encoding are used in all three blocks, and the prescribed logical action must hold with every logical qubit available for data.","progress":["Li, Li, Han, and Liu obtain a linear number of disjoint logical $\\mathrm{CCZ}$ gates on good CSS LDPC codes \\sourcecite{ref:9756efee-llhl}{LLHL26}, Theorem~3.11 and equations~(3.225)--(3.227). The physical operation preserves the full codespace. Their derivation of the product of logical gates initializes the logical coordinates outside the selected set to zero.","San-José constructs binary triorthogonal codes with positive rate and relative distance \\sourcecite{ref:9756efee-sj}{SJ26}, Proposition~3.2, Theorem~5.4 and Corollary~7.2. Equations~(21)--(23) imply the desired action on three copies. The overlap of three generator rows has odd size exactly when all three are the same logical row, so only matching logical triples contribute a phase. However, the $X$ checks come from a shortening of a classical code of linear distance, followed by an injective map on each symbol. Every nonzero $X$ check therefore has linear weight in this family."],"references":[{"key":"LLHL26","label":"ref:9756efee-llhl","tex":"Y. Li, Z. Li, Z. Han, and Z.-W. Liu, ``Parallelizable and addressable transversal non-Clifford gates on good quantum LDPC codes,'' arXiv:2609.26691v3 (2026).\n\\href{https://arxiv.org/abs/2609.26691v3}{arXiv:2609.26691v3}."},{"key":"SJ26","label":"ref:9756efee-sj","tex":"R. San-José, ``Asymptotically good binary triorthogonal codes and higher-level transversal gates,'' arXiv:2609.08203v2 (2026).\n\\href{https://arxiv.org/abs/2609.08203v2}{arXiv:2609.08203v2}."}],"comment":"The \\href{https://qiqc-op.com/problem/op_15c6d5adf1796d86/}{related problem on transversal gates} allows three different codes, requires a linear total number of logical qubits and accepts any non-Clifford logical action. Here each physical coordinate participates, and the phases must give exactly one $\\mathrm{CCZ}$ per matching logical triple without additional couplings. Fixing unused logical qubits by adding stabilizers can introduce checks of unbounded weight.","contributors":[]}}
---
## Source

The parallel logical gates of Li, Li, Han, and Liu [LLHL26](https://arxiv.org/abs/2609.26691v3), Theorem 3.11, motivate a stronger requirement. Here the same code and encoding are used in all three blocks, and the prescribed logical action must hold with every logical qubit available for data.

## Progress

Li, Li, Han, and Liu obtain a linear number of disjoint logical $\mathrm{CCZ}$ gates on good CSS LDPC codes [LLHL26](https://arxiv.org/abs/2609.26691v3), Theorem 3.11 and equations (3.225)–(3.227). The physical operation preserves the full codespace. Their derivation of the product of logical gates initializes the logical coordinates outside the selected set to zero.

San-José constructs binary triorthogonal codes with positive rate and relative distance [SJ26](https://arxiv.org/abs/2609.08203v2), Proposition 3.2, Theorem 5.4 and Corollary 7.2. Equations (21)–(23) imply the desired action on three copies. The overlap of three generator rows has odd size exactly when all three are the same logical row, so only matching logical triples contribute a phase. However, the $X$ checks come from a shortening of a classical code of linear distance, followed by an injective map on each symbol. Every nonzero $X$ check therefore has linear weight in this family.

## Comment

The [related problem on transversal gates](https://qiqc-op.com/problem/op_15c6d5adf1796d86/) allows three different codes, requires a linear total number of logical qubits and accepts any non-Clifford logical action. Here each physical coordinate participates, and the phases must give exactly one $\mathrm{CCZ}$ per matching logical triple without additional couplings. Fixing unused logical qubits by adding stabilizers can introduce checks of unbounded weight.

## References

**LLHL26** Y. Li, Z. Li, Z. Han, and Z.-W. Liu, “Parallelizable and addressable transversal non-Clifford gates on good quantum LDPC codes,” arXiv:2609.26691v3 (2026). [arXiv:2609.26691v3](https://arxiv.org/abs/2609.26691v3).

**SJ26** R. San-José, “Asymptotically good binary triorthogonal codes and higher-level transversal gates,” arXiv:2609.08203v2 (2026). [arXiv:2609.08203v2](https://arxiv.org/abs/2609.08203v2).
