---
id: "01M1Q787QRPDH1Y9ADAGSB1AGN"
type: "Problem"
schemaVersion: "1.0"
revision: 5
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-06T07:22:17.215Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-resource-theory"]
topicIds: ["entanglement-distillation","ppt-preserving-operations","additivity-and-regularization","one-shot-and-finite-blocklength-bounds"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Regularized zero-error PPT distillable entanglement"
aliases: ["op-75b91a20dd384110","op_75b91a20dd384110","01M1Q787QRPDH1Y9ADAGSB1AGN"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_75b91a20dd384110.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_75b91a20dd384110","ulid":"01M1Q787QRPDH1Y9ADAGSB1AGN","aliases":["op_75b91a20dd384110","01M1Q787QRPDH1Y9ADAGSB1AGN","op-75b91a20dd384110"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-04T22:04:59Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["entanglement-distillation","ppt-preserving-operations","additivity-and-regularization","one-shot-and-finite-blocklength-bounds"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Regularized zero-error PPT distillable entanglement","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Entanglement distillation","PPT-preserving operations","Additivity and regularization","One-shot and finite-blocklength bounds"],"statement":"What efficiently computable expression, if any, equals the regularized\nzero-error PPT distillable entanglement of a bipartite state?  Let\n$\\rho_{AB}$ be a state on $\\mathbb C^{d_A}\\otimes\\mathbb C^{d_B}$ with\nsupport projector $P:=\\Pi_{\\operatorname{supp}(\\rho)}$, and let $\\Gamma$\ndenote partial transposition on $B$.  Exact (zero-error) distillation under\ncompletely PPT-preserving operations converts $\\rho^{\\otimes n}$ into a\nmaximally entangled state of Schmidt rank $M_n$ with unit fidelity.  The\nlargest one-shot rate is governed by the semidefinite program\n\\begin{equation}\n  W_0(P):=\\min\\bigl\\{\\lVert E^{\\Gamma}\\rVert_\\infty:\\ P\\preceq E\\preceq\\mathbb 1\\bigr\\},\n  \\qquad\n  E^{(1)}_{0,\\mathrm{PPT}}(\\rho):=\\log_2\\left\\lfloor W_0(P)^{-1}\\right\\rfloor,\n  \\label{eq:75b9-one-shot}\n\\end{equation}\nwhich depends on $\\rho$ only through its support.  The floor enforces an\ninteger output Schmidt rank.  The relaxed value $-\\log_2W_0(P)$ is at least\nthe operational one-shot rate and exceeds it by less than one bit, so both\ngive the same regularized zero-error PPT distillable entanglement:\n\\begin{equation}\n  E^{\\infty}_{0,\\mathrm{PPT}}(\\rho)\n  :=\\lim_{n\\to\\infty}\\frac1n E^{(1)}_{0,\\mathrm{PPT}}(\\rho^{\\otimes n})\n  =\\lim_{n\\to\\infty}-\\frac1n\\log_2W_0(P^{\\otimes n}).\n  \\label{eq:75b9-regularized}\n\\end{equation}\nFind an exact, efficiently computable characterization of\nEq.~\\eqref{eq:75b9-regularized} for every bipartite state, or prove that no\nsuch characterization exists.  A single-letter formula or a semidefinite\nprogram in $P$ alone is an acceptable positive answer, provided its value\nequals $E^{\\infty}_{0,\\mathrm{PPT}}(\\rho)$ for every bipartite state and,\nfor every complex rational projector $P$ given by an explicit binary matrix\nencoding of total bit-length $L$ and every positive integer $k$, it can be\nevaluated to additive error at most $2^{-k}$ in time polynomial in\n$d_A d_B$, $L$, and $k$.","source":"Zhu and Wang disprove the previously conjectured formula and leave\nthe determination of the exact PPT distillable entanglement open\n\\sourcecite{ref:75b9-zhu-wang}{ZW26}.","progress":["Wang and Duan characterize one-copy deterministic PPT distillation\n  by a semidefinite program: a maximally entangled state of integer\n  Schmidt rank $M$ can be distilled exactly from $\\rho$ if and only if\n  $M\\leq W_0(P)^{-1}$, which gives the one-shot rate in\n  Eq.~\\eqref{eq:75b9-one-shot} \\sourcecite{ref:75b9-wang-duan-sdp}{WD16}.\n  The integer-output convention and support-projector characterization\n  are stated explicitly in Lemma~21, Eq.~(96), of\n  \\sourcecite{ref:75b9-regula-et-al}{RFWG19}.","Dropping the constraint $E\\preceq\\mathbb 1$ in\n  Eq.~\\eqref{eq:75b9-one-shot} yields the min-Rains relative entropy\n  \\begin{equation}\n    R_{\\min}(\\rho):=-\\log_2M(P),\n    \\qquad\n    M(P):=\\min\\bigl\\{\\lVert R^{\\Gamma}\\rVert_\\infty:\\ R\\succeq P\\bigr\\},\n    \\label{eq:75b9-min-rains}\n  \\end{equation}\n  where $M(P)$ is multiplicative, $M(P\\otimes Q)=M(P)M(Q)$, so $R_{\\min}$ is\n  an additive single-letter upper bound\n  $E^{\\infty}_{0,\\mathrm{PPT}}(\\rho)\\leq R_{\\min}(\\rho)$.  It is attained\n  for all pure states and for some classes of mixed states, which made\n  Eq.~\\eqref{eq:75b9-min-rains} the candidate closed form\n  \\sourcecite{ref:75b9-wang-duan-nonadditivity}{WD17}.","Every feasible effect in Eq.~\\eqref{eq:75b9-one-shot} must act as\n  the identity on the support of $\\rho$, a constraint absent from\n  Eq.~\\eqref{eq:75b9-min-rains}.  Exploiting it, Zhu and Wang construct a\n  rank-three qutrit--qutrit support $P$ for which every state with support\n  projector $P$ satisfies\n  \\begin{equation}\n    E^{\\infty}_{0,\\mathrm{PPT}}(\\rho)\n    <\\log_2\\frac{391}{250}\n    <-\\log_2\\frac{6393}{10000}\n    \\leq R_{\\min}(\\rho),\n    \\label{eq:75b9-separation}\n  \\end{equation}\n  so the min-Rains relative entropy is not the exact rate.  The improved\n  bound in Eq.~\\eqref{eq:75b9-separation} comes from a non-Hermitian,\n  range-supported witness\n  \\sourcecite{ref:75b9-zhu-wang}{ZW26}."],"references":[{"key":"WD16","label":"ref:75b9-wang-duan-sdp","tex":"X. Wang and R. Duan, ``Improved Semidefinite Programming Upper Bound on\n  Distillable Entanglement,'' \\emph{Physical Review A} \\textbf{94}, 050301\n  (2016).\n  \\href{https://doi.org/10.1103/PhysRevA.94.050301}{doi:10.1103/PhysRevA.94.050301};\n  \\href{https://arxiv.org/abs/1601.07940}{arXiv:1601.07940}."},{"key":"WD17","label":"ref:75b9-wang-duan-nonadditivity","tex":"X. Wang and R. Duan, ``Nonadditivity of Rains' Bound for Distillable\n  Entanglement,'' \\emph{Physical Review A} \\textbf{95}, 062322 (2017).\n  \\href{https://doi.org/10.1103/PhysRevA.95.062322}{doi:10.1103/PhysRevA.95.062322};\n  \\href{https://arxiv.org/abs/1605.00348}{arXiv:1605.00348}."},{"key":"RFWG19","label":"ref:75b9-regula-et-al","tex":"B. Regula, K. Fang, X. Wang, and M. Gu, ``One-Shot Entanglement\n  Distillation Beyond Local Operations and Classical Communication,''\n  \\emph{New Journal of Physics} \\textbf{21}, 103017 (2019).\n  \\href{https://doi.org/10.1088/1367-2630/ab4732}{doi:10.1088/1367-2630/ab4732};\n  \\href{https://arxiv.org/abs/1906.01648v2}{arXiv:1906.01648v2}."},{"key":"ZW26","label":"ref:75b9-zhu-wang","tex":"C. Zhu and X. Wang, ``The Min-Rains Relative Entropy Is Not Tight for\n  Exact PPT Entanglement Distillation,'' arXiv preprint (2026).\n  \\href{https://arxiv.org/abs/2608.12135}{arXiv:2608.12135}."}],"comment":"The former min-Rains candidate is disproved.  The remaining task is to give\nan exact, efficiently computable characterization of the regularized\nzero-error rate in Eq.~\\eqref{eq:75b9-regularized}, or to prove that no\nsuch characterization exists.  A single-letter expression, an exact\nformula, or a semidefinite program in the original support projector $P$\ncounts as a positive solution if its equality to\n$E^{\\infty}_{0,\\mathrm{PPT}}(\\rho)$ is proved for every bipartite state\nand, for every complex rational projector $P$ given by an explicit binary\nmatrix encoding of total bit-length $L$ and every positive integer $k$, it\ncan be evaluated to additive error at most $2^{-k}$ in time polynomial in\n$d_A d_B$, $L$, and $k$.  The known SDP in Eq.~\\eqref{eq:75b9-one-shot}\ncharacterizes the one-shot rate; its tensor-power limit in\nEq.~\\eqref{eq:75b9-regularized} defines the target quantity rather than an\nefficiently computable characterization."}}
---
## Source

