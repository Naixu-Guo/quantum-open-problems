---
id: "01M91W5DZW4E0R2W08QDN2B46M"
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
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-channel-structure","channel-degradability","ppt-preserving-operations"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Antidegradability after two PPT channels"
aliases: ["op-f730044d00c02b32","op_f730044d00c02b32","01M91W5DZW4E0R2W08QDN2B46M"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_f730044d00c02b32.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_f730044d00c02b32","ulid":"01M91W5DZW4E0R2W08QDN2B46M","aliases":["op_f730044d00c02b32","01M91W5DZW4E0R2W08QDN2B46M","op-f730044d00c02b32"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.284Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-channel-structure","channel-degradability","ppt-preserving-operations"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Antidegradability after two PPT channels","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum channel structure","Channel degradability","PPT-preserving operations"],"statement":"Must the composition $\\Psi\\circ\\Phi$ of two finite-dimensional PPT channels $\\Phi:A\\to B$ and $\\Psi:B\\to C$ be antidegradable? Here a channel is PPT if its Choi state has positive partial transpose across input and output, and it is antidegradable if its environment can simulate its output.\n\nEquivalently, let $J_{RC}$ denote the normalized Choi state of the composition. Must it have an extension $\\omega_{RC_1C_2}$ whose two receiver marginals obey Eq.~\\eqref{eq:p33-extension} under the identifications $C_1\\simeq C_2\\simeq C$?\n\\begin{equation}\n\\omega_{RC_1}=\\omega_{RC_2}=J_{RC}.\n\\label{eq:p33-extension}\n\\end{equation}","source":"The question was posed explicitly on MathOverflow in July 2026 \\sourcecite{ref:p33-mar26}{Mar26}. The equivalent Choi-state formulation uses the characterization of antidegradability by symmetric extendibility \\sourcecite{ref:p33-ml09}{ML09}.","progress":["Das, Bäuml and Horodecki prove in a preprint that two PPT channels in series have zero secret-key capacity even with unlimited two-way public communication. They also exhibit a composition with an entangled Choi state \\sourcecite{ref:p33-dbh26}{DBH26}."],"references":[{"key":"Mar26","label":"ref:p33-mar26","tex":"Mario, ``Is it known whether the composition of two PPT channels is always antidegradable?,'' MathOverflow (July 5, 2026). \\href{https://mathoverflow.net/questions/512916/is-it-known-whether-the-composition-of-two-ppt-channels-is-always-antidegradable}{Question 512916}."},{"key":"ML09","label":"ref:p33-ml09","tex":"G. O. Myhr and N. Lütkenhaus, ``Spectrum conditions for symmetric extendible states,'' \\emph{Physical Review A} \\textbf{79}, 062307 (2009). \\href{https://arxiv.org/abs/0812.3667}{arXiv:0812.3667}."},{"key":"DBH26","label":"ref:p33-dbh26","tex":"S. Das, S. Bäuml and K. Horodecki, ``The composition of any two PPT channels is key breaking,'' preprint (2026). \\href{https://arxiv.org/abs/2612.02372}{arXiv:2612.02372}."}],"comment":"A separable Choi state always has a symmetric extension to two receivers. For an entangled Choi state the extension in Eq.~\\eqref{eq:p33-extension} is a separate condition.","contributors":[]}}
---
## Source

The question was posed explicitly on MathOverflow in July 2026 [Mar26](https://mathoverflow.net/questions/512916/is-it-known-whether-the-composition-of-two-ppt-channels-is-always-antidegradable). The equivalent Choi-state formulation uses the characterization of antidegradability by symmetric extendibility [ML09](https://arxiv.org/abs/0812.3667).

## Progress

Das, Bäuml and Horodecki prove in a preprint that two PPT channels in series have zero secret-key capacity even with unlimited two-way public communication. They also exhibit a composition with an entangled Choi state [DBH26](https://arxiv.org/abs/2612.02372).

## Comment

A separable Choi state always has a symmetric extension to two receivers. For an entangled Choi state the extension in Eq. (1) is a separate condition.

## References

**Mar26** Mario, “Is it known whether the composition of two PPT channels is always antidegradable?,” MathOverflow (July 5, 2026). [Question 512916](https://mathoverflow.net/questions/512916/is-it-known-whether-the-composition-of-two-ppt-channels-is-always-antidegradable).

**ML09** G. O. Myhr and N. Lütkenhaus, “Spectrum conditions for symmetric extendible states,” *Physical Review A* **79**, 062307 (2009). [arXiv:0812.3667](https://arxiv.org/abs/0812.3667).

**DBH26** S. Das, S. Bäuml and K. Horodecki, “The composition of any two PPT channels is key breaking,” preprint (2026). [arXiv:2612.02372](https://arxiv.org/abs/2612.02372).
