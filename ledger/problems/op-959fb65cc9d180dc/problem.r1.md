---
id: "01M91W5E1D6X5EXMAG77QGJT2Z"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-05T03:55:07.355Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory","cryptography"]
topicIds: ["bound-entanglement","secret-key-distillation","entanglement-distillation","local-operations-and-classical-communication"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Distillable key from NPT bound entanglement"
aliases: ["op-959fb65cc9d180dc","op_959fb65cc9d180dc","01M91W5E1D6X5EXMAG77QGJT2Z"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_959fb65cc9d180dc.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_959fb65cc9d180dc","ulid":"01M91W5E1D6X5EXMAG77QGJT2Z","aliases":["op_959fb65cc9d180dc","01M91W5E1D6X5EXMAG77QGJT2Z","op-959fb65cc9d180dc"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.333Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory","cryptography"],"topicIds":["bound-entanglement","secret-key-distillation","entanglement-distillation","local-operations-and-classical-communication"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Distillable key from NPT bound entanglement","status":"Unsolved","fields":["Quantum Information Theory","Cryptography"],"topics":["Bound entanglement","Secret-key distillation","Entanglement distillation","Local operations and classical communication"],"statement":"Does there exist a fixed finite-dimensional bipartite state $\\rho_{AB}$ with negative partial transpose, zero distillable entanglement, and positive distillable secret key?\n\nWriting $\\Gamma_B$ for partial transposition on Bob's system, these three requirements are given in Eq.~\\eqref{eq:p36-state}.\n\\begin{equation}\n\\rho_{AB}^{\\Gamma_B}\\not\\succeq0,\\qquad E_D(\\rho_{AB})=0,\\qquad K_D(\\rho_{AB})>0.\n\\label{eq:p36-state}\n\\end{equation}\nThe rates $E_D$ and $K_D$ allow two-way LOCC on independent copies. The distilled key must be secret from the purifying system and the public transcript.","source":"Das, Bäuml and Horodecki state this question explicitly as Open Problem S2 \\sourcecite{ref:p36-dbh26}{DBH26}.","progress":["Horodecki and coauthors construct PPT bound-entangled states with distillable secret key \\sourcecite{ref:p36-hhho05}{HHHO05}. A preprint by Blakaj and coauthors constructs NPT states with zero distillable secret key \\sourcecite{ref:p36-bhptw26}{BHPTW26}.","Das, Bäuml and Horodecki propose an NPT state with $K_D>1/50$ bits per copy and prove that it is one-copy undistillable \\sourcecite{ref:p36-dbh26}{DBH26}."],"references":[{"key":"DBH26","label":"ref:p36-dbh26","tex":"S. Das, S. Bäuml and K. Horodecki, ``The composition of any two PPT channels is key breaking,'' preprint (2026). \\href{https://arxiv.org/abs/2612.02372}{arXiv:2612.02372}."},{"key":"HHHO05","label":"ref:p36-hhho05","tex":"K. Horodecki, M. Horodecki, P. Horodecki and J. Oppenheim, ``Secure key from bound entanglement,'' \\emph{Physical Review Letters} \\textbf{94}, 160502 (2005). \\href{https://arxiv.org/abs/quant-ph/0309110}{arXiv:quant-ph/0309110}."},{"key":"BHPTW26","label":"ref:p36-bhptw26","tex":"V. Blakaj, K. Horodecki, S. Poszwa, T. Theurer and M. Winczewski, ``NPT states with zero distillable secret key,'' preprint (2026). \\href{https://arxiv.org/abs/2611.37775}{arXiv:2611.37775}."}],"comment":"For the proposed state the remaining question is whether any finite number of copies can yield distillable entanglement. Undistillability of one copy alone does not establish $E_D=0$.","contributors":[]}}
---
## Source

Das, Bäuml and Horodecki state this question explicitly as Open Problem S2 [DBH26](https://arxiv.org/abs/2612.02372).

## Progress

Horodecki and coauthors construct PPT bound-entangled states with distillable secret key [HHHO05](https://doi.org/10.1103/PhysRevLett.94.160502). A preprint by Blakaj and coauthors constructs NPT states with zero distillable secret key [BHPTW26](https://arxiv.org/abs/2611.37775).

Das, Bäuml and Horodecki propose an NPT state with $K_D>1/50$ bits per copy and prove that it is one-copy undistillable [DBH26](https://arxiv.org/abs/2612.02372).

## Comment

For the proposed state the remaining question is whether any finite number of copies can yield distillable entanglement. Undistillability of one copy alone does not establish $E_D=0$.

## References

**DBH26** S. Das, S. Bäuml and K. Horodecki, “The composition of any two PPT channels is key breaking,” preprint (2026). [arXiv:2612.02372](https://arxiv.org/abs/2612.02372).

**HHHO05** K. Horodecki, M. Horodecki, P. Horodecki and J. Oppenheim, “Secure key from bound entanglement,” *Physical Review Letters* **94**, 160502 (2005). [arXiv:quant-ph/0309110](https://arxiv.org/abs/quant-ph/0309110).

**BHPTW26** V. Blakaj, K. Horodecki, S. Poszwa, T. Theurer and M. Winczewski, “NPT states with zero distillable secret key,” preprint (2026). [arXiv:2611.37775](https://arxiv.org/abs/2611.37775).