Zhu and Wang disprove the previously conjectured formula and leave the determination of the exact PPT distillable entanglement open [ZW26](https://arxiv.org/abs/2608.12135).

## Progress

Wang and Duan characterize one-copy deterministic PPT distillation by a semidefinite program: a maximally entangled state of integer Schmidt rank $M$ can be distilled exactly from $\rho$ if and only if $M\leq W_0(P)^{-1}$, which gives the one-shot rate in Eq. (1) [WD16](https://doi.org/10.1103/PhysRevA.94.050301). The integer-output convention and support-projector characterization are stated explicitly in Lemma 21, Eq. (96), of [RFWG19](https://doi.org/10.1088/1367-2630/ab4732).

Dropping the constraint $E\preceq\mathbb 1$ in Eq. (1) yields the min-Rains relative entropy

$$
R_{\min}(\rho):=-\log_2M(P),
 \qquad
 M(P):=\min\bigl\{\lVert R^{\Gamma}\rVert_\infty:\ R\succeq P\bigr\},
 \tag{3}
$$

where $M(P)$ is multiplicative, $M(P\otimes Q)=M(P)M(Q)$, so $R_{\min}$ is an additive single-letter upper bound $E^{\infty}_{0,\mathrm{PPT}}(\rho)\leq R_{\min}(\rho)$. It is attained for all pure states and for some classes of mixed states, which made Eq. (3) the candidate closed form [WD17](https://doi.org/10.1103/PhysRevA.95.062322).

Every feasible effect in Eq. (1) must act as the identity on the support of $\rho$, a constraint absent from Eq. (3). Exploiting it, Zhu and Wang construct a rank-three qutrit–qutrit support $P$ for which every state with support projector $P$ satisfies

$$
E^{\infty}_{0,\mathrm{PPT}}(\rho)
 <\log_2\frac{391}{250}
 <-\log_2\frac{6393}{10000}
 \leq R_{\min}(\rho),
 \tag{4}
$$

so the min-Rains relative entropy is not the exact rate. The improved bound in Eq. (4) comes from a non-Hermitian, range-supported witness [ZW26](https://arxiv.org/abs/2608.12135).

## Comment

The former min-Rains candidate is disproved. The remaining task is to give an exact, efficiently computable characterization of the regularized zero-error rate in Eq. (2), or to prove that no such characterization exists. A single-letter expression, an exact formula, or a semidefinite program in the original support projector $P$ counts as a positive solution if its equality to $E^{\infty}_{0,\mathrm{PPT}}(\rho)$ is proved for every bipartite state and, for every complex rational projector $P$ given by an explicit binary matrix encoding of total bit-length $L$ and every positive integer $k$, it can be evaluated to additive error at most $2^{-k}$ in time polynomial in $d_A d_B$, $L$, and $k$. The known SDP in Eq. (1) characterizes the one-shot rate; its tensor-power limit in Eq. (2) defines the target quantity rather than an efficiently computable characterization.

## References

**WD16** X. Wang and R. Duan, “Improved Semidefinite Programming Upper Bound on Distillable Entanglement,” *Physical Review A* **94**, 050301 (2016). [doi:10.1103/PhysRevA.94.050301](https://doi.org/10.1103/PhysRevA.94.050301); [arXiv:1601.07940](https://arxiv.org/abs/1601.07940).

**WD17** X. Wang and R. Duan, “Nonadditivity of Rains’ Bound for Distillable Entanglement,” *Physical Review A* **95**, 062322 (2017). [doi:10.1103/PhysRevA.95.062322](https://doi.org/10.1103/PhysRevA.95.062322); [arXiv:1605.00348](https://arxiv.org/abs/1605.00348).

**RFWG19** B. Regula, K. Fang, X. Wang, and M. Gu, “One-Shot Entanglement Distillation Beyond Local Operations and Classical Communication,” *New Journal of Physics* **21**, 103017 (2019). [doi:10.1088/1367-2630/ab4732](https://doi.org/10.1088/1367-2630/ab4732); [arXiv:1906.01648v2](https://arxiv.org/abs/1906.01648v2).

**ZW26** C. Zhu and X. Wang, “The Min-Rains Relative Entropy Is Not Tight for Exact PPT Entanglement Distillation,” arXiv preprint (2026). [arXiv:2608.12135](https://arxiv.org/abs/2608.12135).
