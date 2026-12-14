---
id: "01M91W5E2ZP2C6MG4QR61400TJ"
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
areaIds: ["quantum-information-theory","cryptography"]
topicIds: ["secret-key-distillation","bound-entanglement","entanglement-distillation","local-operations-and-classical-communication"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780V1V27MDXXVA3SCW5","01M2JD9V2CZDMZ405QE7W8J0J2"]
title: "An untrusted repeater from individually undistillable links"
aliases: ["op-9a35637e74d92148","op_9a35637e74d92148","01M91W5E2ZP2C6MG4QR61400TJ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_9a35637e74d92148.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_9a35637e74d92148","ulid":"01M91W5E2ZP2C6MG4QR61400TJ","aliases":["op_9a35637e74d92148","01M91W5E2ZP2C6MG4QR61400TJ","op-9a35637e74d92148"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.383Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory","cryptography"],"topicIds":["secret-key-distillation","bound-entanglement","entanglement-distillation","local-operations-and-classical-communication"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E1D6X5EXMAG77QGJT2Z","01M1HME780V1V27MDXXVA3SCW5","01M2JD9V2CZDMZ405QE7W8J0J2"]},"title":"An untrusted repeater from individually undistillable links","status":"Unsolved","fields":["Quantum Information Theory","Cryptography"],"topics":["Secret-key distillation","Bound entanglement","Entanglement distillation","Local operations and classical communication"],"statement":"Can Alice and Bob generate secret key at a positive asymptotic rate through an untrusted repeater if neither link has distillable entanglement?\n\nLet $\\rho_{AC_1}$ and $\\sigma_{C_2B}$ be two different finite-dimensional link states satisfying\n\\begin{equation}\nE_D^{A:C_1}(\\rho)=E_D^{C_2:B}(\\sigma)=0.\n\\label{eq:p38-links}\n\\end{equation}\nHere $E_D$ allows two-way LOCC across the indicated cut. Alice, Charlie, and Bob may perform three-party LOCC on independent copies of $\\rho_{AC_1}\\otimes\\sigma_{C_2B}$. The rate is measured per input pair, and the key must be secret from Charlie's final registers, the public transcript, and the external purifying system.","source":"The question asks whether individual link undistillability suffices for the repeater obstruction proved under joint undistillability by Blakaj, Theurer and Horodecki \\sourcecite{ref:p38-bht26}{BHT26}. The untrusted quantum key repeater was studied by Bäuml and coauthors \\sourcecite{ref:p38-bchw15}{BCHW15}.","progress":["Blakaj, Theurer and Horodecki show in a preprint that the repeater rate vanishes if $E_D^{AB:C_1C_2}(\\rho\\otimes\\sigma)=0$. Their theorem rules out every pair of PPT link states \\sourcecite{ref:p38-bht26}{BHT26}."],"references":[{"key":"BHT26","label":"ref:p38-bht26","tex":"V. Blakaj, T. Theurer and K. Horodecki, ``Secret key cannot be repeated through jointly undistillable states,'' preprint (2026). \\href{https://arxiv.org/abs/2611.37916}{arXiv:2611.37916}."},{"key":"BCHW15","label":"ref:p38-bchw15","tex":"S. Bäuml, M. Christandl, K. Horodecki and A. Winter, ``Limitations on quantum key repeaters,'' \\emph{Nature Communications} \\textbf{6}, 6908 (2015). \\href{https://doi.org/10.1038/ncomms7908}{doi:10.1038/ncomms7908}."}],"comment":"The hypothesis in Eq.~\\eqref{eq:p38-links} concerns each link separately. A positive example would therefore have to permit entanglement distillation across $AB:C_1C_2$ when Alice and Bob are regarded as one party \\sourcecite{ref:p38-bht26}{BHT26}.","contributors":[]}}
---
## Source

The question asks whether individual link undistillability suffices for the repeater obstruction proved under joint undistillability by Blakaj, Theurer and Horodecki [BHT26](https://arxiv.org/abs/2611.37916). The untrusted quantum key repeater was studied by Bäuml and coauthors [BCHW15](https://doi.org/10.1038/ncomms7908).

## Progress

Blakaj, Theurer and Horodecki show in a preprint that the repeater rate vanishes if $E_D^{AB:C_1C_2}(\rho\otimes\sigma)=0$. Their theorem rules out every pair of PPT link states [BHT26](https://arxiv.org/abs/2611.37916).

## Comment

The hypothesis in Eq. (1) concerns each link separately. A positive example would therefore have to permit entanglement distillation across $AB:C_1C_2$ when Alice and Bob are regarded as one party [BHT26](https://arxiv.org/abs/2611.37916).

## References

**BHT26** V. Blakaj, T. Theurer and K. Horodecki, “Secret key cannot be repeated through jointly undistillable states,” preprint (2026). [arXiv:2611.37916](https://arxiv.org/abs/2611.37916).

**BCHW15** S. Bäuml, M. Christandl, K. Horodecki and A. Winter, “Limitations on quantum key repeaters,” *Nature Communications* **6**, 6908 (2015). [doi:10.1038/ncomms7908](https://doi.org/10.1038/ncomms7908).
