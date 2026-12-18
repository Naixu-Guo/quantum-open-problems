---
id: "01MA4T94AJ0FZJXJ1Q7MCMVSEZ"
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
topicIds: ["symmetric-informationally-complete-measurements"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Projective simulation of the four-dimensional flagged Hesse measurement"
aliases: ["op-80beda3bd5ee68c1","op_80beda3bd5ee68c1","01MA4T94AJ0FZJXJ1Q7MCMVSEZ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_80beda3bd5ee68c1.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_80beda3bd5ee68c1","ulid":"01MA4T94AJ0FZJXJ1Q7MCMVSEZ","aliases":["op_80beda3bd5ee68c1","01MA4T94AJ0FZJXJ1Q7MCMVSEZ","op-80beda3bd5ee68c1"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.426Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-foundations"],"topicIds":["symmetric-informationally-complete-measurements"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Projective simulation of the four-dimensional flagged Hesse measurement","status":"Unsolved","fields":["Quantum Foundations"],"topics":["Symmetric informationally complete measurements"],"statement":"Does the flagged Hesse measurement minimize the threshold visibility $v_*(E)$ among all\nfinite positive operator-valued measurements $E$ on $\\mathbb{C}^4$? Here $E_a\\succeq0$ and\n$\\sum_a E_a=I_4$. Define $v_*(E)$ as the maximum $v\\in[0,1]$ for which the effects\n$vE_a+(1-v)\\operatorname{Tr}(E_a)I_4/4$ can be realized by randomly selecting a projective\nmeasurement on the same space and stochastically relabeling its outcome. For\n$\\omega:=e^{2\\pi i/3}$ form the nine unit vectors in the first three coordinates given by\n$(0,1,-\\omega^j)/\\sqrt2$ and their cyclic shifts, for $j=0,1,2$. The candidate has one\nthird of the projector onto each such vector as an effect, together with the projector\nonto the fourth basis vector.","source":"The candidate and extremality question appear in \\sourcecite{ref:ee68c1-source1}{CBK+25},\nequation (11), the discussion, and the supplement on flagged measurements.","progress":["The authors of \\sourcecite{ref:ee68c1-source1}{CBK+25} give a simulation for the flagged\nmeasurement and report a threshold of approximately $0.782$."],"references":[{"key":"CBK+25","label":"ref:ee68c1-source1","tex":"G. Cobucci, R. Brinster, S. Khandelwal, H. Kampermann, D. Bruß, N. Wyderka, and A. Tavakoli,\n  “Maximally non-projective measurements are not always symmetric informationally complete,” (2025).\n  \\href{https://arxiv.org/abs/2508.03652v2}{arXiv:2508.03652v2}.\n  \\href{https://doi.org/10.1103/slt1-gfv6}{doi:10.1103/slt1-gfv6}."}],"comment":"A positive answer needs a universal comparison with the exact threshold of this\nten-outcome measurement. A certified strict separation by any finite measurement suffices\nto refute it.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The candidate and extremality question appear in [CBK+25](https://doi.org/10.1103/slt1-gfv6), equation (11), the discussion, and the supplement on flagged measurements.

## Progress

The authors of [CBK+25](https://doi.org/10.1103/slt1-gfv6) give a simulation for the flagged measurement and report a threshold of approximately $0.782$.

## Comment

A positive answer needs a universal comparison with the exact threshold of this ten-outcome measurement. A certified strict separation by any finite measurement suffices to refute it.

## References

**CBK+25** G. Cobucci, R. Brinster, S. Khandelwal, H. Kampermann, D. Bruß, N. Wyderka, and A. Tavakoli, “Maximally non-projective measurements are not always symmetric informationally complete,” (2025). [arXiv:2508.03652v2](https://arxiv.org/abs/2508.03652v2). [doi:10.1103/slt1-gfv6](https://doi.org/10.1103/slt1-gfv6).
