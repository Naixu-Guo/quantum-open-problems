---
id: "01M91W5E4J6YR3SA5JYQC092ZD"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-channel-structure","matrix-and-entropy-inequalities","bound-entanglement"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5E5B5Q9VQ02CT7ZM5ZAC","01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780V1V27MDXXVA3SCW5"]
title: "Nontrivial tensor-stable positive maps"
aliases: ["op-c3da436266e42711","op_c3da436266e42711","01M91W5E4J6YR3SA5JYQC092ZD"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c3da436266e42711.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c3da436266e42711","ulid":"01M91W5E4J6YR3SA5JYQC092ZD","aliases":["op_c3da436266e42711","01M91W5E4J6YR3SA5JYQC092ZD","op-c3da436266e42711"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.434Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-channel-structure","matrix-and-entropy-inequalities","bound-entanglement"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E5B5Q9VQ02CT7ZM5ZAC","01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780V1V27MDXXVA3SCW5"]},"title":"Nontrivial tensor-stable positive maps","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum channel structure","Matrix and entropy inequalities","Bound entanglement"],"statement":"Does there exist a complex-linear map $L:M_{d_A}(\\mathbb C)\\to M_{d_B}(\\mathbb C)$ in fixed finite dimensions $d_A,d_B\\geq2$ that is positive under every tensor power and is neither completely positive nor completely copositive?\n\nPositivity under every tensor power means that\n\\begin{equation}\nL^{\\otimes n}(X)\\succeq0\\qquad\\text{for every integer }n\\geq1\\text{ and every }X\\succeq0\\text{ in }M_{d_A^n}(\\mathbb C).\n\\label{eq:p40-powers}\n\\end{equation}\nComplete copositivity means that $T\\circ L$ is completely positive, where $T$ denotes transposition on the output.","source":"Müller-Hermes, Reeb and Wolf formulate the all-powers question \\sourcecite{ref:p40-mrw16}{MRW16}. It also appears as Open Problem S8 of Das, Bäuml and Horodecki \\sourcecite{ref:p40-dbh26}{DBH26}.","progress":["For each prescribed finite $n$, Müller-Hermes, Reeb and Wolf construct a map that is neither completely positive nor completely copositive and whose $n$th tensor power is positive. They also rule out a map satisfying Eq.~\\eqref{eq:p40-powers} when either the input or the output is two dimensional \\sourcecite{ref:p40-mrw16}{MRW16}."],"references":[{"key":"MRW16","label":"ref:p40-mrw16","tex":"A. Müller-Hermes, D. Reeb and M. M. Wolf, ``Positivity of linear maps under tensor powers,'' \\emph{Journal of Mathematical Physics} \\textbf{57}, 015202 (2016). \\href{https://arxiv.org/abs/1502.05630}{arXiv:1502.05630}."},{"key":"DBH26","label":"ref:p40-dbh26","tex":"S. Das, S. Bäuml and K. Horodecki, ``The composition of any two PPT channels is key breaking,'' preprint (2026). \\href{https://arxiv.org/abs/2612.02372v1}{arXiv:2612.02372v1}."}],"comment":"The quantifier over $n$ applies to a single fixed map. The remaining dimensions therefore satisfy $d_A,d_B\\geq3$. Müller-Hermes, Reeb and Wolf show that an affirmative answer would imply NPT bound entanglement \\sourcecite{ref:p40-mrw16}{MRW16}. The converse remains open. In particular, taking the partial transpose of a state as a Choi operator yields a completely copositive map \\sourcecite{ref:p40-dbh26}{DBH26}.","contributors":[]}}
---
## Source

Müller-Hermes, Reeb and Wolf formulate the all-powers question [MRW16](https://arxiv.org/abs/1502.05630). It also appears as Open Problem S8 of Das, Bäuml and Horodecki [DBH26](https://arxiv.org/abs/2612.02372v1).

## Progress

For each prescribed finite $n$, Müller-Hermes, Reeb and Wolf construct a map that is neither completely positive nor completely copositive and whose $n$th tensor power is positive. They also rule out a map satisfying Eq. (1) when either the input or the output is two dimensional [MRW16](https://arxiv.org/abs/1502.05630).

## Comment

The quantifier over $n$ applies to a single fixed map. The remaining dimensions therefore satisfy $d_A,d_B\geq3$. Müller-Hermes, Reeb and Wolf show that an affirmative answer would imply NPT bound entanglement [MRW16](https://arxiv.org/abs/1502.05630). The converse remains open. In particular, taking the partial transpose of a state as a Choi operator yields a completely copositive map [DBH26](https://arxiv.org/abs/2612.02372v1).

## References

**MRW16** A. Müller-Hermes, D. Reeb and M. M. Wolf, “Positivity of linear maps under tensor powers,” *Journal of Mathematical Physics* **57**, 015202 (2016). [arXiv:1502.05630](https://arxiv.org/abs/1502.05630).

**DBH26** S. Das, S. Bäuml and K. Horodecki, “The composition of any two PPT channels is key breaking,” preprint (2026). [arXiv:2612.02372v1](https://arxiv.org/abs/2612.02372v1).
