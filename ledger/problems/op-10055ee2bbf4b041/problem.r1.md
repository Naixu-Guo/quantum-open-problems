---
id: "01M91W5DSF98352BM5R5A3ZZ52"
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
areaIds: ["quantum-information-theory","quantum-resource-theory"]
topicIds: ["entanglement-cost","local-operations-and-classical-communication","quantum-source-coding"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Entanglement cost of exchanging two quantum shares"
aliases: ["op-10055ee2bbf4b041","op_10055ee2bbf4b041","01M91W5DSF98352BM5R5A3ZZ52"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_10055ee2bbf4b041.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_10055ee2bbf4b041","ulid":"01M91W5DSF98352BM5R5A3ZZ52","aliases":["op_10055ee2bbf4b041","01M91W5DSF98352BM5R5A3ZZ52","op-10055ee2bbf4b041"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.079Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory","quantum-resource-theory"],"topicIds":["entanglement-cost","local-operations-and-classical-communication","quantum-source-coding"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Entanglement cost of exchanging two quantum shares","status":"Unsolved","fields":["Quantum Information Theory","Quantum Resource Theory"],"topics":["Entanglement cost","Local operations and classical communication","Quantum source coding"],"statement":"Let $\\psi_{ABR}$ be a known finite-dimensional pure state, with $A$ held by Alice, $B$ held by Bob, and $R$ an inaccessible reference. Alice and Bob want to exchange their shares while preserving the global state. Write $\\psi_{\\mathrm{sw}}$ for the target state with $B$ at Alice and $A$ at Bob, leaving $R$ untouched.\n\nLet $\\Phi_2:=\\ket{\\Phi_2}\\bra{\\Phi_2}$ denote one Bell pair, where $\\ket{\\Phi_2}:=(\\ket{00}+\\ket{11})/\\sqrt2$. For each blocklength $n$, choose nonnegative integers $k_n,\\ell_n$ and a two-way LOCC channel $\\Lambda_n$. The protocol starts with $n$ copies of $\\psi_{ABR}$ and $k_n$ shared Bell pairs. Its target is $n$ copies of $\\psi_{\\mathrm{sw}}$ together with $\\ell_n$ returned Bell pairs, uncorrelated with the exchanged source. The error in Eq.~\\eqref{eq:q19-error} compares the entire joint output, including the untouched reference and the returned pairs, with this target.\n\\begin{equation}\n\\varepsilon_n:=\\frac12\\left\\lVert\n(\\Lambda_n\\otimes\\operatorname{id}_{R^n})\n\\bigl(\\psi_{ABR}^{\\otimes n}\\otimes\\Phi_2^{\\otimes k_n}\\bigr)\n-\\psi_{\\mathrm{sw}}^{\\otimes n}\\otimes\\Phi_2^{\\otimes\\ell_n}\n\\right\\rVert_1.\n\\label{eq:q19-error}\n\\end{equation}\nThe net entanglement consumed in this block is $k_n-\\ell_n$ ebits. The exchange cost in Eq.~\\eqref{eq:q19-cost} takes the infimum over all protocol sequences whose error vanishes and whose net consumption per copy converges to a real rate $r$.\n\\begin{equation}\n\\Upsilon(A;B)_\\psi:=\\inf\\left\\{r\\in\\mathbb R:\n\\begin{gathered}\n\\exists\\,(\\Lambda_n,k_n,\\ell_n)_{n\\geq1}\\ \\text{such that}\\\\\n\n\\Lambda_n\\in\\mathrm{LOCC},\\quad k_n,\\ell_n\\in\\mathbb Z_{\\geq0}\\ \\text{for every }n,\\\\\n\\lim_{n\\to\\infty}\\varepsilon_n=0,\\qquad\n\\lim_{n\\to\\infty}\\frac{k_n-\\ell_n}{n}=r\n\\end{gathered}\n\\right\\}.\n\\label{eq:q19-cost}\n\\end{equation}\nBoth limits in Eq.~\\eqref{eq:q19-cost} must hold for the same chosen sequence of protocols and Bell-pair counts. What is $\\Upsilon(A;B)_\\psi$, in ebits per copy, as a function of $\\psi_{ABR}$?","source":"Oppenheim and Winter introduced quantum state exchange and defined its optimal net cost as quantum uncommon information \\sourcecite{ref:q19-ow05}{OW05}.","progress":["Oppenheim and Winter derived protocols based on two state-merging steps and gave lower bounds for the exchange cost \\sourcecite{ref:q19-ow05}{OW05}.","Lee and coauthors improved the upper bound by exploiting a common subspace of the two shares. They also derived converse bounds and evaluated the cost for special classes of states \\sourcecite{ref:q19-lbyl25}{LBYL25}."],"references":[{"key":"OW05","label":"ref:q19-ow05","tex":"Jonathan Oppenheim and Andreas Winter, \\emph{Uncommon information (the cost of exchanging a quantum state)}. Preprint (2005). \\href{https://arxiv.org/abs/quant-ph/0511082}{arXiv:quant-ph/0511082}."},{"key":"LBYL25","label":"ref:q19-lbyl25","tex":"Yonghae Lee, Joonwoo Bae, Hayata Yamasaki, and Soojoon Lee, \\emph{Improved bounds on quantum uncommon information}. J. Phys. A: Math. Theor. 58 055304 (2025). \\href{https://arxiv.org/abs/2406.14879}{arXiv:2406.14879}."}],"comment":"The optimal protocol must exchange the two shares while preserving their correlations with the inaccessible reference. The known upper and lower bounds can leave a gap for a general source.","contributors":[]}}
---
## Source

Oppenheim and Winter introduced quantum state exchange and defined its optimal net cost as quantum uncommon information [OW05](https://arxiv.org/abs/quant-ph/0511082).

## Progress

Oppenheim and Winter derived protocols based on two state-merging steps and gave lower bounds for the exchange cost [OW05](https://arxiv.org/abs/quant-ph/0511082).

Lee and coauthors improved the upper bound by exploiting a common subspace of the two shares. They also derived converse bounds and evaluated the cost for special classes of states [LBYL25](https://arxiv.org/abs/2406.14879).

## Comment

The optimal protocol must exchange the two shares while preserving their correlations with the inaccessible reference. The known upper and lower bounds can leave a gap for a general source.

## References

**OW05** Jonathan Oppenheim and Andreas Winter, *Uncommon information (the cost of exchanging a quantum state)*. Preprint (2005). [arXiv:quant-ph/0511082](https://arxiv.org/abs/quant-ph/0511082).

**LBYL25** Yonghae Lee, Joonwoo Bae, Hayata Yamasaki, and Soojoon Lee, *Improved bounds on quantum uncommon information*. J. Phys. A: Math. Theor. 58 055304 (2025). [arXiv:2406.14879](https://arxiv.org/abs/2406.14879).
