---
id: "01MA4T942YVAS6EP8G66B2MXB3"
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
areaIds: ["quantum-complexity"]
topicIds: ["quantum-communication-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Simultaneous success in one-way communication for many hidden matchings"
aliases: ["op-4006ead2007c7f36","op_4006ead2007c7f36","01MA4T942YVAS6EP8G66B2MXB3"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_4006ead2007c7f36.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_4006ead2007c7f36","ulid":"01MA4T942YVAS6EP8G66B2MXB3","aliases":["op_4006ead2007c7f36","01MA4T942YVAS6EP8G66B2MXB3","op-4006ead2007c7f36"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.182Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-complexity"],"topicIds":["quantum-communication-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Simultaneous success in one-way communication for many hidden matchings","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Quantum communication complexity"],"statement":"Can one quantum message of $O(\\sqrt N)$ qubits solve $\\lfloor\\sqrt N\\rfloor$ hidden\nmatchings simultaneously with probability at least $2/3$ on every input? For even $N$,\nAlice receives $\\mathbf{x}\\in\\{0,1\\}^N$ and Bob receives $\\lfloor\\sqrt N\\rfloor$ perfect\nmatchings on the vertex set $\\{1,\\ldots,N\\}$. They may share arbitrary input-independent\nentanglement before Alice sends her message. For each matching Bob chooses one edge\n$\\{i,j\\}$ in it and reports the edge and $x_i\\oplus x_j$. Success means that every\nreported edge and parity is valid in the same run.","source":"This is the simultaneous-success question in the concluding discussion of\n\\sourcecite{ref:7c7f36-source1}{Bau26}, following Theorem 2 and Section 8.","progress":["For joint success the bounds in \\sourcecite{ref:7c7f36-source1}{Bau26} are $\\Omega(\\sqrt\nN)$ and $O(\\sqrt{N\\log\\log N})$ qubits."],"references":[{"key":"Bau26","label":"ref:7c7f36-source1","tex":"M. Baumann,\n  “The Limits of Quantum Information Reuse: Tight Direct Sums for Hidden Matching,” (2026).\n  \\href{https://arxiv.org/abs/2612.17560v1}{arXiv:2612.17560v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.17560}{doi:10.48550/arXiv.2612.17560}."}],"comment":"An average guarantee across the matchings leaves the probability of any error\nuncontrolled. The issue is whether the extra iterated logarithm can be removed while\nmaintaining joint success.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the simultaneous-success question in the concluding discussion of [Bau26](https://doi.org/10.48550/arXiv.2612.17560), following Theorem 2 and Section 8.

## Progress

For joint success the bounds in [Bau26](https://doi.org/10.48550/arXiv.2612.17560) are $\Omega(\sqrt
N)$ and $O(\sqrt{N\log\log N})$ qubits.

## Comment

An average guarantee across the matchings leaves the probability of any error uncontrolled. The issue is whether the extra iterated logarithm can be removed while maintaining joint success.

## References

**Bau26** M. Baumann, “The Limits of Quantum Information Reuse: Tight Direct Sums for Hidden Matching,” (2026). [arXiv:2612.17560v1](https://arxiv.org/abs/2612.17560v1). [doi:10.48550/arXiv.2612.17560](https://doi.org/10.48550/arXiv.2612.17560).
