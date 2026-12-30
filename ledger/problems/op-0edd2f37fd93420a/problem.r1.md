---
id: "01MB277ASJQSA7XFS4VRY0F2EY"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-30T03:03:04.814Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory","cryptography"]
topicIds: ["private-capacity","channel-degradability","quantum-channel-structure"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5E265YZ33WBYYYY3ZRR1","01M20868D5Z2B0W2KKC7QGRGRR","01M91W5E3SKVA3SYAD3H7GMAHY"]
title: "Zero private capacity and antidegradability for qubit channels"
aliases: ["op-0edd2f37fd93420a","op_0edd2f37fd93420a","01MB277ASJQSA7XFS4VRY0F2EY"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_0edd2f37fd93420a.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_0edd2f37fd93420a","ulid":"01MB277ASJQSA7XFS4VRY0F2EY","aliases":["op_0edd2f37fd93420a","01MB277ASJQSA7XFS4VRY0F2EY","op-0edd2f37fd93420a"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T00:57:24.530Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory","cryptography"],"topicIds":["private-capacity","channel-degradability","quantum-channel-structure"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E265YZ33WBYYYY3ZRR1","01M20868D5Z2B0W2KKC7QGRGRR","01M91W5E3SKVA3SYAD3H7GMAHY"]},"title":"Zero private capacity and antidegradability for qubit channels","status":"Unsolved","fields":["Quantum Information Theory","Cryptography"],"topics":["Private capacity","Channel degradability","Quantum channel structure"],"statement":"Let $\\mathcal N:A\\to B$ be a quantum channel with a qubit input $A$ and a qubit output $B$, and let $\\mathcal N^c:A\\to E$ be a complementary channel to the environment $E$. We call $\\mathcal N$ antidegradable if the environment can simulate the receiver's output, meaning that $\\mathcal N=\\mathcal D\\circ\\mathcal N^c$ for some quantum channel $\\mathcal D:E\\to B$.\n\nThe unassisted private classical capacity $P(\\mathcal N)$ is the supremum of asymptotic rates, in bits per use, at which classical messages can be transmitted without auxiliary resources while both the decoding error and the information leaked to the environment tend to zero.\n\nFor $n$ independent uses of $\\mathcal N$, let $B^n$ and $E^n$ denote the joint outputs to the receiver and the environment, respectively. By Eq.~(30) of \\sourcecite{ref:0edd-dev05}{Dev05}, the capacity vanishes if and only if\n\\begin{equation}\n  I(X:B^n)\\leq I(X:E^n)\n  \\label{eq:0edd-private}\n\\end{equation}\nfor every integer $n\\geq 1$ and every finite ensemble of input states on $A^n$ indexed by a classical variable $X$. The states may be entangled across uses. Here $I$ denotes quantum mutual information in bits.\n\nFor qubit channels, does $P(\\mathcal N)=0$ imply that $\\mathcal N$ is antidegradable?","source":"Buscemi, Datta, and Strelchuk raised the question in arbitrary dimensions \\sourcecite{ref:0edd-bds14}{BDS14}, Section~1. Here both the input and the output are restricted to a single qubit.","progress":["The answer is yes for qubit channels with at most two Kraus operators. This follows from Section~III of \\sourcecite{ref:0edd-wpg07}{WPG07} and the bound $Q\\leq P$, where $Q$ is the unassisted quantum capacity. Any counterexample must have Choi rank $3$ or $4$.","Ahmed et al. report positive quantum capacity, hence positive private capacity, whenever antidegradability fails for generalized amplitude damping or independent Pauli $X$ and $Z$ errors \\sourcecite{ref:0edd-abl26}{ABL+26}, Section~VI and Supplementary Theorem~V.3.","With a quantum reference $R$, the receiver can gain an information advantage whenever a qubit channel fails to be antidegradable. By Eq.~(6) and Theorem~4.12 of \\sourcecite{ref:0edd-iga26}{IGA+26}, there is then an ensemble on $RA$ with classical label $X$ for which\n\\begin{equation}\n  I(X:RB)>I(X:RE).\n  \\label{eq:0edd-reference}\n\\end{equation}","Zhu and Wang give a qutrit channel that violates antidegradability even though both its quantum and private capacities vanish \\sourcecite{ref:0edd-zw26}{ZW26}, Section~3. Hirche obtains the same separation with a qubit input and a qutrit output \\sourcecite{ref:0edd-hir26}{Hir26}, Example~5.4."],"references":[{"key":"BDS14","label":"ref:0edd-bds14","tex":"F. Buscemi, N. Datta, and S. Strelchuk, ``Game-theoretic characterization of antidegradable channels,'' \\emph{Journal of Mathematical Physics} \\textbf{55}, 092202 (2014). \\href{https://doi.org/10.1063/1.4895918}{doi:10.1063/1.4895918} \\href{https://arxiv.org/abs/1404.0277}{arXiv:1404.0277}."},{"key":"Dev05","label":"ref:0edd-dev05","tex":"I. Devetak, ``The private classical capacity and quantum capacity of a quantum channel,'' \\emph{IEEE Transactions on Information Theory} \\textbf{51}, 44--55 (2005). \\href{https://doi.org/10.1109/TIT.2004.839515}{doi:10.1109/TIT.2004.839515} \\href{https://arxiv.org/abs/quant-ph/0304127}{arXiv:quant-ph/0304127}."},{"key":"WPG07","label":"ref:0edd-wpg07","tex":"M. M. Wolf and D. Pérez-García, ``Quantum capacities of channels with small environment,'' \\emph{Physical Review A} \\textbf{75}, 012303 (2007). \\href{https://doi.org/10.1103/PhysRevA.75.012303}{doi:10.1103/PhysRevA.75.012303} \\href{https://arxiv.org/abs/quant-ph/0607070}{arXiv:quant-ph/0607070}."},{"key":"ABL+26","label":"ref:0edd-abl26","tex":"R. G. Ahmed, S. Bhalerao, S. Lee, F. Leditzky, D. Leung, L. Schaeffer, and G. Smith, ``Quantum capacity of qubit channels in Gaussian-land,'' preprint (2026). \\href{https://arxiv.org/abs/2612.35474}{arXiv:2612.35474}."},{"key":"IGA+26","label":"ref:0edd-iga26","tex":"S. Iyer, S. Ghosal, R. G. Ahmed, A. Meiburg, and G. Smith, ``Symmetric-Side Channels, Fisher Informations and Dimensionality,'' preprint (2026). \\href{https://arxiv.org/abs/2612.21041}{arXiv:2612.21041}."},{"key":"ZW26","label":"ref:0edd-zw26","tex":"C. Zhu and X. Wang, ``Quantum incapacity from observable shadows,'' preprint (2026). \\href{https://arxiv.org/abs/2607.24693}{arXiv:2607.24693}."},{"key":"Hir26","label":"ref:0edd-hir26","tex":"C. Hirche, ``Quantum estimation, channel orders, and private capacity,'' preprint (2026). \\href{https://arxiv.org/abs/2610.03706}{arXiv:2610.03706}."}],"comment":"If the environment can simulate the receiver's output, it can apply the same decoder to learn the message. The unresolved step is to obtain the advantage in Eq.~\\eqref{eq:0edd-reference} without the reference $R$, using only a finite number of copies of the channel \\sourcecite{ref:0edd-hir26}{Hir26}, Eqs.~(1.2) and (1.3).\n\nA counterexample would also refute the companion implication for zero quantum capacity because $Q\\leq P$. A proof for $P=0$ would leave open the possibility of a qubit channel with $Q=0<P$.","contributors":[]}}
---
## Source

Buscemi, Datta, and Strelchuk raised the question in arbitrary dimensions [BDS14](https://doi.org/10.1063/1.4895918), Section 1. Here both the input and the output are restricted to a single qubit.

## Progress

The answer is yes for qubit channels with at most two Kraus operators. This follows from Section III of [WPG07](https://doi.org/10.1103/PhysRevA.75.012303) and the bound $Q\leq P$, where $Q$ is the unassisted quantum capacity. Any counterexample must have Choi rank $3$ or $4$.

Ahmed et al. report positive quantum capacity, hence positive private capacity, whenever antidegradability fails for generalized amplitude damping or independent Pauli $X$ and $Z$ errors [ABL+26](https://arxiv.org/abs/2612.35474), Section VI and Supplementary Theorem V.3.

With a quantum reference $R$, the receiver can gain an information advantage whenever a qubit channel fails to be antidegradable. By Eq. (6) and Theorem 4.12 of [IGA+26](https://arxiv.org/abs/2612.21041), there is then an ensemble on $RA$ with classical label $X$ for which

$$
I(X:RB)>I(X:RE).
\tag{2}
$$

Zhu and Wang give a qutrit channel that violates antidegradability even though both its quantum and private capacities vanish [ZW26](https://arxiv.org/abs/2607.24693), Section 3. Hirche obtains the same separation with a qubit input and a qutrit output [Hir26](https://arxiv.org/abs/2610.03706), Example 5.4.

## Comment

If the environment can simulate the receiver’s output, it can apply the same decoder to learn the message. The unresolved step is to obtain the advantage in Eq. (2) without the reference $R$, using only a finite number of copies of the channel [Hir26](https://arxiv.org/abs/2610.03706), Eqs. (1.2) and (1.3).

A counterexample would also refute the companion implication for zero quantum capacity because $Q\leq P$. A proof for $P=0$ would leave open the possibility of a qubit channel with $Q=0<P$.

## References

**BDS14** F. Buscemi, N. Datta, and S. Strelchuk, “Game-theoretic characterization of antidegradable channels,” *Journal of Mathematical Physics* **55**, 092202 (2014). [doi:10.1063/1.4895918](https://doi.org/10.1063/1.4895918) [arXiv:1404.0277](https://arxiv.org/abs/1404.0277).

**Dev05** I. Devetak, “The private classical capacity and quantum capacity of a quantum channel,” *IEEE Transactions on Information Theory* **51**, 44–55 (2005). [doi:10.1109/TIT.2004.839515](https://doi.org/10.1109/TIT.2004.839515) [arXiv:quant-ph/0304127](https://arxiv.org/abs/quant-ph/0304127).

**WPG07** M. M. Wolf and D. Pérez-García, “Quantum capacities of channels with small environment,” *Physical Review A* **75**, 012303 (2007). [doi:10.1103/PhysRevA.75.012303](https://doi.org/10.1103/PhysRevA.75.012303) [arXiv:quant-ph/0607070](https://arxiv.org/abs/quant-ph/0607070).

**ABL+26** R. G. Ahmed, S. Bhalerao, S. Lee, F. Leditzky, D. Leung, L. Schaeffer, and G. Smith, “Quantum capacity of qubit channels in Gaussian-land,” preprint (2026). [arXiv:2612.35474](https://arxiv.org/abs/2612.35474).

**IGA+26** S. Iyer, S. Ghosal, R. G. Ahmed, A. Meiburg, and G. Smith, “Symmetric-Side Channels, Fisher Informations and Dimensionality,” preprint (2026). [arXiv:2612.21041](https://arxiv.org/abs/2612.21041).

**ZW26** C. Zhu and X. Wang, “Quantum incapacity from observable shadows,” preprint (2026). [arXiv:2607.24693](https://arxiv.org/abs/2607.24693).

**Hir26** C. Hirche, “Quantum estimation, channel orders, and private capacity,” preprint (2026). [arXiv:2610.03706](https://arxiv.org/abs/2610.03706).
