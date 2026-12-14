---
id: "01M91W5DRNM8JTB1MYZ5KMBH1B"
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
areaIds: ["cryptography","quantum-information-theory"]
topicIds: ["device-independent-cryptography","bell-nonlocality","bound-entanglement","secret-key-distillation"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780SNG2DQVEGCDB0XSK"]
title: "Device-independent key from PPT entanglement"
aliases: ["op-ff65ae017a01688a","op_ff65ae017a01688a","01M91W5DRNM8JTB1MYZ5KMBH1B"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_ff65ae017a01688a.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_ff65ae017a01688a","ulid":"01M91W5DRNM8JTB1MYZ5KMBH1B","aliases":["op_ff65ae017a01688a","01M91W5DRNM8JTB1MYZ5KMBH1B","op-ff65ae017a01688a"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.053Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["cryptography","quantum-information-theory"],"topicIds":["device-independent-cryptography","bell-nonlocality","bound-entanglement","secret-key-distillation"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780SNG2DQVEGCDB0XSK"]},"title":"Device-independent key from PPT entanglement","status":"Unsolved","fields":["Cryptography","Quantum Information Theory"],"topics":["Device-independent cryptography","Bell nonlocality","Bound entanglement","Secret-key distillation"],"statement":"In a Bell experiment, Alice and Bob operate untrusted devices in separate laboratories. In each round Alice chooses a measurement setting $x$ and records an outcome $a$. Independently, Bob chooses a setting $y$ and records an outcome $b$. The settings and outcomes range over finite sets. The conditional probabilities $p(a,b\\mid x,y)$ form the observed behavior.\n\nIn a quantum realization, Alice and Bob share a state $\\rho_{AB}$. The operator $M_{a\\mid x}$ is the measurement effect on Alice’s system for outcome $a$ when she chooses setting $x$. Likewise, $N_{b\\mid y}$ is the effect on Bob’s system for outcome $b$ at setting $y$. Each effect is positive semidefinite. For each fixed setting, $\\sum_a M_{a\\mid x}=I_A$ and $\\sum_b N_{b\\mid y}=I_B$, so the outcome probabilities sum to one. Born’s rule gives\n\\begin{equation}\np(a,b\\mid x,y)=\\operatorname{Tr}\\!\\left[\\rho_{AB}\n\\bigl(M_{a\\mid x}\\otimes N_{b\\mid y}\\bigr)\\right].\n\\label{eq:q18-born}\n\\end{equation}\nSuppose the honest realization uses a finite-dimensional state with positive partial transpose (PPT), meaning $\\rho_{AB}^{T_B}\\succeq0$, where $T_B$ transposes Bob’s subsystem. Such a state can violate a Bell inequality. To certify a secret key, Alice and Bob must also establish that they share the same unpredictable bits.\n\nA device-independent protocol uses the observed statistics, local randomness and authenticated public communication. On $n$ independent uses of the honest realization, it must accept with probability tending to one and produce $\\lfloor nr\\rfloor$ key bits for some $r>0$. On acceptance, compare the actual joint state of both keys, Eve and the public transcript with an ideal state in which the two keys are identical, uniform and independent of Eve and the transcript. For every quantum implementation, including devices with memory, the trace distance between these states multiplied by the acceptance probability must vanish. This security requirement applies regardless of whether the devices actually use a PPT state.\n\nDoes there exist a behavior with a PPT realization that certifies a strictly positive device-independent secret-key rate?","source":"Vértesi and Brunner asked whether bound entanglement can yield a device-independent key. Arnon-Friedman and Leditzky formulated a revised Peres conjecture asserting that the rate vanishes for bound-entangled states. This question concerns the PPT case \\sourcecite{ref:q18-vb14}{VB14} \\sourcecite{ref:q18-al21}{AL21}.","progress":["Vértesi and Brunner constructed a bipartite PPT state that violates a Bell inequality and can certify private randomness \\sourcecite{ref:q18-vb14}{VB14}.","Arnon-Friedman and Leditzky showed that a specified family of key-distribution protocols cannot extract device-independent key from that example \\sourcecite{ref:q18-al21}{AL21}."],"references":[{"key":"VB14","label":"ref:q18-vb14","tex":"Tamas Vértesi and Nicolas Brunner, \\emph{Disproving the Peres conjecture: Bell nonlocality from bipartite bound entanglement}. Nature Communications 5, 5297 (2014). \\href{https://arxiv.org/abs/1405.4502}{arXiv:1405.4502}. \\href{https://doi.org/10.1038/ncomms6297}{doi:10.1038/ncomms6297}."},{"key":"AL21","label":"ref:q18-al21","tex":"Rotem Arnon-Friedman and Felix Leditzky, \\emph{Upper bounds on device-independent quantum key distribution rates and a revised Peres conjecture}. IEEE Transactions on Information Theory 67(10), pp.6606 - 6618, 2021. \\href{https://arxiv.org/abs/2005.12325}{arXiv:2005.12325}. \\href{https://doi.org/10.1109/TIT.2021.3086505}{doi:10.1109/TIT.2021.3086505}."}],"comment":"For key distribution, the observed behavior must certify agreement between two parties as well as secrecy from Eve.","contributors":[]}}
---
## Source

Vértesi and Brunner asked whether bound entanglement can yield a device-independent key. Arnon-Friedman and Leditzky formulated a revised Peres conjecture asserting that the rate vanishes for bound-entangled states. This question concerns the PPT case [VB14](https://doi.org/10.1038/ncomms6297) [AL21](https://doi.org/10.1109/TIT.2021.3086505).

## Progress

Vértesi and Brunner constructed a bipartite PPT state that violates a Bell inequality and can certify private randomness [VB14](https://doi.org/10.1038/ncomms6297).

Arnon-Friedman and Leditzky showed that a specified family of key-distribution protocols cannot extract device-independent key from that example [AL21](https://doi.org/10.1109/TIT.2021.3086505).

## Comment

For key distribution, the observed behavior must certify agreement between two parties as well as secrecy from Eve.

## References

**VB14** Tamas Vértesi and Nicolas Brunner, *Disproving the Peres conjecture: Bell nonlocality from bipartite bound entanglement*. Nature Communications 5, 5297 (2014). [arXiv:1405.4502](https://arxiv.org/abs/1405.4502). [doi:10.1038/ncomms6297](https://doi.org/10.1038/ncomms6297).

**AL21** Rotem Arnon-Friedman and Felix Leditzky, *Upper bounds on device-independent quantum key distribution rates and a revised Peres conjecture*. IEEE Transactions on Information Theory 67(10), pp.6606 - 6618, 2021. [arXiv:2005.12325](https://arxiv.org/abs/2005.12325). [doi:10.1109/TIT.2021.3086505](https://doi.org/10.1109/TIT.2021.3086505).
