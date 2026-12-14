---
id: "01M91W5DZ2TVM96KYC11ZTQVG5"
type: "Problem"
schemaVersion: "1.0"
revision: 5
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-14T05:36:41.531Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory","quantum-resource-theory"]
topicIds: ["entanglement-distillation","bell-diagonal-states","ppt-preserving-operations"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DY898HTEY21HKK7EYHJ","01M1HME78004TME758T7JBWF1D","01M1HME780NTMHKFB95TSXKKFW","01M1Q787QRPDH1Y9ADAGSB1AGN"]
title: "PPT distillable entanglement of two-qubit Bell-diagonal states"
aliases: ["op-71b04d9dbaac8552","op_71b04d9dbaac8552","01M91W5DZ2TVM96KYC11ZTQVG5"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_71b04d9dbaac8552.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_71b04d9dbaac8552","ulid":"01M91W5DZ2TVM96KYC11ZTQVG5","aliases":["op_71b04d9dbaac8552","01M91W5DZ2TVM96KYC11ZTQVG5","op-71b04d9dbaac8552"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.258Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory","quantum-resource-theory"],"topicIds":["entanglement-distillation","bell-diagonal-states","ppt-preserving-operations"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DY898HTEY21HKK7EYHJ","01M1HME78004TME758T7JBWF1D","01M1HME780NTMHKFB95TSXKKFW","01M1Q787QRPDH1Y9ADAGSB1AGN"]},"title":"PPT distillable entanglement of two-qubit Bell-diagonal states","status":"Unsolved","fields":["Quantum Information Theory","Quantum Resource Theory"],"topics":["Entanglement distillation","Bell-diagonal states","PPT-preserving operations"],"statement":"What is the distillable entanglement $D_{\\mathrm{PPT}}(\\rho_{\\mathbf p})$, in ebits per copy, of a two-qubit Bell-diagonal state under completely PPT-preserving channels?\n\nLet $\\mathbf p:=(p_I,p_X,p_Y,p_Z)$ be a probability vector indexed by the identity and the three Pauli matrices, with $p_\\sigma\\geq0$ and $\\sum_\\sigma p_\\sigma=1$. Write $\\ket{\\Phi_2}:=(\\ket{00}+\\ket{11})/\\sqrt{2}$ and $\\Phi_2:=\\ket{\\Phi_2}\\bra{\\Phi_2}$. The state with Bell probabilities $\\mathbf p$ is\n\\begin{equation}\n\\rho_{\\mathbf p}:=\\sum_{\\sigma\\in\\{I,X,Y,Z\\}}p_\\sigma(I\\otimes\\sigma)\\Phi_2(I\\otimes\\sigma)^\\dagger.\n\\label{eq:p32-state}\n\\end{equation}\nFrom $n$ independent copies of the state in Eq.~\\eqref{eq:p32-state}, Alice and Bob aim to distill $\\lfloor nr\\rfloor$ perfect Bell pairs. The supremum of yields $r$ for which the optimal trace-norm error of the entire output vanishes gives\n\\begin{equation}\n\\begin{aligned}\nD_{\\mathrm{PPT}}(\\rho_{\\mathbf p})\n&:=\\sup\\Bigl\\{r\\geq0:\\\\\n&\\quad\\lim_{n\\to\\infty}\\inf_{\\Lambda_n\\in\\mathrm{PPT}}\n\\bigl\\lVert\\Lambda_n(\\rho_{\\mathbf p}^{\\otimes n})-\n\\Phi_2^{\\otimes\\lfloor nr\\rfloor}\\bigr\\rVert_1=0\\Bigr\\}.\n\\end{aligned}\n\\label{eq:p32-distill}\n\\end{equation}\nHere $\\mathrm{PPT}$ denotes the completely PPT-preserving quantum channels from $n$ input qubits per party to $\\lfloor nr\\rfloor$ output qubits per party. For each channel $\\Lambda_n$, the map $\\Gamma_{\\mathrm{out}}\\circ\\Lambda_n\\circ\\Gamma_{\\mathrm{in}}$ must also be completely positive, where $\\Gamma_{\\mathrm{in}}$ and $\\Gamma_{\\mathrm{out}}$ denote partial transposition on Bob's input and output registers, respectively.","source":"Barber and Pirandola classify the Bell-diagonal states that attain the Rains bound in Theorem~1 of \\sourcecite{ref:p32-bp26}{BP26}.\nThe rate question asks for the value of Eq.~\\eqref{eq:p32-distill} even when their converse is strict.","progress":["If an entangled two-qubit Bell-diagonal state has a vanishing Bell\nprobability, completely PPT-preserving channels attain its Rains bound.\nWriting $F=\\max_\\sigma p_\\sigma$ and $h_2$ for the binary entropy in bits, the optimal vanishing-error\ndistillation rate is\n\\begin{equation}\n  D_{\\mathrm{PPT}}(\\rho_{\\mathbf p})=1-h_2(F)\n  \\qquad \\bigl(F>1/2,\\; p_\\sigma=0\\ \\text{for some }\\sigma\\bigr).\n  \\label{eq:p32-boundary-rate}\n\\end{equation}\nBarber and Pirandola construct protocols achieving every fixed rate below\nthis value with vanishing error (Theorem 1(a) and Appendix C)\n\\sourcecite{ref:p32-bp26}{BP26}.","For entangled full-rank states ($F>1/2$ and all $p_\\sigma>0$), Barber\nand Pirandola prove the strict inequality\n$D_{\\mathrm{PPT}}(\\rho_{\\mathbf p})<1-h_2(F)$ (Theorem 1(b)).\nFor $F\\leq1/2$ the state is separable and its distillation rate is zero\nregardless of rank \\sourcecite{ref:p32-bp26}{BP26}.","For the full-rank isotropic state with\n$\\mathbf p=(3/4,1/12,1/12,1/12)$, Barber and Pirandola certify\n$0.18355862\\leq D_{\\rm PPT}(\\rho_{\\mathbf p})<0.188642407$\nebits per input pair. A collective PPT protocol gives the lower bound.\nThe Rains bound at the same state is $1-h_2(3/4)=0.1887218755\\ldots$\n(Appendix G, Eq.~(G10)) \\sourcecite{ref:p32-bp26}{BP26}.","Lami's Theorem 1 expresses vanishing-error PPT distillable\nentanglement as a regularized optimization over tensor powers. Evaluating\nthat expression, or deriving matching achievable and converse rates,\nremains open for general entangled full-rank Bell probabilities\n\\sourcecite{ref:p32-lam26}{Lam26},\n\\sourcecite{ref:p32-bp26}{BP26}."],"references":[{"key":"BP26","label":"ref:p32-bp26","tex":"M. Barber and S. Pirandola, “When does a noisy Bell pair attain the Rains bound?”\nPreprint (2026). arXiv:2611.33317.\n\\href{https://arxiv.org/abs/2611.33317v1}{arXiv:2611.33317v1}."},{"key":"Lam26","label":"ref:p32-lam26","tex":"L. Lami, “On PPT entanglement distillation.”\nPreprint (2026). arXiv:2610.12454v2.\n\\href{https://arxiv.org/abs/2610.12454v2}{arXiv:2610.12454v2}."},{"key":"WD16","label":"ref:p32-wd16","tex":"X. Wang and R. Duan, ``Improved semidefinite programming upper bound on distillable entanglement,'' \\emph{Physical Review A} \\textbf{94}, 050301 (2016). \\href{https://arxiv.org/abs/1601.07940}{arXiv:1601.07940}."}],"comment":"The \\href{https://qiqc-op.com/problem/op_4cf3e7b8663b1d41/}{Rains bound question} asks whether the converse is tight.\nFor an entangled state of full rank, the strict gap leaves the value of the rate undetermined.\nEquation~\\eqref{eq:p32-boundary-rate} gives the rate on the entangled part of the boundary.\n\nThe zero-error PPT rate is one ebit per copy for a Bell state and zero for every mixed Bell-diagonal state. In the mixed case, the uniform mixture over its occupied Bell labels is separable and has the same support. A channel producing a pure Bell pair exactly on finitely many copies would also produce it on copies of that separable mixture. The one-shot exact PPT program of Wang and Duan makes this support dependence explicit \\sourcecite{ref:p32-wd16}{WD16}.\n\nFor example, at $\\mathbf p=(3/4,1/4,0,0)$ the vanishing-error rate in Eq.~\\eqref{eq:p32-distill} is $1-h_2(3/4)\\simeq0.1887$ ebits per copy, even though the zero-error rate is zero \\sourcecite{ref:p32-bp26}{BP26}. The companion problem on the \\href{https://qiqc-op.com/problem/op_c1fa4d3631c33896/}{PPT entanglement cost of two-qubit Bell-diagonal states} asks for the rate of the reverse conversion.","contributors":[]}}
---
## Source

Barber and Pirandola classify the Bell-diagonal states that attain the Rains bound in Theorem 1 of [BP26](https://arxiv.org/abs/2611.33317v1). The rate question asks for the value of Eq. (2) even when their converse is strict.

## Progress

If an entangled two-qubit Bell-diagonal state has a vanishing Bell probability, completely PPT-preserving channels attain its Rains bound. Writing $F=\max_\sigma p_\sigma$ and $h_2$ for the binary entropy in bits, the optimal vanishing-error distillation rate is

$$
D_{\mathrm{PPT}}(\rho_{\mathbf p})=1-h_2(F)
 \qquad \bigl(F>1/2,\; p_\sigma=0\ \text{for some }\sigma\bigr).
\tag{3}
$$

Barber and Pirandola construct protocols achieving every fixed rate below this value with vanishing error (Theorem 1(a) and Appendix C) [BP26](https://arxiv.org/abs/2611.33317v1).

For entangled full-rank states ($F>1/2$ and all $p_\sigma>0$), Barber and Pirandola prove the strict inequality $D_{\mathrm{PPT}}(\rho_{\mathbf p})<1-h_2(F)$ (Theorem 1(b)). For $F\leq1/2$ the state is separable and its distillation rate is zero regardless of rank [BP26](https://arxiv.org/abs/2611.33317v1).

For the full-rank isotropic state with $\mathbf p=(3/4,1/12,1/12,1/12)$, Barber and Pirandola certify $0.18355862\leq D_{\rm PPT}(\rho_{\mathbf p})<0.188642407$ ebits per input pair. A collective PPT protocol gives the lower bound. The Rains bound at the same state is $1-h_2(3/4)=0.1887218755\ldots$ (Appendix G, Eq. (G10)) [BP26](https://arxiv.org/abs/2611.33317v1).

Lami’s Theorem 1 expresses vanishing-error PPT distillable entanglement as a regularized optimization over tensor powers. Evaluating that expression, or deriving matching achievable and converse rates, remains open for general entangled full-rank Bell probabilities [Lam26](https://arxiv.org/abs/2610.12454v2), [BP26](https://arxiv.org/abs/2611.33317v1).

## Comment

The [Rains bound question](https://qiqc-op.com/problem/op_4cf3e7b8663b1d41/) asks whether the converse is tight. For an entangled state of full rank, the strict gap leaves the value of the rate undetermined. Equation (3) gives the rate on the entangled part of the boundary.

The zero-error PPT rate is one ebit per copy for a Bell state and zero for every mixed Bell-diagonal state. In the mixed case, the uniform mixture over its occupied Bell labels is separable and has the same support. A channel producing a pure Bell pair exactly on finitely many copies would also produce it on copies of that separable mixture. The one-shot exact PPT program of Wang and Duan makes this support dependence explicit [WD16](https://doi.org/10.1103/PhysRevA.94.050301).

For example, at $\mathbf p=(3/4,1/4,0,0)$ the vanishing-error rate in Eq. (2) is $1-h_2(3/4)\simeq0.1887$ ebits per copy, even though the zero-error rate is zero [BP26](https://arxiv.org/abs/2611.33317v1). The companion problem on the [PPT entanglement cost of two-qubit Bell-diagonal states](https://qiqc-op.com/problem/op_c1fa4d3631c33896/) asks for the rate of the reverse conversion.

## References

**BP26** M. Barber and S. Pirandola, “When does a noisy Bell pair attain the Rains bound?” Preprint (2026). arXiv:2611.33317. [arXiv:2611.33317v1](https://arxiv.org/abs/2611.33317v1).

**Lam26** L. Lami, “On PPT entanglement distillation.” Preprint (2026). arXiv:2610.12454v2. [arXiv:2610.12454v2](https://arxiv.org/abs/2610.12454v2).

**WD16** X. Wang and R. Duan, “Improved semidefinite programming upper bound on distillable entanglement,” *Physical Review A* **94**, 050301 (2016). [arXiv:1601.07940](https://arxiv.org/abs/1601.07940).
