---
id: "01M2M9FB6ZWP4KA207XNSVBXXB"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-31T07:37:57.022Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-resource-theory"]
topicIds: ["quantum-magic","resource-conversion","one-shot-and-finite-blocklength-bounds"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M1Q787QRD6APNHX659G4CTEF"]
title: "Optimal universal eight-copy concentration to a CCZ state"
aliases: ["op-bc61eaba5c332fec","op_bc61eaba5c332fec","01M2M9FB6ZWP4KA207XNSVBXXB"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_bc61eaba5c332fec.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_bc61eaba5c332fec","ulid":"01M2M9FB6ZWP4KA207XNSVBXXB","aliases":["op_bc61eaba5c332fec","01M2M9FB6ZWP4KA207XNSVBXXB","op-bc61eaba5c332fec"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-16T05:01:47.615Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["quantum-magic","resource-conversion","one-shot-and-finite-blocklength-bounds"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M1Q787QRD6APNHX659G4CTEF"]},"title":"Optimal universal eight-copy concentration to a CCZ state","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Quantum magic","Resource conversion","One-shot and finite-blocklength bounds"],"statement":"What is the optimal success probability for a fixed catalyst-free stabilizer protocol that converts eight copies of an arbitrary unknown pure qubit into an exact $|CCZ\\rangle$ state?\n\nLet $\\mathcal U_8$ be the fixed protocols built from stabilizer ancillas, Clifford unitaries, Pauli measurements, classical feedforward, and discarding, chosen independently of the input, whose accepted branches map $\\psi^{\\otimes8}$ exactly to\n\n\\begin{equation}\n|CCZ\\rangle=2^{-3/2}\\sum_{x\\in\\{0,1\\}^3}(-1)^{x_1x_2x_3}|x\\rangle.\n\\label{eq:bc61-1}\n\\end{equation}\n\nAcceptance may be zero on stabilizer inputs, and no magic catalyst is allowed. For a pure-state Bloch vector $(x,y,z)$, define $p_8^*(\\psi)=\\sup_{\\Lambda\\in\\mathcal U_8}p_\\Lambda(\\psi)$ and $m_3(\\psi)=(1-x^6-y^6-z^6)/2$. The original candidate for the optimum was\n\n\\begin{equation}\np_8^*(\\psi)=\\frac23m_3(\\psi)\n\\label{eq:bc61-2}\n\\end{equation}\n\nThe target is the exact value of $p_8^*(\\psi)$ for every pure input $\\psi$.\nEquation~\\eqref{eq:bc61-2} has been ruled out for nonstabilizer inputs.","source":"Rizzo and Leone left the optimal success probability for eight copies open\n\\sourcecite{ref:bc61-rizzo26}{Rizzo26}. The success probability is optimized over protocols that work for every pure qubit input.","progress":["Rizzo and Leone established\n\n\\begin{equation}\n\\frac23m_3(\\psi)\\leq p_8^*(\\psi)\\leq\\frac76m_3(\\psi)\n\\label{eq:bc61-3}\n\\end{equation}\n\nand left the tightness of the lower bound open\n\\sourcecite{ref:bc61-rizzo26}{Rizzo26}.","In \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/121}{issue \\#121}, Yuxuan Zhang gives a fixed protocol with nine accepted branches. Each produces the exact CCZ state, and their probabilities sum to $m_3(\\psi)$. Theorem~1 and Corollary~7 of \\sourcecite{ref:bc61-zha26}{Zha26} give $m_3(\\psi)\\leq p_8^*(\\psi)\\leq \\tfrac76 m_3(\\psi)$. Since $m_3(\\psi)>0$ for every nonstabilizer input, this disproves Eq.~\\eqref{eq:bc61-2} for all such inputs."],"references":[{"key":"Zurel26","label":"ref:bc61-zurel26","tex":"M. Zurel, S. Jana, and N. de Silva, \\emph{High-threshold magic state distillation with quantum quadratic residue codes}, \\href{https://arxiv.org/html/2603.18560v1}{arXiv:2603.18560v1}, March 19, 2026. Introduction explicitly states the open conjectures; Sections 4.2–4.3 give the new constructions."},{"key":"Fang26","label":"ref:bc61-fang26","tex":"K. Fang and Z.-W. Liu, \\emph{One-shot distillation with constant overhead using catalysts}, Nature Communications 17, 6010 (2026); \\href{https://arxiv.org/html/2410.14547v3}{arXiv:2410.14547v3}, September 2, 2026. See Definitions 1–2 and Theorem 7."},{"key":"Rizzo26","label":"ref:bc61-rizzo26","tex":"J. Rizzo and L. Leone, \\emph{Universal magic state concentration}, \\href{https://arxiv.org/abs/2608.13376v1}{arXiv:2608.13376v1}, August 13, 2026. See Theorem 7, Proposition 3, and the intervening optimality discussion."},{"key":"Zha26","label":"ref:bc61-zha26","tex":"Yuxuan Zhang, ``Eight-copy universal CCZ concentration beyond the two-thirds candidate optimum'' (Zenodo manuscript collection v1.2, 2026-09-29. \\href{https://zenodo.org/records/23032999/files/eight-copy-ccz-concentration.pdf}{Manuscript}). \\href{https://doi.org/10.5281/zenodo.23032999}{doi:10.5281/zenodo.23032999}."}],"comment":"The bounds coincide at zero for the six stabilizer states. For nonstabilizer inputs, the exact optimum remains open. Any protocol improving the lower bound must still produce the target in Eq.~\\eqref{eq:bc61-1} whenever it accepts. The protocol must use only stabilizer operations, without a magic catalyst \\sourcecite{ref:bc61-zurel26}{Zurel26}, \\sourcecite{ref:bc61-fang26}{Fang26}.","contributors":[]}}
---
## Source

