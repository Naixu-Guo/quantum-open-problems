---
id: "01MB2EZRRPMZ54GDPD5G1ZYD9X"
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
topicIds: ["quantum-coding-theory","self-correcting-quantum-memories","quantum-thermodynamics"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M1HME780CWYHZHQFF0KN89BM"]
title: "Passive quantum memory in three dimensions with quadratic distance"
aliases: ["op-32943edc48b83d51","op_32943edc48b83d51","01MB2EZRRPMZ54GDPD5G1ZYD9X"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_32943edc48b83d51.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_32943edc48b83d51","ulid":"01MB2EZRRPMZ54GDPD5G1ZYD9X","aliases":["op_32943edc48b83d51","01MB2EZRRPMZ54GDPD5G1ZYD9X","op-32943edc48b83d51"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.302Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory","self-correcting-quantum-memories","quantum-thermodynamics"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M1HME780CWYHZHQFF0KN89BM"]},"title":"Passive quantum memory in three dimensions with quadratic distance","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory","Self-correcting quantum memories","Quantum thermodynamics"],"statement":"Consider a passive quantum memory defined by local commuting Pauli checks in a three-dimensional cube, with recovery allowed only at readout.\n\nTake a sequence of cubes $\\{1,\\ldots,L\\}^3$ with $L\\to\\infty$, using ordinary lattice distance without periodic identification. Bound the number of qubits per site, the diameter of each check and the number of checks meeting a qubit by constants independent of $L$. The checks are commuting Hermitian Pauli operators with a common $+1$ eigenspace. Each check contributes one unit of energy when its eigenvalue is $-1$ and zero otherwise.\n\nThe entire ground space encodes $k_L$ logical qubits, so it has dimension $2^{k_L}$. Its distance $d_L$ is the fewest qubits on which a Pauli operator can act nontrivially while preserving the ground space and inducing a nonscalar operation there. Require $k_L\\ge aL$ and $d_L\\ge bL^2$ for constants $a,b>0$.\n\nStart in the ground space and let the accumulated Pauli error $E$ initially be the identity. Let $u(E)$ count the checks that anticommute with $E$. At inverse temperature $\\beta>0$, the error evolves by a continuous-time Markov process. For each Pauli $P$ acting as $X$, $Y$ or $Z$ on one qubit and as the identity elsewhere, the transition from $E$ to $PE$ changes the energy by $\\Delta:=u(PE)-u(E)$ and has rate $1/(1+\\exp(\\beta\\Delta))$. Ignore global phases. The only intervention is a recovery channel on the physical qubits at readout, with no access to the error history.\n\nTo test storage for time $t$, encode one half of a maximally entangled state of the full logical register and a reference. Let $F_L(t,\\beta)$ be the probability of passing a projection onto that same state after readout, averaged over the noise and maximized over recovery channels. One finite inverse temperature threshold $\\beta_0>0$ must work for the entire family. For every fixed $\\beta>\\beta_0$ there must be a constant $c_\\beta>0$ such that, for all sufficiently large $L$ and every $0\\le t\\le\\exp(c_\\beta L)$, the fidelity satisfies\n\\begin{equation}\n  F_L(t,\\beta)>2/3.\n  \\label{eq:32943edc-storage}\n\\end{equation}\n\nCan a single family of such memories satisfy both code bounds and the exponential storage guarantee for the full logical register?","source":"This question combines the three-dimensional code parameters studied by Yuan in Section I.1 of \\sourcecite{ref:32943edc-layer}{Yua26a} with the thermal storage problem in Section II of \\sourcecite{ref:32943edc-memory}{Yua26b}. It asks for a lifetime guarantee starting in the ground space.","progress":["Yuan's three-dimensional layer codes can encode $\\Theta(L)$ qubits with distance $\\Theta(L^2)$. For these codes the heat bath process at fixed temperature mixes in time at most linear in the number of physical qubits. Thus the two code parameters alone do not ensure long storage (Theorems 36 and 61, Corollary 48 and Appendix E of \\sourcecite{ref:32943edc-layer}{Yua26a}).","A different construction of Yuan achieves the requested powers of $L$ for the number of logical qubits, distance and logarithm of the storage time up to polylogarithmic losses. Its lifetime lower bound uses a thermal encoding in which the initial check outcomes follow their equilibrium distribution (Theorem 11 and Corollary 13 of \\sourcecite{ref:32943edc-memory}{Yua26b})."],"references":[{"key":"Yua26a","label":"ref:32943edc-layer","tex":"A. C. Yuan, ``Optimal Codes in $D\\ge 3$ Dimensions,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2612.02151v1}{arXiv:2612.02151v1}."},{"key":"Yua26b","label":"ref:32943edc-memory","tex":"A. C. Yuan, ``Almost optimal self-correcting quantum memories in $D\\ge 3$ dimensions,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2612.02133v1}{arXiv:2612.02133v1}."}],"comment":"Starting in the ground space fixes every initial check outcome to $+1$. The challenge is to protect the entire register from this initial condition while meeting all three bounds without logarithmic losses. The related \\href{https://qiqc-op.com/problem/op_e4a8ae208470f288/}{three-dimensional memory problem} asks for a diverging lifetime with efficient readout and uses a different recovery criterion.","contributors":[]}}
---
## Source

This question combines the three-dimensional code parameters studied by Yuan in Section I.1 of [Yua26a](https://arxiv.org/abs/2612.02151v1) with the thermal storage problem in Section II of [Yua26b](https://arxiv.org/abs/2612.02133v1). It asks for a lifetime guarantee starting in the ground space.

## Progress

Yuan’s three-dimensional layer codes can encode $\Theta(L)$ qubits with distance $\Theta(L^2)$. For these codes the heat bath process at fixed temperature mixes in time at most linear in the number of physical qubits. Thus the two code parameters alone do not ensure long storage (Theorems 36 and 61, Corollary 48 and Appendix E of [Yua26a](https://arxiv.org/abs/2612.02151v1)).

A different construction of Yuan achieves the requested powers of $L$ for the number of logical qubits, distance and logarithm of the storage time up to polylogarithmic losses. Its lifetime lower bound uses a thermal encoding in which the initial check outcomes follow their equilibrium distribution (Theorem 11 and Corollary 13 of [Yua26b](https://arxiv.org/abs/2612.02133v1)).

## Comment

Starting in the ground space fixes every initial check outcome to $+1$. The challenge is to protect the entire register from this initial condition while meeting all three bounds without logarithmic losses. The related [three-dimensional memory problem](https://qiqc-op.com/problem/op_e4a8ae208470f288/) asks for a diverging lifetime with efficient readout and uses a different recovery criterion.

## References

**Yua26a** A. C. Yuan, “Optimal Codes in $D\ge 3$ Dimensions,” arXiv preprint (2026). [arXiv:2612.02151v1](https://arxiv.org/abs/2612.02151v1).

**Yua26b** A. C. Yuan, “Almost optimal self-correcting quantum memories in $D\ge 3$ dimensions,” arXiv preprint (2026). [arXiv:2612.02133v1](https://arxiv.org/abs/2612.02133v1).
