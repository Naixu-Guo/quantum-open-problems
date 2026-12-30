---
id: "01MB2EZRQV8YZE0R9Q6T77JX6X"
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
topicIds: ["quantum-ldpc-codes","quantum-circuit-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M2JD0QFNXTMGCBQ405DNSW8Z"]
title: "Reducing CSS check weight and qubit degree with a shallow Clifford circuit"
aliases: ["op-6515f7d2e4dfbb80","op_6515f7d2e4dfbb80","01MB2EZRQV8YZE0R9Q6T77JX6X"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_6515f7d2e4dfbb80.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_6515f7d2e4dfbb80","ulid":"01MB2EZRQV8YZE0R9Q6T77JX6X","aliases":["op_6515f7d2e4dfbb80","01MB2EZRQV8YZE0R9Q6T77JX6X","op-6515f7d2e4dfbb80"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.275Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-ldpc-codes","quantum-circuit-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M2JD0QFNXTMGCBQ405DNSW8Z"]},"title":"Reducing CSS check weight and qubit degree with a shallow Clifford circuit","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum LDPC codes","Quantum circuit complexity"],"statement":"Can every qubit CSS code be converted to one with bounded check weight and qubit degree by a shallow Clifford circuit that preserves a constant fraction of the distance?\n\nA stabilizer code on $n$ qubits is the nonzero joint $+1$ eigenspace of commuting Pauli checks. It encodes $k$ logical qubits if its dimension is $2^k$. The weight of a Pauli counts its nonidentity factors. The distance $d$ is the minimum weight of a Pauli that commutes with all checks and acts as a nonscalar operator on the code. A Calderbank–Shor–Steane (CSS) code admits generators each consisting, up to sign, entirely of $X$ and identity factors or entirely of $Z$ and identity factors.\n\nThe degree of a qubit counts all checks that act nontrivially on it. The input is a list of checks of the two CSS types on $n$ qubits. For a code with $k=0$, set $d:=+\\infty$. Let $w\\geq 1$ be an integer bounding both the maximum check weight and the maximum qubit degree in this list. Thus $nw$ bounds the number of pairs consisting of a check and a qubit in its support.\n\nA single algorithm must take the check list and $w$ as input and output checks defining a CSS code on $O(nw)$ qubits that encodes the same $k$ logical qubits and has distance at least $cd$ for an absolute constant $c>0$. One absolute constant must bound every output check weight and every output qubit degree.\n\nThe algorithm must also give a Clifford circuit that maps the input code space, tensored with a product of single-qubit stabilizer states on the additional qubits, onto the output code space. Each additional qubit starts in an eigenstate of $X$, $Y$, or $Z$. Each gate acts on at most two qubits and maps Pauli operators to Pauli operators by conjugation. Any pair of qubits may interact.\n\nThe circuit must use $O(nw)$ gates and have depth $O(\\log(w+1))$, counting layers of gates on disjoint qubits. All constants in these bounds are independent of the input code, $n$, and $w$.","source":"The reduction of check weights by Hsieh, Li, and Lin \\sourcecite{ref:6515f7d2-hll}{HLL25}, Theorem~1.1, motivates a different tradeoff. Here it suffices to retain a constant fraction of the initial distance, but the output size and the number of gates for converting an encoded state must both be linear in the incidence bound $nw$.","progress":["Hsieh, Li, and Lin preserve the number of logical qubits and achieve check weight at most $5$ and qubit degree at most $6$ \\sourcecite{ref:6515f7d2-hll}{HLL25}, Theorem~1.1. For growing $w$, their output has distance $\\Omega(dw)$ and uses $O(nw^2\\log w)$ qubits.","Bacon, Flammia, Harrow, and Shi preserve the number of logical qubits and the distance using a subsystem code with bounded gauge generator weights \\sourcecite{ref:6515f7d2-bfhs}{BFHS17}, Theorem~1. Their size bound scales with the sum of the input generator weights, which is at most $nw$ here. Gauge generators can anticommute, so this bound does not supply commuting CSS checks of bounded weight."],"references":[{"key":"HLL25","label":"ref:6515f7d2-hll","tex":"M.-H. Hsieh, X. Li, and T.-C. Lin, ``Simplified Quantum Weight Reduction with Optimal Bounds,'' arXiv:2510.09601v2 (2025, revised 2026).\n\\href{https://arxiv.org/abs/2510.09601v2}{arXiv:2510.09601v2}."},{"key":"BFHS17","label":"ref:6515f7d2-bfhs","tex":"D. Bacon, S. T. Flammia, A. W. Harrow, and J. Shi, ``Sparse Quantum Codes From Quantum Circuits,'' \\emph{IEEE Transactions on Information Theory} \\textbf{63}(4), 2464--2479 (2017).\n\\href{https://doi.org/10.1109/TIT.2017.2663199}{doi:10.1109/TIT.2017.2663199}.\n\\href{https://arxiv.org/abs/1411.3334v5}{arXiv:1411.3334v5}."}],"comment":"The \\href{https://qiqc-op.com/problem/op_62c9d73ced040f87/}{related encoder problem} seeks a fast encoder for some good code family starting from unencoded data. Here the input may be any CSS code. The conversion must carry its entire codespace onto the new one within depth $O(\\log(w+1))$, even when $w$ grows much more slowly than $n$.","contributors":[]}}
---
## Source

The reduction of check weights by Hsieh, Li, and Lin [HLL25](https://arxiv.org/abs/2510.09601v2), Theorem 1.1, motivates a different tradeoff. Here it suffices to retain a constant fraction of the initial distance, but the output size and the number of gates for converting an encoded state must both be linear in the incidence bound $nw$.

## Progress

Hsieh, Li, and Lin preserve the number of logical qubits and achieve check weight at most $5$ and qubit degree at most $6$ [HLL25](https://arxiv.org/abs/2510.09601v2), Theorem 1.1. For growing $w$, their output has distance $\Omega(dw)$ and uses $O(nw^2\log w)$ qubits.

Bacon, Flammia, Harrow, and Shi preserve the number of logical qubits and the distance using a subsystem code with bounded gauge generator weights [BFHS17](https://doi.org/10.1109/TIT.2017.2663199), Theorem 1. Their size bound scales with the sum of the input generator weights, which is at most $nw$ here. Gauge generators can anticommute, so this bound does not supply commuting CSS checks of bounded weight.

## Comment

The [related encoder problem](https://qiqc-op.com/problem/op_62c9d73ced040f87/) seeks a fast encoder for some good code family starting from unencoded data. Here the input may be any CSS code. The conversion must carry its entire codespace onto the new one within depth $O(\log(w+1))$, even when $w$ grows much more slowly than $n$.

## References

**HLL25** M.-H. Hsieh, X. Li, and T.-C. Lin, “Simplified Quantum Weight Reduction with Optimal Bounds,” arXiv:2510.09601v2 (2025, revised 2026). [arXiv:2510.09601v2](https://arxiv.org/abs/2510.09601v2).

**BFHS17** D. Bacon, S. T. Flammia, A. W. Harrow, and J. Shi, “Sparse Quantum Codes From Quantum Circuits,” *IEEE Transactions on Information Theory* **63**(4), 2464–2479 (2017). [doi:10.1109/TIT.2017.2663199](https://doi.org/10.1109/TIT.2017.2663199). [arXiv:1411.3334v5](https://arxiv.org/abs/1411.3334v5).
