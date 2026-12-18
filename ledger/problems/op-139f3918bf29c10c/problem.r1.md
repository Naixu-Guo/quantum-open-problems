---
id: "01MA4T94HB9K6XW9RW4EZDX79W"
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
areaIds: ["quantum-information-theory"]
topicIds: ["wigner-functions","optical-nonclassicality"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A sharp Husimi integral bound on Wigner negativity"
aliases: ["op-139f3918bf29c10c","op_139f3918bf29c10c","01MA4T94HB9K6XW9RW4EZDX79W"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_139f3918bf29c10c.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_139f3918bf29c10c","ulid":"01MA4T94HB9K6XW9RW4EZDX79W","aliases":["op_139f3918bf29c10c","01MA4T94HB9K6XW9RW4EZDX79W","op-139f3918bf29c10c"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.643Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["wigner-functions","optical-nonclassicality"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A sharp Husimi integral bound on Wigner negativity","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Wigner functions","Optical nonclassicality"],"statement":"Is the sharp inequality\n$\\int_{\\mathbb{R}^2}|W|\\,\\mathrm{d}x\\,\\mathrm{d}p\\leq(\\int_{\\mathbb{R}^2}\\sqrt{Q}\\,\\mathrm{d}x\\,\\mathrm{d}p)^2/(8\\pi)$,\nwith equality precisely for coherent states, valid for every single-mode state $\\rho$ with\nfinite integral of $\\sqrt Q$? Use canonical quadratures satisfying $[\\hat x,\\hat p]=iI$,\nset $\\alpha:=(x+ip)/\\sqrt2$ and $Q(x,p):=\\langle\\alpha|\\rho|\\alpha\\rangle/(2\\pi)$, where\n$\\ket{\\alpha}$ is the normalized coherent state of amplitude $\\alpha$. Use the Wigner\nfunction $W(x,p):=(2\\pi)^{-1}\\int_{\\mathbb{R}}e^{ipy}\\langle\nx-y/2|\\rho|x+y/2\\rangle\\,\\mathrm{d}y$, with position kets in delta normalization. Both\nfunctions integrate to one.","source":"This is Conjecture 1 of \\sourcecite{ref:29c10c-source1}{Gag26}, Section II, equation (7),\nwith phase-space measure fixed explicitly.","progress":["The authors reduce the inequality to a pure-state bound and prove a general estimate with\ndenominator $4\\pi$ in Proposition 2 of \\sourcecite{ref:29c10c-source1}{Gag26}. Coherent\nstates fix the proposed sharp constant."],"references":[{"key":"Gag26","label":"ref:29c10c-source1","tex":"C. N. Gagatsos,\n  “Wigner negativity costs phase-space area: A conjectured refinement of the Lieb–Solovej inequality at Rényi order one half,” (2026).\n  \\href{https://arxiv.org/abs/2611.30969v1}{arXiv:2611.30969v1}.\n  \\href{https://doi.org/10.48550/arXiv.2611.30969}{doi:10.48550/arXiv.2611.30969}."}],"comment":"Either a strict violation or a noncoherent equality case would refute the stated sharp\nbound with its equality characterization.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is Conjecture 1 of [Gag26](https://doi.org/10.48550/arXiv.2611.30969), Section II, equation (7), with phase-space measure fixed explicitly.

## Progress

The authors reduce the inequality to a pure-state bound and prove a general estimate with denominator $4\pi$ in Proposition 2 of [Gag26](https://doi.org/10.48550/arXiv.2611.30969). Coherent states fix the proposed sharp constant.

## Comment

Either a strict violation or a noncoherent equality case would refute the stated sharp bound with its equality characterization.

## References

**Gag26** C. N. Gagatsos, “Wigner negativity costs phase-space area: A conjectured refinement of the Lieb–Solovej inequality at Rényi order one half,” (2026). [arXiv:2611.30969v1](https://arxiv.org/abs/2611.30969v1). [doi:10.48550/arXiv.2611.30969](https://doi.org/10.48550/arXiv.2611.30969).
