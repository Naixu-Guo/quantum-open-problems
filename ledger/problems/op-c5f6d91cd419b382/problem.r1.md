---
id: "01MA4T96PJ8A5Y1QWTFHA3WC08"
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
areaIds: ["cryptography"]
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Leading constant in the round complexity of quantum weak coin flipping"
aliases: ["op-c5f6d91cd419b382","op_c5f6d91cd419b382","01MA4T96PJ8A5Y1QWTFHA3WC08"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c5f6d91cd419b382.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c5f6d91cd419b382","ulid":"01MA4T96PJ8A5Y1QWTFHA3WC08","aliases":["op_c5f6d91cd419b382","01MA4T96PJ8A5Y1QWTFHA3WC08","op-c5f6d91cd419b382"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.858Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["cryptography"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Leading constant in the round complexity of quantum weak coin flipping","status":"Unsolved","fields":["Cryptography"],"topics":["Computational complexity and computability"],"statement":"What is the limit, if it exists, of $\\sqrt{\\varepsilon}\\ln R(\\varepsilon)$ as\n$\\varepsilon\\to0^+$? Here $R(\\varepsilon)$ is the minimum number of one-way messages in a\nfinite-dimensional stand-alone quantum weak coin-flipping protocol of bias at most\n$\\varepsilon$, for $0<\\varepsilon<1/2$. The parties start without shared resources and\nalternate messages on a fixed schedule. Honest players agree on a uniformly random bit.\nAlice prefers zero and Bob prefers one. Against any strategy of either cheating party, the\nprobability that the honest party outputs the cheater's preferred bit must be at most\n$1/2+\\varepsilon$. Private memory and message dimensions have no prescribed upper bound.\nThe logarithm is natural.","source":"The final question in the discussion of \\sourcecite{ref:19b382-source1}{QG26} asks for the\nasymptotic coefficient. Supplementary Section S2.1 gives the protocol model.","progress":["Theorem 1 of \\sourcecite{ref:19b382-source1}{QG26} reports\n$R(\\varepsilon)=\\exp(\\Theta(1/\\sqrt{\\varepsilon}))$."],"references":[{"key":"QG26","label":"ref:19b382-source1","tex":"X. Qiu and J. Gu,\n  “Optimal Round Complexity of Quantum Weak Coin Flipping with Logarithmic Space,” (2026).\n  \\href{https://arxiv.org/abs/2612.13231v1}{arXiv:2612.13231v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.13231}{doi:10.48550/arXiv.2612.13231}."}],"comment":"This bounds the normalized quantity above and away from zero. Matching leading constants\nor a strict separation of its limit inferior and limit superior would settle the limit\nproblem.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The final question in the discussion of [QG26](https://doi.org/10.48550/arXiv.2612.13231) asks for the asymptotic coefficient. Supplementary Section S2.1 gives the protocol model.

## Progress

Theorem 1 of [QG26](https://doi.org/10.48550/arXiv.2612.13231) reports $R(\varepsilon)=\exp(\Theta(1/\sqrt{\varepsilon}))$.

## Comment

This bounds the normalized quantity above and away from zero. Matching leading constants or a strict separation of its limit inferior and limit superior would settle the limit problem.

## References

**QG26** X. Qiu and J. Gu, “Optimal Round Complexity of Quantum Weak Coin Flipping with Logarithmic Space,” (2026). [arXiv:2612.13231v1](https://arxiv.org/abs/2612.13231v1). [doi:10.48550/arXiv.2612.13231](https://doi.org/10.48550/arXiv.2612.13231).
