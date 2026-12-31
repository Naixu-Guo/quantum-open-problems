---
id: "01M1HME7809M71BG24CSMYKA8A"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-31T03:11:16.828Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-capacity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Quantum capacity of a qubit Pauli channel"
aliases: ["op-43d4aca67bd52554","op_43d4aca67bd52554","01M1HME7809M71BG24CSMYKA8A","v2-quantum-capacity-of-a-qubit-pauli-channel","open-problem-v2-problem-1"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_43d4aca67bd52554.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_43d4aca67bd52554","ulid":"01M1HME7809M71BG24CSMYKA8A","aliases":["op_43d4aca67bd52554","01M1HME7809M71BG24CSMYKA8A","op-43d4aca67bd52554","v2-quantum-capacity-of-a-qubit-pauli-channel","open-problem-v2-problem-1"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-04T22:04:59Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-capacity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Quantum capacity of a qubit Pauli channel","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum capacity"],"statement":"What is the unassisted quantum capacity of a general qubit Pauli channel?\nLet $\\mathbf p=(p_I,p_X,p_Y,p_Z)$ be a probability vector, with $p_i\\geq0$\nfor $i\\in\\{I,X,Y,Z\\}$ and $\\sum_{i\\in\\{I,X,Y,Z\\}}p_i=1$.  Define\n\\begin{equation}\n  \\Lambda_{\\mathbf p}(\\rho)\n  =p_I\\rho+p_XX\\rho X+p_YY\\rho Y+p_ZZ\\rho Z,\n  \\label{eq:p1-pauli-channel}\n\\end{equation}\nwhere $\\rho$ is a qubit density operator and $X,Y,Z$ are the Pauli matrices.\nThe unassisted quantum capacity $\\mathcal Q(\\Lambda_{\\mathbf p})$ is the\nsupremum of asymptotic qubit transmission rates achievable with vanishing\nerror over independent channel uses.  Arbitrary block encodings and joint\ndecoding are allowed, without classical communication assistance or\npreshared entanglement.  Equivalently,\n\\begin{equation}\n  \\mathcal Q(\\Lambda_{\\mathbf p})\n  =\\sup_{n\\geq1}\\frac1n\\max_{\\rho_{A^n}}\n    I_c\\!\\left(\\rho_{A^n},\\Lambda_{\\mathbf p}^{\\otimes n}\\right),\n  \\label{eq:p1-quantum-capacity}\n\\end{equation}\nwhere $\\rho_{A^n}$ ranges over all states of $n$ input qubits\n\\sourcecite{ref:p1-devetak}{Dev05}, Proposition~7.  The coherent information\nin Eq.~\\eqref{eq:p1-quantum-capacity} is\n\\begin{equation}\n  I_c(\\rho,\\mathcal N)\n  =S(\\mathcal N(\\rho))-S(\\mathcal N^c(\\rho)),\n  \\label{eq:p1-coherent-information}\n\\end{equation}\nwhere $\\mathcal N^c$ is a complementary channel and\n$S(\\sigma)=-\\operatorname{Tr}(\\sigma\\log_2\\sigma)$ is the von Neumann entropy\nused in Eq.~\\eqref{eq:p1-coherent-information}.  Determine\n$\\mathcal Q(\\Lambda_{\\mathbf p})$ in Eq.~\\eqref{eq:p1-quantum-capacity} for\nthe channel of Eq.~\\eqref{eq:p1-pauli-channel} throughout the probability\nsimplex, including the exact boundary between zero and positive capacity.","source":"The exact-capacity question is implicit in the hashing lower bound of Bennett\net al. and the strict degenerate-code improvement of DiVincenzo, Shor, and\nSmolin, which together leave the general Pauli-channel capacity undetermined\n\\sourcecite{ref:p1-bennett}{BDSW96},\n\\sourcecite{ref:p1-divincenzo}{DSS98}.","progress":["The hashing construction gives the achievable lower bound\n  \\begin{equation}\n    \\mathcal{Q}(\\Lambda_{\\mathbf p})\\ge \\max\\{0,1-H(\\mathbf p)\\},\n    \\qquad\n    H(\\mathbf p):=-\\sum_{i\\in\\{I,X,Y,Z\\}}p_i\\log_2p_i,\n    \\qquad 0\\log_2 0:=0.\n    \\label{eq:p1-hashing-bound}\n  \\end{equation}\n  Here $1-H(\\mathbf p)=I_c(I/2,\\Lambda_{\\mathbf p})$.  The maximally mixed\n  input need not maximize coherent information\n  \\sourcecite{ref:p1-bennett}{BDSW96}, \\sourcecite{ref:p1-devetak}{Dev05}.","Renes et al. constructed efficient quantum polar codes that achieve\n  the hashing rate, first with preshared entanglement\n  \\sourcecite{ref:p1-renes-2012}{RDR12} and later without it\n  \\sourcecite{ref:p1-renes-2015}{RSDR15}.","Zhu et al. improved upper bounds on the capacity of the depolarizing\n  channel at high noise by numerically optimizing channel extensions.\n  They also showed that their amortized coherent information equals\n  the one-shot coherent information for every channel\n  \\sourcecite{ref:p1-zhu-mao-fang-wang}{ZMFW25}.","For depolarizing noise, let $p_X=p_Y=p_Z=r$, so the total error\n  probability is $3r$.  Dave Goel establishes positive capacity for\n  $r\\leq 0.22139222/3\\approx0.07379741$ using a quadratic witness on\n  three channel uses \\sourcecite{ref:p1-goel}{Goe26}.  Ahmed et al. use a\n  Gaussian limit to prove positivity for $r<(2-\\sqrt{2})/8\\approx0.07322330$\n  \\sourcecite{ref:p1-ahmed-et-al}{ABL+26}.","Kondra et al. proved an exponential strong-converse bound for qubit\n  Pauli channels with full support \\sourcecite{ref:p1-kondra-et-al}{KBK+26}.\n  For the depolarizing channel, their bound\n  $\\mathcal Q(\\Lambda_{\\mathbf p})\\leq\\max\\{1-12r,0\\}$ vanishes at the\n  antidegradability threshold $r=1/12$."],"references":[{"key":"BDSW96","label":"ref:p1-bennett","tex":"C. H. Bennett, D. P. DiVincenzo, J. A. Smolin, and W. K. Wootters,\n  ``Mixed-State Entanglement and Quantum Error Correction,''\n  \\emph{Physical Review A} \\textbf{54}, 3824--3851 (1996).\n  \\href{https://doi.org/10.1103/PhysRevA.54.3824}{doi:10.1103/PhysRevA.54.3824};\n  \\href{https://arxiv.org/abs/quant-ph/9604024}{arXiv:quant-ph/9604024}."},{"key":"Dev05","label":"ref:p1-devetak","tex":"I. Devetak, ``The Private Classical Capacity and Quantum Capacity of a\n  Quantum Channel,'' \\emph{IEEE Transactions on Information Theory}\n  \\textbf{51}, 44--55 (2005).\n  \\href{https://doi.org/10.1109/TIT.2004.839515}{doi:10.1109/TIT.2004.839515};\n  \\href{https://arxiv.org/abs/quant-ph/0304127}{arXiv:quant-ph/0304127}."},{"key":"RDR12","label":"ref:p1-renes-2012","tex":"J. M. Renes, F. Dupuis, and R. Renner,\n  ``Efficient Polar Coding of Quantum Information,''\n  \\emph{Physical Review Letters} \\textbf{109}, 050504 (2012).\n  \\newline\n  \\href{https://doi.org/10.1103/PhysRevLett.109.050504}{doi:10.1103/PhysRevLett.109.050504};\n  \\href{https://arxiv.org/abs/1109.3195}{arXiv:1109.3195}."},{"key":"RSDR15","label":"ref:p1-renes-2015","tex":"J. M. Renes, D. Sutter, F. Dupuis, and R. Renner, ``Efficient Quantum Polar\n  Codes Requiring No Preshared Entanglement,'' \\emph{IEEE Transactions on\n  Information Theory} \\textbf{61}, 6395--6414 (2015).\n  \\href{https://doi.org/10.1109/TIT.2015.2468084}{doi:10.1109/TIT.2015.2468084};\n  \\href{https://arxiv.org/abs/1307.1136}{arXiv:1307.1136}."},{"key":"DSS98","label":"ref:p1-divincenzo","tex":"D. P. DiVincenzo, P. W. Shor, and J. A. Smolin, ``Quantum-Channel Capacity\n  of Very Noisy Channels,'' \\emph{Physical Review A} \\textbf{57}, 830--839\n  (1998). \\href{https://doi.org/10.1103/PhysRevA.57.830}{doi:10.1103/PhysRevA.57.830};\n  \\href{https://arxiv.org/abs/quant-ph/9706061}{arXiv:quant-ph/9706061}."},{"key":"ZMFW25","label":"ref:p1-zhu-mao-fang-wang","tex":"C. Zhu, H. Mao, K. Fang, and X. Wang,\n  ``Geometric Optimization for Quantum Communication,'' arXiv preprint\n  (2025).\n  \\href{https://arxiv.org/abs/2509.15106v1}{arXiv:2509.15106}."},{"key":"Goe26","label":"ref:p1-goel","tex":"D. Goel, ``A Universal Quadratic Criterion and Three-Use Witness\n  Prove Positive Depolarizing Capacity and Dimension-Free Distillation,''\n  preprint (2026), Sections~6.5--6.6.  Hexagon:2612.01781v2.\n  \\href{https://hexagonmath.org/2612.01781v2}{Hexagon}."},{"key":"ABL+26","label":"ref:p1-ahmed-et-al","tex":"R. G. Ahmed, S. Bhalerao, S. Lee, F. Leditzky, D. Leung,\n  L. Schaeffer, and G. Smith, ``Quantum capacity of qubit channels\n  in Gaussian-land,'' arXiv preprint (2026), Table~1.\n  \\href{https://arxiv.org/abs/2612.35474v1}{arXiv:2612.35474v1}."},{"key":"KBK+26","label":"ref:p1-kondra-et-al","tex":"T. V. Kondra, R. Brinster, H. Kampermann, D. Bru{\\ss}, and N. Wyderka,\n  ``Sharp Quantum Capacity Thresholds: Exponential Strong Converses for\n  Degradable and Antidegradable Channels,'' arXiv preprint (2026).\n  \\href{https://arxiv.org/abs/2608.01308}{arXiv:2608.01308}."}],"comment":"The exact quantum capacity remains unknown for a general qubit Pauli channel;\nthe hashing rate is an achievable lower bound and need not be the capacity."}}
---
## Source

