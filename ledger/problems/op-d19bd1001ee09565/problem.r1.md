---
id: "01MA4T961VP9FCPWX33ZCPVTQ1"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T14:59:43.253Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-foundations"]
topicIds: ["bell-nonlocality"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A genuinely tripartite entangled pure state local in the Svetlichny model"
aliases: ["op-d19bd1001ee09565","op_d19bd1001ee09565","01MA4T961VP9FCPWX33ZCPVTQ1"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_d19bd1001ee09565.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_d19bd1001ee09565","ulid":"01MA4T961VP9FCPWX33ZCPVTQ1","aliases":["op_d19bd1001ee09565","01MA4T961VP9FCPWX33ZCPVTQ1","op-d19bd1001ee09565"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.195Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-foundations"],"topicIds":["bell-nonlocality"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A genuinely tripartite entangled pure state local in the Svetlichny model","status":"Unsolved","fields":["Quantum Foundations"],"topics":["Bell nonlocality"],"statement":"Does there exist a pure state of three finite-dimensional parties that is entangled across\nevery bipartition but whose single-copy correlations admit a Svetlichny model for every\nfinite choice of local measurements? Each measurement is a finite collection of positive\noperators summing to the identity, with outcome probabilities given by the Born rule. A\nSvetlichny model is a convex mixture of distributions of the form\n$q_A(a|x)q_{BC}(b,c|y,z)$ and their two other groupings, with inputs $x,y,z$ and outputs\n$a,b,c$. The mixing weights are independent of the inputs. The joint response within a\npair is an arbitrary conditional distribution and may signal between its members. The\nmodel may depend on the finite measurement family.","source":"The tripartite case is asked in the conclusion of \\sourcecite{ref:e09565-source1}{LSZ26},\nfollowing Theorems 1 and 2.","progress":["The construction in \\sourcecite{ref:e09565-source1}{LSZ26} covers four or more parties.\nThe same work shows that every genuinely multipartite entangled pure state can be detected\nif the responses inside each group must be nonsignaling."],"references":[{"key":"LSZ26","label":"ref:e09565-source1","tex":"X. Li, O. Scholin, and Y. Zhang,\n  “Equivalence of genuine multipartite entanglement and nonlocality for pure states,” (2026).\n  \\href{https://arxiv.org/abs/2612.27125v1}{arXiv:2612.27125v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.27125}{doi:10.48550/arXiv.2612.27125}."}],"comment":"A construction needs one fixed state for all experiments. The internal signaling allowed\nhere is essential to the unresolved case.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The tripartite case is asked in the conclusion of [LSZ26](https://doi.org/10.48550/arXiv.2612.27125), following Theorems 1 and 2.

## Progress

The construction in [LSZ26](https://doi.org/10.48550/arXiv.2612.27125) covers four or more parties. The same work shows that every genuinely multipartite entangled pure state can be detected if the responses inside each group must be nonsignaling.

## Comment

A construction needs one fixed state for all experiments. The internal signaling allowed here is essential to the unresolved case.

## References

**LSZ26** X. Li, O. Scholin, and Y. Zhang, “Equivalence of genuine multipartite entanglement and nonlocality for pure states,” (2026). [arXiv:2612.27125v1](https://arxiv.org/abs/2612.27125v1). [doi:10.48550/arXiv.2612.27125](https://doi.org/10.48550/arXiv.2612.27125).
