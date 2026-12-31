---
id: "01MB2EZRGY840XJ7DWPEA1DHBX"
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
topicIds: ["quantum-coding-theory","quantum-recovery"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Hidden bit flips near the toric code erasure threshold"
aliases: ["op-069b091eee22aad7","op_069b091eee22aad7","01MB2EZRGY840XJ7DWPEA1DHBX"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_069b091eee22aad7.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_069b091eee22aad7","ulid":"01MB2EZRGY840XJ7DWPEA1DHBX","aliases":["op_069b091eee22aad7","01MB2EZRGY840XJ7DWPEA1DHBX","op-069b091eee22aad7"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.054Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory","quantum-recovery"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Hidden bit flips near the toric code erasure threshold","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory","Quantum recovery"],"statement":"What is the leading asymptotic behavior of the tolerable bit flip probability as the erasure probability approaches $1/2$ from below in the square toric code?\n\nFor each integer $L\\geq 3$, place a qubit on each edge of an $L\\times L$ square lattice with periodic boundaries. Products of Pauli $X$ on the edges incident to each vertex and products of Pauli $Z$ on the edges bounding each face generate the stabilizer group. The common $+1$ eigenspace of these generators encodes two qubits.\n\nEach qubit is independently erased with probability $q\\in[0,1/2)$, and the receiver learns the erased locations. On each surviving qubit, independently apply Pauli $X$ with conditional probability $p\\in[0,1/2]$. These flips are unreported. The receiver has perfect measurement outcomes for all stabilizers supported entirely on surviving qubits.\n\nStart with the two logical qubits maximally entangled with a reference of equal dimension. Let $E_L(p,q)$ be the smallest entanglement infidelity over recovery channels using the surviving qubits and the available information. Equivalently, maximize the probability of passing a projection onto the initial joint state after recovery, averaging over the errors and outcomes. The infidelity is one minus this maximum probability.\n\nDefine the tolerable bit flip probability by\n\\begin{equation}\n  p_c(q):=\\sup\\{p\\in[0,1/2]:\\lim_{L\\to\\infty}E_L(p,q)=0\\}.\n  \\label{eq:069b091e-threshold}\n\\end{equation}\n\nTo distinguish a logarithmic correction from a linear dependence on $1/2-q$, consider the ratio $p_c(q)\\log_2(1/p_c(q))/(1/2-q)$ as $q\\to(1/2)^-$. The product $p_c(q)\\log_2(1/p_c(q))$ is interpreted by continuity if $p_c(q)=0$. A finite positive limit would give the leading coefficient on that scale. The question also covers the case in which the ratio has no finite positive limit.","source":"This question asks for the exact behavior near the erasure endpoint of the tradeoff studied numerically by Stace, Barrett, and Doherty \\sourcecite{ref:069b091e-stace}{SBD09}. The logarithmic scale comes from the entropy prediction in \\sourcecite{ref:069b091e-aitchison}{AEBWM26}, Section~III.1.3.","progress":["For pure erasures the threshold is $1/2$, the bond percolation threshold of the square lattice. With both loss and unreported errors, Stace, Barrett, and Doherty simulated a matching decoder. They observed that the scaling fit used to estimate its threshold breaks down for $q\\geq0.425$ \\sourcecite{ref:069b091e-stace}{SBD09}, Figs.~2 and~3 and the discussion after Fig.~3.","For every fixed $q<1/2$, Pei proves a positive lower bound on $p_c(q)$ \\sourcecite{ref:069b091e-pei}{Pei26}, Theorem~1.1. Let $\\chi(q)$ be the expected number of vertices connected to the origin, including the origin, when each edge of the infinite square lattice is independently open with probability $q$. A decoder that minimizes the number of errors assigned to surviving edges succeeds with probability tending to one whenever $8\\sqrt{p(1-p)}\\,\\chi(q)<1$.","The conjectured relation in \\sourcecite{ref:069b091e-aitchison}{AEBWM26}, Eqs.~(35)--(36), specializes to $q+(1-q)h_2(p_c(q))=1/2$, where $h_2$ is binary entropy in bits. Since $h_2(p)\\sim p\\log_2(1/p)$ as $p\\to0^+$, this predicts a limit of $2$ for the ratio in the question."],"references":[{"key":"SBD09","label":"ref:069b091e-stace","tex":"T. M. Stace, S. D. Barrett, and A. C. Doherty, ``Thresholds for Topological Codes in the Presence of Loss,'' \\emph{Physical Review Letters} \\textbf{102}, 200501 (2009). \\href{https://doi.org/10.1103/PhysRevLett.102.200501}{doi:10.1103/PhysRevLett.102.200501}. \\href{https://arxiv.org/abs/0904.3556}{arXiv:0904.3556}."},{"key":"Pei26","label":"ref:069b091e-pei","tex":"Y. R. Pei, ``A positive Pauli threshold for the toric code at every erasure rate below one half,'' Hexagon preprint (2026). \\href{https://hexagonmath.org/2612.05712v1}{Hexagon:2612.05712v1}."},{"key":"AEBWM26","label":"ref:069b091e-aitchison","tex":"C. T. Aitchison, L. H. English, B. Béri, D. J. Williamson, and C. K. McLauchlan, ``When the Noise Gets Noisy: Quantum Error Correction with Disordered Noise and Misinformed Decoding,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2611.26506v1}{arXiv:2611.26506v1}."}],"comment":"Pei’s bound ensures a positive threshold at each fixed erasure probability below $1/2$. It does not give the leading coefficient near the endpoint. The goal is to establish the leading behavior for optimal recovery as $q\\to(1/2)^-$, including the coefficient if the logarithmic scale is correct. The limit in lattice size is taken first.","contributors":[]}}
---
## Source

This question asks for the exact behavior near the erasure endpoint of the tradeoff studied numerically by Stace, Barrett, and Doherty [SBD09](https://doi.org/10.1103/PhysRevLett.102.200501). The logarithmic scale comes from the entropy prediction in [AEBWM26](https://arxiv.org/abs/2611.26506v1), Section III.1.3.

## Progress

For pure erasures the threshold is $1/2$, the bond percolation threshold of the square lattice. With both loss and unreported errors, Stace, Barrett, and Doherty simulated a matching decoder. They observed that the scaling fit used to estimate its threshold breaks down for $q\geq0.425$ [SBD09](https://doi.org/10.1103/PhysRevLett.102.200501), Figs. 2 and 3 and the discussion after Fig. 3.

For every fixed $q<1/2$, Pei proves a positive lower bound on $p_c(q)$ [Pei26](https://hexagonmath.org/2612.05712v1), Theorem 1.1. Let $\chi(q)$ be the expected number of vertices connected to the origin, including the origin, when each edge of the infinite square lattice is independently open with probability $q$. A decoder that minimizes the number of errors assigned to surviving edges succeeds with probability tending to one whenever $8\sqrt{p(1-p)}\,\chi(q)<1$.

The conjectured relation in [AEBWM26](https://arxiv.org/abs/2611.26506v1), Eqs. (35)–(36), specializes to $q+(1-q)h_2(p_c(q))=1/2$, where $h_2$ is binary entropy in bits. Since $h_2(p)\sim p\log_2(1/p)$ as $p\to0^+$, this predicts a limit of $2$ for the ratio in the question.

## Comment

Pei’s bound ensures a positive threshold at each fixed erasure probability below $1/2$. It does not give the leading coefficient near the endpoint. The goal is to establish the leading behavior for optimal recovery as $q\to(1/2)^-$, including the coefficient if the logarithmic scale is correct. The limit in lattice size is taken first.

## References

**SBD09** T. M. Stace, S. D. Barrett, and A. C. Doherty, “Thresholds for Topological Codes in the Presence of Loss,” *Physical Review Letters* **102**, 200501 (2009). [doi:10.1103/PhysRevLett.102.200501](https://doi.org/10.1103/PhysRevLett.102.200501). [arXiv:0904.3556](https://arxiv.org/abs/0904.3556).

**Pei26** Y. R. Pei, “A positive Pauli threshold for the toric code at every erasure rate below one half,” Hexagon preprint (2026). [Hexagon:2612.05712v1](https://hexagonmath.org/2612.05712v1).

**AEBWM26** C. T. Aitchison, L. H. English, B. Béri, D. J. Williamson, and C. K. McLauchlan, “When the Noise Gets Noisy: Quantum Error Correction with Disordered Noise and Misinformed Decoding,” arXiv preprint (2026). [arXiv:2611.26506v1](https://arxiv.org/abs/2611.26506v1).
