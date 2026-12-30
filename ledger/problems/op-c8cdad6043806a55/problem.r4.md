---
id: "01M91W5E265YZ33WBYYYY3ZRR1"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-30T03:03:04.814Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-capacity","channel-degradability","quantum-channel-structure"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01MB277ASJQSA7XFS4VRY0F2EY","01M1HME7809M71BG24CSMYKA8A","01M91W5DZW4E0R2W08QDN2B46M"]
title: "Zero quantum capacity and antidegradability for qubit channels"
aliases: ["op-c8cdad6043806a55","op_c8cdad6043806a55","01M91W5E265YZ33WBYYYY3ZRR1"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c8cdad6043806a55.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c8cdad6043806a55","ulid":"01M91W5E265YZ33WBYYYY3ZRR1","aliases":["op_c8cdad6043806a55","01M91W5E265YZ33WBYYYY3ZRR1","op-c8cdad6043806a55"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.358Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-capacity","channel-degradability","quantum-channel-structure"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01MB277ASJQSA7XFS4VRY0F2EY","01M1HME7809M71BG24CSMYKA8A","01M91W5DZW4E0R2W08QDN2B46M"]},"title":"Zero quantum capacity and antidegradability for qubit channels","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum capacity","Channel degradability","Quantum channel structure"],"statement":"Let $\\mathcal N:A\\to B$ be a quantum channel with a qubit input $A$ and a qubit output $B$, and let $\\mathcal N^c:A\\to E$ be a complementary channel to the environment $E$. We call $\\mathcal N$ antidegradable if the environment can simulate the receiver's output, meaning that $\\mathcal N=\\mathcal D\\circ\\mathcal N^c$ for some quantum channel $\\mathcal D:E\\to B$.\n\nThe unassisted quantum capacity $Q(\\mathcal N)$ is the supremum of asymptotic rates, in qubits per use, at which quantum information can be transmitted with vanishing error and without preshared entanglement or auxiliary communication.\n\nFor $n$ independent uses of $\\mathcal N$, let $B^n$ and $E^n$ denote the joint outputs to the receiver and the environment, respectively. By Proposition~7 of \\sourcecite{ref:c8cd-dev05}{Dev05}, the capacity vanishes if and only if the coherent information satisfies\n\\begin{equation}\n  S(B^n)-S(E^n)\\leq 0\n  \\label{eq:c8cd-coherent}\n\\end{equation}\nfor every integer $n\\geq 1$ and every input state on $A^n$, including states entangled across uses. Here $S$ denotes the von Neumann entropy in bits.\n\nFor qubit channels, does $Q(\\mathcal N)=0$ imply that $\\mathcal N$ is antidegradable?","source":"Open Quantum Problems poses this question for qubit inputs and outputs in Problem~C16 \\sourcecite{ref:c8cd-oqp26}{OQP26}.","progress":["Wolf and Pérez-García show that the answer is yes for qubit channels with at most two Kraus operators \\sourcecite{ref:c8cd-wpg07}{WPG07}, Section~III. Any counterexample must have Choi rank $3$ or $4$.","Ahmed et al. report a positive answer for generalized amplitude damping channels and for channels with independent Pauli $X$ and $Z$ errors \\sourcecite{ref:c8cd-abl26}{ABL+26}, Section~VI and Supplementary Theorem~V.3.","For each integer $m\\geq 1$, Bhalerao et al. give a qubit depolarizing channel with $Q>0$ that satisfies Eq.~\\eqref{eq:c8cd-coherent} for every input and every $1\\leq n\\leq m$ \\sourcecite{ref:c8cd-bll26}{BLL+26}, Theorem~3. Thus no fixed cutoff in $n$ suffices.","Zhu and Wang give a qutrit channel that violates antidegradability even though both its quantum and private capacities vanish \\sourcecite{ref:c8cd-zw26}{ZW26}, Section~3. Hirche obtains the same separation with a qubit input and a qutrit output \\sourcecite{ref:c8cd-hir26}{Hir26}, Example~5.4."],"references":[{"key":"OQP26","label":"ref:c8cd-oqp26","tex":"Open Quantum Problems, ``Zero quantum capacity of qubit channels beyond antidegradability,'' Problem C16. \\href{https://openquantumproblems.com/p/C16}{Catalog entry}."},{"key":"Dev05","label":"ref:c8cd-dev05","tex":"I. Devetak, ``The private classical capacity and quantum capacity of a quantum channel,'' \\emph{IEEE Transactions on Information Theory} \\textbf{51}, 44--55 (2005). \\href{https://doi.org/10.1109/TIT.2004.839515}{doi:10.1109/TIT.2004.839515} \\href{https://arxiv.org/abs/quant-ph/0304127}{arXiv:quant-ph/0304127}."},{"key":"WPG07","label":"ref:c8cd-wpg07","tex":"M. M. Wolf and D. Pérez-García, ``Quantum capacities of channels with small environment,'' \\emph{Physical Review A} \\textbf{75}, 012303 (2007). \\href{https://doi.org/10.1103/PhysRevA.75.012303}{doi:10.1103/PhysRevA.75.012303} \\href{https://arxiv.org/abs/quant-ph/0607070}{arXiv:quant-ph/0607070}."},{"key":"ABL+26","label":"ref:c8cd-abl26","tex":"R. G. Ahmed, S. Bhalerao, S. Lee, F. Leditzky, D. Leung, L. Schaeffer, and G. Smith, ``Quantum capacity of qubit channels in Gaussian-land,'' preprint (2026). \\href{https://arxiv.org/abs/2612.35474}{arXiv:2612.35474}."},{"key":"BLL+26","label":"ref:c8cd-bll26","tex":"S. Bhalerao, L. Lami, F. Leditzky, D. Leung, F. A. Mele, G. Smith, and M. Tomamichel, ``Single-letter quantum capacity of low-noise channels,'' preprint (2026). \\href{https://arxiv.org/abs/2612.22841}{arXiv:2612.22841}."},{"key":"ZW26","label":"ref:c8cd-zw26","tex":"C. Zhu and X. Wang, ``Quantum incapacity from observable shadows,'' preprint (2026). \\href{https://arxiv.org/abs/2607.24693}{arXiv:2607.24693}."},{"key":"Hir26","label":"ref:c8cd-hir26","tex":"C. Hirche, ``Quantum estimation, channel orders, and private capacity,'' preprint (2026). \\href{https://arxiv.org/abs/2610.03706}{arXiv:2610.03706}."}],"comment":"Antidegradability forces $Q=0$ by the no-cloning theorem. It remains open whether Eq.~\\eqref{eq:c8cd-coherent} at every block length guarantees a simulation channel $\\mathcal D$.\n\nSince $Q(\\mathcal N)\\leq P(\\mathcal N)$, where $P$ is the unassisted private classical capacity, a positive answer would settle the companion question about zero private capacity. A qubit channel with $Q=0<P$ would refute only the quantum capacity implication.","contributors":[]}}
---
## Source

Open Quantum Problems poses this question for qubit inputs and outputs in Problem C16 [OQP26](https://openquantumproblems.com/p/C16).

## Progress

Wolf and Pérez-García show that the answer is yes for qubit channels with at most two Kraus operators [WPG07](https://doi.org/10.1103/PhysRevA.75.012303), Section III. Any counterexample must have Choi rank $3$ or $4$.

Ahmed et al. report a positive answer for generalized amplitude damping channels and for channels with independent Pauli $X$ and $Z$ errors [ABL+26](https://arxiv.org/abs/2612.35474), Section VI and Supplementary Theorem V.3.

For each integer $m\geq 1$, Bhalerao et al. give a qubit depolarizing channel with $Q>0$ that satisfies Eq. (1) for every input and every $1\leq n\leq m$ [BLL+26](https://arxiv.org/abs/2612.22841), Theorem 3. Thus no fixed cutoff in $n$ suffices.

Zhu and Wang give a qutrit channel that violates antidegradability even though both its quantum and private capacities vanish [ZW26](https://arxiv.org/abs/2607.24693), Section 3. Hirche obtains the same separation with a qubit input and a qutrit output [Hir26](https://arxiv.org/abs/2610.03706), Example 5.4.

## Comment

Antidegradability forces $Q=0$ by the no-cloning theorem. It remains open whether Eq. (1) at every block length guarantees a simulation channel $\mathcal D$.

Since $Q(\mathcal N)\leq P(\mathcal N)$, where $P$ is the unassisted private classical capacity, a positive answer would settle the companion question about zero private capacity. A qubit channel with $Q=0<P$ would refute only the quantum capacity implication.

## References

**OQP26** Open Quantum Problems, “Zero quantum capacity of qubit channels beyond antidegradability,” Problem C16. [Catalog entry](https://openquantumproblems.com/p/C16).

**Dev05** I. Devetak, “The private classical capacity and quantum capacity of a quantum channel,” *IEEE Transactions on Information Theory* **51**, 44–55 (2005). [doi:10.1109/TIT.2004.839515](https://doi.org/10.1109/TIT.2004.839515) [arXiv:quant-ph/0304127](https://arxiv.org/abs/quant-ph/0304127).

**WPG07** M. M. Wolf and D. Pérez-García, “Quantum capacities of channels with small environment,” *Physical Review A* **75**, 012303 (2007). [doi:10.1103/PhysRevA.75.012303](https://doi.org/10.1103/PhysRevA.75.012303) [arXiv:quant-ph/0607070](https://arxiv.org/abs/quant-ph/0607070).

**ABL+26** R. G. Ahmed, S. Bhalerao, S. Lee, F. Leditzky, D. Leung, L. Schaeffer, and G. Smith, “Quantum capacity of qubit channels in Gaussian-land,” preprint (2026). [arXiv:2612.35474](https://arxiv.org/abs/2612.35474).

**BLL+26** S. Bhalerao, L. Lami, F. Leditzky, D. Leung, F. A. Mele, G. Smith, and M. Tomamichel, “Single-letter quantum capacity of low-noise channels,” preprint (2026). [arXiv:2612.22841](https://arxiv.org/abs/2612.22841).

**ZW26** C. Zhu and X. Wang, “Quantum incapacity from observable shadows,” preprint (2026). [arXiv:2607.24693](https://arxiv.org/abs/2607.24693).

**Hir26** C. Hirche, “Quantum estimation, channel orders, and private capacity,” preprint (2026). [arXiv:2610.03706](https://arxiv.org/abs/2610.03706).
