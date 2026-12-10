---
id: "01M91W5DKP0DB9PYN5W8WY50BR"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory","cryptography"]
topicIds: ["quantum-capacity","private-capacity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Can strong data locking beat a channel’s quantum capacity?"
aliases: ["op-858a1bd4006b8b49","op_858a1bd4006b8b49","01M91W5DKP0DB9PYN5W8WY50BR"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_858a1bd4006b8b49.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_858a1bd4006b8b49","ulid":"01M91W5DKP0DB9PYN5W8WY50BR","aliases":["op_858a1bd4006b8b49","01M91W5DKP0DB9PYN5W8WY50BR","op-858a1bd4006b8b49"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:43.894Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory","cryptography"],"topicIds":["quantum-capacity","private-capacity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Can strong data locking beat a channel’s quantum capacity?","status":"Unsolved","fields":["Quantum Information Theory","Cryptography"],"topics":["Quantum capacity","Private capacity"],"statement":"In quantum data locking, Alice and Bob use a short secret key to choose how a classical message is encoded and read. Let $\\mathcal N$ be a finite-dimensional memoryless quantum channel. For $n$ uses, Alice draws a uniform message $m$ from a set of size $M_n=\\lfloor 2^{nR}\\rfloor$. Alice and Bob share an independent, uniform key $k$ from a set of size $K_n$, with $\\log_2 K_n=o(n)$. Alice prepares the state $\\rho_{m,k}$ on the channel inputs. Bob receives $\\mathcal N^{\\otimes n}(\\rho_{m,k})$ and uses $k$ to choose his decoding measurement. His probability of decoding incorrectly, averaged over the message and key, must vanish as $n$ grows.\n\nFor strong locking, consider what Eve could learn if she intercepted the entire encoded state before transmission. Without the key, the state she sees for message $m$ is $\\bar\\rho_m=K_n^{-1}\\sum_k\\rho_{m,k}$. Eve may perform any joint measurement $\\{E_y\\}_y$ on the $n$ inputs. Given an outcome $y$ of positive probability, Bayes’ rule gives her posterior distribution\n\\begin{equation}\np(m\\mid y)=\\frac{\\operatorname{Tr}(E_y\\bar\\rho_m)}\n{\\sum_{j=1}^{M_n}\\operatorname{Tr}(E_y\\bar\\rho_j)}.\n\\label{eq:q06-posterior}\n\\end{equation}\nA strong locking code requires that, for every such measurement and outcome,\n\\begin{equation}\n\\frac12\\sum_{m=1}^{M_n}\\left\\lvert p(m\\mid y)-\\frac1{M_n}\\right\\rvert\n\\leq\\varepsilon_n,\\qquad \\lim_{n\\to\\infty}\\varepsilon_n=0.\n\\label{eq:q06-locking}\n\\end{equation}\nThus even a rare measurement outcome can change Eve’s probability for any set of messages by at most $\\varepsilon_n$.\n\nLet $L_{\\mathrm S}(\\mathcal N)$ be the supremum of rates $R$ achievable under these reliability and security conditions, and let $Q(\\mathcal N)$ be the unassisted quantum capacity. Does there exist a finite-dimensional memoryless channel $\\mathcal N$ for which $L_{\\mathrm S}(\\mathcal N)>Q(\\mathcal N)$?","source":"Guha and coauthors defined the strong locking capacity and asked whether it can strictly exceed quantum capacity \\sourcecite{ref:q06-ghk14}{GHK14}.","progress":["A noiseless locking code followed by a quantum error-correcting code achieves the unassisted quantum capacity under the strong locking criterion \\sourcecite{ref:q06-ghk14}{GHK14}.","Winter proved that weak locking capacity can exceed private capacity. In the weak criterion Eve measures the complementary channel output \\sourcecite{ref:q06-win14}{Win14}."],"references":[{"key":"GHK14","label":"ref:q06-ghk14","tex":"Saikat Guha, Patrick Hayden, Hari Krovi, Seth Lloyd, Cosmo Lupo, Jeffrey H. Shapiro, Masahiro Takeoka, and Mark M. Wilde, \\emph{Quantum enigma machines and the locking capacity of a quantum channel}. Physical Review X vol. 4, no. 1, page 011016 (January 2014). \\href{https://arxiv.org/abs/1307.5368}{arXiv:1307.5368}. \\href{https://doi.org/10.1103/PhysRevX.4.011016}{doi:10.1103/PhysRevX.4.011016}."},{"key":"Win14","label":"ref:q06-win14","tex":"A. Winter, ``Weak Locking Capacity of Quantum Channels Can be Much Larger Than Private Capacity,'' \\emph{Journal of Cryptology} \\textbf{30}, 1--21 (2017). \\href{https://doi.org/10.1007/s00145-015-9215-3}{doi:10.1007/s00145-015-9215-3}; \\href{https://arxiv.org/abs/1403.6361}{arXiv:1403.6361}."}],"comment":"The question asks whether one can communicate at a rate above quantum capacity while keeping the posterior distribution close to uniform for every measurement on the encoded channel inputs.","contributors":[]}}
---
## Source

Guha and coauthors defined the strong locking capacity and asked whether it can strictly exceed quantum capacity [GHK14](https://doi.org/10.1103/PhysRevX.4.011016).

## Progress

A noiseless locking code followed by a quantum error-correcting code achieves the unassisted quantum capacity under the strong locking criterion [GHK14](https://doi.org/10.1103/PhysRevX.4.011016).

Winter proved that weak locking capacity can exceed private capacity. In the weak criterion Eve measures the complementary channel output [Win14](https://doi.org/10.1007/s00145-015-9215-3).

## Comment

The question asks whether one can communicate at a rate above quantum capacity while keeping the posterior distribution close to uniform for every measurement on the encoded channel inputs.

## References

**GHK14** Saikat Guha, Patrick Hayden, Hari Krovi, Seth Lloyd, Cosmo Lupo, Jeffrey H. Shapiro, Masahiro Takeoka, and Mark M. Wilde, *Quantum enigma machines and the locking capacity of a quantum channel*. Physical Review X vol. 4, no. 1, page 011016 (January 2014). [arXiv:1307.5368](https://arxiv.org/abs/1307.5368). [doi:10.1103/PhysRevX.4.011016](https://doi.org/10.1103/PhysRevX.4.011016).

**Win14** A. Winter, “Weak Locking Capacity of Quantum Channels Can be Much Larger Than Private Capacity,” *Journal of Cryptology* **30**, 1–21 (2017). [doi:10.1007/s00145-015-9215-3](https://doi.org/10.1007/s00145-015-9215-3); [arXiv:1403.6361](https://arxiv.org/abs/1403.6361).
