---
id: "01M91W5DWNDRN2HSPQW5PDERG6"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T22:51:47.576Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-complexity"]
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DVWZCH0J5STNWRWK318","01M91W5DXFF5S517C6TZ7DY2FH","01M208JBB0XT10DQ8KTKMYPTPH"]
title: "QCMA versus QMA"
aliases: ["op-10a73447a1647277","op_10a73447a1647277","01M91W5DWNDRN2HSPQW5PDERG6"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_10a73447a1647277.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_10a73447a1647277","ulid":"01M91W5DWNDRN2HSPQW5PDERG6","aliases":["op_10a73447a1647277","01M91W5DWNDRN2HSPQW5PDERG6","op-10a73447a1647277"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.181Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-complexity"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DVWZCH0J5STNWRWK318","01M91W5DXFF5S517C6TZ7DY2FH","01M208JBB0XT10DQ8KTKMYPTPH"]},"title":"QCMA versus QMA","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Computational complexity and computability"],"statement":"Does $\\mathsf{QCMA}=\\mathsf{QMA}$ hold for promise problems without an oracle?\n\nThe equality asserts that every promise problem verified with a polynomial-size quantum witness also admits verification with a polynomial-size classical witness, using uniform polynomial-time quantum verifiers with completeness at least $2/3$ and soundness at most $1/3$.","source":"Aaronson and Kuperberg explicitly asked whether an efficient quantum verifier can gain power by receiving a quantum witness in place of a classical one \\sourcecite{ref:cc28-ak06}{AK06}.","progress":["Measuring the proposed witness in the computational basis lets a $\\mathsf{QMA}$ verifier run any $\\mathsf{QCMA}$ protocol. Thus $\\mathsf{QCMA}\\subseteq\\mathsf{QMA}$. Aaronson and Kuperberg separated the classes relative to a quantum oracle \\sourcecite{ref:cc28-ak06}{AK06}.","Bostanci, Haferkamp, Nirkhe, and Zhandry separated the classes relative to a classical oracle \\sourcecite{ref:cc28-bhnz25}{BHNZ25}. Bostanci, Huang, and Vaikuntanathan gave another construction \\sourcecite{ref:cc28-bhv26}{BHV26}. Cakan constructed a classical oracle relative to which a problem in $\\mathsf{QMA}$ lies outside the entire $\\mathsf{QCMA}$ hierarchy \\sourcecite{ref:cc28-cak26}{Cak26}."],"references":[{"key":"AK06","label":"ref:cc28-ak06","tex":"S. Aaronson and G. Kuperberg, ``Quantum Versus Classical Proofs and Advice,'' \\emph{Theory of Computing} \\textbf{3}, 129--157 (2007). \\href{https://doi.org/10.4086/toc.2007.v003a007}{doi:10.4086/toc.2007.v003a007}; \\href{https://arxiv.org/abs/quant-ph/0604056}{arXiv:quant-ph/0604056}."},{"key":"BHNZ25","label":"ref:cc28-bhnz25","tex":"John Bostanci, Jonas Haferkamp, Chinmay Nirkhe, and Mark Zhandry, “Separating QMA from QCMA with a classical oracle,” preprint (2025, revised 2026). \\href{https://arxiv.org/abs/2511.09551}{arXiv:2511.09551}."},{"key":"BHV26","label":"ref:cc28-bhv26","tex":"John Bostanci, Andrew Huang, and Vinod Vaikuntanathan, “Separating Quantum and Classical Advice with Good Codes,” preprint (2026). \\href{https://arxiv.org/abs/2602.09385}{arXiv:2602.09385}."},{"key":"Cak26","label":"ref:cc28-cak26","tex":"Alper Cakan, “Classical Oracle Separation of QMA from the QCMA Hierarchy and Quantum Cryptography Even When P = QCMA,” preprint (2026). \\href{https://arxiv.org/abs/2611.26574}{arXiv:2611.26574}."}],"comment":"The open question concerns a single witness and an oracle-free verifier. The witness may depend on the individual instance, and soundness must hold for every witness supplied on a no instance.","contributors":[]}}
---
## Source

Aaronson and Kuperberg explicitly asked whether an efficient quantum verifier can gain power by receiving a quantum witness in place of a classical one [AK06](https://doi.org/10.4086/toc.2007.v003a007).

## Progress

Measuring the proposed witness in the computational basis lets a $\mathsf{QMA}$ verifier run any $\mathsf{QCMA}$ protocol. Thus $\mathsf{QCMA}\subseteq\mathsf{QMA}$. Aaronson and Kuperberg separated the classes relative to a quantum oracle [AK06](https://doi.org/10.4086/toc.2007.v003a007).

Bostanci, Haferkamp, Nirkhe, and Zhandry separated the classes relative to a classical oracle [BHNZ25](https://arxiv.org/abs/2511.09551). Bostanci, Huang, and Vaikuntanathan gave another construction [BHV26](https://arxiv.org/abs/2602.09385). Cakan constructed a classical oracle relative to which a problem in $\mathsf{QMA}$ lies outside the entire $\mathsf{QCMA}$ hierarchy [Cak26](https://arxiv.org/abs/2611.26574).

## Comment

The open question concerns a single witness and an oracle-free verifier. The witness may depend on the individual instance, and soundness must hold for every witness supplied on a no instance.

## References

**AK06** S. Aaronson and G. Kuperberg, “Quantum Versus Classical Proofs and Advice,” *Theory of Computing* **3**, 129–157 (2007). [doi:10.4086/toc.2007.v003a007](https://doi.org/10.4086/toc.2007.v003a007); [arXiv:quant-ph/0604056](https://arxiv.org/abs/quant-ph/0604056).

**BHNZ25** John Bostanci, Jonas Haferkamp, Chinmay Nirkhe, and Mark Zhandry, “Separating QMA from QCMA with a classical oracle,” preprint (2025, revised 2026). [arXiv:2511.09551](https://arxiv.org/abs/2511.09551).

**BHV26** John Bostanci, Andrew Huang, and Vinod Vaikuntanathan, “Separating Quantum and Classical Advice with Good Codes,” preprint (2026). [arXiv:2602.09385](https://arxiv.org/abs/2602.09385).

**Cak26** Alper Cakan, “Classical Oracle Separation of QMA from the QCMA Hierarchy and Quantum Cryptography Even When P = QCMA,” preprint (2026). [arXiv:2611.26574](https://arxiv.org/abs/2611.26574).
