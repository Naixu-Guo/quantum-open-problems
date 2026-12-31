---
id: "01MB2EZRV6J0RCDJYMMPRD6H7A"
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
topicIds: ["quantum-coding-theory"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M87VW3NC09EY0YTGXZ2Y29MC"]
title: "Exceeding the quantum Gilbert–Varshamov distance at rate one half"
aliases: ["op-48170f43e6a42ad2","op_48170f43e6a42ad2","01MB2EZRV6J0RCDJYMMPRD6H7A"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_48170f43e6a42ad2.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_48170f43e6a42ad2","ulid":"01MB2EZRV6J0RCDJYMMPRD6H7A","aliases":["op_48170f43e6a42ad2","01MB2EZRV6J0RCDJYMMPRD6H7A","op-48170f43e6a42ad2"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.382Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M87VW3NC09EY0YTGXZ2Y29MC"]},"title":"Exceeding the quantum Gilbert–Varshamov distance at rate one half","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory"],"statement":"The quantum Gilbert–Varshamov bound gives a benchmark for the relative distance of qubit stabilizer codes at rate one half.\n\nFor $0<x<1$, define the binary entropy in bits by $h_2(x):=-x\\log_2 x-(1-x)\\log_2(1-x)$. The benchmark $\\delta_{\\mathrm{GV}}$ is the unique solution in $(0,1/2)$ of\n\\begin{equation}\n  h_2(\\delta_{\\mathrm{GV}})+\\delta_{\\mathrm{GV}}\\log_2 3=1/2.\n  \\label{eq:48170f43-benchmark}\n\\end{equation}\n\nA stabilizer code on $n$ qubits is the common $+1$ eigenspace of commuting Pauli checks. A code of dimension $2^k$ encodes $k$ logical qubits. Its distance $d$ is the minimum number of nonidentity factors of a Pauli operator that commutes with all checks and acts as a nonscalar operator on the code. Allow degenerate codes and arbitrary check weights.\n\nIs there a sequence of qubit stabilizer codes with parameters $n_j,k_j,d_j$ for which $n_j\\to\\infty$, $\\liminf_{j\\to\\infty} k_j/n_j\\ge 1/2$ and $\\liminf_{j\\to\\infty}d_j/n_j>\\delta_{\\mathrm{GV}}$?","source":"Theorem 4.4 of Jin and Xing \\sourcecite{ref:48170f43-jx}{JX13} gives the quantum Gilbert--Varshamov bound by counting stabilizer codes. This question asks for a strict improvement at the point on that curve with qubit rate $1/2$.","progress":["For qubits, the counting argument gives an achievable rate of at least $1-h_2(x)-x\\log_2 3$ at relative distance $x$ near $\\delta_{\\mathrm{GV}}$. Taking $x=\\delta_{\\mathrm{GV}}$ reaches the benchmark at rate at least $1/2$ (Corollary 4.3 and Theorem 4.4 of \\sourcecite{ref:48170f43-jx}{JX13}).","Yuan and Zhu improve the guaranteed code dimension by a factor of order $n$ at fixed relative distance in this range. Taking the binary logarithm adds only $O(\\log n)$ logical qubits, so the improvement in rate tends to zero (Theorem 4.1 and Corollary 4.13 of \\sourcecite{ref:48170f43-yz}{YZ26}).","The quantum Hamming bound applies even to degenerate codes. At rate at least $1/2$, its bound on the correctable weight $\\lfloor(d-1)/2\\rfloor$ gives an upper bound of $2\\delta_{\\mathrm{GV}}$ on the asymptotic relative distance (Theorem 1 of \\sourcecite{ref:48170f43-zc}{ZC26})."],"references":[{"key":"JX13","label":"ref:48170f43-jx","tex":"L. Jin and C. Xing, ``Quantum Gilbert--Varshamov Bound Through Symplectic Self-Orthogonal Codes,'' arXiv preprint (2013). \\href{https://arxiv.org/abs/1308.3578v1}{arXiv:1308.3578v1}."},{"key":"YZ26","label":"ref:48170f43-yz","tex":"C. Yuan and R. Zhu, ``A $\\Theta(n)$-Multiplicative Improvement of the Gilbert--Varshamov Bound for Linear and Quantum Codes,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2611.16447v1}{arXiv:2611.16447v1}."},{"key":"ZC26","label":"ref:48170f43-zc","tex":"Y.-X. Zhang and J.-L. Chen, ``Degeneracy Cannot Violate the Quantum Hamming Bound,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2606.15558v1}{arXiv:2606.15558v1}."}],"comment":"The required surplus in relative distance must stay bounded away from zero along the sequence. The related \\href{https://qiqc-op.com/problem/op_787284adc73c8f63/}{quantum LDPC problem} permits equality at the benchmark and requires uniformly sparse checks. Here the checks may have arbitrary weight.","contributors":[]}}
---
## Source

Theorem 4.4 of Jin and Xing [JX13](https://arxiv.org/abs/1308.3578v1) gives the quantum Gilbert–Varshamov bound by counting stabilizer codes. This question asks for a strict improvement at the point on that curve with qubit rate $1/2$.

## Progress

For qubits, the counting argument gives an achievable rate of at least $1-h_2(x)-x\log_2 3$ at relative distance $x$ near $\delta_{\mathrm{GV}}$. Taking $x=\delta_{\mathrm{GV}}$ reaches the benchmark at rate at least $1/2$ (Corollary 4.3 and Theorem 4.4 of [JX13](https://arxiv.org/abs/1308.3578v1)).

Yuan and Zhu improve the guaranteed code dimension by a factor of order $n$ at fixed relative distance in this range. Taking the binary logarithm adds only $O(\log n)$ logical qubits, so the improvement in rate tends to zero (Theorem 4.1 and Corollary 4.13 of [YZ26](https://arxiv.org/abs/2611.16447v1)).

The quantum Hamming bound applies even to degenerate codes. At rate at least $1/2$, its bound on the correctable weight $\lfloor(d-1)/2\rfloor$ gives an upper bound of $2\delta_{\mathrm{GV}}$ on the asymptotic relative distance (Theorem 1 of [ZC26](https://arxiv.org/abs/2606.15558v1)).

## Comment

The required surplus in relative distance must stay bounded away from zero along the sequence. The related [quantum LDPC problem](https://qiqc-op.com/problem/op_787284adc73c8f63/) permits equality at the benchmark and requires uniformly sparse checks. Here the checks may have arbitrary weight.

## References

**JX13** L. Jin and C. Xing, “Quantum Gilbert–Varshamov Bound Through Symplectic Self-Orthogonal Codes,” arXiv preprint (2013). [arXiv:1308.3578v1](https://arxiv.org/abs/1308.3578v1).

**YZ26** C. Yuan and R. Zhu, “A $\Theta(n)$-Multiplicative Improvement of the Gilbert–Varshamov Bound for Linear and Quantum Codes,” arXiv preprint (2026). [arXiv:2611.16447v1](https://arxiv.org/abs/2611.16447v1).

**ZC26** Y.-X. Zhang and J.-L. Chen, “Degeneracy Cannot Violate the Quantum Hamming Bound,” arXiv preprint (2026). [arXiv:2606.15558v1](https://arxiv.org/abs/2606.15558v1).
