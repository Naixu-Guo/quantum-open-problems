---
id: "01MA4T967TJ3D813CT071JFSKN"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T14:59:43.253Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-capacity","additivity-and-regularization"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "A fixed quantum channel whose capacity is never attained at finite blocklength"
aliases: ["op-bbe522319a1a57c5","op_bbe522319a1a57c5","01MA4T967TJ3D813CT071JFSKN"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_bbe522319a1a57c5.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_bbe522319a1a57c5","ulid":"01MA4T967TJ3D813CT071JFSKN","aliases":["op_bbe522319a1a57c5","01MA4T967TJ3D813CT071JFSKN","op-bbe522319a1a57c5"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.386Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-capacity","additivity-and-regularization"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"A fixed quantum channel whose capacity is never attained at finite blocklength","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum capacity","Additivity and regularization"],"statement":"Does there exist a single finite-dimensional memoryless quantum channel $\\mathcal{N}$ for\nwhich $a_n<Q(\\mathcal{N})$ for every finite $n\\geq1$? Let $\\mathcal{N}$ be completely\npositive and trace preserving and let $\\mathcal{E}$ be the complementary output of a fixed\nisometric dilation. Define $a_n:=n^{-1}\\max_\\rho[S(\\mathcal{N}^{\\otimes\nn}(\\rho))-S(\\mathcal{E}^{\\otimes n}(\\rho))]$ over all states of the $n$ inputs jointly.\nHere $S(\\sigma):=-\\operatorname{Tr}\\sigma\\log_2\\sigma$ is entropy in bits, and the\nunassisted quantum capacity in qubits per use is $Q(\\mathcal{N}):=\\sup_{m\\geq1}a_m$.","source":"Section 1 and the conclusion of \\sourcecite{ref:1a57c5-source1}{IGA+26} identify the\nfixed-channel unassisted case. The distinction from a uniform algorithm is discussed in\nthe introduction of \\sourcecite{ref:1a57c5-source2}{Xia26}.","progress":["The blocklength dependence discussed in \\sourcecite{ref:1a57c5-source1}{IGA+26} allows the\nchannel to vary. Corollary 10 of \\sourcecite{ref:1a57c5-source2}{Xia26} reports\nuncomputability of quantum capacity for general channel input."],"references":[{"key":"IGA+26","label":"ref:1a57c5-source1","tex":"S. Iyer, S. Ghosal, R. G. Ahmed, A. Meiburg, and G. Smith,\n  “Symmetric-Side Channels, Fisher Informations and Dimensionality,” (2026).\n  \\href{https://arxiv.org/abs/2612.21041v1}{arXiv:2612.21041v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.21041}{doi:10.48550/arXiv.2612.21041}."},{"key":"Xia26","label":"ref:1a57c5-source2","tex":"M. Xiao,\n  “The uncomputability of quantum capacity,” (2026).\n  \\href{https://arxiv.org/abs/2612.19998v1}{arXiv:2612.19998v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.19998}{doi:10.48550/arXiv.2612.19998}."}],"comment":"The \\href{https://qiqc-op.com/problem/op_3ea0de34a1fe6e0b/}{universal truncation problem}\nconcerns a common bound across channels. Here a negative answer allows a different finite\nattaining length for each channel with no requirement of a uniform algorithm.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

Section 1 and the conclusion of [IGA+26](https://doi.org/10.48550/arXiv.2612.21041) identify the fixed-channel unassisted case. The distinction from a uniform algorithm is discussed in the introduction of [Xia26](https://doi.org/10.48550/arXiv.2612.19998).

## Progress

The blocklength dependence discussed in [IGA+26](https://doi.org/10.48550/arXiv.2612.21041) allows the channel to vary. Corollary 10 of [Xia26](https://doi.org/10.48550/arXiv.2612.19998) reports uncomputability of quantum capacity for general channel input.

## Comment

The [universal truncation problem](https://qiqc-op.com/problem/op_3ea0de34a1fe6e0b/) concerns a common bound across channels. Here a negative answer allows a different finite attaining length for each channel with no requirement of a uniform algorithm.

## References

**IGA+26** S. Iyer, S. Ghosal, R. G. Ahmed, A. Meiburg, and G. Smith, “Symmetric-Side Channels, Fisher Informations and Dimensionality,” (2026). [arXiv:2612.21041v1](https://arxiv.org/abs/2612.21041v1). [doi:10.48550/arXiv.2612.21041](https://doi.org/10.48550/arXiv.2612.21041).

**Xia26** M. Xiao, “The uncomputability of quantum capacity,” (2026). [arXiv:2612.19998v1](https://arxiv.org/abs/2612.19998v1). [doi:10.48550/arXiv.2612.19998](https://doi.org/10.48550/arXiv.2612.19998).
