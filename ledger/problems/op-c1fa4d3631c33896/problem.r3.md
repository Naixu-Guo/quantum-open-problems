---
id: "01M91W5DY898HTEY21HKK7EYHJ"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory","quantum-resource-theory"]
topicIds: ["entanglement-cost","bell-diagonal-states","ppt-preserving-operations"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DZ2TVM96KYC11ZTQVG5","01M1HME780JH0D9Y0RQ750ZZPY","01M1Q787QRPDH1Y9ADAGSB1AGN","01M1HME78004TME758T7JBWF1D","01M22MTNSG0TQ51EAG3EFY48JP"]
title: "PPT entanglement cost of two-qubit Bell-diagonal states"
aliases: ["op-c1fa4d3631c33896","op_c1fa4d3631c33896","01M91W5DY898HTEY21HKK7EYHJ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_c1fa4d3631c33896.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_c1fa4d3631c33896","ulid":"01M91W5DY898HTEY21HKK7EYHJ","aliases":["op_c1fa4d3631c33896","01M91W5DY898HTEY21HKK7EYHJ","op-c1fa4d3631c33896"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.232Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory","quantum-resource-theory"],"topicIds":["entanglement-cost","bell-diagonal-states","ppt-preserving-operations"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DZ2TVM96KYC11ZTQVG5","01M1HME780JH0D9Y0RQ750ZZPY","01M1Q787QRPDH1Y9ADAGSB1AGN","01M1HME78004TME758T7JBWF1D","01M22MTNSG0TQ51EAG3EFY48JP"]},"title":"PPT entanglement cost of two-qubit Bell-diagonal states","status":"Unsolved","fields":["Quantum Information Theory","Quantum Resource Theory"],"topics":["Entanglement cost","Bell-diagonal states","PPT-preserving operations"],"statement":"What is the entanglement cost $E_{C,\\mathrm{PPT}}(\\rho_{\\mathbf p})$, in ebits per copy, of a two-qubit Bell-diagonal state under completely PPT-preserving channels?\n\nLet $\\mathbf p:=(p_I,p_X,p_Y,p_Z)$ be a probability vector indexed by the identity and the three Pauli matrices, with $p_\\sigma\\geq0$ and $\\sum_\\sigma p_\\sigma=1$. Write $\\ket{\\Phi_2}:=(\\ket{00}+\\ket{11})/\\sqrt{2}$ and $\\Phi_2:=\\ket{\\Phi_2}\\bra{\\Phi_2}$. The state with Bell probabilities $\\mathbf p$ is\n\\begin{equation}\n\\rho_{\\mathbf p}:=\\sum_{\\sigma\\in\\{I,X,Y,Z\\}}p_\\sigma(I\\otimes\\sigma)\\Phi_2(I\\otimes\\sigma)^\\dagger.\n\\label{eq:p31-state}\n\\end{equation}\nThe cost is the infimum of the rates $r\\geq0$ for which a sequence of completely PPT-preserving channels $\\Lambda_n$ satisfies\n\\begin{equation}\n\\lim_{n\\to\\infty}\\left\\lVert\\Lambda_n\\bigl(\\Phi_2^{\\otimes\\lceil rn\\rceil}\\bigr)-\\rho_{\\mathbf p}^{\\otimes n}\\right\\rVert_1=0.\n\\label{eq:p31-cost}\n\\end{equation}\nHere $\\Gamma_{\\mathrm{out}}\\circ\\Lambda_n\\circ\\Gamma_{\\mathrm{in}}$ must also be a quantum channel, where $\\Gamma$ denotes partial transposition on Bob's registers.","source":"Fang determines the vanishing-error LOCC cost of Bell-diagonal states \\sourcecite{ref:p31-fan26}{Fan26}. Mele, Sen and Lami give the exact PPT cost \\sourcecite{ref:p31-msl26}{MSL26}. The question concerns PPT preparation with asymptotically vanishing error.","progress":["Write $F:=\\max_\\sigma p_\\sigma$ and let $h_2$ be the binary entropy in bits. The cost is zero for $F\\leq1/2$ and one ebit for $F=1$. For $1/2<F<1$, regularized relative entropy with respect to PPT states gives a lower bound \\sourcecite{ref:p31-wd17}{WD17} \\sourcecite{ref:p31-bp26}{BP26}. Fang's LOCC preparation rate gives an upper bound \\sourcecite{ref:p31-fan26}{Fan26}. Together they give\n\\begin{equation}\n1-h_2(F)\\leq E_{C,\\mathrm{PPT}}(\\rho_{\\mathbf p})\\leq h_2\\!\\left(\\frac{1+\\sqrt{1-(2F-1)^2}}{2}\\right).\n\\label{eq:p31-bounds}\n\\end{equation}"],"references":[{"key":"Fan26","label":"ref:p31-fan26","tex":"K. Fang, ``Entanglement cost of quantum depolarization,'' preprint (2026). \\href{https://arxiv.org/abs/2610.00187}{arXiv:2610.00187}."},{"key":"MSL26","label":"ref:p31-msl26","tex":"F. A. Mele, S. Sen and L. Lami, ``Cost of entanglement simplified: a single-letter formula (after all),'' preprint (2026). \\href{https://arxiv.org/abs/2611.41528}{arXiv:2611.41528}."},{"key":"WD17","label":"ref:p31-wd17","tex":"X. Wang and R. Duan, ``Irreversibility of asymptotic entanglement manipulation under quantum operations completely preserving positivity of partial transpose,'' \\emph{Physical Review Letters} \\textbf{119}, 180506 (2017). \\href{https://arxiv.org/abs/1606.09421}{arXiv:1606.09421}."},{"key":"BP26","label":"ref:p31-bp26","tex":"M. Barber and S. Pirandola, ``When does a noisy Bell pair attain the Rains bound?,'' preprint (2026). \\href{https://arxiv.org/abs/2611.33317}{arXiv:2611.33317}."}],"comment":"Equation~\\eqref{eq:p31-cost} allows the trace-norm error of the full output to vanish with blocklength. Exact PPT formation requires the output to equal $\\rho_{\\mathbf p}^{\\otimes n}$ for every sufficiently large $n$. Theorem~1 of Mele, Sen and Lami computes that exact cost for any finite-dimensional bipartite state by a single-letter semidefinite program. For two qubits it equals the logarithmic negativity, which is $\\log_2\\max\\{1,2F\\}$ for this family \\sourcecite{ref:p31-msl26}{MSL26}.\n\nFor vanishing-error LOCC formation, Fang's Theorem~7 gives the right-hand side of Eq.~\\eqref{eq:p31-bounds} as the cost for every entangled two-qubit Bell-diagonal state \\sourcecite{ref:p31-fan26}{Fan26}. For example, at $F=3/4$ LOCC achieves a rate of approximately $0.355$ ebits per copy, while exact PPT formation costs $\\log_2(3/2)\\simeq0.585$ ebits per copy.","contributors":[]}}
---
## Source

