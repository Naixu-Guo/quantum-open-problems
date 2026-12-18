---
id: "01MA4T946XMZQXG27AYAZBH5C7"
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
topicIds: ["quantum-tomography","quantum-estimation"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Ancillary memory at optimal query complexity for unitary tomography"
aliases: ["op-24bff0dee0e242e8","op_24bff0dee0e242e8","01MA4T946XMZQXG27AYAZBH5C7"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_24bff0dee0e242e8.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_24bff0dee0e242e8","ulid":"01MA4T946XMZQXG27AYAZBH5C7","aliases":["op_24bff0dee0e242e8","01MA4T946XMZQXG27AYAZBH5C7","op-24bff0dee0e242e8"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.309Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-learning-and-tomography"],"topicIds":["quantum-tomography","quantum-estimation"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Ancillary memory at optimal query complexity for unitary tomography","status":"Unsolved","fields":["Quantum Learning and Tomography"],"topics":["Quantum tomography","Quantum estimation"],"statement":"What is the asymptotically least number of ancillary qubits needed for nonadaptive unitary\ntomography using $O(d^2/\\varepsilon)$ forward queries at large dimension $d$ and small\nerror $\\varepsilon>0$? For every unknown $d$-dimensional unitary $U$, the classical output\nmust describe a unitary $V$ such that the channels $\\rho\\mapsto U\\rho U^\\dagger$ and\n$\\rho\\mapsto V\\rho V^\\dagger$ differ in diamond norm by at most $\\varepsilon$ with\nprobability at least $2/3$. The norm is the supremum of the output trace norm difference\nwith a reference of dimension $d$. Experiments are fixed in advance. Each starts afresh\nand may interleave queries with arbitrary known channels on the query register and a\nmemory of dimension $k$. Any information retained between queries in an experiment counts\ntoward $k$. Only the final classical outcomes of experiments may be combined. The memory\ncost is $\\lceil\\log_2 k\\rceil$, excluding the query register.","source":"The memory question is stated around equation (13) in\n\\sourcecite{ref:e242e8-source1}{ZWY+26}. Appendix B specifies the experiment model.","progress":["Corollary 19 and the compression construction in \\sourcecite{ref:e242e8-source1}{ZWY+26}\ngive respective lower and upper bounds of $\\Omega(d)$ and $O(d^2\\log(2+1/\\varepsilon))$\nancillary qubits in the indicated regime."],"references":[{"key":"ZWY+26","label":"ref:e242e8-source1","tex":"C. Zheng, K. Wang, X. Yu, and Z. Zhang,\n  “Quantum Memory Advantage for Nonadaptive Unitary Tomography,” (2026).\n  \\href{https://arxiv.org/abs/2612.11096v1}{arXiv:2612.11096v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.11096}{doi:10.48550/arXiv.2612.11096}."}],"comment":"Matching bounds should determine how the logarithm of the memory dimension scales in both\nparameters.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The memory question is stated around equation (13) in [ZWY+26](https://doi.org/10.48550/arXiv.2612.11096). Appendix B specifies the experiment model.

## Progress

Corollary 19 and the compression construction in [ZWY+26](https://doi.org/10.48550/arXiv.2612.11096) give respective lower and upper bounds of $\Omega(d)$ and $O(d^2\log(2+1/\varepsilon))$ ancillary qubits in the indicated regime.

## Comment

Matching bounds should determine how the logarithm of the memory dimension scales in both parameters.

## References

**ZWY+26** C. Zheng, K. Wang, X. Yu, and Z. Zhang, “Quantum Memory Advantage for Nonadaptive Unitary Tomography,” (2026). [arXiv:2612.11096v1](https://arxiv.org/abs/2612.11096v1). [doi:10.48550/arXiv.2612.11096](https://doi.org/10.48550/arXiv.2612.11096).
