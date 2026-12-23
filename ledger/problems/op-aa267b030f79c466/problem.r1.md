---
id: "01MA3XWKDZH14X9AT0JG6A8A4Q"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T13:44:46.624Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-foundations","quantum-resource-theory"]
topicIds: ["quantum-steering","superactivation","quantum-separability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M2JD9V7470D2X37R3B59R2VX"]
title: "Steering from a fixed side with finitely many copies"
aliases: ["op-aa267b030f79c466","op_aa267b030f79c466","01MA3XWKDZH14X9AT0JG6A8A4Q"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_aa267b030f79c466.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_aa267b030f79c466","ulid":"01MA3XWKDZH14X9AT0JG6A8A4Q","aliases":["op_aa267b030f79c466","01MA3XWKDZH14X9AT0JG6A8A4Q","op-aa267b030f79c466"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T06:37:02.783Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-foundations","quantum-resource-theory"],"topicIds":["quantum-steering","superactivation","quantum-separability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M2JD9V7470D2X37R3B59R2VX"]},"title":"Steering from a fixed side with finitely many copies","status":"Unsolved","fields":["Quantum Foundations","Quantum Resource Theory"],"topics":["Quantum steering","Superactivation","Quantum separability"],"statement":"Can Alice steer Bob using finitely many copies of every entangled bipartite state when Alice is always the untrusted party?\n\nFix a state $\\rho_{AB}$ on finite dimensional systems. For an integer $n\\geq1$, Alice chooses a setting $x$ from a finite menu and performs a joint positive operator valued measurement $(M_{a\\mid x})_a$ on $A^{\\otimes n}$ with finitely many outcomes. All outcomes are retained. Bob's unnormalized conditional states are\n\\begin{equation}\n \\sigma_{a\\mid x}:=\\operatorname{Tr}_{A^{\\otimes n}}\\big[(M_{a\\mid x}\\otimes I)\\rho_{AB}^{\\otimes n}\\big].\n \\label{eq:aa26-assemblage}\n\\end{equation}\nSteering means that no probability measure $\\mu$, response probabilities $p(a\\mid x,\\lambda)$ and density operators $\\tau_\\lambda$ on $B^{\\otimes n}$ satisfy\n\\begin{equation}\n \\sigma_{a\\mid x}=\\int p(a\\mid x,\\lambda)\\tau_\\lambda\\,\\mathrm{d}\\mu(\\lambda)\n \\label{eq:aa26-hidden}\n\\end{equation}\nfor every setting and outcome. The copy count and menu may depend on the state.","source":"Quintino, Huber and Brunner ask about steering with many copies in Section VI of \\sourcecite{ref:aa26-qhb16}{QHB16}. The formulation in \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/188}{issue \\#188} fixes the direction from Alice to Bob.","progress":["Theorems 1 and 2 of Yu-Xuan Zhang's preprint \\sourcecite{ref:aa26-z26}{Z26} report that binary projective measurements suffice when Alice holds a qubit. For each finite cutoff there are entangled states on $\\mathbb C^2\\otimes\\mathbb C^4$ with positive definite partial transpose that admit hidden state models in both directions up to that cutoff. See \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/188}{issue \\#188}."],"references":[{"key":"QHB16","label":"ref:aa26-qhb16","tex":"M. T. Quintino, M. Huber and N. Brunner, ``Super-activation of quantum steering'' (2016). \\href{https://arxiv.org/abs/1610.01037}{arXiv:1610.01037}."},{"key":"Z26","label":"ref:aa26-z26","tex":"Yu-Xuan Zhang, ``Multicopy Steering from a Qubit'' (Zenodo preprint, 2026-12-14). \\href{https://doi.org/10.5281/zenodo.25195400}{doi:10.5281/zenodo.25195400}."}],"comment":"A negative answer requires one entangled state that admits a model for every finite copy count. The reported delay allows the state to vary with the cutoff. In the related Bell problem neither party is trusted.","contributors":[]}}
---
## Source

Quintino, Huber and Brunner ask about steering with many copies in Section VI of [QHB16](https://arxiv.org/abs/1610.01037). The formulation in [issue #188](https://github.com/Naixu-Guo/quantum-open-problems/issues/188) fixes the direction from Alice to Bob.

## Progress

Theorems 1 and 2 of Yu-Xuan Zhang’s preprint [Z26](https://doi.org/10.5281/zenodo.25195400) report that binary projective measurements suffice when Alice holds a qubit. For each finite cutoff there are entangled states on $\mathbb C^2\otimes\mathbb C^4$ with positive definite partial transpose that admit hidden state models in both directions up to that cutoff. See [issue #188](https://github.com/Naixu-Guo/quantum-open-problems/issues/188).

## Comment

A negative answer requires one entangled state that admits a model for every finite copy count. The reported delay allows the state to vary with the cutoff. In the related Bell problem neither party is trusted.

## References

**QHB16** M. T. Quintino, M. Huber and N. Brunner, “Super-activation of quantum steering” (2016). [arXiv:1610.01037](https://arxiv.org/abs/1610.01037).

**Z26** Yu-Xuan Zhang, “Multicopy Steering from a Qubit” (Zenodo preprint, 2026-12-14). [doi:10.5281/zenodo.25195400](https://doi.org/10.5281/zenodo.25195400).
