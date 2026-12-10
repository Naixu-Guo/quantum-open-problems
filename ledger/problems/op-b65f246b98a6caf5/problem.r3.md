---
id: "01M91W5DJ0RRKXB6SBD7RSXKMJ"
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
topicIds: ["quantum-capacity","quantum-coding-theory"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DMKJW5X57HY6EVYZ0RB","01M87VW3KK9MHKWVN7EDQD9V4N"]
title: "Quantum transmission through a half-erasure channel with classical feedback"
aliases: ["op-b65f246b98a6caf5","op_b65f246b98a6caf5","01M91W5DJ0RRKXB6SBD7RSXKMJ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_b65f246b98a6caf5.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_b65f246b98a6caf5","ulid":"01M91W5DJ0RRKXB6SBD7RSXKMJ","aliases":["op_b65f246b98a6caf5","01M91W5DJ0RRKXB6SBD7RSXKMJ","op-b65f246b98a6caf5"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:43.840Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-capacity","quantum-coding-theory"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DMKJW5X57HY6EVYZ0RB","01M87VW3KK9MHKWVN7EDQD9V4N"]},"title":"Quantum transmission through a half-erasure channel with classical feedback","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum capacity","Quantum coding theory"],"statement":"Alice wants to transmit a quantum register to Bob through independent uses of a qubit erasure channel with erasure probability $1/2$. The input space is $\\mathbb C^2$, while the output space is $\\mathbb C^3$ with orthonormal basis $\\{\\ket{0},\\ket{1},\\ket{e}\\}$. Let $V:\\mathbb C^2\\to\\mathbb C^3$ be the isometry $V\\ket{j}=\\ket{j}$ for $j\\in\\{0,1\\}$. The channel acts on every input operator $X$ as\n\\begin{equation}\n\\mathcal E_{1/2}(X):=\\frac12 VXV^\\dagger\n+\\frac12\\operatorname{Tr}(X)\\ket{e}\\bra{e}.\n\\label{eq:q01-channel}\n\\end{equation}\nFor a density operator $\\rho$, the channel transmits $V\\rho V^\\dagger$ with probability $1/2$ and replaces it by the orthogonal erasure flag $\\ket{e}\\bra{e}$ otherwise. Bob can distinguish these two cases without disturbing the transmitted qubit.\n\nAlice and Bob begin without shared entanglement. Their only forward communication is through the channel. Bob may send unlimited noiseless classical messages back to Alice, and both parties may retain quantum memory between uses. Alice can use the feedback when choosing her next channel input.\n\nTo test a protocol that transmits $k_n$ qubits in $n$ uses, set $d_n:=2^{k_n}$ and let $\\Phi_{ZS}$ be the projector onto $d_n^{-1/2}\\sum_{j=1}^{d_n}\\ket{j}_Z\\ket{j}_S$. Alice receives $S$ and the reference $Z$ stays untouched. The protocol induces a channel $\\mathcal T_n$ from $S$ to Bob's decoded register $\\widehat S$ of dimension $d_n$. Identifying $\\widehat S$ with $S$, define the decoded joint state and the entanglement infidelity of transmission by\n\\begin{equation}\n\\omega_{Z\\widehat S}:=(\\operatorname{id}_Z\\otimes\\mathcal T_n)(\\Phi_{ZS}),\n\\qquad\n\\varepsilon_n:=1-\\operatorname{Tr}(\\Phi_{Z\\widehat S}\\omega_{Z\\widehat S}).\n\\label{eq:q01-infidelity}\n\\end{equation}\nA rate $r$ is achievable if there is a sequence of protocols with $\\lim_{n\\to\\infty}\\varepsilon_n=0$ and $\\liminf_{n\\to\\infty}k_n/n\\geq r$. What is the feedback-assisted quantum transmission capacity $Q_{\\leftarrow}$, the supremum of such rates in qubits per channel use?","source":"Leung, Lim and Shor studied quantum transmission through an erasure channel with noiseless classical feedback. The question specializes their capacity problem to erasure probability $1/2$ \\sourcecite{ref:q01-lls09}{LLS09}.","progress":["At erasure probability $1/2$, the feedback protocol of Leung, Lim and Shor achieves $1/4$ qubit per channel use. Their converse gives $Q_{\\leftarrow}\\leq 1/3$ \\sourcecite{ref:q01-lls09}{LLS09}."],"references":[{"key":"LLS09","label":"ref:q01-lls09","tex":"Debbie Leung, Joungkeun Lim, and Peter Shor, \\emph{Capacity of Quantum Erasure Channel Assisted by Backwards Classical Communication}. Phys. Rev. Lett. 103, 240505 (2009). \\href{https://arxiv.org/abs/0710.5943}{arXiv:0710.5943}. \\href{https://doi.org/10.1103/PhysRevLett.103.240505}{doi:10.1103/PhysRevLett.103.240505}."}],"comment":"At erasure probability $1/2$, the unassisted quantum capacity vanishes. Classical feedback makes a positive rate possible. What remains to be determined is the optimal feedback-assisted rate.","contributors":[]}}
---
## Source

Leung, Lim and Shor studied quantum transmission through an erasure channel with noiseless classical feedback. The question specializes their capacity problem to erasure probability $1/2$ [LLS09](https://doi.org/10.1103/PhysRevLett.103.240505).

## Progress

At erasure probability $1/2$, the feedback protocol of Leung, Lim and Shor achieves $1/4$ qubit per channel use. Their converse gives $Q_{\leftarrow}\leq 1/3$ [LLS09](https://doi.org/10.1103/PhysRevLett.103.240505).

## Comment

At erasure probability $1/2$, the unassisted quantum capacity vanishes. Classical feedback makes a positive rate possible. What remains to be determined is the optimal feedback-assisted rate.

## References

**LLS09** Debbie Leung, Joungkeun Lim, and Peter Shor, *Capacity of Quantum Erasure Channel Assisted by Backwards Classical Communication*. Phys. Rev. Lett. 103, 240505 (2009). [arXiv:0710.5943](https://arxiv.org/abs/0710.5943). [doi:10.1103/PhysRevLett.103.240505](https://doi.org/10.1103/PhysRevLett.103.240505).
