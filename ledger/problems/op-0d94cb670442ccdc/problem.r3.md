---
id: "01M91W5DV2PBYSN4DHH5ZWHS6N"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-resource-theory"]
topicIds: ["quantum-magic","additivity-and-regularization"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DT8WKM7P2XWVQGV5WBE","01M208CJ9MKVF4X0B83M9V7QZM"]
title: "Regularized robustness of the Hadamard magic state"
aliases: ["op-0d94cb670442ccdc","op_0d94cb670442ccdc","01M91W5DV2PBYSN4DHH5ZWHS6N"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_0d94cb670442ccdc.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_0d94cb670442ccdc","ulid":"01M91W5DV2PBYSN4DHH5ZWHS6N","aliases":["op_0d94cb670442ccdc","01M91W5DV2PBYSN4DHH5ZWHS6N","op-0d94cb670442ccdc"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.130Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["quantum-magic","additivity-and-regularization"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DT8WKM7P2XWVQGV5WBE","01M208CJ9MKVF4X0B83M9V7QZM"]},"title":"Regularized robustness of the Hadamard magic state","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Quantum magic","Additivity and regularization"],"statement":"Let $H:=\\ket{h}\\bra{h}$ be the single-qubit Hadamard magic state, with $\\ket{h}:=\\cos(\\pi/8)\\ket{0}+\\sin(\\pi/8)\\ket{1}$. On $n$ qubits, let $\\mathcal S_n$ be the finite set of pure stabilizer projectors $U\\ket{0^n}\\bra{0^n}U^\\dagger$ for $n$-qubit Clifford unitaries $U$. This set includes entangled stabilizer states.\n\nFor an $n$-qubit density operator $\\rho$, the robustness of magic is\n\\begin{equation}\n\\mathcal R(\\rho):=\\min_{c\\in\\mathbb R^{\\mathcal S_n}}\n\\left\\{\\sum_{\\sigma\\in\\mathcal S_n}\\lvert c_\\sigma\\rvert:\n\\rho=\\sum_{\\sigma\\in\\mathcal S_n}c_\\sigma\\sigma\\right\\}.\n\\label{eq:q25-decomposition}\n\\end{equation}\nThe coefficients are real and may have either sign. Taking the trace of the decomposition gives $\\sum_{\\sigma\\in\\mathcal S_n}c_\\sigma=1$.\n\nTensor products of stabilizer projectors are stabilizer projectors. Consequently $a_n:=\\mathcal R(H^{\\otimes n})$ satisfies $a_{m+n}\\leq a_m a_n$ and $a_n\\geq1$, so the asymptotic growth factor is\n\\begin{equation}\n\\lim_{n\\to\\infty}\\mathcal R(H^{\\otimes n})^{1/n}\n=\\inf_{n\\geq1}\\mathcal R(H^{\\otimes n})^{1/n}.\n\\label{eq:q25-rate}\n\\end{equation}\nWhat is its exact value?","source":"Howard and Campbell introduced robustness of magic as a cost for simulating quantum circuits. Heinrich and Gross investigated its asymptotic growth on tensor powers of the Hadamard state \\sourcecite{ref:q25-hc17}{HC17} \\sourcecite{ref:q25-hg18}{HG18}.","progress":["The multiplicative Pauli-norm bound of Howard and Campbell gives $(1+\\sqrt{2})/2$ as a lower bound on the asymptotic value. Submultiplicativity gives the upper bound $\\mathcal R(H^{\\otimes k})^{1/k}$ for every positive integer $k$ \\sourcecite{ref:q25-hc17}{HC17}.","Heinrich and Gross found an empirical finite-block growth factor near $1.283$. Hamaguchi, Hamada and Yoshioka developed methods for evaluating finite-copy robustness more efficiently \\sourcecite{ref:q25-hg18}{HG18} \\sourcecite{ref:q25-hhy24}{HHY24}."],"references":[{"key":"HC17","label":"ref:q25-hc17","tex":"Mark Howard and Earl T. Campbell, \\emph{Application of a resource theory for magic states to fault-tolerant quantum computing}. Phys. Rev. Lett. 118, 090501 (2017). \\href{https://arxiv.org/abs/1609.07488}{arXiv:1609.07488}. \\href{https://doi.org/10.1103/PhysRevLett.118.090501}{doi:10.1103/PhysRevLett.118.090501}."},{"key":"HG18","label":"ref:q25-hg18","tex":"M. Heinrich and D. Gross, ``Robustness of Magic and Symmetries of the Stabiliser Polytope,'' \\emph{Quantum} \\textbf{3}, 132 (2019). \\href{https://doi.org/10.22331/q-2019-04-08-132}{doi:10.22331/q-2019-04-08-132}; \\href{https://arxiv.org/abs/1807.10296}{arXiv:1807.10296}."},{"key":"HHY24","label":"ref:q25-hhy24","tex":"Hiroki Hamaguchi, Kou Hamada, and Nobuyuki Yoshioka, \\emph{Handbook for Quantifying Robustness of Magic}. Quantum 8, 1461 (2024). \\href{https://arxiv.org/abs/2311.01362}{arXiv:2311.01362}. \\href{https://doi.org/10.22331/q-2024-09-05-1461}{doi:10.22331/q-2024-09-05-1461}."}],"comment":"The finite-copy upper bounds need not be attained asymptotically. An exact value requires control of the rate of growth over arbitrarily many copies.","contributors":[]}}
---
## Source

Howard and Campbell introduced robustness of magic as a cost for simulating quantum circuits. Heinrich and Gross investigated its asymptotic growth on tensor powers of the Hadamard state [HC17](https://doi.org/10.1103/PhysRevLett.118.090501) [HG18](https://doi.org/10.22331/q-2019-04-08-132).

## Progress

The multiplicative Pauli-norm bound of Howard and Campbell gives $(1+\sqrt{2})/2$ as a lower bound on the asymptotic value. Submultiplicativity gives the upper bound $\mathcal R(H^{\otimes k})^{1/k}$ for every positive integer $k$ [HC17](https://doi.org/10.1103/PhysRevLett.118.090501).

Heinrich and Gross found an empirical finite-block growth factor near $1.283$. Hamaguchi, Hamada and Yoshioka developed methods for evaluating finite-copy robustness more efficiently [HG18](https://doi.org/10.22331/q-2019-04-08-132) [HHY24](https://doi.org/10.22331/q-2024-09-05-1461).

## Comment

The finite-copy upper bounds need not be attained asymptotically. An exact value requires control of the rate of growth over arbitrarily many copies.

## References

**HC17** Mark Howard and Earl T. Campbell, *Application of a resource theory for magic states to fault-tolerant quantum computing*. Phys. Rev. Lett. 118, 090501 (2017). [arXiv:1609.07488](https://arxiv.org/abs/1609.07488). [doi:10.1103/PhysRevLett.118.090501](https://doi.org/10.1103/PhysRevLett.118.090501).

**HG18** M. Heinrich and D. Gross, “Robustness of Magic and Symmetries of the Stabiliser Polytope,” *Quantum* **3**, 132 (2019). [doi:10.22331/q-2019-04-08-132](https://doi.org/10.22331/q-2019-04-08-132); [arXiv:1807.10296](https://arxiv.org/abs/1807.10296).

**HHY24** Hiroki Hamaguchi, Kou Hamada, and Nobuyuki Yoshioka, *Handbook for Quantifying Robustness of Magic*. Quantum 8, 1461 (2024). [arXiv:2311.01362](https://arxiv.org/abs/2311.01362). [doi:10.22331/q-2024-09-05-1461](https://doi.org/10.22331/q-2024-09-05-1461).
