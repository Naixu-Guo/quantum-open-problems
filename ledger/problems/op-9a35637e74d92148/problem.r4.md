---
id: "01M91W5E2ZP2C6MG4QR61400TJ"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-14T05:36:41.531Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory","cryptography"]
topicIds: ["secret-key-distillation","bound-entanglement","entanglement-distillation","local-operations-and-classical-communication"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780V1V27MDXXVA3SCW5","01M2JD9V2CZDMZ405QE7W8J0J2"]
title: "An untrusted repeater from individually undistillable links"
aliases: ["op-9a35637e74d92148","op_9a35637e74d92148","01M91W5E2ZP2C6MG4QR61400TJ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_9a35637e74d92148.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_9a35637e74d92148","ulid":"01M91W5E2ZP2C6MG4QR61400TJ","aliases":["op_9a35637e74d92148","01M91W5E2ZP2C6MG4QR61400TJ","op-9a35637e74d92148"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.383Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory","cryptography"],"topicIds":["secret-key-distillation","bound-entanglement","entanglement-distillation","local-operations-and-classical-communication"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780V1V27MDXXVA3SCW5","01M2JD9V2CZDMZ405QE7W8J0J2"]},"title":"An untrusted repeater from individually undistillable links","status":"Unsolved","fields":["Quantum Information Theory","Cryptography"],"topics":["Secret-key distillation","Bound entanglement","Entanglement distillation","Local operations and classical communication"],"statement":"Can Alice and Bob generate secret key at a positive asymptotic rate through an untrusted repeater if neither link has distillable entanglement?\n\nLet $\\rho_{AC_1}$ and $\\sigma_{C_2B}$ be two different finite-dimensional link states satisfying\n\\begin{equation}\nE_D^{A:C_1}(\\rho)=E_D^{C_2:B}(\\sigma)=0.\n\\label{eq:p38-links}\n\\end{equation}\nHere $E_D$ allows two-way LOCC across the indicated cut.\nFor $n$ copies of each link, let $\\Lambda_n$ be a trace-preserving LOCC channel among Alice, Charlie and Bob.\nCharlie holds both intermediate systems $C_1$ and $C_2$ in each copy.\nThe state retained by Alice and Bob is $\\omega_n=\\operatorname{Tr}_{\\mathrm{Charlie}}\\Lambda_n((\\rho_{AC_1}\\otimes\\sigma_{C_2B})^{\\otimes n})$.\n\nA private state of key dimension $d$ on key registers $K_A,K_B$ and an arbitrary finite shield $A'B'$ has the form\n\\begin{equation}\n  \\gamma_d=\\frac{1}{d}\\sum_{i,j=1}^d\n  |ii\\rangle\\langle jj|_{K_A K_B}\\otimes U_i\\tau_{A'B'}U_j^\\dagger ,\n  \\label{eq:p38-private}\n\\end{equation}\nwhere $\\tau$ is a density operator and each $U_i$ is a unitary on the shield.\nThe rate is positive if there exist blocklengths $n\\to\\infty$ with protocols and targets of the form in Eq.~\\eqref{eq:p38-private} satisfying\n\\begin{equation}\n  \\tfrac12\\|\\omega_n-\\gamma_{d_n}\\|_1\\longrightarrow0,\n  \\qquad \\liminf_{n\\to\\infty}\\frac{\\log_2 d_n}{n}>0 .\n  \\label{eq:p38-rate}\n\\end{equation}\nEquation~\\eqref{eq:p38-rate} counts secret bits per pair of input links.","source":"Blakaj, Theurer and Horodecki define private states and the repeater rate in Definitions~3 and~4 of \\sourcecite{ref:p38-bht26}{BHT26}.\nTheir converse assumes joint undistillability across the cut separating Charlie from the endpoints.\nThis question imposes undistillability on each link separately.\nBäuml and coauthors introduced the untrusted repeater setting \\sourcecite{ref:p38-bchw15}{BCHW15}.","progress":["Blakaj, Theurer and Horodecki show in a preprint that the repeater rate vanishes if $E_D^{AB:C_1C_2}(\\rho\\otimes\\sigma)=0$. Their theorem rules out every pair of PPT link states \\sourcecite{ref:p38-bht26}{BHT26}."],"references":[{"key":"BHT26","label":"ref:p38-bht26","tex":"V. Blakaj, T. Theurer and K. Horodecki, ``Secret key cannot be repeated through jointly undistillable states,'' preprint (2026). \\href{https://arxiv.org/abs/2611.37916}{arXiv:2611.37916}."},{"key":"BCHW15","label":"ref:p38-bchw15","tex":"S. Bäuml, M. Christandl, K. Horodecki and A. Winter, ``Limitations on quantum key repeaters,'' \\emph{Nature Communications} \\textbf{6}, 6908 (2015). \\href{https://doi.org/10.1038/ncomms7908}{doi:10.1038/ncomms7908}."}],"comment":"The hypothesis in Eq.~\\eqref{eq:p38-links} concerns each link separately. A positive example would therefore have to permit entanglement distillation across $AB:C_1C_2$ when Alice and Bob are regarded as one party \\sourcecite{ref:p38-bht26}{BHT26}.\n\nThe private-state criterion protects the key against any purification of the endpoint state.\nIn particular, Charlie can retain a copy of every classical message and the environments of his own operations.\nAsking Charlie to erase a record of the key cannot establish secrecy.","contributors":[]}}
---
## Source

Blakaj, Theurer and Horodecki define private states and the repeater rate in Definitions 3 and 4 of [BHT26](https://arxiv.org/abs/2611.37916). Their converse assumes joint undistillability across the cut separating Charlie from the endpoints. This question imposes undistillability on each link separately. Bäuml and coauthors introduced the untrusted repeater setting [BCHW15](https://doi.org/10.1038/ncomms7908).

## Progress

Blakaj, Theurer and Horodecki show in a preprint that the repeater rate vanishes if $E_D^{AB:C_1C_2}(\rho\otimes\sigma)=0$. Their theorem rules out every pair of PPT link states [BHT26](https://arxiv.org/abs/2611.37916).

## Comment

The hypothesis in Eq. (1) concerns each link separately. A positive example would therefore have to permit entanglement distillation across $AB:C_1C_2$ when Alice and Bob are regarded as one party [BHT26](https://arxiv.org/abs/2611.37916).

The private-state criterion protects the key against any purification of the endpoint state. In particular, Charlie can retain a copy of every classical message and the environments of his own operations. Asking Charlie to erase a record of the key cannot establish secrecy.

## References

**BHT26** V. Blakaj, T. Theurer and K. Horodecki, “Secret key cannot be repeated through jointly undistillable states,” preprint (2026). [arXiv:2611.37916](https://arxiv.org/abs/2611.37916).

**BCHW15** S. Bäuml, M. Christandl, K. Horodecki and A. Winter, “Limitations on quantum key repeaters,” *Nature Communications* **6**, 6908 (2015). [doi:10.1038/ncomms7908](https://doi.org/10.1038/ncomms7908).
