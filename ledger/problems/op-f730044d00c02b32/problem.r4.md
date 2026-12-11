---
id: "01M91W5DZW4E0R2W08QDN2B46M"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T22:51:47.576Z"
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
relatedProblemIds: ["01M91W5E0MDX9K3MV7M0KDYYYJ","01M91W5E265YZ33WBYYYY3ZRR1","01M91W5E5B5Q9VQ02CT7ZM5ZAC","01M1HME780FM4P69SQZX74G5NE"]
title: "Antidegradability after two PPT channels"
aliases: ["op-f730044d00c02b32","op_f730044d00c02b32","01M91W5DZW4E0R2W08QDN2B46M"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_f730044d00c02b32.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_f730044d00c02b32","ulid":"01M91W5DZW4E0R2W08QDN2B46M","aliases":["op_f730044d00c02b32","01M91W5DZW4E0R2W08QDN2B46M","op-f730044d00c02b32"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.284Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-channel-structure","channel-degradability","ppt-preserving-operations"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E0MDX9K3MV7M0KDYYYJ","01M91W5E265YZ33WBYYYY3ZRR1","01M91W5E5B5Q9VQ02CT7ZM5ZAC","01M1HME780FM4P69SQZX74G5NE"]},"title":"Antidegradability after two PPT channels","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum channel structure","Channel degradability","PPT-preserving operations"],"statement":"Must the composition $\\Psi\\circ\\Phi$ of two finite-dimensional PPT channels $\\Phi:A\\to B$ and $\\Psi:B\\to C$ be antidegradable? Here a channel is PPT if its Choi state has positive partial transpose across input and output, and it is antidegradable if its environment can simulate its output.\n\nTo express antidegradability in terms of states, let $J_{RC}$ denote the normalized Choi state of the composition, with $R\\simeq A$. The composition is antidegradable precisely when there exists a density operator $\\omega_{RC_1C_2}$, with $C_1\\simeq C_2\\simeq C$, whose two receiver marginals satisfy\n\\begin{equation}\n\\omega_{RC_1}=\\omega_{RC_2}=J_{RC}.\n\\label{eq:p33-extension}\n\\end{equation}","source":"The question was posed explicitly on MathOverflow in July 2026 \\sourcecite{ref:p33-mar26}{Mar26}. The equivalent Choi-state formulation uses the characterization of antidegradability by symmetric extendibility \\sourcecite{ref:p33-ml09}{ML09}.","progress":["OpenAI's preprint reports a PPT channel on $M_{21}(\\mathbb C)$ whose square is not entanglement breaking (Theorem~1.3) \\sourcecite{ref:p33-oai26}{OAI26}.","Das, Bäuml and Horodecki prove that two PPT channels in series have zero secret-key capacity even with unlimited two-way public communication (Theorem~1). Section~S13.3 revisits the channel counterexample \\sourcecite{ref:p33-dbh26}{DBH26}."],"references":[{"key":"Mar26","label":"ref:p33-mar26","tex":"Mario, ``Is it known whether the composition of two PPT channels is always antidegradable?,'' MathOverflow (July 5, 2026). \\href{https://mathoverflow.net/questions/512916/is-it-known-whether-the-composition-of-two-ppt-channels-is-always-antidegradable}{Question 512916}."},{"key":"ML09","label":"ref:p33-ml09","tex":"G. O. Myhr and N. Lütkenhaus, ``Spectrum conditions for symmetric extendible states,'' \\emph{Physical Review A} \\textbf{79}, 062307 (2009). \\href{https://arxiv.org/abs/0812.3667}{arXiv:0812.3667}."},{"key":"DBH26","label":"ref:p33-dbh26","tex":"S. Das, S. Bäuml and K. Horodecki, ``The composition of any two PPT channels is key breaking,'' preprint (2026). \\href{https://arxiv.org/abs/2612.02372v1}{arXiv:2612.02372v1}."},{"key":"OAI26","label":"ref:p33-oai26","tex":"OpenAI, ``Entanglement with zero distillable secret key in local dimension ten,'' OpenAI Math Release preprint, 27 September 2026.\n\\href{https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Entanglement-with-zero-distillable-secret-key-in-local-dimension-ten-September-27-2026/paper.pdf}{manuscript (release version)}."}],"comment":"A separable Choi state always has a symmetric extension to two receivers. An entangled Choi state may also admit such an extension. Thus the counterexample to entanglement breaking does not settle the antidegradability question, nor does the vanishing secret-key capacity determine whether the extension exists.","contributors":[]}}
---
## Source

The question was posed explicitly on MathOverflow in July 2026 [Mar26](https://mathoverflow.net/questions/512916/is-it-known-whether-the-composition-of-two-ppt-channels-is-always-antidegradable). The equivalent Choi-state formulation uses the characterization of antidegradability by symmetric extendibility [ML09](https://arxiv.org/abs/0812.3667).

## Progress

OpenAI’s preprint reports a PPT channel on $M_{21}(\mathbb C)$ whose square is not entanglement breaking (Theorem 1.3) [OAI26](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Entanglement-with-zero-distillable-secret-key-in-local-dimension-ten-September-27-2026/paper.pdf).

Das, Bäuml and Horodecki prove that two PPT channels in series have zero secret-key capacity even with unlimited two-way public communication (Theorem 1). Section S13.3 revisits the channel counterexample [DBH26](https://arxiv.org/abs/2612.02372v1).

## Comment

A separable Choi state always has a symmetric extension to two receivers. An entangled Choi state may also admit such an extension. Thus the counterexample to entanglement breaking does not settle the antidegradability question, nor does the vanishing secret-key capacity determine whether the extension exists.

## References

**Mar26** Mario, “Is it known whether the composition of two PPT channels is always antidegradable?,” MathOverflow (July 5, 2026). [Question 512916](https://mathoverflow.net/questions/512916/is-it-known-whether-the-composition-of-two-ppt-channels-is-always-antidegradable).

**ML09** G. O. Myhr and N. Lütkenhaus, “Spectrum conditions for symmetric extendible states,” *Physical Review A* **79**, 062307 (2009). [arXiv:0812.3667](https://arxiv.org/abs/0812.3667).

**DBH26** S. Das, S. Bäuml and K. Horodecki, “The composition of any two PPT channels is key breaking,” preprint (2026). [arXiv:2612.02372v1](https://arxiv.org/abs/2612.02372v1).

**OAI26** OpenAI, “Entanglement with zero distillable secret key in local dimension ten,” OpenAI Math Release preprint, 27 September 2026. [manuscript (release version)](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Entanglement-with-zero-distillable-secret-key-in-local-dimension-ten-September-27-2026/paper.pdf).
