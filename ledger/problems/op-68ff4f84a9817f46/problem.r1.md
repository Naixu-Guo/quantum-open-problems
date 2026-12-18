---
id: "01MA4T95Z8XQV4PQBW1ESX52DF"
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
topicIds: ["quantum-tomography"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Minimum number of position measurements for stable pure-state reconstruction"
aliases: ["op-68ff4f84a9817f46","op_68ff4f84a9817f46","01MA4T95Z8XQV4PQBW1ESX52DF"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_68ff4f84a9817f46.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_68ff4f84a9817f46","ulid":"01MA4T95Z8XQV4PQBW1ESX52DF","aliases":["op_68ff4f84a9817f46","01MA4T95Z8XQV4PQBW1ESX52DF","op-68ff4f84a9817f46"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.112Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-learning-and-tomography"],"topicIds":["quantum-tomography"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Minimum number of position measurements for stable pure-state reconstruction","status":"Unsolved","fields":["Quantum Learning and Tomography"],"topics":["Quantum tomography"],"statement":"What is the least positive integer $m$ for which fixed unitaries $U_1=I,U_2,\\ldots,U_m$ on\n$L^2(\\mathbb{R})$ and a finite constant $C>0$ satisfy\n$\\min_{|z|=1}\\lVert\\psi-z\\phi\\rVert_2\\leq C\\max_{1\\leq j\\leq m}\\lVert\n|U_j\\psi|-|U_j\\phi|\\rVert_2$ for all $\\psi,\\phi\\in L^2(\\mathbb{R})$? The norm is the\nLebesgue square-integral norm, $z$ is a complex phase, and the absolute values inside the\nnorm are pointwise. On a normalized vector the data are the square roots of the position\nprobability densities after applying the chosen unitaries.","source":"See Definition 2, equation (1) and the question following Theorem 2 in\n\\sourcecite{ref:817f46-source1}{LOP+26}.","progress":["Theorem 1 of \\sourcecite{ref:817f46-source1}{LOP+26} gives uniqueness with two\nmeasurements, while Proposition 6 excludes uniform stability for two. Theorem 2 achieves\nstability with five."],"references":[{"key":"LOP+26","label":"ref:817f46-source1","tex":"L. Liehr, D. Omer, B. Pineau, and M. A. Taylor,\n  “Informational completeness for pure quantum states: minimality and stability,” (2026).\n  \\href{https://arxiv.org/abs/2612.01251v1}{arXiv:2612.01251v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.01251}{doi:10.48550/arXiv.2612.01251}."}],"comment":"The minimum is therefore among three, four and five. The same constant must work on the\nfull infinite-dimensional space.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

See Definition 2, equation (1) and the question following Theorem 2 in [LOP+26](https://doi.org/10.48550/arXiv.2612.01251).

## Progress

Theorem 1 of [LOP+26](https://doi.org/10.48550/arXiv.2612.01251) gives uniqueness with two measurements, while Proposition 6 excludes uniform stability for two. Theorem 2 achieves stability with five.

## Comment

The minimum is therefore among three, four and five. The same constant must work on the full infinite-dimensional space.

## References

**LOP+26** L. Liehr, D. Omer, B. Pineau, and M. A. Taylor, “Informational completeness for pure quantum states: minimality and stability,” (2026). [arXiv:2612.01251v1](https://arxiv.org/abs/2612.01251v1). [doi:10.48550/arXiv.2612.01251](https://doi.org/10.48550/arXiv.2612.01251).
