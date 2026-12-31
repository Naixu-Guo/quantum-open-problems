---
id: "01MB2EZRP47SCN5XV6CS61HDTB"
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
areaIds: ["quantum-error-correction","quantum-algorithms"]
topicIds: ["quantum-circuit-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Logarithmic fault-tolerance overhead on fixed bounded-degree hardware"
aliases: ["op-e9df5e9fe31e18a1","op_e9df5e9fe31e18a1","01MB2EZRP47SCN5XV6CS61HDTB"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_e9df5e9fe31e18a1.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_e9df5e9fe31e18a1","ulid":"01MB2EZRP47SCN5XV6CS61HDTB","aliases":["op_e9df5e9fe31e18a1","01MB2EZRP47SCN5XV6CS61HDTB","op-e9df5e9fe31e18a1"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.220Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction","quantum-algorithms"],"topicIds":["quantum-circuit-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Logarithmic fault-tolerance overhead on fixed bounded-degree hardware","status":"Unsolved","fields":["Quantum Error Correction","Quantum Algorithms"],"topics":["Quantum circuit complexity"],"statement":"A fault-tolerant simulator must use the same hardware graph, input and output encodings, and ideal decoder for every circuit of a given width.\n\nChoose constants $b,\\Delta,p_0>0$. For each sufficiently large number $m$ of logical qubits, fix a hardware graph with at most $bm$ vertices, maximum degree at most $\\Delta$ and one physical qubit per vertex. Fix the input and output code embeddings and the ideal output decoder before the circuit is supplied. The constant $p_0$ sets the threshold for the physical fault rate.\n\nThe ideal circuit has depth $D$ with $1\\leq D\\leq m^{10}$. Each layer uses disjoint one- or two-qubit Clifford gates and single-qubit gates $T:=\\operatorname{diag}(1,e^{i\\pi/4})$. Here $i$ is the imaginary unit. A Clifford gate maps Pauli operators to Pauli operators by conjugation. Ideal two-qubit gates may use any pair.\n\nThe simulation may use single-qubit gates, two-qubit gates restricted to graph edges, adaptive single-qubit measurements, preparation and reset. Ancillas are prepared individually within the simulation. The total simulation time must be $O(D\\log m)$ uniformly over circuits. Each layer of disjoint quantum operations takes one time step. Noiseless classical logic may have unrestricted connectivity and polynomial size, but each layer of bounded-fan-in gates also takes one time step. All stored qubits incur idle noise while they wait.\n\nAt every quantum location, independently with probability $p$ for $0<p<p_0$, apply a uniformly random nonidentity Pauli on the participating qubits after the ideal operation, or before a measurement. This includes idle, preparation and reset locations.\n\nThe diamond norm of the difference between the simulated logical channel and the ideal circuit channel must be at most $m^{-2}$, including for encoded inputs entangled with a reference. The fixed ideal decoder must invert the output encoding on its image. It is used only to evaluate the output error.\n\nCan the hardware, encodings and decoder be chosen so that every allowed circuit of Clifford and $T$ gates can be simulated within the stated time and error bounds?","source":"Han and Liu identify restricted physical connectivity as a direction for extending their fault tolerance result \\sourcecite{ref:e9df5e9f-hl}{HL26}, Section~8. The formulation here fixes one graph of bounded degree for each width and asks for a guarantee on the entire logical quantum channel.","progress":["Han and Liu obtain constant space overhead and logarithmic time overhead for sufficiently wide adaptive circuits of Clifford and controlled-controlled-$Z$ gates with classical inputs and outputs \\sourcecite{ref:e9df5e9f-hl}{HL26}, Definition~2.1, Theorem~3.12 and equation~(59). Their time bound includes classical processing. Physical gates may connect arbitrary pairs, and the stated error bound compares classical output distributions.","Gay and Granha Jeronimo fix the graph, encoding and decoding before the circuit is chosen \\sourcecite{ref:e9df5e9f-gj}{GJ26}, Theorem~1.1. They use linear space and bounded degree while tolerating adversarial faults on a constant fraction of the physical qubits per layer. For a unitary Clifford and Toffoli circuit on $m$ qubits with $t$ Toffoli gates, their depth bound is $O(m+t)$, with classical processing time excluded."],"references":[{"key":"HL26","label":"ref:e9df5e9f-hl","tex":"Z. Han and Z.-W. Liu, ``Purely-logarithmic-time- and constant-space-overhead fault-tolerant quantum computation,'' arXiv:2609.28461v2 (2026).\n\\href{https://arxiv.org/abs/2609.28461v2}{arXiv:2609.28461v2}."},{"key":"GJ26","label":"ref:e9df5e9f-gj","tex":"W. Gay and F. Granha Jeronimo, ``Fault-Tolerant Quantum Computation with a Constant Fraction of Adversarial Errors,'' arXiv:2612.29299v1 (2026).\n\\href{https://arxiv.org/abs/2612.29299v1}{arXiv:2612.29299v1}."}],"comment":"Even at $D=1$, the graph must accommodate any pairing of the logical qubits within $O(\\log m)$ time. The challenge is to maintain this overhead per logical layer while counting classical processing and protecting quantum data during every wait. The final error bound must also cover inputs entangled with a reference.","contributors":[]}}
---
## Source

Han and Liu identify restricted physical connectivity as a direction for extending their fault tolerance result [HL26](https://arxiv.org/abs/2609.28461v2), Section 8. The formulation here fixes one graph of bounded degree for each width and asks for a guarantee on the entire logical quantum channel.

## Progress

Han and Liu obtain constant space overhead and logarithmic time overhead for sufficiently wide adaptive circuits of Clifford and controlled-controlled-$Z$ gates with classical inputs and outputs [HL26](https://arxiv.org/abs/2609.28461v2), Definition 2.1, Theorem 3.12 and equation (59). Their time bound includes classical processing. Physical gates may connect arbitrary pairs, and the stated error bound compares classical output distributions.

Gay and Granha Jeronimo fix the graph, encoding and decoding before the circuit is chosen [GJ26](https://arxiv.org/abs/2612.29299v1), Theorem 1.1. They use linear space and bounded degree while tolerating adversarial faults on a constant fraction of the physical qubits per layer. For a unitary Clifford and Toffoli circuit on $m$ qubits with $t$ Toffoli gates, their depth bound is $O(m+t)$, with classical processing time excluded.

## Comment

Even at $D=1$, the graph must accommodate any pairing of the logical qubits within $O(\log m)$ time. The challenge is to maintain this overhead per logical layer while counting classical processing and protecting quantum data during every wait. The final error bound must also cover inputs entangled with a reference.

## References

**HL26** Z. Han and Z.-W. Liu, “Purely-logarithmic-time- and constant-space-overhead fault-tolerant quantum computation,” arXiv:2609.28461v2 (2026). [arXiv:2609.28461v2](https://arxiv.org/abs/2609.28461v2).

**GJ26** W. Gay and F. Granha Jeronimo, “Fault-Tolerant Quantum Computation with a Constant Fraction of Adversarial Errors,” arXiv:2612.29299v1 (2026). [arXiv:2612.29299v1](https://arxiv.org/abs/2612.29299v1).
