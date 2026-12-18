---
id: "01MA4T96XG33XXCC3NSF7DBSWC"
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
areaIds: ["quantum-error-correction"]
topicIds: ["quantum-coding-theory"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A length-nine ternary inner map of distance five preserving the trace trilinear form"
aliases: ["op-aafa58810c769547","op_aafa58810c769547","01MA4T96XG33XXCC3NSF7DBSWC"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_aafa58810c769547.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_aafa58810c769547","ulid":"01MA4T96XG33XXCC3NSF7DBSWC","aliases":["op_aafa58810c769547","01MA4T96XG33XXCC3NSF7DBSWC","op-aafa58810c769547"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:16.080Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A length-nine ternary inner map of distance five preserving the trace trilinear form","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory"],"statement":"Does there exist an $\\mathbb{F}_3$-linear map $\\varphi:K\\to\\mathbb{F}_3^9$ with\n$\\sum_{j=1}^9\\varphi_j(a)\\varphi_j(b)\\varphi_j(c)=\\operatorname{Tr}_{K/\\mathbb{F}_3}(abc)$\nfor all $a,b,c\\in K$ and $\\operatorname{wt}(\\varphi(a))\\geq5$ for every nonzero $a\\in K$?\nHere $K:=\\mathbb{F}_3[\\theta]/(\\theta^4+\\theta^3+\\theta^2+1)$, the trace is $u\\mapsto\nu+u^3+u^9+u^{27}$, and Hamming weight counts nonzero coordinates.","source":"This fixes length nine and the trace normalization from equations (6)–(8) of\n\\sourcecite{ref:769547-source1}{Pra26} in the distance-improvement direction suggested\nthere. See also Corollary 5.3 and Proposition 5.4.","progress":["The matrix in equation (8) of \\sourcecite{ref:769547-source1}{Pra26} meets the trilinear\nidentity with minimum nonzero weight four."],"references":[{"key":"Pra26","label":"ref:769547-source1","tex":"S. Prakash,\n  “Asymptotically good qutrit codes with a transversal single-qutrit non-Clifford gate,” (2026).\n  \\href{https://arxiv.org/abs/2612.00419v1}{arXiv:2612.00419v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.00419}{doi:10.48550/arXiv.2612.00419}."}],"comment":"A positive certificate is a four-by-nine matrix over the ternary field. Trilinearity and\nsymmetry reduce the identity check to the twenty unordered basis triples with repetition.\nThe weight check has eighty nonzero inputs. The\n\\href{https://qiqc-op.com/problem/op_953280faa99bec1d/}{qutrit distillation problem}\noptimizes a noise threshold in a different code construction.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This fixes length nine and the trace normalization from equations (6)–(8) of [Pra26](https://doi.org/10.48550/arXiv.2612.00419) in the distance-improvement direction suggested there. See also Corollary 5.3 and Proposition 5.4.

## Progress

The matrix in equation (8) of [Pra26](https://doi.org/10.48550/arXiv.2612.00419) meets the trilinear identity with minimum nonzero weight four.

## Comment

A positive certificate is a four-by-nine matrix over the ternary field. Trilinearity and symmetry reduce the identity check to the twenty unordered basis triples with repetition. The weight check has eighty nonzero inputs. The [qutrit distillation problem](https://qiqc-op.com/problem/op_953280faa99bec1d/) optimizes a noise threshold in a different code construction.

## References

**Pra26** S. Prakash, “Asymptotically good qutrit codes with a transversal single-qutrit non-Clifford gate,” (2026). [arXiv:2612.00419v1](https://arxiv.org/abs/2612.00419v1). [doi:10.48550/arXiv.2612.00419](https://doi.org/10.48550/arXiv.2612.00419).
