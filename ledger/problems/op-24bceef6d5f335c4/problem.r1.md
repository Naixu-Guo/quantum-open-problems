---
id: "01MB2EZRSGPTG20HVJSD5Y41WH"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-30T07:20:42.515Z"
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
relatedProblemIds: ["01M220TA5N18AWYMVTHV44QY39"]
title: "Asymptotic distance advantage of general qubit codes over stabilizer codes"
aliases: ["op-24bceef6d5f335c4","op_24bceef6d5f335c4","01MB2EZRSGPTG20HVJSD5Y41WH"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_24bceef6d5f335c4.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_24bceef6d5f335c4","ulid":"01MB2EZRSGPTG20HVJSD5Y41WH","aliases":["op_24bceef6d5f335c4","01MB2EZRSGPTG20HVJSD5Y41WH","op-24bceef6d5f335c4"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.328Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M220TA5N18AWYMVTHV44QY39"]},"title":"Asymptotic distance advantage of general qubit codes over stabilizer codes","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory"],"statement":"At some fixed positive rate, can general qubit codes achieve a strictly larger asymptotic relative distance than stabilizer codes?\n\nA qubit code of length $n$ is a subspace of $(\\mathbb C^2)^{\\otimes n}$ of dimension $K\\ge2$. The dimension need not be a power of two. For its orthogonal projector $P$, define the distance $d$ as the smallest number of nonidentity factors in a Pauli operator $E$ for which $PEP$ is not a scalar multiple of $P$. Let $\\mathcal A$ denote all such codes and let $\\mathcal S$ consist of stabilizer codes, the common $+1$ eigenspaces of commuting Pauli checks. Allow degenerate codes in both classes.\n\nFix a rate threshold $0<R<1$ in logical qubits per physical qubit. For a class $\\mathcal F$ equal to $\\mathcal A$ or $\\mathcal S$, consider sequences of codes in $\\mathcal F$ with lengths $n_j\\to\\infty$, dimensions $K_j$ and distances $d_j$ such that $\\liminf_{j\\to\\infty}(\\log_2 K_j)/n_j\\ge R$. Let $\\delta_{\\mathcal F}(R)$ be the supremum of $\\liminf_{j\\to\\infty}d_j/n_j$ over these sequences.\n\nA strict advantage means $\\delta_{\\mathcal A}(R)>\\delta_{\\mathcal S}(R)$ for at least one $R\\in(0,1)$.","source":"Rains, Hardin, Shor and Sloane construct a five-qubit code of dimension six and distance two in the section entitled ``The new code'' in \\sourcecite{ref:24bceef6-rhss}{RHSS97}. A stabilizer code at that length and distance has dimension at most four. This question asks whether the advantage of general codes can persist as a positive gap in relative distance at a fixed positive rate.","progress":["Yu, Chen and Oh construct two infinite families of distance-three codes whose dimensions are $3/2$ times the largest stabilizer dimension at the same length and distance. The rate advantage is $\\log_2(3/2)/n$, and the relative distance is $3/n$. Both tend to zero (equations (1), (2) and (14) and the theorem on page 3 of the preprint \\sourcecite{ref:24bceef6-yco}{YCO15}).","Zhang and Chen strengthen linear programming upper bounds on the asymptotic rate at fixed relative distance. Their bounds use the projector condition for error detection and apply to both classes, including degenerate codes (Theorem 1 of \\sourcecite{ref:24bceef6-zc}{ZC26})."],"references":[{"key":"RHSS97","label":"ref:24bceef6-rhss","tex":"E. M. Rains, R. H. Hardin, P. W. Shor, and N. J. A. Sloane, ``A Nonadditive Quantum Code,'' \\emph{Physical Review Letters} \\textbf{79}, 953--954 (1997). \\href{https://doi.org/10.1103/PhysRevLett.79.953}{doi:10.1103/PhysRevLett.79.953}. \\href{https://arxiv.org/abs/quant-ph/9703002v2}{arXiv:quant-ph/9703002v2}."},{"key":"YCO15","label":"ref:24bceef6-yco","tex":"S. Yu, Q. Chen, and C. H. Oh, ``Two Infinite Families of Nonadditive Quantum Error-Correcting Codes,'' \\emph{IEEE Transactions on Information Theory} \\textbf{61}(12), 7012--7016 (2015). \\href{https://doi.org/10.1109/TIT.2015.2489645}{doi:10.1109/TIT.2015.2489645}. \\href{https://arxiv.org/abs/0901.1935v1}{arXiv:0901.1935v1}."},{"key":"ZC26","label":"ref:24bceef6-zc","tex":"Y.-X. Zhang and J.-L. Chen, ``The first and second linear programming bounds for quantum codes and their spectral improvement,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2611.35732v2}{arXiv:2611.35732v2}."}],"comment":"A separation requires a family whose relative distance exceeds the optimum over all stabilizer families meeting the same rate threshold. The related \\href{https://qiqc-op.com/problem/op_edcb345719181830/}{qubit distance problem} asks about an upper bound for general codes and allows the rate to vanish.","contributors":[]}}
---
## Source

Rains, Hardin, Shor and Sloane construct a five-qubit code of dimension six and distance two in the section entitled “The new code” in [RHSS97](https://doi.org/10.1103/PhysRevLett.79.953). A stabilizer code at that length and distance has dimension at most four. This question asks whether the advantage of general codes can persist as a positive gap in relative distance at a fixed positive rate.

## Progress

Yu, Chen and Oh construct two infinite families of distance-three codes whose dimensions are $3/2$ times the largest stabilizer dimension at the same length and distance. The rate advantage is $\log_2(3/2)/n$, and the relative distance is $3/n$. Both tend to zero (equations (1), (2) and (14) and the theorem on page 3 of the preprint [YCO15](https://doi.org/10.1109/TIT.2015.2489645)).

Zhang and Chen strengthen linear programming upper bounds on the asymptotic rate at fixed relative distance. Their bounds use the projector condition for error detection and apply to both classes, including degenerate codes (Theorem 1 of [ZC26](https://arxiv.org/abs/2611.35732v2)).

## Comment

A separation requires a family whose relative distance exceeds the optimum over all stabilizer families meeting the same rate threshold. The related [qubit distance problem](https://qiqc-op.com/problem/op_edcb345719181830/) asks about an upper bound for general codes and allows the rate to vanish.

## References

**RHSS97** E. M. Rains, R. H. Hardin, P. W. Shor, and N. J. A. Sloane, “A Nonadditive Quantum Code,” *Physical Review Letters* **79**, 953–954 (1997). [doi:10.1103/PhysRevLett.79.953](https://doi.org/10.1103/PhysRevLett.79.953). [arXiv:quant-ph/9703002v2](https://arxiv.org/abs/quant-ph/9703002v2).

**YCO15** S. Yu, Q. Chen, and C. H. Oh, “Two Infinite Families of Nonadditive Quantum Error-Correcting Codes,” *IEEE Transactions on Information Theory* **61**(12), 7012–7016 (2015). [doi:10.1109/TIT.2015.2489645](https://doi.org/10.1109/TIT.2015.2489645). [arXiv:0901.1935v1](https://arxiv.org/abs/0901.1935v1).

**ZC26** Y.-X. Zhang and J.-L. Chen, “The first and second linear programming bounds for quantum codes and their spectral improvement,” arXiv preprint (2026). [arXiv:2611.35732v2](https://arxiv.org/abs/2611.35732v2).
