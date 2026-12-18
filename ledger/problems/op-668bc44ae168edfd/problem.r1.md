---
id: "01MA4T93VRA6ZX9KR64GG6X3XB"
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
areaIds: ["quantum-algorithms"]
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Exact quantum query complexity on an odd number of Hamming layers"
aliases: ["op-668bc44ae168edfd","op_668bc44ae168edfd","01MA4T93VRA6ZX9KR64GG6X3XB"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_668bc44ae168edfd.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_668bc44ae168edfd","ulid":"01MA4T93VRA6ZX9KR64GG6X3XB","aliases":["op_668bc44ae168edfd","01MA4T93VRA6ZX9KR64GG6X3XB","op-668bc44ae168edfd"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.952Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Exact quantum query complexity on an odd number of Hamming layers","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Computational complexity and computability"],"statement":"Which nonconstant binary labelings of $2T+1$ distinct Hamming weights of $n$ bits admit an\nexact quantum algorithm using at most $T$ bit queries? Fix integers $T\\geq1$ and\n$n\\geq2T$, weights $0\\leq w_0<\\cdots<w_{2T}\\leq n$, and labels $b_i\\in\\{0,1\\}$. The input\n$\\mathbf{x}\\in\\{0,1\\}^n$ has promised weight $w_i$ for some $i$. A query maps\n$\\ket{j,a}\\mapsto\\ket{j,a\\oplus x_j}$ for $1\\leq j\\leq n$ and a bit $a$, leaving other\nregisters unchanged. Input-independent operations and workspace are unrestricted. The\noutput must equal $b_i$ with probability one on every promised input.","source":"This is the classification problem at the end of Section 5 of\n\\sourcecite{ref:68edfd-source1}{YHL+26}, extending Theorem 1.3.","progress":["The lower bound is $T$ queries. Theorem 1.3 of \\sourcecite{ref:68edfd-source1}{YHL+26}\ncharacterizes the case of one accepting layer, which also gives the case of one rejecting\nlayer by output complementation."],"references":[{"key":"YHL+26","label":"ref:68edfd-source1","tex":"Z. Ye, Y. Huang, L. Li, and S. Zheng,\n  “A tight lower bound on exact quantum query complexity for symmetric Boolean functions,” (2026).\n  \\href{https://arxiv.org/abs/2612.12924v1}{arXiv:2612.12924v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.12924}{doi:10.48550/arXiv.2612.12924}."}],"comment":"A structural condition on the weights and labels should decide attainment in both\ndirections. The remaining cases can have several layers of each label.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the classification problem at the end of Section 5 of [YHL+26](https://doi.org/10.48550/arXiv.2612.12924), extending Theorem 1.3.

## Progress

The lower bound is $T$ queries. Theorem 1.3 of [YHL+26](https://doi.org/10.48550/arXiv.2612.12924) characterizes the case of one accepting layer, which also gives the case of one rejecting layer by output complementation.

## Comment

A structural condition on the weights and labels should decide attainment in both directions. The remaining cases can have several layers of each label.

## References

**YHL+26** Z. Ye, Y. Huang, L. Li, and S. Zheng, “A tight lower bound on exact quantum query complexity for symmetric Boolean functions,” (2026). [arXiv:2612.12924v1](https://arxiv.org/abs/2612.12924v1). [doi:10.48550/arXiv.2612.12924](https://doi.org/10.48550/arXiv.2612.12924).
