---
id: "01M91W5DP8TWWH7P9NF48J2NEA"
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
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-source-coding","one-shot-and-finite-blocklength-bounds","entanglement-assisted-communication"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DSF98352BM5R5A3ZZ52"]
title: "Second-order communication cost of quantum state redistribution"
aliases: ["op-dcf4d320010af8ca","op_dcf4d320010af8ca","01M91W5DP8TWWH7P9NF48J2NEA"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_dcf4d320010af8ca.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_dcf4d320010af8ca","ulid":"01M91W5DP8TWWH7P9NF48J2NEA","aliases":["op_dcf4d320010af8ca","01M91W5DP8TWWH7P9NF48J2NEA","op-dcf4d320010af8ca"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:43.976Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-source-coding","one-shot-and-finite-blocklength-bounds","entanglement-assisted-communication"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DSF98352BM5R5A3ZZ52"]},"title":"Second-order communication cost of quantum state redistribution","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum source coding","One-shot and finite-blocklength bounds","Entanglement-assisted communication"],"statement":"Let $\\psi_{ABCR}$ be a known finite-dimensional pure state. For $n$ independent copies, Alice initially holds $A^nC^n$, Bob holds $B^n$, and the reference $R^n$ is untouched. The target $\\psi_{\\to B}^{\\otimes n}$ is the same global state with $A^n$ still at Alice and $B^nC^n$ at Bob.\n\nA protocol may use arbitrarily many preshared ebits. Alice locally encodes her registers and her share of the ebits, retaining an output register for $A^n$ and sending a quantum message to Bob. Bob decodes the message together with his registers to produce the outputs for $B^nC^n$. For $q$ transmitted qubits the message dimension is at most $2^q$. Write $\\mathcal P_{n,q}$ for these protocols and $\\omega_n^\\Pi$ for the state obtained by protocol $\\Pi$ on the three designated output registers and $R^n$, after discarding auxiliary systems. For normalized states $\\rho,\\sigma$, write $P(\\rho,\\sigma):=\\sqrt{1-F(\\rho,\\sigma)^2}$, where $F(\\rho,\\sigma):=\\lVert\\sqrt{\\rho}\\sqrt{\\sigma}\\rVert_1$. For fixed $0<\\varepsilon<1/2$, the one-block qubit cost is\n\\begin{equation}\nq_n^\\varepsilon:=\\min\\bigl\\{q\\in\\mathbb Z_{\\geq0}:\\exists\\,\\Pi\\in\\mathcal P_{n,q},\\ P(\\omega_n^\\Pi,\\psi_{\\to B}^{\\otimes n})\\leq\\varepsilon\\bigr\\}.\n\\label{eq:q13-cost}\n\\end{equation}\nWrite $S(X)_\\psi:=-\\operatorname{Tr}(\\psi_X\\log_2\\psi_X)$ for the entropy of the marginal $\\psi_X$. The conditional mutual information is $I(C:R\\mid B)_\\psi:=S(BC)_\\psi+S(BR)_\\psi-S(B)_\\psi-S(BCR)_\\psi$. Does the second-order limit\n\\begin{equation}\n\\lim_{n\\to\\infty}\\frac{q_n^\\varepsilon-\\tfrac{n}{2}I(C:R\\mid B)_\\psi}{\\sqrt n}\n\\label{eq:q13-second-order}\n\\end{equation}\nexist for every such source and fixed error tolerance, and if so, what is its value as a function of $\\psi_{ABCR}$ and $\\varepsilon$?","source":"The question asks for the exact fixed-error correction to Devetak and Yard's state redistribution rate. Datta, Hsieh and Oppenheim studied this correction through an explicit second-order upper bound \\sourcecite{ref:q13-dy08}{DY08} \\sourcecite{ref:q13-dho16}{DHO16}.","progress":["Devetak and Yard identified $I(C:R\\mid B)_\\psi/2$ as the asymptotic qubit cost per copy with entanglement assistance \\sourcecite{ref:q13-dy08}{DY08}.","Datta, Hsieh and Oppenheim gave an achievable second-order bound in terms of two information variances. Anshu and coauthors subsequently obtained a one-shot protocol by optimizing over quantum Markov chains \\sourcecite{ref:q13-dho16}{DHO16} \\sourcecite{ref:q13-abj23}{ABJ23}."],"references":[{"key":"DY08","label":"ref:q13-dy08","tex":"Igor Devetak and Jon Yard, \\emph{The exact cost of redistributing multipartite quantum states}. Physical Review Letters 100, 230501 (2008). \\href{https://arxiv.org/abs/quant-ph/0612050}{arXiv:quant-ph/0612050}. \\href{https://doi.org/10.1103/PhysRevLett.100.230501}{doi:10.1103/PhysRevLett.100.230501}."},{"key":"DHO16","label":"ref:q13-dho16","tex":"Nilanjana Datta, Min-Hsiu Hsieh, and Jonathan Oppenheim, \\emph{An upper bound on the second order asymptotic expansion for the quantum communication cost of state redistribution}. Journal of Mathematical Physics 57, 052203 (2016). \\href{https://arxiv.org/abs/1409.4352}{arXiv:1409.4352}. \\href{https://doi.org/10.1063/1.4949571}{doi:10.1063/1.4949571}."},{"key":"ABJ23","label":"ref:q13-abj23","tex":"Anurag Anshu, Shima Bab Hadiashar, Rahul Jain, Ashwin Nayak, and Dave Touchette, \\emph{One-shot quantum state redistribution and quantum Markov chains}. IEEE Transactions on Information Theory, vol. 69, no. 9, pp. 5788--5804, Sept. 2023. \\href{https://arxiv.org/abs/2104.08753}{arXiv:2104.08753}. \\href{https://doi.org/10.1109/TIT.2023.3271316}{doi:10.1109/TIT.2023.3271316}."}],"comment":"The question asks whether a second-order coefficient exists at each fixed purified-distance tolerance and, when it does, how it depends on a general four-party source.","contributors":[]}}
---
## Source

The question asks for the exact fixed-error correction to Devetak and Yard’s state redistribution rate. Datta, Hsieh and Oppenheim studied this correction through an explicit second-order upper bound [DY08](https://doi.org/10.1103/PhysRevLett.100.230501) [DHO16](https://doi.org/10.1063/1.4949571).

## Progress

Devetak and Yard identified $I(C:R\mid B)_\psi/2$ as the asymptotic qubit cost per copy with entanglement assistance [DY08](https://doi.org/10.1103/PhysRevLett.100.230501).

Datta, Hsieh and Oppenheim gave an achievable second-order bound in terms of two information variances. Anshu and coauthors subsequently obtained a one-shot protocol by optimizing over quantum Markov chains [DHO16](https://doi.org/10.1063/1.4949571) [ABJ23](https://doi.org/10.1109/TIT.2023.3271316).

## Comment

The question asks whether a second-order coefficient exists at each fixed purified-distance tolerance and, when it does, how it depends on a general four-party source.

## References

**DY08** Igor Devetak and Jon Yard, *The exact cost of redistributing multipartite quantum states*. Physical Review Letters 100, 230501 (2008). [arXiv:quant-ph/0612050](https://arxiv.org/abs/quant-ph/0612050). [doi:10.1103/PhysRevLett.100.230501](https://doi.org/10.1103/PhysRevLett.100.230501).

**DHO16** Nilanjana Datta, Min-Hsiu Hsieh, and Jonathan Oppenheim, *An upper bound on the second order asymptotic expansion for the quantum communication cost of state redistribution*. Journal of Mathematical Physics 57, 052203 (2016). [arXiv:1409.4352](https://arxiv.org/abs/1409.4352). [doi:10.1063/1.4949571](https://doi.org/10.1063/1.4949571).

**ABJ23** Anurag Anshu, Shima Bab Hadiashar, Rahul Jain, Ashwin Nayak, and Dave Touchette, *One-shot quantum state redistribution and quantum Markov chains*. IEEE Transactions on Information Theory, vol. 69, no. 9, pp. 5788–5804, Sept. 2023. [arXiv:2104.08753](https://arxiv.org/abs/2104.08753). [doi:10.1109/TIT.2023.3271316](https://doi.org/10.1109/TIT.2023.3271316).