Rizzo and Leone left the optimal success probability for eight copies open [Rizzo26](https://arxiv.org/abs/2608.13376v1). The success probability is optimized over protocols that work for every pure qubit input.

## Progress

Rizzo and Leone established

$$
\frac23m_3(\psi)\leq p_8^*(\psi)\leq\frac76m_3(\psi)
\tag{3}
$$

and left the tightness of the lower bound open [Rizzo26](https://arxiv.org/abs/2608.13376v1).

In [issue #121](https://github.com/Naixu-Guo/quantum-open-problems/issues/121), Yuxuan Zhang gives a fixed protocol with nine accepted branches. Each produces the exact CCZ state, and their probabilities sum to $m_3(\psi)$. Theorem 1 and Corollary 7 of [Zha26](https://doi.org/10.5281/zenodo.23032999) give $m_3(\psi)\leq p_8^*(\psi)\leq \tfrac76 m_3(\psi)$. Since $m_3(\psi)>0$ for every nonstabilizer input, this disproves Eq. (2) for all such inputs.

## Comment

The bounds coincide at zero for the six stabilizer states. For nonstabilizer inputs, the exact optimum remains open. Any protocol improving the lower bound must still produce the target in Eq. (1) whenever it accepts. The protocol must use only stabilizer operations, without a magic catalyst [Zurel26](https://arxiv.org/abs/2603.18560v1), [Fang26](https://arxiv.org/abs/2410.14547v3).

## References

**Zurel26** M. Zurel, S. Jana, and N. de Silva, *High-threshold magic state distillation with quantum quadratic residue codes*, [arXiv:2603.18560v1](https://arxiv.org/html/2603.18560v1), March 19, 2026. Introduction explicitly states the open conjectures; Sections 4.2–4.3 give the new constructions.

**Fang26** K. Fang and Z.-W. Liu, *One-shot distillation with constant overhead using catalysts*, Nature Communications 17, 6010 (2026); [arXiv:2410.14547v3](https://arxiv.org/html/2410.14547v3), September 2, 2026. See Definitions 1–2 and Theorem 7.

**Rizzo26** J. Rizzo and L. Leone, *Universal magic state concentration*, [arXiv:2608.13376v1](https://arxiv.org/abs/2608.13376v1), August 13, 2026. See Theorem 7, Proposition 3, and the intervening optimality discussion.

**Zha26** Yuxuan Zhang, “Eight-copy universal CCZ concentration beyond the two-thirds candidate optimum” (Zenodo manuscript collection v1.2, 2026-09-29. [Manuscript](https://zenodo.org/records/23032999/files/eight-copy-ccz-concentration.pdf)). [doi:10.5281/zenodo.23032999](https://doi.org/10.5281/zenodo.23032999).
