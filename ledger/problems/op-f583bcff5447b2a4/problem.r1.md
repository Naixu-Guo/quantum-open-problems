---
id: "01MA4T96BK7HJ7RAHHDQ0KNY9V"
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
areaIds: ["quantum-information-theory"]
topicIds: ["bosonic-channels","matrix-and-entropy-inequalities"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Multiplicativity of Schatten norms for tensor powers of a pure-loss channel"
aliases: ["op-f583bcff5447b2a4","op_f583bcff5447b2a4","01MA4T96BK7HJ7RAHHDQ0KNY9V"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_f583bcff5447b2a4.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_f583bcff5447b2a4","ulid":"01MA4T96BK7HJ7RAHHDQ0KNY9V","aliases":["op_f583bcff5447b2a4","01MA4T96BK7HJ7RAHHDQ0KNY9V","op-f583bcff5447b2a4"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.507Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["bosonic-channels","matrix-and-entropy-inequalities"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Multiplicativity of Schatten norms for tensor powers of a pure-loss channel","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Bosonic channels","Matrix and entropy inequalities"],"statement":"Is $\\lVert\\mathcal{L}_\\eta^{\\otimes n}\\rVert_{p\\to q}=\\lVert\\mathcal{L}_\\eta\\rVert_{p\\to\nq}^n$ for every integer $n\\geq2$, transmissivity $0<\\eta<1$ and $1<p<q<\\infty$? The\nsingle-mode bosonic pure-loss channel $\\mathcal{L}_\\eta$ mixes the input mode with an\nindependent vacuum mode on a beam splitter and traces out the environment. Its retained\nannihilation operator is $\\sqrt\\eta\\,a+\\sqrt{1-\\eta}\\,b$ for input and vacuum annihilation\noperators $a,b$. Use $\\lVert X\\rVert_s:=(\\operatorname{Tr}|X|^s)^{1/s}$ with\n$|X|:=\\sqrt{X^\\dagger X}$ and $\\lVert\\mathcal{F}\\rVert_{p\\to\nq}:=\\sup_{X\\ne0}\\lVert\\mathcal{F}(X)\\rVert_q/\\lVert X\\rVert_p$ over trace-class operators\non the corresponding input space.","source":"This is the vacuum attenuator case of Conjecture V.4 and Remark V.5 in\n\\sourcecite{ref:47b2a4-source1}{DTG+18}.","progress":["The one-mode thermal optimizer in \\sourcecite{ref:47b2a4-source2}{DTG16} gives the product\nlower bound. The equal-exponent results discussed in\n\\sourcecite{ref:47b2a4-source1}{DTG+18} and the two-input beam splitter inequality in\n\\sourcecite{ref:47b2a4-source3}{QX26} address different optimization constraints."],"references":[{"key":"DTG+18","label":"ref:47b2a4-source1","tex":"G. De Palma, D. Trevisan, V. Giovannetti, and L. Ambrosio,\n  “Gaussian optimizers for entropic inequalities in quantum information,” (2018).\n  \\href{https://arxiv.org/abs/1803.02360v2}{arXiv:1803.02360v2}.\n  \\href{https://doi.org/10.1063/1.5038665}{doi:10.1063/1.5038665}."},{"key":"DTG16","label":"ref:47b2a4-source2","tex":"G. De Palma, D. Trevisan, and V. Giovannetti,\n  “The One-Mode Quantum-Limited Gaussian Attenuator and Amplifier Have Gaussian Maximizers,” (2016).\n  \\href{https://arxiv.org/abs/1610.09967v2}{arXiv:1610.09967v2}.\n  \\href{https://doi.org/10.1007/s00023-018-0703-5}{doi:10.1007/s00023-018-0703-5}."},{"key":"QX26","label":"ref:47b2a4-source3","tex":"H. Qiu and X. Xiong,\n  “Quantum sharp Young inequality,” (2026).\n  \\href{https://arxiv.org/abs/2612.16469v1}{arXiv:2612.16469v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.16469}{doi:10.48550/arXiv.2612.16469}."}],"comment":"The remaining upper bound must include correlated inputs across modes while the\nenvironmental inputs stay in the vacuum.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the vacuum attenuator case of Conjecture V.4 and Remark V.5 in [DTG+18](https://doi.org/10.1063/1.5038665).

## Progress

The one-mode thermal optimizer in [DTG16](https://doi.org/10.1007/s00023-018-0703-5) gives the product lower bound. The equal-exponent results discussed in [DTG+18](https://doi.org/10.1063/1.5038665) and the two-input beam splitter inequality in [QX26](https://doi.org/10.48550/arXiv.2612.16469) address different optimization constraints.

## Comment

The remaining upper bound must include correlated inputs across modes while the environmental inputs stay in the vacuum.

## References

**DTG+18** G. De Palma, D. Trevisan, V. Giovannetti, and L. Ambrosio, “Gaussian optimizers for entropic inequalities in quantum information,” (2018). [arXiv:1803.02360v2](https://arxiv.org/abs/1803.02360v2). [doi:10.1063/1.5038665](https://doi.org/10.1063/1.5038665).

**DTG16** G. De Palma, D. Trevisan, and V. Giovannetti, “The One-Mode Quantum-Limited Gaussian Attenuator and Amplifier Have Gaussian Maximizers,” (2016). [arXiv:1610.09967v2](https://arxiv.org/abs/1610.09967v2). [doi:10.1007/s00023-018-0703-5](https://doi.org/10.1007/s00023-018-0703-5).

**QX26** H. Qiu and X. Xiong, “Quantum sharp Young inequality,” (2026). [arXiv:2612.16469v1](https://arxiv.org/abs/2612.16469v1). [doi:10.48550/arXiv.2612.16469](https://doi.org/10.48550/arXiv.2612.16469).
