---
id: "01M1HME78004TME758T7JBWF1D"
type: "Problem"
schemaVersion: "1.0"
revision: 7
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-07T20:38:17.374Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-resource-theory"]
topicIds: ["entanglement-distillation","ppt-preserving-operations","bell-diagonal-states"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "PPT distillable entanglement of full-rank two-qubit Bell-diagonal states"
aliases: ["op-4cf3e7b8663b1d41","op_4cf3e7b8663b1d41","01M1HME78004TME758T7JBWF1D","v2-achievability-of-the-rains-bound-under-ppt-preserving-channels","open-problem-v2-problem-4"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_4cf3e7b8663b1d41.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_4cf3e7b8663b1d41","ulid":"01M1HME78004TME758T7JBWF1D","aliases":["op_4cf3e7b8663b1d41","01M1HME78004TME758T7JBWF1D","op-4cf3e7b8663b1d41","v2-achievability-of-the-rains-bound-under-ppt-preserving-channels","open-problem-v2-problem-4"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-04T22:04:59Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["entanglement-distillation","ppt-preserving-operations","bell-diagonal-states"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"PPT distillable entanglement of full-rank two-qubit Bell-diagonal states","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Entanglement distillation","PPT-preserving operations","Bell-diagonal states"],"statement":"Let $\\mathbf p=(p_I,p_X,p_Y,p_Z)$ be a probability vector with\n$p_\\sigma>0$ for every $\\sigma$. Consider the two-qubit Bell-diagonal state\n\\begin{equation}\n  \\rho_{\\mathbf p}=\\sum_{\\sigma\\in\\{I,X,Y,Z\\}}p_\\sigma\\Pi_\\sigma,\n  \\qquad \\Pi_\\sigma=(\\sigma\\otimes I)\\Phi_2(\\sigma\\otimes I),\n  \\label{eq:p4-bell-diagonal-state}\n\\end{equation}\nwhere $X,Y,Z$ are the Pauli matrices and\n$\\Phi_2=\\lvert\\Phi^+\\rangle\\langle\\Phi^+\\rvert$ with\n$\\lvert\\Phi^+\\rangle=(\\lvert00\\rangle+\\lvert11\\rangle)/\\sqrt{2}$.\n\nWhat is the PPT distillable entanglement $D_{\\mathrm{PPT}}(\\rho_{\\mathbf p})$\nas a function of $\\mathbf p$?\n\nIn the asymptotic vanishing-error setting, this rate, in ebits per copy, is\n\\begin{equation}\n  D_{\\mathrm{PPT}}(\\rho_{\\mathbf p})=\n  \\sup\\left\\{r\\geq0:\n    \\lim_{n\\to\\infty}\\inf_{\\Lambda_n\\in\\mathrm{PPT}}\n    \\frac12\\bigl\\|\\Lambda_n(\\rho_{\\mathbf p}^{\\otimes n})\n    -\\Phi_2^{\\otimes\\lfloor nr\\rfloor}\\bigr\\|_1=0\n  \\right\\}.\n  \\label{eq:p4-vanishing-error}\n\\end{equation}\nHere $\\mathrm{PPT}$ denotes the completely positive, trace-preserving maps\non the $n$ input copies for which $\\Gamma_{\\rm out}\\circ\\Lambda_n\\circ\\Gamma_{\\rm in}$\nis completely positive. The maps $\\Gamma_{\\rm in}$ and $\\Gamma_{\\rm out}$\nare partial transposes on Bob's input and output systems. No auxiliary\nentanglement is shared.","source":"Rains introduced the PPT distillation bound and gave a semidefinite\nprogram for the optimal fidelity at each fixed block length\n\\sourcecite{ref:p4-rains-1999}{Rai99}, \\sourcecite{ref:p4-rains-2001}{Rai01}.\nThe channel condition follows Definition 6 of Regula, Fang, Wang, and Gu\n\\sourcecite{ref:p4-regula-et-al}{RFWG19}.\nBarber and Pirandola study the asymptotic rate for Bell-diagonal sources\n\\sourcecite{ref:p4-barber-pirandola}{BP26}.","progress":["If an entangled two-qubit Bell-diagonal state has a vanishing Bell\nprobability, completely PPT-preserving channels attain its Rains bound.\nWriting $F=\\max_i p_i$ and $h_2$ for the binary entropy in bits, the exact\ndistillation rate is\n\\begin{equation}\n  D_{\\mathrm{PPT}}(\\rho_{\\mathbf p})=1-h_2(F)\n  \\qquad \\bigl(F>1/2,\\; p_i=0\\ \\text{for some }i\\bigr).\n  \\label{eq:p4-rank-deficient-rate}\n\\end{equation}\nBarber and Pirandola construct protocols achieving every fixed rate below\nthis value with vanishing error (Theorem 1(a) and Appendix C)\n\\sourcecite{ref:p4-barber-pirandola}{BP26}.","For entangled full-rank states ($F>1/2$ and all $p_i>0$), Barber\nand Pirandola prove the strict inequality\n$D_{\\mathrm{PPT}}(\\rho_{\\mathbf p})<1-h_2(F)$ (Theorem 1(b)).\nFor $F\\leq1/2$ the state is separable and its distillation rate is zero\nregardless of rank \\sourcecite{ref:p4-barber-pirandola}{BP26}.","For the full-rank isotropic state with\n$\\mathbf p=(3/4,1/12,1/12,1/12)$, Barber and Pirandola certify\n$0.18355862\\leq D_{\\rm PPT}(\\rho_{\\mathbf p})<0.188642407$\nebits per input pair. A collective PPT protocol gives the lower bound.\nThe Rains bound at the same state is $1-h_2(3/4)=0.1887218755\\ldots$\n(Appendix G, Eq.~(G10)) \\sourcecite{ref:p4-barber-pirandola}{BP26}.","Lami's Theorem 1 expresses vanishing-error PPT distillable\nentanglement as a regularized optimization over tensor powers. Evaluating\nthat expression, or deriving matching achievable and converse rates,\nremains open for general entangled full-rank Bell probabilities\n\\sourcecite{ref:p4-lami-distillation}{Lam26},\n\\sourcecite{ref:p4-barber-pirandola}{BP26}."],"references":[{"key":"Rai99","label":"ref:p4-rains-1999","tex":"E. M. Rains, ``An Improved Bound on Distillable Entanglement,''\n  \\emph{Physical Review A} \\textbf{60}, 179--184 (1999).\n  \\newline\n  \\href{https://doi.org/10.1103/PhysRevA.60.179}{doi:10.1103/PhysRevA.60.179};\n  \\href{https://arxiv.org/abs/quant-ph/9809082}{arXiv:quant-ph/9809082}."},{"key":"Rai01","label":"ref:p4-rains-2001","tex":"E. M. Rains, ``A Semidefinite Program for Distillable Entanglement,''\n  \\emph{IEEE Transactions on Information Theory} \\textbf{47}, 2921--2933\n  (2001). \\href{https://doi.org/10.1109/18.959270}{doi:10.1109/18.959270};\n  \\href{https://arxiv.org/abs/quant-ph/0008047}{arXiv:quant-ph/0008047}."},{"key":"RFWG19","label":"ref:p4-regula-et-al","tex":"B. Regula, K. Fang, X. Wang, and M. Gu, “One-shot entanglement\ndistillation beyond local operations and classical communication,”\n\\emph{New Journal of Physics} \\textbf{21}, 103017 (2019).\n\\href{https://doi.org/10.1088/1367-2630/ab4732}{doi:10.1088/1367-2630/ab4732};\n\\href{https://arxiv.org/abs/1906.01648}{arXiv:1906.01648}."},{"key":"Lam25","label":"ref:p4-lami","tex":"L. Lami, “A solution of the generalised quantum Stein's lemma,”\n\\emph{IEEE Transactions on Information Theory} \\textbf{71},\n4454--4484 (2025).\n\\href{https://doi.org/10.1109/TIT.2025.3543610}{doi:10.1109/TIT.2025.3543610};\n\\href{https://arxiv.org/abs/2408.06410}{arXiv:2408.06410}."},{"key":"BP26","label":"ref:p4-barber-pirandola","tex":"M. Barber and S. Pirandola, “When does a noisy Bell pair attain the Rains bound?”\nPreprint (2026). arXiv:2611.33317.\n\\href{https://arxiv.org/abs/2611.33317v1}{arXiv:2611.33317v1}."},{"key":"Lam26","label":"ref:p4-lami-distillation","tex":"L. Lami, “On PPT entanglement distillation.”\nPreprint (2026). arXiv:2610.12454v2.\n\\href{https://arxiv.org/abs/2610.12454v2}{arXiv:2610.12454v2}."}],"comment":"For channels required to preserve PPT only on the input systems, the\nasymptotic rate is the regularized relative entropy of entanglement with\nrespect to PPT states (Corollary 10 of\n\\sourcecite{ref:p4-regula-et-al}{RFWG19} and the generalized quantum\nStein lemma in \\sourcecite{ref:p4-lami}{Lam25}). The channel condition in\nthis problem also applies in the presence of ancillary systems."}}
---
## Source

Rains introduced the PPT distillation bound and gave a semidefinite program for the optimal fidelity at each fixed block length [Rai99](https://doi.org/10.1103/PhysRevA.60.179), [Rai01](https://doi.org/10.1109/18.959270). The channel condition follows Definition 6 of Regula, Fang, Wang, and Gu [RFWG19](https://doi.org/10.1088/1367-2630/ab4732). Barber and Pirandola study the asymptotic rate for Bell-diagonal sources [BP26](https://arxiv.org/abs/2611.33317v1).

## Progress

If an entangled two-qubit Bell-diagonal state has a vanishing Bell probability, completely PPT-preserving channels attain its Rains bound. Writing $F=\max_i p_i$ and $h_2$ for the binary entropy in bits, the exact distillation rate is

$$
D_{\mathrm{PPT}}(\rho_{\mathbf p})=1-h_2(F)
 \qquad \bigl(F>1/2,\; p_i=0\ \text{for some }i\bigr).
\tag{3}
$$

Barber and Pirandola construct protocols achieving every fixed rate below this value with vanishing error (Theorem 1(a) and Appendix C) [BP26](https://arxiv.org/abs/2611.33317v1).

For entangled full-rank states ($F>1/2$ and all $p_i>0$), Barber and Pirandola prove the strict inequality $D_{\mathrm{PPT}}(\rho_{\mathbf p})<1-h_2(F)$ (Theorem 1(b)). For $F\leq1/2$ the state is separable and its distillation rate is zero regardless of rank [BP26](https://arxiv.org/abs/2611.33317v1).

For the full-rank isotropic state with $\mathbf p=(3/4,1/12,1/12,1/12)$, Barber and Pirandola certify $0.18355862\leq D_{\rm PPT}(\rho_{\mathbf p})<0.188642407$ ebits per input pair. A collective PPT protocol gives the lower bound. The Rains bound at the same state is $1-h_2(3/4)=0.1887218755\ldots$ (Appendix G, Eq. (G10)) [BP26](https://arxiv.org/abs/2611.33317v1).

Lami’s Theorem 1 expresses vanishing-error PPT distillable entanglement as a regularized optimization over tensor powers. Evaluating that expression, or deriving matching achievable and converse rates, remains open for general entangled full-rank Bell probabilities [Lam26](https://arxiv.org/abs/2610.12454v2), [BP26](https://arxiv.org/abs/2611.33317v1).

## Comment

For channels required to preserve PPT only on the input systems, the asymptotic rate is the regularized relative entropy of entanglement with respect to PPT states (Corollary 10 of [RFWG19](https://doi.org/10.1088/1367-2630/ab4732) and the generalized quantum Stein lemma in [Lam25](https://doi.org/10.1109/TIT.2025.3543610)). The channel condition in this problem also applies in the presence of ancillary systems.

## References

**Rai99** E. M. Rains, “An Improved Bound on Distillable Entanglement,” *Physical Review A* **60**, 179–184 (1999).
 [doi:10.1103/PhysRevA.60.179](https://doi.org/10.1103/PhysRevA.60.179); [arXiv:quant-ph/9809082](https://arxiv.org/abs/quant-ph/9809082).

**Rai01** E. M. Rains, “A Semidefinite Program for Distillable Entanglement,” *IEEE Transactions on Information Theory* **47**, 2921–2933 (2001). [doi:10.1109/18.959270](https://doi.org/10.1109/18.959270); [arXiv:quant-ph/0008047](https://arxiv.org/abs/quant-ph/0008047).

**RFWG19** B. Regula, K. Fang, X. Wang, and M. Gu, “One-shot entanglement distillation beyond local operations and classical communication,” *New Journal of Physics* **21**, 103017 (2019). [doi:10.1088/1367-2630/ab4732](https://doi.org/10.1088/1367-2630/ab4732); [arXiv:1906.01648](https://arxiv.org/abs/1906.01648).

**Lam25** L. Lami, “A solution of the generalised quantum Stein’s lemma,” *IEEE Transactions on Information Theory* **71**, 4454–4484 (2025). [doi:10.1109/TIT.2025.3543610](https://doi.org/10.1109/TIT.2025.3543610); [arXiv:2408.06410](https://arxiv.org/abs/2408.06410).

**BP26** M. Barber and S. Pirandola, “When does a noisy Bell pair attain the Rains bound?” Preprint (2026). arXiv:2611.33317. [arXiv:2611.33317v1](https://arxiv.org/abs/2611.33317v1).

**Lam26** L. Lami, “On PPT entanglement distillation.” Preprint (2026). arXiv:2610.12454v2. [arXiv:2610.12454v2](https://arxiv.org/abs/2610.12454v2).
