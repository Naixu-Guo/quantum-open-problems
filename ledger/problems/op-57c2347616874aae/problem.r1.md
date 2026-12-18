---
id: "01MA4T972PYN9SM3HB0JX3FZQS"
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
areaIds: ["quantum-learning-and-tomography"]
topicIds: ["quantum-hypothesis-testing"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Removing a logarithmic factor in single-copy multipartite product testing"
aliases: ["op-57c2347616874aae","op_57c2347616874aae","01MA4T972PYN9SM3HB0JX3FZQS"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_57c2347616874aae.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_57c2347616874aae","ulid":"01MA4T972PYN9SM3HB0JX3FZQS","aliases":["op_57c2347616874aae","01MA4T972PYN9SM3HB0JX3FZQS","op-57c2347616874aae"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:16.246Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-learning-and-tomography"],"topicIds":["quantum-hypothesis-testing"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Removing a logarithmic factor in single-copy multipartite product testing","status":"Unsolved","fields":["Quantum Learning and Tomography"],"topics":["Quantum hypothesis testing"],"statement":"Can $O(n\\sqrt d/\\varepsilon^2)$ independent copies suffice for testing whether an unknown\npure state on $(\\mathbb{C}^d)^{\\otimes n}$ is fully product using adaptive single-copy\nmeasurements? For integers $n,d\\geq2$ and $0<\\varepsilon<1$, the input is promised to be\neither a pure product of all $n$ factors or at trace distance at least $\\varepsilon$ from\nevery such product. The trace distance of states is half the trace norm of their\ndifference. Each step may perform any joint positive operator-valued measurement on the\nfactors of one fresh copy, chosen using previous classical outcomes. No quantum\ninformation is passed between copies. Require each error probability to be at most $1/3$,\nwith a uniform constant in the copy bound.","source":"See Open Question 4 and Theorems 1.3 and 5.2 of \\sourcecite{ref:874aae-source1}{BCS+25}.","progress":["The local nonadaptive upper bound of \\sourcecite{ref:874aae-source1}{BCS+25} is\n$O(n\\log(n)\\sqrt d/\\varepsilon^2)$ copies. The bipartite single-copy results in\n\\sourcecite{ref:874aae-source2}{AB26} concern a fixed division of the system."],"references":[{"key":"BCS+25","label":"ref:874aae-source1","tex":"J. Beckey, L. Coffman, A. Shlosberg, L. Schatzki, and F. Leditzky,\n  “Product testing with single-copy measurements,” (2025).\n  \\href{https://arxiv.org/abs/2510.07820v2}{arXiv:2510.07820v2}.\n  \\href{https://doi.org/10.48550/arXiv.2510.07820}{doi:10.48550/arXiv.2510.07820}."},{"key":"AB26","label":"ref:874aae-source2","tex":"O. Akresh and J. Beckey,\n  “Tight Bounds for Purity and Product Testing from Partial Transposition,” (2026).\n  \\href{https://arxiv.org/abs/2608.27217v1}{arXiv:2608.27217v1}.\n  \\href{https://doi.org/10.48550/arXiv.2608.27217}{doi:10.48550/arXiv.2608.27217}."}],"comment":"The target is simultaneous product structure across all factors. The relevant improvement\nappears as the number of factors grows.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

See Open Question 4 and Theorems 1.3 and 5.2 of [BCS+25](https://doi.org/10.48550/arXiv.2510.07820).

## Progress

The local nonadaptive upper bound of [BCS+25](https://doi.org/10.48550/arXiv.2510.07820) is $O(n\log(n)\sqrt d/\varepsilon^2)$ copies. The bipartite single-copy results in [AB26](https://doi.org/10.48550/arXiv.2608.27217) concern a fixed division of the system.

## Comment

The target is simultaneous product structure across all factors. The relevant improvement appears as the number of factors grows.

## References

**BCS+25** J. Beckey, L. Coffman, A. Shlosberg, L. Schatzki, and F. Leditzky, “Product testing with single-copy measurements,” (2025). [arXiv:2510.07820v2](https://arxiv.org/abs/2510.07820v2). [doi:10.48550/arXiv.2510.07820](https://doi.org/10.48550/arXiv.2510.07820).

**AB26** O. Akresh and J. Beckey, “Tight Bounds for Purity and Product Testing from Partial Transposition,” (2026). [arXiv:2608.27217v1](https://arxiv.org/abs/2608.27217v1). [doi:10.48550/arXiv.2608.27217](https://doi.org/10.48550/arXiv.2608.27217).