The exact-capacity question is implicit in the hashing lower bound of Bennett et al. and the strict degenerate-code improvement of DiVincenzo, Shor, and Smolin, which together leave the general Pauli-channel capacity undetermined [BDSW96](https://doi.org/10.1103/PhysRevA.54.3824), [DSS98](https://doi.org/10.1103/PhysRevA.57.830).

## Progress

The hashing construction gives the achievable lower bound

$$
\mathcal{Q}(\Lambda_{\mathbf p})\ge \max\{0,1-H(\mathbf p)\},
 \qquad
 H(\mathbf p):=-\sum_{i\in\{I,X,Y,Z\}}p_i\log_2p_i,
 \qquad 0\log_2 0:=0.
 \tag{4}
$$

Here $1-H(\mathbf p)=I_c(I/2,\Lambda_{\mathbf p})$. The maximally mixed input need not maximize coherent information [BDSW96](https://doi.org/10.1103/PhysRevA.54.3824), [Dev05](https://doi.org/10.1109/TIT.2004.839515).

Renes et al. constructed efficient quantum polar codes that achieve the hashing rate, first with preshared entanglement [RDR12](https://doi.org/10.1103/PhysRevLett.109.050504) and later without it [RSDR15](https://doi.org/10.1109/TIT.2015.2468084).

Zhu et al. improved upper bounds on the capacity of the depolarizing channel at high noise by numerically optimizing channel extensions. They also showed that their amortized coherent information equals the one-shot coherent information for every channel [ZMFW25](https://arxiv.org/abs/2509.15106v1).

For depolarizing noise, let $p_X=p_Y=p_Z=r$, so the total error probability is $3r$. Dave Goel establishes positive capacity for $r\leq 0.22139222/3\approx0.07379741$ using a quadratic witness on three channel uses [Goe26](https://hexagonmath.org/2612.01781v2). Ahmed et al. use a Gaussian limit to prove positivity for $r<(2-\sqrt{2})/8\approx0.07322330$ [ABL+26](https://arxiv.org/abs/2612.35474v1).

Kondra et al. proved an exponential strong-converse bound for qubit Pauli channels with full support [KBK+26](https://arxiv.org/abs/2608.01308). For the depolarizing channel, their bound $\mathcal Q(\Lambda_{\mathbf p})\leq\max\{1-12r,0\}$ vanishes at the antidegradability threshold $r=1/12$.

## Comment

The exact quantum capacity remains unknown for a general qubit Pauli channel; the hashing rate is an achievable lower bound and need not be the capacity.

## References

**BDSW96** C. H. Bennett, D. P. DiVincenzo, J. A. Smolin, and W. K. Wootters, “Mixed-State Entanglement and Quantum Error Correction,” *Physical Review A* **54**, 3824–3851 (1996). [doi:10.1103/PhysRevA.54.3824](https://doi.org/10.1103/PhysRevA.54.3824); [arXiv:quant-ph/9604024](https://arxiv.org/abs/quant-ph/9604024).

**Dev05** I. Devetak, “The Private Classical Capacity and Quantum Capacity of a Quantum Channel,” *IEEE Transactions on Information Theory* **51**, 44–55 (2005). [doi:10.1109/TIT.2004.839515](https://doi.org/10.1109/TIT.2004.839515); [arXiv:quant-ph/0304127](https://arxiv.org/abs/quant-ph/0304127).

**RDR12** J. M. Renes, F. Dupuis, and R. Renner, “Efficient Polar Coding of Quantum Information,” *Physical Review Letters* **109**, 050504 (2012).
 [doi:10.1103/PhysRevLett.109.050504](https://doi.org/10.1103/PhysRevLett.109.050504); [arXiv:1109.3195](https://arxiv.org/abs/1109.3195).

**RSDR15** J. M. Renes, D. Sutter, F. Dupuis, and R. Renner, “Efficient Quantum Polar Codes Requiring No Preshared Entanglement,” *IEEE Transactions on Information Theory* **61**, 6395–6414 (2015). [doi:10.1109/TIT.2015.2468084](https://doi.org/10.1109/TIT.2015.2468084); [arXiv:1307.1136](https://arxiv.org/abs/1307.1136).

**DSS98** D. P. DiVincenzo, P. W. Shor, and J. A. Smolin, “Quantum-Channel Capacity of Very Noisy Channels,” *Physical Review A* **57**, 830–839 (1998). [doi:10.1103/PhysRevA.57.830](https://doi.org/10.1103/PhysRevA.57.830); [arXiv:quant-ph/9706061](https://arxiv.org/abs/quant-ph/9706061).

**ZMFW25** C. Zhu, H. Mao, K. Fang, and X. Wang, “Geometric Optimization for Quantum Communication,” arXiv preprint (2025). [arXiv:2509.15106](https://arxiv.org/abs/2509.15106v1).

**Goe26** D. Goel, “A Universal Quadratic Criterion and Three-Use Witness Prove Positive Depolarizing Capacity and Dimension-Free Distillation,” preprint (2026), Sections 6.5–6.6. Hexagon:2612.01781v2. [Hexagon](https://hexagonmath.org/2612.01781v2).

**ABL+26** R. G. Ahmed, S. Bhalerao, S. Lee, F. Leditzky, D. Leung, L. Schaeffer, and G. Smith, “Quantum capacity of qubit channels in Gaussian-land,” arXiv preprint (2026), Table 1. [arXiv:2612.35474v1](https://arxiv.org/abs/2612.35474v1).

**KBK+26** T. V. Kondra, R. Brinster, H. Kampermann, D. Bruß, and N. Wyderka, “Sharp Quantum Capacity Thresholds: Exponential Strong Converses for Degradable and Antidegradable Channels,” arXiv preprint (2026). [arXiv:2608.01308](https://arxiv.org/abs/2608.01308).
