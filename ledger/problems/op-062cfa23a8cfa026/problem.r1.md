---
id: "01MB2EZRTBC3DNRAXMJR58HK4H"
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
areaIds: ["quantum-error-correction","quantum-information-theory"]
topicIds: ["quantum-coding-theory","entanglement-assisted-communication"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Distance advantage from a sublinear number of shared Bell pairs"
aliases: ["op-062cfa23a8cfa026","op_062cfa23a8cfa026","01MB2EZRTBC3DNRAXMJR58HK4H"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_062cfa23a8cfa026.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_062cfa23a8cfa026","ulid":"01MB2EZRTBC3DNRAXMJR58HK4H","aliases":["op_062cfa23a8cfa026","01MB2EZRTBC3DNRAXMJR58HK4H","op-062cfa23a8cfa026"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.355Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction","quantum-information-theory"],"topicIds":["quantum-coding-theory","entanglement-assisted-communication"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Distance advantage from a sublinear number of shared Bell pairs","status":"Unsolved","fields":["Quantum Error Correction","Quantum Information Theory"],"topics":["Quantum coding theory","Entanglement-assisted communication"],"statement":"Can a sublinear number of shared Bell pairs strictly increase the optimal asymptotic relative distance of qubit stabilizer codes at some fixed positive transmission rate?\n\nTo send $k$ logical qubits using $n$ transmitted qubits, the sender and receiver initially share $c$ maximally entangled qubit pairs. The sender applies a Clifford unitary to the logical qubits, the sender’s halves of the pairs and $n-k-c\\ge0$ auxiliary qubits initialized to $\\ket{0}$. A Clifford unitary maps Pauli operators to Pauli operators by conjugation. The sender transmits all $n$ outputs. The receiver’s $c$ qubits are noiseless and the recovery may consume the shared entanglement.\n\nThe distance $d$ is the smallest number of transmitted qubits whose erasure at some set of known positions prevents exact recovery. The recovery may use all surviving outputs, the erasure locations and the receiver’s halves of the pairs. It must restore the logical state including its correlations with any reference.\n\nFor $0<R<1$, consider sequences with parameters $n_j,k_j,c_j,d_j$ indexed by $j$ such that $n_j\\to\\infty$ and $\\liminf_{j\\to\\infty}k_j/n_j\\ge R$. Let $\\delta_{\\mathrm{sub}}(R)$ be the supremum of $\\liminf_{j\\to\\infty} d_j/n_j$ over these sequences with $c_j/n_j\\to0$. Define $\\delta_0(R)$ by requiring $c_j=0$ for every $j$.\n\nThe target is $\\delta_{\\mathrm{sub}}(R)>\\delta_0(R)$ for at least one such $R$.","source":"Grassl's examples in \\sourcecite{ref:062cfa23-grassl}{Gra21} show how a single shared pair can increase relative distance when sending one logical qubit. This question asks whether any such advantage survives at positive transmission rate when the number of shared pairs may grow sublinearly.","progress":["Grassl encodes the two bits of a teleportation outcome with a binary linear code. Repeating the length-three code $\\ell$ times gives $n=3\\ell$, $k=c=1$ and $d=2\\ell$. The relative distance is $2/3$, while the transmission rate tends to zero (Figures 4 and 5 and the examples in \\sourcecite{ref:062cfa23-grassl}{Gra21}).","Matsumoto and Özbudak construct codes with positive rate and positive relative distance at a prescribed limiting fraction of shared pairs, including zero. For qubits at zero limiting fraction, the rate guarantee in their Theorem 12, equation (29), agrees with one already achieved by ordinary stabilizer codes. Compare \\sourcecite{ref:062cfa23-mo}{MO26} with Section 3.2, equation (8), of the preprint \\sourcecite{ref:062cfa23-mat}{Mat02}."],"references":[{"key":"Gra21","label":"ref:062cfa23-grassl","tex":"M. Grassl, ``Entanglement-assisted quantum communication beating the quantum Singleton bound,'' \\emph{Physical Review A} \\textbf{103}, L020601 (2021). \\href{https://doi.org/10.1103/PhysRevA.103.L020601}{doi:10.1103/PhysRevA.103.L020601}. \\href{https://arxiv.org/abs/2007.01249v1}{arXiv:2007.01249v1}."},{"key":"MO26","label":"ref:062cfa23-mo","tex":"R. Matsumoto and F. Özbudak, ``Asymptotically good construction of EAQECC with controlled amount of entanglement,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2611.35348v1}{arXiv:2611.35348v1}."},{"key":"Mat02","label":"ref:062cfa23-mat","tex":"R. Matsumoto, ``Improvement of Ashikhmin--Litsyn--Tsfasman bound for quantum codes,'' \\emph{IEEE Transactions on Information Theory} \\textbf{48}(7), 2122--2124 (2002). \\href{https://doi.org/10.1109/TIT.2002.1013156}{doi:10.1109/TIT.2002.1013156}. Section 3.2 of \\href{https://arxiv.org/abs/quant-ph/0107129v3}{arXiv:quant-ph/0107129v3}."}],"comment":"The receiver's halves are protected from erasure. Counting them as extra transmitted qubits would expose them to new erasure patterns and could lower the distance. To rule out a gain one must match the assisted optimum at every fixed positive rate, including when $c$ grows without bound but $c/n$ tends to zero.","contributors":[]}}
---
## Source

Grassl’s examples in [Gra21](https://doi.org/10.1103/PhysRevA.103.L020601) show how a single shared pair can increase relative distance when sending one logical qubit. This question asks whether any such advantage survives at positive transmission rate when the number of shared pairs may grow sublinearly.

## Progress

Grassl encodes the two bits of a teleportation outcome with a binary linear code. Repeating the length-three code $\ell$ times gives $n=3\ell$, $k=c=1$ and $d=2\ell$. The relative distance is $2/3$, while the transmission rate tends to zero (Figures 4 and 5 and the examples in [Gra21](https://doi.org/10.1103/PhysRevA.103.L020601)).

Matsumoto and Özbudak construct codes with positive rate and positive relative distance at a prescribed limiting fraction of shared pairs, including zero. For qubits at zero limiting fraction, the rate guarantee in their Theorem 12, equation (29), agrees with one already achieved by ordinary stabilizer codes. Compare [MO26](https://arxiv.org/abs/2611.35348v1) with Section 3.2, equation (8), of the preprint [Mat02](https://doi.org/10.1109/TIT.2002.1013156).

## Comment

The receiver’s halves are protected from erasure. Counting them as extra transmitted qubits would expose them to new erasure patterns and could lower the distance. To rule out a gain one must match the assisted optimum at every fixed positive rate, including when $c$ grows without bound but $c/n$ tends to zero.

## References

**Gra21** M. Grassl, “Entanglement-assisted quantum communication beating the quantum Singleton bound,” *Physical Review A* **103**, L020601 (2021). [doi:10.1103/PhysRevA.103.L020601](https://doi.org/10.1103/PhysRevA.103.L020601). [arXiv:2007.01249v1](https://arxiv.org/abs/2007.01249v1).

**MO26** R. Matsumoto and F. Özbudak, “Asymptotically good construction of EAQECC with controlled amount of entanglement,” arXiv preprint (2026). [arXiv:2611.35348v1](https://arxiv.org/abs/2611.35348v1).

**Mat02** R. Matsumoto, “Improvement of Ashikhmin–Litsyn–Tsfasman bound for quantum codes,” *IEEE Transactions on Information Theory* **48**(7), 2122–2124 (2002). [doi:10.1109/TIT.2002.1013156](https://doi.org/10.1109/TIT.2002.1013156). Section 3.2 of [arXiv:quant-ph/0107129v3](https://arxiv.org/abs/quant-ph/0107129v3).