Fang determines the vanishing-error LOCC cost of Bell-diagonal states [Fan26](https://arxiv.org/abs/2610.00187). Mele, Sen and Lami give the exact PPT cost [MSL26](https://arxiv.org/abs/2611.41528). The question concerns PPT preparation with asymptotically vanishing error.

## Progress

Write $F:=\max_\sigma p_\sigma$ and let $h_2$ be the binary entropy in bits. The cost is zero for $F\leq1/2$ and one ebit for $F=1$. For $1/2<F<1$, regularized relative entropy with respect to PPT states gives a lower bound [WD17](https://arxiv.org/abs/1606.09421) [BP26](https://arxiv.org/abs/2611.33317). Fang’s LOCC preparation rate gives an upper bound [Fan26](https://arxiv.org/abs/2610.00187). Together they give

$$
1-h_2(F)\leq E_{C,\mathrm{PPT}}(\rho_{\mathbf p})\leq h_2\!\left(\frac{1+\sqrt{1-(2F-1)^2}}{2}\right).
\tag{3}
$$

## Comment

Equation (2) allows the trace-norm error of the full output to vanish with blocklength. Exact PPT formation requires the output to equal $\rho_{\mathbf p}^{\otimes n}$ for every sufficiently large $n$. Theorem 1 of Mele, Sen and Lami computes that exact cost for any finite-dimensional bipartite state by a single-letter semidefinite program. For two qubits it equals the logarithmic negativity, which is $\log_2\max\{1,2F\}$ for this family [MSL26](https://arxiv.org/abs/2611.41528).

For vanishing-error LOCC formation, Fang’s Theorem 7 gives the right-hand side of Eq. (3) as the cost for every entangled two-qubit Bell-diagonal state [Fan26](https://arxiv.org/abs/2610.00187). For example, at $F=3/4$ LOCC achieves a rate of approximately $0.355$ ebits per copy, while exact PPT formation costs $\log_2(3/2)\simeq0.585$ ebits per copy.

## References

**Fan26** K. Fang, “Entanglement cost of quantum depolarization,” preprint (2026). [arXiv:2610.00187](https://arxiv.org/abs/2610.00187).

**MSL26** F. A. Mele, S. Sen and L. Lami, “Cost of entanglement simplified: a single-letter formula (after all),” preprint (2026). [arXiv:2611.41528](https://arxiv.org/abs/2611.41528).

**WD17** X. Wang and R. Duan, “Irreversibility of asymptotic entanglement manipulation under quantum operations completely preserving positivity of partial transpose,” *Physical Review Letters* **119**, 180506 (2017). [arXiv:1606.09421](https://arxiv.org/abs/1606.09421).

**BP26** M. Barber and S. Pirandola, “When does a noisy Bell pair attain the Rains bound?,” preprint (2026). [arXiv:2611.33317](https://arxiv.org/abs/2611.33317).
