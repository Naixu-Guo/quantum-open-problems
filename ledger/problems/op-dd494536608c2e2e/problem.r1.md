---
id: "01MA4T93DNKAV5TJKKEW0WQ119"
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
title: "Perfect nonlocal games with vanishing maximally entangled value"
aliases: ["op-dd494536608c2e2e","op_dd494536608c2e2e","01MA4T93DNKAV5TJKKEW0WQ119"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_dd494536608c2e2e.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_dd494536608c2e2e","ulid":"01MA4T93DNKAV5TJKKEW0WQ119","aliases":["op_dd494536608c2e2e","01MA4T93DNKAV5TJKKEW0WQ119","op-dd494536608c2e2e"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.501Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-foundations"],"topicIds":["bell-nonlocality"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Perfect nonlocal games with vanishing maximally entangled value","status":"Unsolved","fields":["Quantum Foundations"],"topics":["Bell nonlocality"],"statement":"Is there a sequence of finite two-player nonlocal games $G_j$ with perfect\nfinite-dimensional quantum strategies for which $\\omega_{\\mathrm{ME}}(G_j)\\to0$? In a game\na referee samples a pair of questions from a fixed distribution, sends each player one\nquestion, and applies a binary predicate to the questions and answers. All alphabets are\nfinite. Players share a state and, without communicating, perform local positive\noperator-valued measurements indexed by their questions. A perfect strategy wins with\nprobability one. Define $\\omega_{\\mathrm{ME}}(G)$ as the supremal winning probability when\nthe shared state must be $d^{-1/2}\\sum_{i=1}^d\\ket{i}\\otimes\\ket{i}$ for some finite\npositive integer $d$. Both $d$ and the measurements may depend on the game.","source":"This is Open question 1 of Section 1.2 in Mančinska\n\\sourcecite{ref:8c2e2e-source1}{Man26}.","progress":["The flagged game in \\sourcecite{ref:8c2e2e-source1}{Man26} admits perfect play and has\nmaximally entangled value strictly below one. The discussion of parallel repetition in\nSection 1.2 gives an inverse-polynomial lower bound for repetitions of a fixed game with a\nfixed finite-rank perfect strategy."],"references":[{"key":"Man26","label":"ref:8c2e2e-source1","tex":"L. Mančinska,\n  “The right entanglement for perfect nonlocality and zero-error communication,” (2026).\n  \\href{https://arxiv.org/abs/2610.06512v1}{arXiv:2610.06512v1}.\n  \\href{https://doi.org/10.48550/arXiv.2610.06512}{doi:10.48550/arXiv.2610.06512}."}],"comment":"The target is a bound tending to zero uniformly in the competing dimension. A universal\npositive lower bound for all perfectly winnable games would rule this out. The rank-three\nquestion in the same paper concerns a single strict gap.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is Open question 1 of Section 1.2 in Mančinska [Man26](https://doi.org/10.48550/arXiv.2610.06512).

## Progress

The flagged game in [Man26](https://doi.org/10.48550/arXiv.2610.06512) admits perfect play and has maximally entangled value strictly below one. The discussion of parallel repetition in Section 1.2 gives an inverse-polynomial lower bound for repetitions of a fixed game with a fixed finite-rank perfect strategy.

## Comment

The target is a bound tending to zero uniformly in the competing dimension. A universal positive lower bound for all perfectly winnable games would rule this out. The rank-three question in the same paper concerns a single strict gap.

## References

**Man26** L. Mančinska, “The right entanglement for perfect nonlocality and zero-error communication,” (2026). [arXiv:2610.06512v1](https://arxiv.org/abs/2610.06512v1). [doi:10.48550/arXiv.2610.06512](https://doi.org/10.48550/arXiv.2610.06512).
