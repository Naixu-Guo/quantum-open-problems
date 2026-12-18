---
id: "01MA4T94SD99G0X42WDWKMQP3G"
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
topicIds: ["decoding-algorithms","quantum-ldpc-codes"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A decoder with two error guarantees for four-dimensional hyperbolic color codes"
aliases: ["op-dae6653e54ed2dea","op_dae6653e54ed2dea","01MA4T94SD99G0X42WDWKMQP3G"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_dae6653e54ed2dea.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_dae6653e54ed2dea","ulid":"01MA4T94SD99G0X42WDWKMQP3G","aliases":["op_dae6653e54ed2dea","01MA4T94SD99G0X42WDWKMQP3G","op-dae6653e54ed2dea"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:13.901Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["decoding-algorithms","quantum-ldpc-codes"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A decoder with two error guarantees for four-dimensional hyperbolic color codes","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Decoding algorithms","Quantum LDPC codes"],"statement":"Does the following family admit a single polynomial-time Pauli decoder with a polynomial\nadversarial radius and stretched-exponential reliability below a positive\nindependent-noise threshold? Use the quadratic form $f(\\mathbf{x})=-\\sqrt2\nx_0^2+\\sum_{j=1}^4 x_j^2$. Let $\\Gamma_N$ consist of determinant-one matrices over\n$\\mathbb{Z}[\\sqrt2]$ preserving $f$ and the hyperbolic sheet, congruent to the identity\nmodulo $N$. Fix any sufficiently deep torsion-free level $N_0$ and a finite triangulation\nof $\\Gamma_{N_0}\\backslash\\mathbb{H}^4$. For multiples $N$ of $N_0$, lift its barycentric\nsubdivision to $\\Gamma_N\\backslash\\mathbb{H}^4$. Place one qubit on each four-simplex and,\nfor each edge, take both an $X$ check and a $Z$ check supported on the incident\nfour-simplices.\n\nGiven the incidence data and exact syndrome, the decoder returns a Pauli correction. It\nsucceeds when the residual Pauli is a product of checks up to phase. For $n$ qubits\nrequire constants $A,\\alpha,\\beta,p_0>0$ such that it corrects every Pauli error of weight\nat most $An^\\alpha$ and, for each fixed $0<p<p_0$, fails with probability at most\n$\\exp(-c(p)n^\\beta)$ for some $c(p)>0$ at all sufficiently large sizes when each site\nindependently suffers $X,Y,Z$ with probability $p/3$ each and otherwise no error.","source":"This specializes the decoding direction in the conclusion of\n\\sourcecite{ref:ed2dea-source1}{HY26} to dimension four and type two, equations (34)–(37).\nThe two simultaneous performance requirements and the noise convention are specified here.","progress":["Theorem 1 of \\sourcecite{ref:ed2dea-source1}{HY26} establishes constant rate and\npolynomial distance for these codes."],"references":[{"key":"HY26","label":"ref:ed2dea-source1","tex":"S. Hasegawa and H. Yamasaki,\n  “Hyperbolic color codes with constant rate and polynomial distance,” (2026).\n  \\href{https://arxiv.org/abs/2609.16125v2}{arXiv:2609.16125v2}.\n  \\href{https://doi.org/10.48550/arXiv.2609.16125}{doi:10.48550/arXiv.2609.16125}."}],"comment":"Minimum-weight decoding supplies an information-theoretic radius. The question demands the\ntwo guarantees from the same efficient algorithm.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This specializes the decoding direction in the conclusion of [HY26](https://doi.org/10.48550/arXiv.2609.16125) to dimension four and type two, equations (34)–(37). The two simultaneous performance requirements and the noise convention are specified here.

## Progress

Theorem 1 of [HY26](https://doi.org/10.48550/arXiv.2609.16125) establishes constant rate and polynomial distance for these codes.

## Comment

Minimum-weight decoding supplies an information-theoretic radius. The question demands the two guarantees from the same efficient algorithm.

## References

**HY26** S. Hasegawa and H. Yamasaki, “Hyperbolic color codes with constant rate and polynomial distance,” (2026). [arXiv:2609.16125v2](https://arxiv.org/abs/2609.16125v2). [doi:10.48550/arXiv.2609.16125](https://doi.org/10.48550/arXiv.2609.16125).
