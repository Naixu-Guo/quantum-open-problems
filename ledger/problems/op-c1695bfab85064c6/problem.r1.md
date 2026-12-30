---
id: "01MB2EZRMCCG69BDB4CT0955YA"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-30T07:20:42.515Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-error-correction"]
topicIds: ["quantum-coding-theory","clifford-hierarchy","one-shot-and-finite-blocklength-bounds"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M87VW3MGTE6T9DZJAQ0AJCYP"]
title: "Minimum length for exact transversal $T$ in a CSS code of distance at least seven"
aliases: ["op-c1695bfab85064c6","op_c1695bfab85064c6","01MB2EZRMCCG69BDB4CT0955YA"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c1695bfab85064c6.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c1695bfab85064c6","ulid":"01MB2EZRMCCG69BDB4CT0955YA","aliases":["op_c1695bfab85064c6","01MB2EZRMCCG69BDB4CT0955YA","op-c1695bfab85064c6"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:05.164Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory","clifford-hierarchy","one-shot-and-finite-blocklength-bounds"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M87VW3MGTE6T9DZJAQ0AJCYP"]},"title":"Minimum length for exact transversal $T$ in a CSS code of distance at least seven","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory","Clifford hierarchy","One-shot and finite-blocklength bounds"],"statement":"Consider a qubit Calderbank–Shor–Steane (CSS) code that encodes one qubit and has distance at least $7$.\n\nA CSS code is the common $+1$ eigenspace of commuting stabilizer generators that are products of $X$ operators or products of $Z$ operators. The weight of a Pauli counts its nonidentity factors. The $X$ and $Z$ distances are the respective minimum weights of pure $X$ and pure $Z$ Paulis that preserve the code and act as nonscalar operators on it. Both must be at least $7$.\n\nWith $i$ the imaginary unit, set $T:=\\operatorname{diag}(1,e^{i\\pi/4})$. For a code on $n$ physical qubits choose an encoding isometry $V$ in a fixed logical Pauli basis with pure $X$ and pure $Z$ representatives. For some real phase $\\phi$ and exponents $a_j\\in\\{1,3,5,7\\}$, require\n\\begin{equation}\n  \\left(\\bigotimes_{j=1}^n T^{a_j}\\right)V=e^{i\\phi}VT.\n  \\label{eq:c1695bfa-transversal}\n\\end{equation}\nThe tensor product of odd powers of $T$ must implement the logical $T$ gate without any further operations.\n\nWhat is the minimum number $n$ of physical qubits in such a code?","source":"The \\href{https://qarena.ai/b/transt}{QArena benchmark for transversal $T$ at distance seven} poses this minimization with odd powers on every qubit. Its reference construction is Sullivan's doubled Golay code \\sourcecite{ref:c1695bfa-sullivan}{Sul24}. Determining the minimum requires proving optimality as well as exhibiting a code.","progress":["Sullivan constructs a $[[95,1,7]]$ CSS code \\sourcecite{ref:c1695bfa-sullivan}{Sul24}, Section~IV.A, Eq.~(16). The computational basis strings supporting logical zero have weights divisible by $8$. Their bitwise complements support logical one and have weights congruent to $7$ modulo $8$. Applying $T^7$ on every qubit therefore implements logical $T$.","Form a binary matrix from the supports of the $X$ stabilizer generators and one logical $X$ representative. Because every exponent is odd, the phase condition forces triorthogonality. Each pair and each triple of distinct rows overlap on an even number of qubits, and only the logical row has odd weight. Deleting zero columns and pairs of equal columns preserves these properties without decreasing the $Z$ distance. For a single logical row and length at most $54$, the classification of Wills, Jain, and Singh gives a maximum $Z$ distance of $5$ \\sourcecite{ref:c1695bfa-wills}{WJS26}, pp.~2 and~13."],"references":[{"key":"Sul24","label":"ref:c1695bfa-sullivan","tex":"M. Sullivan, ``Code conversion with the quantum Golay code for a universal transversal gate set,'' \\emph{Physical Review A} \\textbf{109}, 042416 (2024). \\href{https://doi.org/10.1103/PhysRevA.109.042416}{doi:10.1103/PhysRevA.109.042416}. \\href{https://arxiv.org/abs/2307.14425v3}{arXiv:2307.14425v3}."},{"key":"WJS26","label":"ref:c1695bfa-wills","tex":"A. Wills, S. P. Jain, and S. Singh, ``Classification of Generalised Triorthogonal Codes through Length 54,'' arXiv preprint (2026). \\href{https://arxiv.org/abs/2609.30860v2}{arXiv:2609.30860v2}."}],"comment":"The \\href{https://qarena.ai/b/transt}{benchmark's lower bound} also excludes length $55$. Shortening such a code at one qubit would give a triorthogonal code of length $54$ with $Z$ distance at least $6$. Together, these public bounds place the minimum between $56$ and $95$ inclusive. The related \\href{https://qiqc-op.com/problem/op_f8345db004d2e958/}{addressable transversal $T$ problem} concerns asymptotically good families with sparse checks and many logical qubits.","contributors":[]}}
---
## Source

The [QArena benchmark for transversal $T$ at distance seven](https://qarena.ai/b/transt) poses this minimization with odd powers on every qubit. Its reference construction is Sullivan’s doubled Golay code [Sul24](https://doi.org/10.1103/PhysRevA.109.042416). Determining the minimum requires proving optimality as well as exhibiting a code.

## Progress

Sullivan constructs a $[[95,1,7]]$ CSS code [Sul24](https://doi.org/10.1103/PhysRevA.109.042416), Section IV.A, Eq. (16). The computational basis strings supporting logical zero have weights divisible by $8$. Their bitwise complements support logical one and have weights congruent to $7$ modulo $8$. Applying $T^7$ on every qubit therefore implements logical $T$.

Form a binary matrix from the supports of the $X$ stabilizer generators and one logical $X$ representative. Because every exponent is odd, the phase condition forces triorthogonality. Each pair and each triple of distinct rows overlap on an even number of qubits, and only the logical row has odd weight. Deleting zero columns and pairs of equal columns preserves these properties without decreasing the $Z$ distance. For a single logical row and length at most $54$, the classification of Wills, Jain, and Singh gives a maximum $Z$ distance of $5$ [WJS26](https://arxiv.org/abs/2609.30860v2), pp. 2 and 13.

## Comment

The [benchmark’s lower bound](https://qarena.ai/b/transt) also excludes length $55$. Shortening such a code at one qubit would give a triorthogonal code of length $54$ with $Z$ distance at least $6$. Together, these public bounds place the minimum between $56$ and $95$ inclusive. The related [addressable transversal $T$ problem](https://qiqc-op.com/problem/op_f8345db004d2e958/) concerns asymptotically good families with sparse checks and many logical qubits.

## References

**Sul24** M. Sullivan, “Code conversion with the quantum Golay code for a universal transversal gate set,” *Physical Review A* **109**, 042416 (2024). [doi:10.1103/PhysRevA.109.042416](https://doi.org/10.1103/PhysRevA.109.042416). [arXiv:2307.14425v3](https://arxiv.org/abs/2307.14425v3).

**WJS26** A. Wills, S. P. Jain, and S. Singh, “Classification of Generalised Triorthogonal Codes through Length 54,” arXiv preprint (2026). [arXiv:2609.30860v2](https://arxiv.org/abs/2609.30860v2).
