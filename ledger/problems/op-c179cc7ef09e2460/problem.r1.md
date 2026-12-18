---
id: "01MA4T950ND41BV5XJVC5YW45X"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T14:59:43.253Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-algorithms"]
topicIds: ["quantum-max-cut"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A universal tree-optimal angle choice for depth-three MaxCut on cubic graphs"
aliases: ["op-c179cc7ef09e2460","op_c179cc7ef09e2460","01MA4T950ND41BV5XJVC5YW45X"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c179cc7ef09e2460.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c179cc7ef09e2460","ulid":"01MA4T950ND41BV5XJVC5YW45X","aliases":["op_c179cc7ef09e2460","01MA4T950ND41BV5XJVC5YW45X","op-c179cc7ef09e2460"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:14.133Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["quantum-max-cut"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A universal tree-optimal angle choice for depth-three MaxCut on cubic graphs","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Quantum Max-Cut"],"statement":"Is there a single tree-optimal set of six angles for the three-layer quantum approximate\noptimization algorithm that attains approximation ratio at least $f_*$ on every finite\nnonempty simple cubic graph? For $G=(V,E)$ let $C:=\\sum_{\\{i,j\\}\\in E}(I-Z_iZ_j)/2$ and\n$B:=\\sum_{i\\in V}X_i$, using Pauli operators. Start every qubit in\n$(\\ket{0}+\\ket{1})/\\sqrt2$ and apply $e^{-i\\gamma_j C}$ followed by $e^{-i\\beta_j B}$ for\n$j=1,2,3$, with real angles. Define $f_*$ as the maximum expected cut indicator $(I-Z_i\nZ_j)/2$ of a fixed edge in the infinite three-regular tree, evaluated on its depth-three\ncausal neighborhood. Tree-optimal angles attain this maximum. The finite-graph ratio is\n$\\langle C\\rangle/\\operatorname{MaxCut}(G)$, with the denominator the largest classical\ncut size.","source":"This selects the cubic, depth-three guarantee in Definition 4 and Conjecture 2 of\n\\sourcecite{ref:9e2460-source1}{Bin26}, in the setting of the fixed-angle proposal in\n\\sourcecite{ref:9e2460-source2}{WL21}.","progress":["The cubic results at depths one and two and the depth-three analysis are discussed in\n\\sourcecite{ref:9e2460-source2}{WL21}. The counterexample in Section V of\n\\sourcecite{ref:9e2460-source1}{Bin26} concerns degree nine at depth two."],"references":[{"key":"Bin26","label":"ref:9e2460-source1","tex":"L. Binkowski,\n  “Refuting the QAOA fixed-angle conjecture,” (2026).\n  \\href{https://arxiv.org/abs/2609.27703v2}{arXiv:2609.27703v2}.\n  \\href{https://doi.org/10.48550/arXiv.2609.27703}{doi:10.48550/arXiv.2609.27703}."},{"key":"WL21","label":"ref:9e2460-source2","tex":"J. Wurtz and D. Lykov,\n  “The fixed angle conjecture for QAOA on regular MaxCut graphs,” (2021).\n  \\href{https://arxiv.org/abs/2107.00677v2}{arXiv:2107.00677v2}.\n  \\href{https://doi.org/10.48550/arXiv.2107.00677}{doi:10.48550/arXiv.2107.00677}."}],"comment":"A negative answer must rule out every tree optimizer. Different optimizers may have\ndifferent obstructing graphs.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This selects the cubic, depth-three guarantee in Definition 4 and Conjecture 2 of [Bin26](https://doi.org/10.48550/arXiv.2609.27703), in the setting of the fixed-angle proposal in [WL21](https://doi.org/10.48550/arXiv.2107.00677).

## Progress

The cubic results at depths one and two and the depth-three analysis are discussed in [WL21](https://doi.org/10.48550/arXiv.2107.00677). The counterexample in Section V of [Bin26](https://doi.org/10.48550/arXiv.2609.27703) concerns degree nine at depth two.

## Comment

A negative answer must rule out every tree optimizer. Different optimizers may have different obstructing graphs.

## References

**Bin26** L. Binkowski, “Refuting the QAOA fixed-angle conjecture,” (2026). [arXiv:2609.27703v2](https://arxiv.org/abs/2609.27703v2). [doi:10.48550/arXiv.2609.27703](https://doi.org/10.48550/arXiv.2609.27703).

**WL21** J. Wurtz and D. Lykov, “The fixed angle conjecture for QAOA on regular MaxCut graphs,” (2021). [arXiv:2107.00677v2](https://arxiv.org/abs/2107.00677v2). [doi:10.48550/arXiv.2107.00677](https://doi.org/10.48550/arXiv.2107.00677).
