---
id: "01MA4T96FDZ4Y2HN897AYD488J"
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
topicIds: ["mutually-unbiased-bases","matrix-and-entropy-inequalities"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A seven-bit entropy bound for five mutually unbiased bases in dimension four"
aliases: ["op-9aa35d6b89f4af3b","op_9aa35d6b89f4af3b","01MA4T96FDZ4Y2HN897AYD488J"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_9aa35d6b89f4af3b.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_9aa35d6b89f4af3b","ulid":"01MA4T96FDZ4Y2HN897AYD488J","aliases":["op_9aa35d6b89f4af3b","01MA4T96FDZ4Y2HN897AYD488J","op-9aa35d6b89f4af3b"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.629Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["mutually-unbiased-bases","matrix-and-entropy-inequalities"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A seven-bit entropy bound for five mutually unbiased bases in dimension four","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Mutually unbiased bases","Matrix and entropy inequalities"],"statement":"For any complete set of five mutually unbiased orthonormal bases of $\\mathbb{C}^4$ and\nevery unit vector $\\ket{\\psi}$, is $\\sum_B H_B(\\psi)\\geq7$ bits? For distinct bases $B,B'$\nthe unbiasedness condition is $|\\langle b|b'\\rangle|^2=1/4$ for every pair of their basis\nvectors. Put $p_b:=|\\langle b|\\psi\\rangle|^2$ and $H_B(\\psi):=-\\sum_{b\\in B}p_b\\log_2p_b$,\nwith $0\\log_2 0=0$. The sum is over the five bases.","source":"This selects the complete-basis, dimension-four case of Conjecture 5.3 in\n\\sourcecite{ref:f4af3b-source1}{Sca26}, with Sections 2.1 and 8 identifying the open\nanalytic bound.","progress":["The collision-entropy argument discussed in \\sourcecite{ref:f4af3b-source1}{Sca26} gives\n$5\\log_2(5/2)$ bits. The candidate states reported there attain seven bits."],"references":[{"key":"Sca26","label":"ref:f4af3b-source1","tex":"S. Scacchetti,\n  “Entropic uncertainty for three, four and five bases of the Brierley-Weigert-Bengtsson family in dimension four,” (2026).\n  \\href{https://arxiv.org/abs/2612.00039v1}{arXiv:2612.00039v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.00039}{doi:10.48550/arXiv.2612.00039}."}],"comment":"A universal bound for pure states would extend by concavity to mixed inputs. A certified\nvalue strictly below seven would refute the proposed bound.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This selects the complete-basis, dimension-four case of Conjecture 5.3 in [Sca26](https://doi.org/10.48550/arXiv.2612.00039), with Sections 2.1 and 8 identifying the open analytic bound.

## Progress

The collision-entropy argument discussed in [Sca26](https://doi.org/10.48550/arXiv.2612.00039) gives $5\log_2(5/2)$ bits. The candidate states reported there attain seven bits.

## Comment

A universal bound for pure states would extend by concavity to mixed inputs. A certified value strictly below seven would refute the proposed bound.

## References

**Sca26** S. Scacchetti, “Entropic uncertainty for three, four and five bases of the Brierley-Weigert-Bengtsson family in dimension four,” (2026). [arXiv:2612.00039v1](https://arxiv.org/abs/2612.00039v1). [doi:10.48550/arXiv.2612.00039](https://doi.org/10.48550/arXiv.2612.00039).
