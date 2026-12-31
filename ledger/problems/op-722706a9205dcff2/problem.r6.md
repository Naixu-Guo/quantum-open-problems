---
id: "01M22MSWB2Y2FYAA13A3SJEVZ6"
type: "Problem"
schemaVersion: "1.0"
revision: 6
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-23T08:13:56.914Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: "2025-12-29"
areaIds: ["quantum-many-body-theory","quantum-information-theory"]
topicIds: ["quantum-channel-structure","open-quantum-systems"]
keywords: ["random-unitary decomposition","mixed unitarity","quantum dynamical semigroup","first mixed-unitary time","eventual mixed-unitary time"]
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Loss of mixed unitarity after a positive time in a quantum dynamical semigroup"
aliases: ["op-722706a9205dcff2","op_722706a9205dcff2","01M22MSWB2Y2FYAA13A3SJEVZ6"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_722706a9205dcff2.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_722706a9205dcff2","ulid":"01M22MSWB2Y2FYAA13A3SJEVZ6","aliases":["op_722706a9205dcff2","01M22MSWB2Y2FYAA13A3SJEVZ6","op-722706a9205dcff2"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-09T08:33:27.394Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":"2025-12-29","areaIds":["quantum-many-body-theory","quantum-information-theory"],"topicIds":["quantum-channel-structure","open-quantum-systems"],"keywords":["random-unitary decomposition","mixed unitarity","quantum dynamical semigroup","first mixed-unitary time","eventual mixed-unitary time"],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Loss of mixed unitarity after a positive time in a quantum dynamical semigroup","status":"Solved","fields":["Quantum Many-Body Theory","Quantum Information Theory"],"topics":["Quantum channel structure","Open quantum systems"],"statement":"Does there exist a norm-continuous semigroup $(\\Phi_t)_{t\\geq0}$ of\nunital completely positive trace-preserving maps on $\\mathcal L(\\mathbb C^d)$,\nfor some finite integer $d\\geq3$, such that $\\Phi_s$ is mixed unitary and\n$\\Phi_t$ is not mixed unitary for some $0<s<t$?\nHere $\\Phi_0=\\operatorname{id}$ and $\\Phi_{u+v}=\\Phi_u\\circ\\Phi_v$ for\n$u,v\\geq0$. A map $\\Psi$ is mixed unitary if it admits\n\\begin{equation}\n  \\Psi(X)=\\sum_{j=1}^{N}p_j U_j XU_j^\\dagger,\n  \\qquad p_j\\geq0,\\qquad\\sum_{j=1}^{N}p_j=1,\n  \\label{eq:72270-mixed-unitary}\n\\end{equation}\nfor every $X\\in\\mathcal L(\\mathbb C^d)$, where $N$ is finite and the\n$U_j$ in Eq.~\\eqref{eq:72270-mixed-unitary} are unitary.","source":"Bhat and Devendra explicitly ask whether the first positive mixed-unitary\ntime can precede the eventual threshold; see the unnumbered remark after\nTheorem~5.4, p.~21 of version~3 \\sourcecite{ref:72270-bhat}{BD26}.","progress":["Every such semigroup is mixed unitary at all sufficiently large times\n(Theorem~4.12). Unless it is mixed unitary at every time, Theorem~5.4 gives\na first positive mixed-unitary time $t_0$ and the least eventual threshold\n$t_1\\geq t_0$. The authors leave $t_0<t_1$ open\n\\sourcecite{ref:72270-bhat}{BD26}.","Historical GitHub report (2026-09-16): Yuxuan Zhang (GitHub: yuxuanzhang1995) reported a candidate qutrit semigroup exhibiting loss of mixed unitarity between two positive times. \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/75}{Issue \\#75}.","Theorem 1 of Zhang \\sourcecite{ref:72270-zha26}{Zha26} gives a single unital qutrit Lindblad generator whose channel is mixed unitary at $2\\pi/\\sqrt{3601}$ and fails to be mixed unitary at $3\\pi/\\sqrt{3601}$."],"references":[{"key":"BD26","label":"ref:72270-bhat","tex":"B. V. Rajarama Bhat and R. Devendra, ``On regions of mixed unitarity\nfor semigroups of unital quantum channels,'' arXiv preprint (2025),\nversion~3 revised 9 September 2026.\n\\href{https://doi.org/10.48550/arXiv.2512.23598}{doi:10.48550/arXiv.2512.23598};\n\\href{https://arxiv.org/abs/2512.23598v3}{arXiv:2512.23598v3}."},{"key":"Zha26","label":"ref:72270-zha26","tex":"Yuxuan Zhang, ``Loss of Mixed Unitarity after a Positive Time in an Explicit Qutrit Semigroup'' (Zenodo manuscript collection v1.0, 2026-09-26. \\href{https://zenodo.org/records/22969546/files/mixed-unitarity-semigroup.pdf}{Manuscript}). \\href{https://doi.org/10.5281/zenodo.22969546}{doi:10.5281/zenodo.22969546}."}],"comment":"The two positive times belong to one semigroup. Mixed unitarity at one strictly positive time therefore need not persist at later times."}}
---
## Source

Bhat and Devendra explicitly ask whether the first positive mixed-unitary time can precede the eventual threshold; see the unnumbered remark after Theorem 5.4, p. 21 of version 3 [BD26](https://doi.org/10.48550/arXiv.2512.23598).

## Progress

Every such semigroup is mixed unitary at all sufficiently large times (Theorem 4.12). Unless it is mixed unitary at every time, Theorem 5.4 gives a first positive mixed-unitary time $t_0$ and the least eventual threshold $t_1\geq t_0$. The authors leave $t_0<t_1$ open [BD26](https://doi.org/10.48550/arXiv.2512.23598).

Historical GitHub report (2026-09-16): Yuxuan Zhang (GitHub: yuxuanzhang1995) reported a candidate qutrit semigroup exhibiting loss of mixed unitarity between two positive times. [Issue #75](https://github.com/Naixu-Guo/quantum-open-problems/issues/75).

Theorem 1 of Zhang [Zha26](https://doi.org/10.5281/zenodo.22969546) gives a single unital qutrit Lindblad generator whose channel is mixed unitary at $2\pi/\sqrt{3601}$ and fails to be mixed unitary at $3\pi/\sqrt{3601}$.

## Comment

The two positive times belong to one semigroup. Mixed unitarity at one strictly positive time therefore need not persist at later times.

## References

**BD26** B. V. Rajarama Bhat and R. Devendra, “On regions of mixed unitarity for semigroups of unital quantum channels,” arXiv preprint (2025), version 3 revised 9 September 2026. [doi:10.48550/arXiv.2512.23598](https://doi.org/10.48550/arXiv.2512.23598); [arXiv:2512.23598v3](https://arxiv.org/abs/2512.23598v3).

**Zha26** Yuxuan Zhang, “Loss of Mixed Unitarity after a Positive Time in an Explicit Qutrit Semigroup” (Zenodo manuscript collection v1.0, 2026-09-26. [Manuscript](https://zenodo.org/records/22969546/files/mixed-unitarity-semigroup.pdf)). [doi:10.5281/zenodo.22969546](https://doi.org/10.5281/zenodo.22969546).
