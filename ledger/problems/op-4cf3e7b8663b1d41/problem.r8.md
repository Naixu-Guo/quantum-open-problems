---
id: "01M1HME78004TME758T7JBWF1D"
type: "Problem"
schemaVersion: "1.0"
revision: 8
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-14T05:36:41.531Z"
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
relatedProblemIds: ["01M91W5DY898HTEY21HKK7EYHJ","01M1HME780NTMHKFB95TSXKKFW","01M1Q787QRPDH1Y9ADAGSB1AGN","01M91W5DZ2TVM96KYC11ZTQVG5"]
title: "Attainability of the Rains bound for full-rank Bell-diagonal states"
aliases: ["op-4cf3e7b8663b1d41","op_4cf3e7b8663b1d41","01M1HME78004TME758T7JBWF1D","v2-achievability-of-the-rains-bound-under-ppt-preserving-channels","open-problem-v2-problem-4"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_4cf3e7b8663b1d41.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_4cf3e7b8663b1d41","ulid":"01M1HME78004TME758T7JBWF1D","aliases":["op_4cf3e7b8663b1d41","01M1HME78004TME758T7JBWF1D","op-4cf3e7b8663b1d41","v2-achievability-of-the-rains-bound-under-ppt-preserving-channels","open-problem-v2-problem-4"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-04T22:04:59Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["entanglement-distillation","ppt-preserving-operations","bell-diagonal-states"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DY898HTEY21HKK7EYHJ","01M1HME780NTMHKFB95TSXKKFW","01M1Q787QRPDH1Y9ADAGSB1AGN","01M91W5DZ2TVM96KYC11ZTQVG5"]},"title":"Attainability of the Rains bound for full-rank Bell-diagonal states","status":"Solved","fields":["Quantum Resource Theory"],"topics":["Entanglement distillation","PPT-preserving operations","Bell-diagonal states"],"statement":"Can completely PPT-preserving channels attain the Rains bound asymptotically for every full-rank two-qubit Bell-diagonal state?\nConsider\n\\begin{equation}\n  \\rho_{\\mathbf p}\n  =p_I\\lvert\\Phi^+\\rangle\\!\\langle\\Phi^+\\rvert\n  +p_X\\lvert\\Psi^+\\rangle\\!\\langle\\Psi^+\\rvert\n  +p_Y\\lvert\\Psi^-\\rangle\\!\\langle\\Psi^-\\rvert\n  +p_Z\\lvert\\Phi^-\\rangle\\!\\langle\\Phi^-\\rvert,\n  \\label{eq:p4-bell-diagonal-state}\n\\end{equation}\nwhere $p_i>0$ and $p_I+p_X+p_Y+p_Z=1$, and\n$\\lvert\\Phi^\\pm\\rangle:=(\\lvert00\\rangle\\pm\\lvert11\\rangle)/\\sqrt2$ and\n$\\lvert\\Psi^\\pm\\rangle:=(\\lvert01\\rangle\\pm\\lvert10\\rangle)/\\sqrt2$.\n\nA channel $\\Lambda_n:A^nB^n\\to A'_nB'_n$ is completely PPT-preserving if\n\\begin{equation}\n  \\Lambda_n\\text{ is CPTP},\\qquad\n  \\Gamma_{B'_n}\\circ\\Lambda_n\\circ\\Gamma_{B^n}\n     \\text{ is completely positive},\n  \\label{eq:p4-complete-ppt}\n\\end{equation}\nwhere $\\Gamma$ is partial transposition on the indicated subsystem.\nEquation~\\eqref{eq:p4-complete-ppt} requires PPT preservation also with\narbitrary local ancillas.\nWrite $D(\\rho\\|\\tau)=\\operatorname{Tr}\\rho(\\log_2\\rho-\\log_2\\tau)$\nwith the standard support convention, and define\n\\begin{equation}\n  R(\\rho):=\\inf_{\\tau\\geq0,\\,\\|\\tau^{\\Gamma_B}\\|_1\\leq1}\n                  D(\\rho\\|\\tau).\n  \\label{eq:p4-rains-definition}\n\\end{equation}\nFor $n$ copies of the state in Eq.~\\eqref{eq:p4-bell-diagonal-state}, let $M_n$ be the target Schmidt rank and $\\Phi_M=M^{-1}\\sum_{i,j=1}^{M}|ii\\rangle\\langle jj|$.\nA sequence of channels obeying Eq.~\\eqref{eq:p4-complete-ppt} has vanishing error if\n\\begin{equation}\n  \\lim_{n\\to\\infty}\\big\\|\\Lambda_n(\\rho_{\\mathbf p}^{\\otimes n})-\\Phi_{M_n}\\big\\|_1=0 .\n  \\label{eq:p4-vanishing-error}\n\\end{equation}\nAttaining the Rains bound in Eq.~\\eqref{eq:p4-rains-definition} requires a sequence satisfying Eq.~\\eqref{eq:p4-vanishing-error} with\n\\begin{equation}\n  \\liminf_{n\\to\\infty}\\frac{\\log_2 M_n}{n}\\geq R(\\rho_{\\mathbf p}).\n  \\label{eq:p4-achievability}\n\\end{equation}\nNo preshared entanglement is available and there is no efficiency requirement.","source":"Rains developed the converse for completely PPT-preserving channels \\sourcecite{ref:p4-rains-1999}{Rai99}, \\sourcecite{ref:p4-rains-2001}{Rai01}.\nThe question specializes that converse to full-rank Bell-diagonal states.\nDefinition~6 of \\sourcecite{ref:p4-regula-et-al}{RFWG19} specifies the operation class.\nBarber and Pirandola address the full-rank case in Theorem~1(b) of their preprint \\sourcecite{ref:p4-barber-pirandola}{BP26}.","progress":["Let $D_{\\mathrm{cPPT}}$ be the supremum of the asymptotic yields on the left of Eq.~\\eqref{eq:p4-achievability} under the vanishing-error condition in Eq.~\\eqref{eq:p4-vanishing-error}.\nRains proved the converse \\sourcecite{ref:p4-rains-1999}{Rai99}, \\sourcecite{ref:p4-rains-2001}{Rai01}\n\\begin{equation}\n  D_{\\mathrm{cPPT}}(\\rho_{\\mathbf p})\\leq R(\\rho_{\\mathbf p}).\n  \\label{eq:p4-rains-upper-bound}\n\\end{equation}\nThe question concerns tightness of Eq.~\\eqref{eq:p4-rains-upper-bound}.","For this state family, the Rains bound is additive. Let\n$p=\\max_i p_i$ and $h_2(x)=-x\\log_2x-(1-x)\\log_2(1-x)$.\nIf $p\\leq1/2$, the state is PPT and the bound is zero. If $p>1/2$, let\n$\\Phi$ be its largest Bell component, and let $\\sigma$ have Bell\nprobabilities $q_{\\max}=1/2$ and $q_i=p_i/[2(1-p)]$ otherwise.\nThis normalized state is PPT. Its relative-entropy supporting functional is\n$A=\\rho_{\\mathbf p}\\sigma^{-1}=2(1-p)I+2(2p-1)\\Phi$.\nThe eigenvalues of $A^{\\Gamma_B}$ are $1$ and $3-4p$, hence\n$\\|A^{\\Gamma_B}\\|_\\infty=1$ and\n$\\operatorname{Tr}A\\tau\\leq1=\\operatorname{Tr}A\\sigma$ for every\nRains-feasible $\\tau$. This is the convex first-order optimality condition\nfor $\\sigma$. The same argument uses $A^{\\otimes n}$ for every tensor\npower, since partial transpose and the operator norm are multiplicative.\nConsequently,\n\\begin{equation}\n  R(\\rho_{\\mathbf p}^{\\otimes n})\n   =E_{R,\\mathrm{PPT}}(\\rho_{\\mathbf p}^{\\otimes n})\n   =\\begin{cases}0,&p\\leq1/2,\\\\ n[1-h_2(p)],&p>1/2,\n     \\end{cases}\n  \\label{eq:p4-bell-value}\n\\end{equation}\nwhere $E_{R,\\mathrm{PPT}}$ minimizes $D$ over normalized PPT states.\nEquation~\\eqref{eq:p4-bell-value} evaluates the converse but does not\nconstruct a completely PPT-preserving distillation protocol.","The weaker class of channels preserving PPT states without ancillary\nextensions is $\\mathrm{PPTP}_+$ in Definition 7 of Regula, Fang, Wang,\nand Gu. Their Corollary 10, Eq.~(33), gives its distillation rate as\n$E_{R,\\mathrm{PPT}}^\\infty$, so Eq.~\\eqref{eq:p4-bell-value} solves\nachievability for that weaker class\n\\sourcecite{ref:p4-regula-et-al}{RFWG19}.\nThe generalized quantum Stein lemma used in this result has a complete\nproof in Lami's Theorem 1 \\sourcecite{ref:p4-lami}{Lam25}.\nFor $p>1/2$ and $0<r<1-h_2(p)$, it supplies effects $0\\leq T_n\\leq I$\nwith $\\operatorname{Tr}T_n\\rho_{\\mathbf p}^{\\otimes n}\\to1$ and\n$\\sup_{\\omega\\in\\mathrm{PPT}}\\operatorname{Tr}T_n\\omega\\leq1/M_n$,\nwhere $M_n=\\lfloor2^{nr}\\rfloor\\geq2$ for sufficiently large $n$.\nAn optimization-defined channel family is\n\\begin{equation}\n  \\Lambda_n(X)=\\operatorname{Tr}(T_nX)\\Phi_{M_n}\n   +\\operatorname{Tr}[(I-T_n)X]\n        \\frac{I-\\Phi_{M_n}}{M_n^2-1}.\n  \\label{eq:p4-weak-protocol}\n\\end{equation}\nEach PPT input to Eq.~\\eqref{eq:p4-weak-protocol} yields an isotropic state\nwith maximally entangled weight at most $1/M_n$, so the map is\nPPT-state-preserving. Letting $r$ approach the value in\nEq.~\\eqref{eq:p4-bell-value} gives that asymptotic rate. This does not\nestablish the complete PPT condition in Eq.~\\eqref{eq:p4-complete-ppt}.","Barber and Pirandola answer the question in the negative in Theorem~1(b) of \\sourcecite{ref:p4-barber-pirandola}{BP26}.\nFor every full-rank Bell-diagonal state with $p>1/2$, they obtain\n\\begin{equation}\n  D_{\\mathrm{cPPT}}(\\rho_{\\mathbf p}) < 1-h_2(p) = R(\\rho_{\\mathbf p}).\n  \\label{eq:p4-strict-gap}\n\\end{equation}\nThe gap in Eq.~\\eqref{eq:p4-strict-gap} holds for vanishing error and rules out every channel sequence in Eq.~\\eqref{eq:p4-achievability}.\nThe paper uses fidelity tending to one with a pure target, which is equivalent to vanishing trace-norm error.\nFor $p\\leq1/2$ the bound is zero and $M_n=1$ suffices.","For the full-rank isotropic state with\n$\\mathbf p=(3/4,1/12,1/12,1/12)$, Barber and Pirandola certify\n$0.18355862\\leq D_{\\mathrm{cPPT}}(\\rho_{\\mathbf p})<0.188642407$\nebits per input pair. A collective PPT protocol gives the lower bound.\nThe Rains bound at the same state is $1-h_2(3/4)=0.1887218755\\ldots$\n(Appendix G, Eq.~(G10)) \\sourcecite{ref:p4-barber-pirandola}{BP26}.","When $p>1/2$ and at least one Bell probability vanishes, Theorem~1(a) of \\sourcecite{ref:p4-barber-pirandola}{BP26} gives\n\\begin{equation}\n  D_{\\mathrm{cPPT}}(\\rho_{\\mathbf p})=1-h_2(p).\n  \\label{eq:p4-rank-deficient-rate}\n\\end{equation}\nThe states in Eq.~\\eqref{eq:p4-rank-deficient-rate} lie outside the full-rank hypothesis."],"references":[{"key":"Rai99","label":"ref:p4-rains-1999","tex":"E. M. Rains, ``Bound on Distillable Entanglement,''\n  \\emph{Physical Review A} \\textbf{60}, 179--184 (1999).\n  \\newline\n  \\href{https://doi.org/10.1103/PhysRevA.60.179}{doi:10.1103/PhysRevA.60.179};\n  \\href{https://arxiv.org/abs/quant-ph/9809082}{arXiv:quant-ph/9809082}."},{"key":"Rai01","label":"ref:p4-rains-2001","tex":"E. M. Rains, ``A Semidefinite Program for Distillable Entanglement,''\n  \\emph{IEEE Transactions on Information Theory} \\textbf{47}, 2921--2933\n  (2001). \\href{https://doi.org/10.1109/18.959270}{doi:10.1109/18.959270};\n  \\href{https://arxiv.org/abs/quant-ph/0008047}{arXiv:quant-ph/0008047}."},{"key":"RFWG19","label":"ref:p4-regula-et-al","tex":"B. Regula, K. Fang, X. Wang, and M. Gu, “One-shot entanglement\ndistillation beyond local operations and classical communication,”\n\\emph{New Journal of Physics} \\textbf{21}, 103017 (2019).\n\\href{https://doi.org/10.1088/1367-2630/ab4732}{doi:10.1088/1367-2630/ab4732};\n\\href{https://arxiv.org/abs/1906.01648}{arXiv:1906.01648}."},{"key":"Lam25","label":"ref:p4-lami","tex":"L. Lami, “A solution of the generalised quantum Stein's lemma,”\n\\emph{IEEE Transactions on Information Theory} \\textbf{71},\n4454--4484 (2025).\n\\href{https://doi.org/10.1109/TIT.2025.3543610}{doi:10.1109/TIT.2025.3543610};\n\\href{https://arxiv.org/abs/2408.06410}{arXiv:2408.06410}."},{"key":"BP26","label":"ref:p4-barber-pirandola","tex":"M. Barber and S. Pirandola, “When does a noisy Bell pair attain the Rains bound?”\nPreprint (2026). arXiv:2611.33317.\n\\href{https://arxiv.org/abs/2611.33317v1}{arXiv:2611.33317v1}."},{"key":"Lam26","label":"ref:p4-lami-distillation","tex":"L. Lami, “On PPT entanglement distillation.”\nPreprint (2026). arXiv:2610.12454v2.\n\\href{https://arxiv.org/abs/2610.12454v2}{arXiv:2610.12454v2}."},{"key":"WD16","label":"ref:p4-wang-duan","tex":"X. Wang and R. Duan, ``Improved semidefinite programming upper bound on distillable entanglement,'' \\emph{Physical Review A} \\textbf{94}, 050301 (2016). \\href{https://arxiv.org/abs/1601.07940}{arXiv:1601.07940}."}],"comment":"The channel in Eq.~\\eqref{eq:p4-weak-protocol} preserves PPT inputs, but this property alone does not give the complete positivity condition in Eq.~\\eqref{eq:p4-complete-ppt}.\nThe \\href{https://qiqc-op.com/problem/op_71b04d9dbaac8552/}{distillation rate problem} asks for the exact value below the bound.\nLami's Theorem~1 gives a regularized formula for that rate \\sourcecite{ref:p4-lami-distillation}{Lam26}.\nThe exact zero-error criterion studied in \\sourcecite{ref:p4-wang-duan}{WD16} is stronger than the error criterion in Eq.~\\eqref{eq:p4-vanishing-error}."}}
---
## Source

