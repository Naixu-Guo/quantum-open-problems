---
id: "01M91W5E3SKVA3SYAD3H7GMAHY"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "editor-formulated"
posed: null
areaIds: ["quantum-information-theory","cryptography"]
topicIds: ["indefinite-causal-order","private-capacity","quantum-channel-structure","ppt-preserving-operations"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5E265YZ33WBYYYY3ZRR1","01M91W5DZW4E0R2W08QDN2B46M"]
title: "Minimum target dimension for a PPT quantum SWITCH with positive private capacity"
aliases: ["op-60e7d41045fb107c","op_60e7d41045fb107c","01M91W5E3SKVA3SYAD3H7GMAHY"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_60e7d41045fb107c.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_60e7d41045fb107c","ulid":"01M91W5E3SKVA3SYAD3H7GMAHY","aliases":["op_60e7d41045fb107c","01M91W5E3SKVA3SYAD3H7GMAHY","op-60e7d41045fb107c"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.409Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"editor-formulated","posed":null,"areaIds":["quantum-information-theory","cryptography"],"topicIds":["indefinite-causal-order","private-capacity","quantum-channel-structure","ppt-preserving-operations"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E265YZ33WBYYYY3ZRR1","01M91W5DZW4E0R2W08QDN2B46M"]},"title":"Minimum target dimension for a PPT quantum SWITCH with positive private capacity","status":"Unsolved","fields":["Quantum Information Theory","Cryptography"],"topics":["Indefinite causal order","Private capacity","Quantum channel structure","PPT-preserving operations"],"statement":"What is the smallest target dimension $d$ for which switching two independent uses of a single entanglement-breaking channel $\\mathcal E:M_d(\\mathbb C)\\to M_d(\\mathbb C)$ produces a PPT channel with positive unassisted private classical capacity, taking the answer to be $+\\infty$ if no such finite dimension exists?\n\nLet $\\{K_i\\}$ be Kraus operators for $\\mathcal E$ and prepare an independent control in $\\ket{+}:=(\\ket{0}+\\ket{1})/\\sqrt{2}$. Bob receives both the target $B$ and the control $C$. The resulting channel $\\mathcal S_{\\mathcal E,+}$ acts as\n\\begin{equation}\n\\begin{aligned}\n\\mathcal S_{\\mathcal E,+}(\\rho)&:=\\sum_{i,j}V_{ij}\\rho V_{ij}^{\\dagger},\\\\\nV_{ij}&:=\\frac{K_iK_j\\otimes\\ket{0}_C+K_jK_i\\otimes\\ket{1}_C}{\\sqrt{2}}.\n\\end{aligned}\n\\label{eq:p39-switch}\n\\end{equation}\nIts normalized Choi state must have positive partial transpose across $R:BC$, where $R$ is the input reference. The capacity $P(\\mathcal S_{\\mathcal E,+})$ is that of the unconditional channel.","source":"The question combines the quantum SWITCH construction of Chiribella and coauthors \\sourcecite{ref:p39-cbb21}{CBB21} with private communication through switched channels studied by Wu and coauthors \\sourcecite{ref:p39-wfm24}{WFM24}.","progress":["Chiribella and coauthors exhibit a zero-capacity channel whose two identical uses, placed in a coherent superposition of orders, enable perfect quantum communication \\sourcecite{ref:p39-cbb21}{CBB21}. Wu and coauthors study how the SWITCH can enhance private communication for the BB84 channel \\sourcecite{ref:p39-wfm24}{WFM24}.","Any example must have $d\\geq3$. For $d=2$, changing the control basis in Eq.~\\eqref{eq:p39-switch} to $\\ket{\\pm}:=(\\ket{0}\\pm\\ket{1})/\\sqrt{2}$ yields Kraus coefficients proportional to $K_iK_j+K_jK_i$ and $K_iK_j-K_jK_i$. Exchanging $i$ and $j$ preserves the first and negates the second, so the off-diagonal control blocks cancel in the sum. The Choi state is therefore a direct sum of two positive operators on the two-qubit system $RB$, with the control flag held by Bob. If the state is PPT across $R:BC$, each block is PPT across $R:B$ and hence separable by the two-qubit PPT criterion \\sourcecite{ref:p39-hhh96}{HHH96}. The locally flagged sum is then separable across $R:BC$. Thus the switched channel is entanglement breaking \\sourcecite{ref:p39-hsr03}{HSR03} and has zero private capacity."],"references":[{"key":"CBB21","label":"ref:p39-cbb21","tex":"G. Chiribella, M. Banik, S. S. Bhattacharya, T. Guha, M. Alimuddin, A. Roy, S. Saha, S. Agrawal and G. Kar, ``Indefinite causal order enables perfect quantum communication with zero capacity channels,'' \\emph{New Journal of Physics} \\textbf{23}, 033039 (2021). \\href{https://arxiv.org/abs/1810.10457}{arXiv:1810.10457}."},{"key":"WFM24","label":"ref:p39-wfm24","tex":"Z. Wu, J. Fullwood, Z. Ma, S. Zhou, Q. Zhao and G. Chiribella, ``General communication enhancement via the quantum switch,'' preprint (2024). \\href{https://arxiv.org/abs/2407.02726}{arXiv:2407.02726}."},{"key":"HHH96","label":"ref:p39-hhh96","tex":"M. Horodecki, P. Horodecki and R. Horodecki, ``Separability of mixed states: necessary and sufficient conditions,'' \\emph{Physics Letters A} \\textbf{223}, 1--8 (1996). \\href{https://arxiv.org/abs/quant-ph/9605038}{arXiv:quant-ph/9605038}."},{"key":"HSR03","label":"ref:p39-hsr03","tex":"M. Horodecki, P. W. Shor and M. B. Ruskai, ``Entanglement breaking channels,'' \\emph{Reviews in Mathematical Physics} \\textbf{15}, 629--641 (2003). \\href{https://doi.org/10.1142/S0129055X03001709}{doi:10.1142/S0129055X03001709}."}],"comment":"The PPT requirement applies to the entire target and control held by Bob. A private code must operate on the channel in Eq.~\\eqref{eq:p39-switch}, including every control outcome. The eavesdropper receives the full complementary output.","contributors":[]}}
---
## Source

