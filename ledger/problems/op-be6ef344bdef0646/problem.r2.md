---
id: "01M91W5DXFF5S517C6TZ7DY2FH"
type: "Problem"
schemaVersion: "1.0"
revision: 2
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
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
relatedProblemIds: ["01M91W5DVWZCH0J5STNWRWK318","01M91W5DWNDRN2HSPQW5PDERG6"]
title: "Classical versus quantum advice for BQP"
aliases: ["op-be6ef344bdef0646","op_be6ef344bdef0646","01M91W5DXFF5S517C6TZ7DY2FH"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_be6ef344bdef0646.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_be6ef344bdef0646","ulid":"01M91W5DXFF5S517C6TZ7DY2FH","aliases":["op_be6ef344bdef0646","01M91W5DXFF5S517C6TZ7DY2FH","op-be6ef344bdef0646"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.207Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-complexity"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DVWZCH0J5STNWRWK318","01M91W5DWNDRN2HSPQW5PDERG6"]},"title":"Classical versus quantum advice for BQP","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Computational complexity and computability"],"statement":"Does $\\mathsf{BQP}/\\mathsf{poly}=\\mathsf{BQP}/\\mathsf{qpoly}$ hold for total decision languages without an oracle? A uniform polynomial-time quantum algorithm receives a trusted polynomial-size advice string or quantum state depending only on the input length $n$. A fresh copy of the same advice must work for every input of length $n$, with error at most $1/3$ on each input.","source":"Aaronson studied quantum advice for bounded-error decision algorithms \\sourcecite{ref:cc29-aar04}{Aar04}. Aaronson, Buhrman, and Kretschmer explicitly asked whether classical advice suffices for the same languages \\sourcecite{ref:cc29-abk23}{ABK23}.","progress":["Classical advice can be encoded in computational basis states, so $\\mathsf{BQP}/\\mathsf{poly}\\subseteq\\mathsf{BQP}/\\mathsf{qpoly}$. Aaronson and Drucker proved $\\mathsf{BQP}/\\mathsf{qpoly}\\subseteq\\mathsf{QMA}/\\mathsf{poly}$, where the simulation can also use an untrusted quantum witness \\sourcecite{ref:cc29-ad10}{AD10}.","Aaronson, Buhrman, and Kretschmer proved an unconditional advantage for quantum advice on relational problems, in which more than one output may be valid \\sourcecite{ref:cc29-abk23}{ABK23}. For decision languages, Bostanci, Huang, and Vaikuntanathan separated the advice classes relative to a classical oracle \\sourcecite{ref:cc29-bhv26}{BHV26}."],"references":[{"key":"Aar04","label":"ref:cc29-aar04","tex":"Scott Aaronson, “Limitations of Quantum Advice and One-Way Communication,” preprint (2004). \\href{https://arxiv.org/abs/quant-ph/0402095}{arXiv:quant-ph/0402095}."},{"key":"AD10","label":"ref:cc29-ad10","tex":"S. Aaronson and A. Drucker, ``A Full Characterization of Quantum Advice,'' \\emph{SIAM Journal on Computing} \\textbf{43}, 1131--1183 (2014). \\href{https://doi.org/10.1137/110856939}{doi:10.1137/110856939}; \\href{https://arxiv.org/abs/1004.0377}{arXiv:1004.0377}."},{"key":"ABK23","label":"ref:cc29-abk23","tex":"Scott Aaronson, Harry Buhrman, and William Kretschmer, “A Qubit, a Coin, and an Advice String Walk Into a Relational Problem,” preprint (2023). \\href{https://arxiv.org/abs/2302.10332}{arXiv:2302.10332}."},{"key":"BHV26","label":"ref:cc29-bhv26","tex":"John Bostanci, Andrew Huang, and Vinod Vaikuntanathan, “Separating Quantum and Classical Advice with Good Codes,” preprint (2026). \\href{https://arxiv.org/abs/2602.09385}{arXiv:2602.09385}."}],"comment":"For a total decision language, the advice for a given length must enable the algorithm to return the prescribed membership bit on every input of that length. The power of classical and quantum advice under this requirement remains open without an oracle.","contributors":[]}}
---
## Source

Aaronson studied quantum advice for bounded-error decision algorithms [Aar04](https://arxiv.org/abs/quant-ph/0402095). Aaronson, Buhrman, and Kretschmer explicitly asked whether classical advice suffices for the same languages [ABK23](https://arxiv.org/abs/2302.10332).

## Progress

Classical advice can be encoded in computational basis states, so $\mathsf{BQP}/\mathsf{poly}\subseteq\mathsf{BQP}/\mathsf{qpoly}$. Aaronson and Drucker proved $\mathsf{BQP}/\mathsf{qpoly}\subseteq\mathsf{QMA}/\mathsf{poly}$, where the simulation can also use an untrusted quantum witness [AD10](https://doi.org/10.1137/110856939).

Aaronson, Buhrman, and Kretschmer proved an unconditional advantage for quantum advice on relational problems, in which more than one output may be valid [ABK23](https://arxiv.org/abs/2302.10332). For decision languages, Bostanci, Huang, and Vaikuntanathan separated the advice classes relative to a classical oracle [BHV26](https://arxiv.org/abs/2602.09385).

## Comment

For a total decision language, the advice for a given length must enable the algorithm to return the prescribed membership bit on every input of that length. The power of classical and quantum advice under this requirement remains open without an oracle.

## References

**Aar04** Scott Aaronson, “Limitations of Quantum Advice and One-Way Communication,” preprint (2004). [arXiv:quant-ph/0402095](https://arxiv.org/abs/quant-ph/0402095).

**AD10** S. Aaronson and A. Drucker, “A Full Characterization of Quantum Advice,” *SIAM Journal on Computing* **43**, 1131–1183 (2014). [doi:10.1137/110856939](https://doi.org/10.1137/110856939); [arXiv:1004.0377](https://arxiv.org/abs/1004.0377).

**ABK23** Scott Aaronson, Harry Buhrman, and William Kretschmer, “A Qubit, a Coin, and an Advice String Walk Into a Relational Problem,” preprint (2023). [arXiv:2302.10332](https://arxiv.org/abs/2302.10332).

**BHV26** John Bostanci, Andrew Huang, and Vinod Vaikuntanathan, “Separating Quantum and Classical Advice with Good Codes,” preprint (2026). [arXiv:2602.09385](https://arxiv.org/abs/2602.09385).
