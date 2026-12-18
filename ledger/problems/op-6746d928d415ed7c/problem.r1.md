---
id: "01MA4T970YK6X9SB5Q8DFQ93WK"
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
areaIds: ["quantum-algorithms"]
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A local step lower bound for spatial search with uniformly scattered marked sites"
aliases: ["op-6746d928d415ed7c","op_6746d928d415ed7c","01MA4T970YK6X9SB5Q8DFQ93WK"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_6746d928d415ed7c.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_6746d928d415ed7c","ulid":"01MA4T970YK6X9SB5Q8DFQ93WK","aliases":["op_6746d928d415ed7c","01MA4T970YK6X9SB5Q8DFQ93WK","op-6746d928d415ed7c"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:16.190Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A local step lower bound for spatial search with uniformly scattered marked sites","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Computational complexity and computability"],"statement":"Must every one-walker quantum search algorithm with constant average success use\n$\\Omega(\\sqrt{L\\ln L})$ local steps on an $L$ by $L$ square torus with $L$ uniformly\nsampled distinct marked vertices as $L$ tends to infinity through perfect squares? The\ntorus has nearest-neighbor edges and $N=L^2$ vertices. Each vertex has an internal space\nof arbitrary finite dimension. The walker starts in a state independent of the marked set\non the direct sum of these spaces. A counted step is a marked-set-independent unitary with\nzero blocks between distinct nonadjacent vertices. Free queries may apply prescribed local\nunitaries at marked vertices and act identically at unmarked ones, without moving the\nwalker. Operations may vary with time and position. A final arbitrary measurement outputs\none vertex. For each fixed $s>0$ the bound should hold for algorithms hitting the marked\nset with probability at least $s$, averaged over the set and measurement randomness. The\nlogarithm is natural.","source":"This specifies the random-set regime in the discussion of several marks in\n\\sourcecite{ref:15ed7c-source1}{Li26}, using its model, equation (9) and Supplementary\nProposition S6.6.","progress":["The window construction in Proposition S6.6 of \\sourcecite{ref:15ed7c-source1}{Li26} gives\norder $\\sqrt{L\\ln L}$ steps for constant average success under the stated divisibility\ncondition. The matching periodic-grid obstruction concerns structured marks."],"references":[{"key":"Li26","label":"ref:15ed7c-source1","tex":"W. Li,\n  “Electrostatic Limits on Quantum Spatial Search,” (2026).\n  \\href{https://arxiv.org/abs/2610.23560v1}{arXiv:2610.23560v1}.\n  \\href{https://doi.org/10.48550/arXiv.2610.23560}{doi:10.48550/arXiv.2610.23560}."}],"comment":"The input distribution is part of the claim. A clustered worst-case set or a single\nperiodic configuration does not give the distributional lower bound.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This specifies the random-set regime in the discussion of several marks in [Li26](https://doi.org/10.48550/arXiv.2610.23560), using its model, equation (9) and Supplementary Proposition S6.6.

## Progress

The window construction in Proposition S6.6 of [Li26](https://doi.org/10.48550/arXiv.2610.23560) gives order $\sqrt{L\ln L}$ steps for constant average success under the stated divisibility condition. The matching periodic-grid obstruction concerns structured marks.

## Comment

The input distribution is part of the claim. A clustered worst-case set or a single periodic configuration does not give the distributional lower bound.

## References

**Li26** W. Li, “Electrostatic Limits on Quantum Spatial Search,” (2026). [arXiv:2610.23560v1](https://arxiv.org/abs/2610.23560v1). [doi:10.48550/arXiv.2610.23560](https://doi.org/10.48550/arXiv.2610.23560).