The question combines the quantum SWITCH construction of Chiribella and coauthors [CBB21](https://arxiv.org/abs/1810.10457) with private communication through switched channels studied by Wu and coauthors [WFM24](https://arxiv.org/abs/2407.02726).

## Progress

Chiribella and coauthors exhibit a zero-capacity channel whose two identical uses, placed in a coherent superposition of orders, enable perfect quantum communication [CBB21](https://arxiv.org/abs/1810.10457). Wu and coauthors study how the SWITCH can enhance private communication for the BB84 channel [WFM24](https://arxiv.org/abs/2407.02726).

Any example must have $d\geq3$. For $d=2$, changing the control basis in Eq. (1) to $\ket{\pm}:=(\ket{0}\pm\ket{1})/\sqrt{2}$ yields Kraus coefficients proportional to $K_iK_j+K_jK_i$ and $K_iK_j-K_jK_i$. Exchanging $i$ and $j$ preserves the first and negates the second, so the off-diagonal control blocks cancel in the sum. The Choi state is therefore a direct sum of two positive operators on the two-qubit system $RB$, with the control flag held by Bob. If the state is PPT across $R:BC$, each block is PPT across $R:B$ and hence separable by the two-qubit PPT criterion [HHH96](https://doi.org/10.1016/S0375-9601\(96\)00706-2). The locally flagged sum is then separable across $R:BC$. Thus the switched channel is entanglement breaking [HSR03](https://doi.org/10.1142/S0129055X03001709) and has zero private capacity.

## Comment

The PPT requirement applies to the entire target and control held by Bob. A private code must operate on the channel in Eq. (1), including every control outcome. The eavesdropper receives the full complementary output.

## References

**CBB21** G. Chiribella, M. Banik, S. S. Bhattacharya, T. Guha, M. Alimuddin, A. Roy, S. Saha, S. Agrawal and G. Kar, “Indefinite causal order enables perfect quantum communication with zero capacity channels,” *New Journal of Physics* **23**, 033039 (2021). [arXiv:1810.10457](https://arxiv.org/abs/1810.10457).

**WFM24** Z. Wu, J. Fullwood, Z. Ma, S. Zhou, Q. Zhao and G. Chiribella, “General communication enhancement via the quantum switch,” preprint (2024). [arXiv:2407.02726](https://arxiv.org/abs/2407.02726).

**HHH96** M. Horodecki, P. Horodecki and R. Horodecki, “Separability of mixed states: necessary and sufficient conditions,” *Physics Letters A* **223**, 1–8 (1996). [arXiv:quant-ph/9605038](https://arxiv.org/abs/quant-ph/9605038).

**HSR03** M. Horodecki, P. W. Shor and M. B. Ruskai, “Entanglement breaking channels,” *Reviews in Mathematical Physics* **15**, 629–641 (2003). [doi:10.1142/S0129055X03001709](https://doi.org/10.1142/S0129055X03001709).
