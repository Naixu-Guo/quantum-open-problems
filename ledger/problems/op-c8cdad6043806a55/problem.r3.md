---
id: "01M91W5E265YZ33WBYYYY3ZRR1"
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
topicIds: ["channel-degradability","quantum-capacity","private-capacity","quantum-channel-structure"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DZW4E0R2W08QDN2B46M","01M91W5E3SKVA3SYAD3H7GMAHY"]
title: "Zero capacities and antidegradability for qubit channels"
aliases: ["op-c8cdad6043806a55","op_c8cdad6043806a55","01M91W5E265YZ33WBYYYY3ZRR1"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c8cdad6043806a55.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c8cdad6043806a55","ulid":"01M91W5E265YZ33WBYYYY3ZRR1","aliases":["op_c8cdad6043806a55","01M91W5E265YZ33WBYYYY3ZRR1","op-c8cdad6043806a55"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.358Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["channel-degradability","quantum-capacity","private-capacity","quantum-channel-structure"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DZW4E0R2W08QDN2B46M","01M91W5E3SKVA3SYAD3H7GMAHY"]},"title":"Zero capacities and antidegradability for qubit channels","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Channel degradability","Quantum capacity","Private capacity","Quantum channel structure"],"statement":"For a qubit channel $\\mathcal N:M_2(\\mathbb C)\\to M_2(\\mathbb C)$, consider the two implications\n\\begin{equation}\n\\begin{aligned}\nQ(\\mathcal N)=0&\\quad\\Longrightarrow\\quad\\mathcal N\\text{ is antidegradable},\\\\\nP(\\mathcal N)=0&\\quad\\Longrightarrow\\quad\\mathcal N\\text{ is antidegradable}.\n\\end{aligned}\n\\label{eq:p37-implications}\n\\end{equation}\nHere $Q(\\mathcal N)$ is the unassisted quantum capacity and $P(\\mathcal N)$ is the unassisted private classical capacity. A channel is antidegradable if its environment can simulate the receiver's output by a quantum channel.\n\nWhich of these implications hold for every qubit channel?","source":"The quantum-capacity implication is Problem C16 in Open Quantum Problems \\sourcecite{ref:p37-oqp26}{OQP26}. The private-capacity implication asks for the corresponding characterization of zero private capacity.","progress":["The classification of qubit channels with two Kraus operators settles both implications in that class \\sourcecite{ref:p37-wpg07}{WPG07}. A counterexample for a qubit input and a qubit output would require Choi rank three or four.","Zhu and Wang construct a qutrit channel that has $Q=P=0$ and is not antidegradable \\sourcecite{ref:p37-zw26}{ZW26}. This leaves the qubit case open."],"references":[{"key":"OQP26","label":"ref:p37-oqp26","tex":"Open Quantum Problems, ``Zero quantum capacity of qubit channels beyond antidegradability,'' Problem C16. \\href{https://openquantumproblems.com/p/C16}{Catalog entry}."},{"key":"WPG07","label":"ref:p37-wpg07","tex":"M. M. Wolf and D. Pérez-García, ``Quantum capacities of channels with small environment,'' \\emph{Physical Review A} \\textbf{75}, 012303 (2007). \\href{https://arxiv.org/abs/quant-ph/0607070}{arXiv:quant-ph/0607070}."},{"key":"ZW26","label":"ref:p37-zw26","tex":"C. Zhu and X. Wang, ``Quantum incapacity from observable shadows,'' preprint (2026). \\href{https://arxiv.org/abs/2607.24693}{arXiv:2607.24693}."}],"comment":"Since $Q(\\mathcal N)\\leq P(\\mathcal N)$, a positive answer to the quantum-capacity implication gives a positive answer to the private-capacity implication as well. A qubit channel with $Q=0$ and $P>0$ would refute only the quantum-capacity implication.","contributors":[]}}
---
## Source

The quantum-capacity implication is Problem C16 in Open Quantum Problems [OQP26](https://openquantumproblems.com/p/C16). The private-capacity implication asks for the corresponding characterization of zero private capacity.

## Progress

The classification of qubit channels with two Kraus operators settles both implications in that class [WPG07](https://doi.org/10.1103/PhysRevA.75.012303). A counterexample for a qubit input and a qubit output would require Choi rank three or four.

Zhu and Wang construct a qutrit channel that has $Q=P=0$ and is not antidegradable [ZW26](https://arxiv.org/abs/2607.24693). This leaves the qubit case open.

## Comment

Since $Q(\mathcal N)\leq P(\mathcal N)$, a positive answer to the quantum-capacity implication gives a positive answer to the private-capacity implication as well. A qubit channel with $Q=0$ and $P>0$ would refute only the quantum-capacity implication.

## References

**OQP26** Open Quantum Problems, “Zero quantum capacity of qubit channels beyond antidegradability,” Problem C16. [Catalog entry](https://openquantumproblems.com/p/C16).

**WPG07** M. M. Wolf and D. Pérez-García, “Quantum capacities of channels with small environment,” *Physical Review A* **75**, 012303 (2007). [arXiv:quant-ph/0607070](https://arxiv.org/abs/quant-ph/0607070).

**ZW26** C. Zhu and X. Wang, “Quantum incapacity from observable shadows,” preprint (2026). [arXiv:2607.24693](https://arxiv.org/abs/2607.24693).
