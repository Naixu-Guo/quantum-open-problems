---
id: "01MA4T944T5VH8ST4K7YGWZ7NG"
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
topicIds: ["verification-of-quantum-computation"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Efficient optimal verification of typical graph states with few settings"
aliases: ["op-764ac9b26bd09116","op_764ac9b26bd09116","01MA4T944T5VH8ST4K7YGWZ7NG"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_764ac9b26bd09116.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_764ac9b26bd09116","ulid":"01MA4T944T5VH8ST4K7YGWZ7NG","aliases":["op_764ac9b26bd09116","01MA4T944T5VH8ST4K7YGWZ7NG","op-764ac9b26bd09116"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.242Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-learning-and-tomography"],"topicIds":["verification-of-quantum-computation"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Efficient optimal verification of typical graph states with few settings","status":"Unsolved","fields":["Quantum Learning and Tomography"],"topics":["Verification of quantum computation"],"statement":"Is there a polynomial-time algorithm that, with probability tending to one for a random\ngraph on $n$ vertices, constructs a perfectly complete local Pauli verification protocol\nof spectral gap at least $2/3$ using $O(\\sqrt n)$ settings? Each edge is included\nindependently with probability $1/2$, and success probability also includes the\nalgorithm's randomness. The target $\\ket{G}$ is obtained from $\\ket{+}^{\\otimes n}$ by\napplying controlled-Z on each edge, with $\\ket{+}:=(\\ket{0}+\\ket{1})/\\sqrt2$. A setting\nfixes one of the Pauli observables $X,Y,Z$ per site before measurement. The output\nspecifies settings, sampling probabilities $p_j$ and acceptance rules for the outcomes.\nFor the corresponding acceptance operators $P_j$, require $P_j\\ket{G}=\\ket{G}$ for each\nused setting and $\\langle v|\\sum_j p_jP_j|v\\rangle\\leq1/3$ for every unit vector $\\ket{v}$\northogonal to $\\ket{G}$.","source":"The typical-graph discussion and first question in the conclusion of\n\\sourcecite{ref:d09116-source1}{LWL+26} ask for an efficient construction at the optimal\nsetting count.","progress":["For typical graphs \\sourcecite{ref:d09116-source1}{LWL+26} establishes order $\\sqrt n$\nsettings at the optimal gap and gives efficient constructions with a linear number of\nsettings."],"references":[{"key":"LWL+26","label":"ref:d09116-source1","tex":"C. Li, Y. Wu, Z. Li, and H. Zhu,\n  “Optimal Verification of Graph States with Minimal Measurement Settings,” (2026).\n  \\href{https://arxiv.org/abs/2612.17315v1}{arXiv:2612.17315v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.17315}{doi:10.48550/arXiv.2612.17315}."}],"comment":"The requested construction must attain the full gap. A constant gap deficit can change the\nsetting complexity.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The typical-graph discussion and first question in the conclusion of [LWL+26](https://doi.org/10.48550/arXiv.2612.17315) ask for an efficient construction at the optimal setting count.

## Progress

For typical graphs [LWL+26](https://doi.org/10.48550/arXiv.2612.17315) establishes order $\sqrt n$ settings at the optimal gap and gives efficient constructions with a linear number of settings.

## Comment

The requested construction must attain the full gap. A constant gap deficit can change the setting complexity.

## References

**LWL+26** C. Li, Y. Wu, Z. Li, and H. Zhu, “Optimal Verification of Graph States with Minimal Measurement Settings,” (2026). [arXiv:2612.17315v1](https://arxiv.org/abs/2612.17315v1). [doi:10.48550/arXiv.2612.17315](https://doi.org/10.48550/arXiv.2612.17315).