Rains developed the converse for completely PPT-preserving channels [Rai99](https://doi.org/10.1103/PhysRevA.60.179), [Rai01](https://doi.org/10.1109/18.959270). The question specializes that converse to full-rank Bell-diagonal states. Definition 6 of [RFWG19](https://doi.org/10.1088/1367-2630/ab4732) specifies the operation class. Barber and Pirandola address the full-rank case in Theorem 1(b) of their preprint [BP26](https://arxiv.org/abs/2611.33317v1).

## Progress

Let $D_{\mathrm{cPPT}}$ be the supremum of the asymptotic yields on the left of Eq. (5) under the vanishing-error condition in Eq. (4). Rains proved the converse [Rai99](https://doi.org/10.1103/PhysRevA.60.179), [Rai01](https://doi.org/10.1109/18.959270)

$$
D_{\mathrm{cPPT}}(\rho_{\mathbf p})\leq R(\rho_{\mathbf p}).
\tag{6}
$$

The question concerns tightness of Eq. (6).

For this state family, the Rains bound is additive. Let $p=\max_i p_i$ and $h_2(x)=-x\log_2x-(1-x)\log_2(1-x)$. If $p\leq1/2$, the state is PPT and the bound is zero. If $p>1/2$, let $\Phi$ be its largest Bell component, and let $\sigma$ have Bell probabilities $q_{\max}=1/2$ and $q_i=p_i/[2(1-p)]$ otherwise. This normalized state is PPT. Its relative-entropy supporting functional is $A=\rho_{\mathbf p}\sigma^{-1}=2(1-p)I+2(2p-1)\Phi$. The eigenvalues of $A^{\Gamma_B}$ are $1$ and $3-4p$, hence $\|A^{\Gamma_B}\|_\infty=1$ and $\operatorname{Tr}A\tau\leq1=\operatorname{Tr}A\sigma$ for every Rains-feasible $\tau$. This is the convex first-order optimality condition for $\sigma$. The same argument uses $A^{\otimes n}$ for every tensor power, since partial transpose and the operator norm are multiplicative. Consequently,

$$
R(\rho_{\mathbf p}^{\otimes n})
 =E_{R,\mathrm{PPT}}(\rho_{\mathbf p}^{\otimes n})
 =\begin{cases}0,&p\leq1/2,\\ n[1-h_2(p)],&p>1/2,
 \end{cases}
\tag{7}
$$

where $E_{R,\mathrm{PPT}}$ minimizes $D$ over normalized PPT states. Equation (7) evaluates the converse but does not construct a completely PPT-preserving distillation protocol.

The weaker class of channels preserving PPT states without ancillary extensions is $\mathrm{PPTP}_+$ in Definition 7 of Regula, Fang, Wang, and Gu. Their Corollary 10, Eq. (33), gives its distillation rate as $E_{R,\mathrm{PPT}}^\infty$, so Eq. (7) solves achievability for that weaker class [RFWG19](https://doi.org/10.1088/1367-2630/ab4732). The generalized quantum Stein lemma used in this result has a complete proof in Lami’s Theorem 1 [Lam25](https://doi.org/10.1109/TIT.2025.3543610). For $p>1/2$ and $0<r<1-h_2(p)$, it supplies effects $0\leq T_n\leq I$ with $\operatorname{Tr}T_n\rho_{\mathbf p}^{\otimes n}\to1$ and $\sup_{\omega\in\mathrm{PPT}}\operatorname{Tr}T_n\omega\leq1/M_n$, where $M_n=\lfloor2^{nr}\rfloor\geq2$ for sufficiently large $n$. An optimization-defined channel family is

$$
\Lambda_n(X)=\operatorname{Tr}(T_nX)\Phi_{M_n}
 +\operatorname{Tr}[(I-T_n)X]
 \frac{I-\Phi_{M_n}}{M_n^2-1}.
\tag{8}
$$

Each PPT input to Eq. (8) yields an isotropic state with maximally entangled weight at most $1/M_n$, so the map is PPT-state-preserving. Letting $r$ approach the value in Eq. (7) gives that asymptotic rate. This does not establish the complete PPT condition in Eq. (2).

Barber and Pirandola answer the question in the negative in Theorem 1(b) of [BP26](https://arxiv.org/abs/2611.33317v1). For every full-rank Bell-diagonal state with $p>1/2$, they obtain

$$
D_{\mathrm{cPPT}}(\rho_{\mathbf p}) < 1-h_2(p) = R(\rho_{\mathbf p}).
\tag{9}
$$

The gap in Eq. (9) holds for vanishing error and rules out every channel sequence in Eq. (5). The paper uses fidelity tending to one with a pure target, which is equivalent to vanishing trace-norm error. For $p\leq1/2$ the bound is zero and $M_n=1$ suffices.

For the full-rank isotropic state with $\mathbf p=(3/4,1/12,1/12,1/12)$, Barber and Pirandola certify $0.18355862\leq D_{\mathrm{cPPT}}(\rho_{\mathbf p})<0.188642407$ ebits per input pair. A collective PPT protocol gives the lower bound. The Rains bound at the same state is $1-h_2(3/4)=0.1887218755\ldots$ (Appendix G, Eq. (G10)) [BP26](https://arxiv.org/abs/2611.33317v1).

When $p>1/2$ and at least one Bell probability vanishes, Theorem 1(a) of [BP26](https://arxiv.org/abs/2611.33317v1) gives

$$
D_{\mathrm{cPPT}}(\rho_{\mathbf p})=1-h_2(p).
\tag{10}
$$

The states in Eq. (10) lie outside the full-rank hypothesis.

## Comment

The channel in Eq. (8) preserves PPT inputs, but this property alone does not give the complete positivity condition in Eq. (2). The [distillation rate problem](https://qiqc-op.com/problem/op_71b04d9dbaac8552/) asks for the exact value below the bound. Lami’s Theorem 1 gives a regularized formula for that rate [Lam26](https://arxiv.org/abs/2610.12454v2). The exact zero-error criterion studied in [WD16](https://doi.org/10.1103/PhysRevA.94.050301) is stronger than the error criterion in Eq. (4).

## References

**Rai99** E. M. Rains, “Bound on Distillable Entanglement,” *Physical Review A* **60**, 179–184 (1999).
 [doi:10.1103/PhysRevA.60.179](https://doi.org/10.1103/PhysRevA.60.179); [arXiv:quant-ph/9809082](https://arxiv.org/abs/quant-ph/9809082).

**Rai01** E. M. Rains, “A Semidefinite Program for Distillable Entanglement,” *IEEE Transactions on Information Theory* **47**, 2921–2933 (2001). [doi:10.1109/18.959270](https://doi.org/10.1109/18.959270); [arXiv:quant-ph/0008047](https://arxiv.org/abs/quant-ph/0008047).

**RFWG19** B. Regula, K. Fang, X. Wang, and M. Gu, “One-shot entanglement distillation beyond local operations and classical communication,” *New Journal of Physics* **21**, 103017 (2019). [doi:10.1088/1367-2630/ab4732](https://doi.org/10.1088/1367-2630/ab4732); [arXiv:1906.01648](https://arxiv.org/abs/1906.01648).

**Lam25** L. Lami, “A solution of the generalised quantum Stein’s lemma,” *IEEE Transactions on Information Theory* **71**, 4454–4484 (2025). [doi:10.1109/TIT.2025.3543610](https://doi.org/10.1109/TIT.2025.3543610); [arXiv:2408.06410](https://arxiv.org/abs/2408.06410).

**BP26** M. Barber and S. Pirandola, “When does a noisy Bell pair attain the Rains bound?” Preprint (2026). arXiv:2611.33317. [arXiv:2611.33317v1](https://arxiv.org/abs/2611.33317v1).

**Lam26** L. Lami, “On PPT entanglement distillation.” Preprint (2026). arXiv:2610.12454v2. [arXiv:2610.12454v2](https://arxiv.org/abs/2610.12454v2).

**WD16** X. Wang and R. Duan, “Improved semidefinite programming upper bound on distillable entanglement,” *Physical Review A* **94**, 050301 (2016). [arXiv:1601.07940](https://arxiv.org/abs/1601.07940).
