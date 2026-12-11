---
id: "01M91W5E0MDX9K3MV7M0KDYYYJ"
type: "Problem"
schemaVersion: "1.0"
revision: 2
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-channel-structure","ppt-preserving-operations","quantum-separability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DZW4E0R2W08QDN2B46M","01M91W5E5B5Q9VQ02CT7ZM5ZAC","01M1HME780FM4P69SQZX74G5NE"]
title: "Minimum number of PPT channels in series that guarantees entanglement breaking"
aliases: ["op-c97a5916f13a9b76","op_c97a5916f13a9b76","01M91W5E0MDX9K3MV7M0KDYYYJ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c97a5916f13a9b76.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c97a5916f13a9b76","ulid":"01M91W5E0MDX9K3MV7M0KDYYYJ","aliases":["op_c97a5916f13a9b76","01M91W5E0MDX9K3MV7M0KDYYYJ","op-c97a5916f13a9b76"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.308Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-channel-structure","ppt-preserving-operations","quantum-separability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DZW4E0R2W08QDN2B46M","01M91W5E5B5Q9VQ02CT7ZM5ZAC","01M1HME780FM4P69SQZX74G5NE"]},"title":"Minimum number of PPT channels in series that guarantees entanglement breaking","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum channel structure","PPT-preserving operations","Quantum separability"],"statement":"What is the smallest positive integer $k$ for which every composition of $k$ PPT channels is entanglement breaking, taking the answer to be $+\\infty$ if no such integer exists?\n\nLet $A_0,\\ldots,A_k$ be arbitrary finite-dimensional systems. At stage $i$, a channel $\\Phi_i:A_{i-1}\\to A_i$ satisfies the positive partial transpose (PPT) condition if $T_{A_i}\\circ\\Phi_i$ is completely positive, where $T_{A_i}$ is transposition on the output system $A_i$. Passing the output of each PPT channel to the next gives the channel\n\\begin{equation}\n\\Phi_{k:1}:=\\Phi_k\\circ\\cdots\\circ\\Phi_1 \\colon A_0\\longrightarrow A_k.\n\\label{eq:p34-chain}\n\\end{equation}\nFor the channel in Eq.~\\eqref{eq:p34-chain} to be entanglement breaking, $(\\operatorname{id}_R\\otimes\\Phi_{k:1})(\\rho_{RA_0})$ must be separable across $R:A_k$ for every finite-dimensional reference $R$ and every input state $\\rho_{RA_0}$. The same $k$ must guarantee this for every choice of the systems and PPT channels in the chain.","source":"The question asks for a dimension-independent threshold beyond the failure of the PPT-squared conjecture and the known composition results for restricted classes \\sourcecite{ref:p34-oai26}{OAI26} \\sourcecite{ref:p34-par26}{Par26}.","progress":["OpenAI's preprint reports a trace-preserving PPT channel on $M_{21}(\\mathbb C)$ whose square is not entanglement breaking (Theorem~1.3) \\sourcecite{ref:p34-oai26}{OAI26}. Das, Bäuml and Horodecki revisit this construction in Section~S13.3 \\sourcecite{ref:p34-dbh26}{DBH26}. Thus any finite universal threshold must be at least three.","Park proves that every fixed PPT map has finite entanglement-breaking index (Theorem~1.1). For three PPT maps on $M_d(\\mathbb C)$, Theorem~5.5 also guarantees an entanglement-breaking composition when the middle map belongs to $\\mathcal{DSP}_2$. This means that its Choi operator is the sum of a positive operator of Schmidt number at most two and the partial transpose of another such operator \\sourcecite{ref:p34-par26}{Par26}."],"references":[{"key":"DBH26","label":"ref:p34-dbh26","tex":"S. Das, S. Bäuml and K. Horodecki, ``The composition of any two PPT channels is key breaking,'' preprint (2026). \\href{https://arxiv.org/abs/2612.02372v1}{arXiv:2612.02372v1}."},{"key":"Par26","label":"ref:p34-par26","tex":"S.-J. Park, ``Every PPT channel has finite entanglement breaking index,'' preprint (2026). \\href{https://arxiv.org/abs/2608.13551}{arXiv:2608.13551}."},{"key":"OAI26","label":"ref:p34-oai26","tex":"OpenAI, ``Entanglement with zero distillable secret key in local dimension ten,'' OpenAI Math Release preprint, 27 September 2026.\n\\href{https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Entanglement-with-zero-distillable-secret-key-in-local-dimension-ten-September-27-2026/paper.pdf}{manuscript (release version)}."}],"comment":"The same $k$ must work in every dimension and for channels that may differ at each stage. Eventual entanglement breaking under iteration of one fixed map does not supply such a universal threshold. The question leaves open both a finite threshold of at least three and the absence of any finite threshold.","contributors":[]}}
---
## Source

The question asks for a dimension-independent threshold beyond the failure of the PPT-squared conjecture and the known composition results for restricted classes [OAI26](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Entanglement-with-zero-distillable-secret-key-in-local-dimension-ten-September-27-2026/paper.pdf) [Par26](https://arxiv.org/abs/2608.13551).

## Progress

OpenAI’s preprint reports a trace-preserving PPT channel on $M_{21}(\mathbb C)$ whose square is not entanglement breaking (Theorem 1.3) [OAI26](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Entanglement-with-zero-distillable-secret-key-in-local-dimension-ten-September-27-2026/paper.pdf). Das, Bäuml and Horodecki revisit this construction in Section S13.3 [DBH26](https://arxiv.org/abs/2612.02372v1). Thus any finite universal threshold must be at least three.

Park proves that every fixed PPT map has finite entanglement-breaking index (Theorem 1.1). For three PPT maps on $M_d(\mathbb C)$, Theorem 5.5 also guarantees an entanglement-breaking composition when the middle map belongs to $\mathcal{DSP}_2$. This means that its Choi operator is the sum of a positive operator of Schmidt number at most two and the partial transpose of another such operator [Par26](https://arxiv.org/abs/2608.13551).

## Comment

The same $k$ must work in every dimension and for channels that may differ at each stage. Eventual entanglement breaking under iteration of one fixed map does not supply such a universal threshold. The question leaves open both a finite threshold of at least three and the absence of any finite threshold.

## References

**DBH26** S. Das, S. Bäuml and K. Horodecki, “The composition of any two PPT channels is key breaking,” preprint (2026). [arXiv:2612.02372v1](https://arxiv.org/abs/2612.02372v1).

**Par26** S.-J. Park, “Every PPT channel has finite entanglement breaking index,” preprint (2026). [arXiv:2608.13551](https://arxiv.org/abs/2608.13551).

**OAI26** OpenAI, “Entanglement with zero distillable secret key in local dimension ten,” OpenAI Math Release preprint, 27 September 2026. [manuscript (release version)](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Entanglement-with-zero-distillable-secret-key-in-local-dimension-ten-September-27-2026/paper.pdf).
