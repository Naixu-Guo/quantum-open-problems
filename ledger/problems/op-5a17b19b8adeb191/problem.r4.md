---
id: "01M2JDA57BVAQNFNPGMHV6S9XQ"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-23T08:13:56.914Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-algorithms"]
topicIds: ["clifford-hierarchy"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M2JDA59FJ4PBBZ0VJ1QN5PN2"]
title: "Smallest qubit number for a non-semi-Clifford third-level gate"
aliases: ["op-5a17b19b8adeb191","op_5a17b19b8adeb191","01M2JDA57BVAQNFNPGMHV6S9XQ"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_5a17b19b8adeb191.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_5a17b19b8adeb191","ulid":"01M2JDA57BVAQNFNPGMHV6S9XQ","aliases":["op_5a17b19b8adeb191","01M2JDA57BVAQNFNPGMHV6S9XQ","op-5a17b19b8adeb191"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-15T11:30:23.083Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["clifford-hierarchy"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M2JDA59FJ4PBBZ0VJ1QN5PN2"]},"title":"Smallest qubit number for a non-semi-Clifford third-level gate","status":"Solved","fields":["Quantum Algorithms"],"topics":["Clifford hierarchy"],"statement":"What is the smallest number of qubits on which the third level of the\nClifford hierarchy contains a gate that is not semi-Clifford?  For $n\\geq1$\nqubits, let $\\mathcal{P}_n$ be the Pauli group with arbitrary global phases,\nconsisting of the operators $e^{i\\theta}P_1\\otimes\\cdots\\otimes P_n$ with\n$\\theta\\in\\mathbb{R}$ and $P_j\\in\\{I,X,Y,Z\\}$, and define the Clifford\nhierarchy recursively by\n\\begin{equation}\n  \\mathcal{C}_1(n):=\\mathcal{P}_n,\n  \\qquad\n  \\mathcal{C}_{k+1}(n):=\n  \\bigl\\{U\\in U(2^n):UPU^\\dagger\\in\\mathcal{C}_k(n)\n  \\ \\text{for every}\\ P\\in\\mathcal{P}_n\\bigr\\},\n  \\qquad k\\geq1.\n  \\label{eq:5a17-hierarchy}\n\\end{equation}\nThus $\\mathcal{C}_2(n)$ is the Clifford group.  A unitary is \\emph{semi-Clifford}\nwhen it can be written as $C_LDC_R$ with $C_L,C_R\\in\\mathcal{C}_2(n)$ and $D$\ndiagonal in the computational basis; let $\\mathrm{SC}(n)$ denote the set of such\nunitaries.  The quantity sought is\n\\begin{equation}\n  n_{\\min}:=\\min\\bigl\\{n\\geq1:\n  \\mathcal{C}_3(n)\\setminus\\mathrm{SC}(n)\\neq\\varnothing\\bigr\\},\n  \\label{eq:5a17-nmin}\n\\end{equation}\nwhere $\\mathcal{C}_3(n)$ is the third level in Eq.~\\eqref{eq:5a17-hierarchy}.\nThe known results give $n_{\\min}\\in\\{5,6,7\\}$.  A complete answer determines\nthe value of $n_{\\min}$ in Eq.~\\eqref{eq:5a17-nmin}; equivalently, it decides\nfor $n=5$ and for $n=6$ whether every gate in $\\mathcal{C}_3(n)$ is\nsemi-Clifford.","source":"Zeng, Chen, and Chuang conjectured that every third-level gate is\nsemi-Clifford and proved it for at most three qubits\n\\sourcecite{ref:5a17-zcc08}{ZCC08}; Beigi and Shor reported the seven-qubit\ncounterexample of Gottesman and Mochon \\sourcecite{ref:5a17-bs10}{BS10}.\nAnderson and Connelly identified four qubits as the smallest case in which the\nstructure of the third level was not fully known, and settled it\n\\sourcecite{ref:5a17-ac25}{AC25}.  He, Robitaille, and Tan state explicitly, in\nSection~2.1 (page~2:6) of the TQC 2026 version, that it is an open problem\nwhether a third-level gate on five or six qubits can fail to be semi-Clifford\n\\sourcecite{ref:5a17-hrt26}{HRT26}.  Eq.~\\eqref{eq:5a17-nmin} restates that\nexplicit question as the determination of the least such number of qubits.","progress":["Zeng, Chen, and Chuang proved that every gate of every level is\n  semi-Clifford on one or two qubits (Theorem~1) and that every third-level gate\n  on three qubits is semi-Clifford (Theorem~2, by exhaustive computation), while\n  for every level $k\\geq4$ some three-qubit gates are not semi-Clifford\n  (Theorem~3):\n  \\begin{equation}\n    \\mathcal{C}_3(n)\\subseteq\\mathrm{SC}(n)\\quad(1\\leq n\\leq3),\n    \\qquad\n    \\mathcal{C}_k(3)\\not\\subseteq\\mathrm{SC}(3)\\quad(k\\geq4).\n    \\label{eq:5a17-zcc}\n  \\end{equation}\n  The left part of Eq.~\\eqref{eq:5a17-zcc} gives $n_{\\min}\\geq4$.  Together with\n  the two-qubit theorem, the right part shows that the analogue of $n_{\\min}$\n  at every level $k\\geq4$ equals three, so the third level is the only level at\n  which this threshold is undetermined \\sourcecite{ref:5a17-zcc08}{ZCC08}.","Beigi and Shor reported, in Section~1.1, a seven-qubit construction of\n  Gottesman and Mochon: a product of three controlled-swap gates and four doubly\n  controlled $Z$ gates that lies in $\\mathcal{C}_3(7)$ but is not semi-Clifford.\n  Hence\n  \\begin{equation}\n    \\mathcal{C}_3(7)\\setminus\\mathrm{SC}(7)\\neq\\varnothing,\n    \\qquad\n    n_{\\min}\\leq7.\n    \\label{eq:5a17-seven}\n  \\end{equation}\n  Their Theorem~1.1 shows that every third-level gate is generalized\n  semi-Clifford \\sourcecite{ref:5a17-bs10}{BS10}; by Proposition~2 of\n  \\sourcecite{ref:5a17-zcc08}{ZCC08}, such a gate factors as $C_L\\Pi DC_R$ with\n  Clifford gates $C_L,C_R$, a computational-basis permutation $\\Pi$, and a\n  diagonal $D$.  For a gate in $\\mathcal{C}_3(n)\\setminus\\mathrm{SC}(n)$, the\n  permutation $\\Pi$ in such a factorization cannot be a Clifford gate.","Anderson and Connelly proved, in Section~4 of a 2025 preprint, that\n  every four-qubit third-level gate is semi-Clifford, so that, with\n  Eqs.~\\eqref{eq:5a17-zcc} and~\\eqref{eq:5a17-seven},\n  \\begin{equation}\n    \\mathcal{C}_3(4)\\subseteq\\mathrm{SC}(4),\n    \\qquad\n    n_{\\min}\\in\\{5,6,7\\}.\n    \\label{eq:5a17-four}\n  \\end{equation}\n  The proof starts from the generalized semi-Clifford form, uses the\n  classification of four-bit permutations into affine equivalence classes (only\n  one class, containing the Toffoli gate, lies in the third level but not the\n  Clifford group), reduces the diagonal factor to finitely many equivalence\n  classes, and checks every remaining class by computer (Algorithm~1).  The\n  authors remark that the approach might settle five qubits with ample\n  computational resources, whereas six qubits likely requires further\n  theoretical reductions \\sourcecite{ref:5a17-ac25}{AC25}.","He, Robitaille, and Tan characterized the permutation gates in the third\n  level.  In Appendix~A of the full version they prove that every third-level\n  permutation gate on at most six qubits is semi-Clifford, and that seven is the\n  least number of qubits carrying a non-semi-Clifford third-level permutation\n  gate (Theorem~A.6):\n  \\begin{equation}\n    \\mathcal{C}_3(n)\\cap\\mathrm{Perm}(2^n)\\subseteq\\mathrm{SC}(n)\n    \\qquad(n\\leq6),\n    \\label{eq:5a17-perm}\n  \\end{equation}\n  where $\\mathrm{Perm}(2^n)$ denotes the computational-basis permutation\n  matrices.  Their seven-qubit permutation $U_3$ is Clifford-conjugate to the\n  Gottesman--Mochon gate (Proposition~5.8), and their Lemma~A.3 shows that\n  $U\\otimes I$ is not semi-Clifford whenever $U$ is not, so\n  $\\mathcal{C}_3(n)\\setminus\\mathrm{SC}(n)\\neq\\varnothing$ for every\n  $n\\geq n_{\\min}$.  Eq.~\\eqref{eq:5a17-perm} does not cover general gates: by\n  their Corollary~3.9, every third-level gate has the form $C_L\\pi DC_R$ with\n  Clifford gates $C_L,C_R$, a permutation gate $\\pi\\in\\mathcal{C}_3(n)$, and a\n  diagonal $D$, so a counterexample on five or six qubits would have to arise\n  from such a product in which $\\pi$ alone is semi-Clifford.  The TQC 2026\n  version states in Section~2.1 that the five- and six-qubit cases remain open\n  \\sourcecite{ref:5a17-hrt26}{HRT26}.","De Silva and Lautsch constructed, in a preliminary preprint of\n  10 September 2026, a five-qubit gate $V$, a product of two singly controlled\n  Clifford gates, with (Theorem~8.1)\n  \\begin{equation}\n    V\\in\\mathcal{C}_5(5)\\setminus\\mathcal{C}_4(5),\n    \\qquad\n    V\\ \\text{is not generalized semi-Clifford}.\n    \\label{eq:5a17-fifth}\n  \\end{equation}\n  Tensoring with identities gives such gates in $\\mathcal{C}_k(n)$ for all\n  $n\\geq5$ and $k\\geq5$, and $V^\\dagger$ lies in no level of the hierarchy\n  (Theorem~8.2) \\sourcecite{ref:5a17-dsl26}{dSL26}.  Since every third-level\n  gate is generalized semi-Clifford \\sourcecite{ref:5a17-bs10}{BS10} and\n  $V\\notin\\mathcal{C}_4(5)\\supseteq\\mathcal{C}_3(5)$,\n  Eq.~\\eqref{eq:5a17-fifth} has no bearing on $n_{\\min}$.","Theorem 1 of Zhang \\sourcecite{ref:5a17-zha26}{Zha26} (\\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/119}{issue \\#119}) proves that every third-level gate on at most six qubits is semi-Clifford, covering the two remaining sizes of five and six qubits."],"references":[{"key":"ZCC08","label":"ref:5a17-zcc08","tex":"B. Zeng, X. Chen, and I. L. Chuang, ``Semi-Clifford operations, structure of\n  $\\mathcal{C}_k$ hierarchy, and gate complexity for fault-tolerant quantum\n  computation,'' \\emph{Physical Review A} \\textbf{77}, 042313 (2008).\n  \\href{https://doi.org/10.1103/PhysRevA.77.042313}{doi:10.1103/PhysRevA.77.042313};\n  \\href{https://arxiv.org/abs/0712.2084}{arXiv:0712.2084}."},{"key":"BS10","label":"ref:5a17-bs10","tex":"S. Beigi and P. W. Shor, ``$\\mathcal{C}_3$, semi-Clifford and generalized\n  semi-Clifford operations,'' \\emph{Quantum Information and Computation}\n  \\textbf{10}, 41--59 (2010).\n  \\href{https://doi.org/10.26421/QIC10.1-2-4}{doi:10.26421/QIC10.1-2-4};\n  \\href{https://arxiv.org/abs/0810.5108}{arXiv:0810.5108}."},{"key":"AC25","label":"ref:5a17-ac25","tex":"J. T. Anderson and A. Connelly, ``Affine equivalence in the Clifford\n  hierarchy,'' arXiv preprint (2025).\n  \\href{https://doi.org/10.48550/arXiv.2507.14370}{doi:10.48550/arXiv.2507.14370};\n  \\href{https://arxiv.org/abs/2507.14370}{arXiv:2507.14370}."},{"key":"HRT26","label":"ref:5a17-hrt26","tex":"Z. He, L. Robitaille, and X. Tan, ``Characterization of permutation gates in\n  the third level of the Clifford hierarchy,'' in \\emph{21st Conference on the\n  Theory of Quantum Computation, Communication and Cryptography (TQC 2026)},\n  LIPIcs \\textbf{389}, 2:1--2:17 (2026); full version arXiv:2510.04993.\n  \\href{https://doi.org/10.4230/LIPIcs.TQC.2026.2}{doi:10.4230/LIPIcs.TQC.2026.2};\n  \\href{https://arxiv.org/abs/2510.04993}{arXiv:2510.04993}."},{"key":"dSL26","label":"ref:5a17-dsl26","tex":"N. de Silva and O. Lautsch, ``The generalised semi-Clifford conjecture is\n  false,'' arXiv preprint, preliminary draft (2026).\n  \\href{https://doi.org/10.48550/arXiv.2609.11903}{doi:10.48550/arXiv.2609.11903};\n  \\href{https://arxiv.org/abs/2609.11903}{arXiv:2609.11903}."},{"key":"Zha26","label":"ref:5a17-zha26","tex":"Yuxuan Zhang, ``Third-level Clifford-hierarchy gates on at most six qubits are semi-Clifford'' (Zenodo manuscript collection v1.2, 2026-09-29. \\href{https://zenodo.org/records/23032999/files/semi-clifford-six-qubits.pdf}{Manuscript}). \\href{https://doi.org/10.5281/zenodo.23032999}{doi:10.5281/zenodo.23032999}."}],"comment":"The known seven-qubit counterexample therefore has the smallest possible size. The \\href{https://qiqc-op.com/problem/op_cdd1f718ccfbccf6/}{two-qudit question} concerns odd prime local dimension and higher levels.","contributors":[]}}
---
## Source

Zeng, Chen, and Chuang conjectured that every third-level gate is semi-Clifford and proved it for at most three qubits [ZCC08](https://doi.org/10.1103/PhysRevA.77.042313); Beigi and Shor reported the seven-qubit counterexample of Gottesman and Mochon [BS10](https://doi.org/10.26421/QIC10.1-2-4). Anderson and Connelly identified four qubits as the smallest case in which the structure of the third level was not fully known, and settled it [AC25](https://doi.org/10.48550/arXiv.2507.14370). He, Robitaille, and Tan state explicitly, in Section 2.1 (page 2:6) of the TQC 2026 version, that it is an open problem whether a third-level gate on five or six qubits can fail to be semi-Clifford [HRT26](https://doi.org/10.4230/LIPIcs.TQC.2026.2). Eq. (2) restates that explicit question as the determination of the least such number of qubits.

## Progress

Zeng, Chen, and Chuang proved that every gate of every level is semi-Clifford on one or two qubits (Theorem 1) and that every third-level gate on three qubits is semi-Clifford (Theorem 2, by exhaustive computation), while for every level $k\geq4$ some three-qubit gates are not semi-Clifford (Theorem 3):

$$
\mathcal{C}_3(n)\subseteq\mathrm{SC}(n)\quad(1\leq n\leq3),
 \qquad
 \mathcal{C}_k(3)\not\subseteq\mathrm{SC}(3)\quad(k\geq4).
 \tag{3}
$$

The left part of Eq. (3) gives $n_{\min}\geq4$. Together with the two-qubit theorem, the right part shows that the analogue of $n_{\min}$ at every level $k\geq4$ equals three, so the third level is the only level at which this threshold is undetermined [ZCC08](https://doi.org/10.1103/PhysRevA.77.042313).

Beigi and Shor reported, in Section 1.1, a seven-qubit construction of Gottesman and Mochon: a product of three controlled-swap gates and four doubly controlled $Z$ gates that lies in $\mathcal{C}_3(7)$ but is not semi-Clifford. Hence

$$
\mathcal{C}_3(7)\setminus\mathrm{SC}(7)\neq\varnothing,
 \qquad
 n_{\min}\leq7.
 \tag{4}
$$

Their Theorem 1.1 shows that every third-level gate is generalized semi-Clifford [BS10](https://doi.org/10.26421/QIC10.1-2-4); by Proposition 2 of [ZCC08](https://doi.org/10.1103/PhysRevA.77.042313), such a gate factors as $C_L\Pi DC_R$ with Clifford gates $C_L,C_R$, a computational-basis permutation $\Pi$, and a diagonal $D$. For a gate in $\mathcal{C}_3(n)\setminus\mathrm{SC}(n)$, the permutation $\Pi$ in such a factorization cannot be a Clifford gate.

Anderson and Connelly proved, in Section 4 of a 2025 preprint, that every four-qubit third-level gate is semi-Clifford, so that, with Eqs. (3) and (4),

$$
\mathcal{C}_3(4)\subseteq\mathrm{SC}(4),
 \qquad
 n_{\min}\in\{5,6,7\}.
 \tag{5}
$$

The proof starts from the generalized semi-Clifford form, uses the classification of four-bit permutations into affine equivalence classes (only one class, containing the Toffoli gate, lies in the third level but not the Clifford group), reduces the diagonal factor to finitely many equivalence classes, and checks every remaining class by computer (Algorithm 1). The authors remark that the approach might settle five qubits with ample computational resources, whereas six qubits likely requires further theoretical reductions [AC25](https://doi.org/10.48550/arXiv.2507.14370).

He, Robitaille, and Tan characterized the permutation gates in the third level. In Appendix A of the full version they prove that every third-level permutation gate on at most six qubits is semi-Clifford, and that seven is the least number of qubits carrying a non-semi-Clifford third-level permutation gate (Theorem A.6):

$$
\mathcal{C}_3(n)\cap\mathrm{Perm}(2^n)\subseteq\mathrm{SC}(n)
 \qquad(n\leq6),
 \tag{6}
$$

where $\mathrm{Perm}(2^n)$ denotes the computational-basis permutation matrices. Their seven-qubit permutation $U_3$ is Clifford-conjugate to the Gottesman–Mochon gate (Proposition 5.8), and their Lemma A.3 shows that $U\otimes I$ is not semi-Clifford whenever $U$ is not, so $\mathcal{C}_3(n)\setminus\mathrm{SC}(n)\neq\varnothing$ for every $n\geq n_{\min}$. Eq. (6) does not cover general gates: by their Corollary 3.9, every third-level gate has the form $C_L\pi DC_R$ with Clifford gates $C_L,C_R$, a permutation gate $\pi\in\mathcal{C}_3(n)$, and a diagonal $D$, so a counterexample on five or six qubits would have to arise from such a product in which $\pi$ alone is semi-Clifford. The TQC 2026 version states in Section 2.1 that the five- and six-qubit cases remain open [HRT26](https://doi.org/10.4230/LIPIcs.TQC.2026.2).

De Silva and Lautsch constructed, in a preliminary preprint of 10 September 2026, a five-qubit gate $V$, a product of two singly controlled Clifford gates, with (Theorem 8.1)

$$
V\in\mathcal{C}_5(5)\setminus\mathcal{C}_4(5),
 \qquad
 V\ \text{is not generalized semi-Clifford}.
 \tag{7}
$$

Tensoring with identities gives such gates in $\mathcal{C}_k(n)$ for all $n\geq5$ and $k\geq5$, and $V^\dagger$ lies in no level of the hierarchy (Theorem 8.2) [dSL26](https://doi.org/10.48550/arXiv.2609.11903). Since every third-level gate is generalized semi-Clifford [BS10](https://doi.org/10.26421/QIC10.1-2-4) and $V\notin\mathcal{C}_4(5)\supseteq\mathcal{C}_3(5)$, Eq. (7) has no bearing on $n_{\min}$.

Theorem 1 of Zhang [Zha26](https://doi.org/10.5281/zenodo.23032999) ([issue #119](https://github.com/Naixu-Guo/quantum-open-problems/issues/119)) proves that every third-level gate on at most six qubits is semi-Clifford, covering the two remaining sizes of five and six qubits.

## Comment

The known seven-qubit counterexample therefore has the smallest possible size. The [two-qudit question](https://qiqc-op.com/problem/op_cdd1f718ccfbccf6/) concerns odd prime local dimension and higher levels.

## References

**ZCC08** B. Zeng, X. Chen, and I. L. Chuang, “Semi-Clifford operations, structure of $\mathcal{C}_k$ hierarchy, and gate complexity for fault-tolerant quantum computation,” *Physical Review A* **77**, 042313 (2008). [doi:10.1103/PhysRevA.77.042313](https://doi.org/10.1103/PhysRevA.77.042313); [arXiv:0712.2084](https://arxiv.org/abs/0712.2084).

**BS10** S. Beigi and P. W. Shor, “$\mathcal{C}_3$, semi-Clifford and generalized semi-Clifford operations,” *Quantum Information and Computation* **10**, 41–59 (2010). [doi:10.26421/QIC10.1-2-4](https://doi.org/10.26421/QIC10.1-2-4); [arXiv:0810.5108](https://arxiv.org/abs/0810.5108).

**AC25** J. T. Anderson and A. Connelly, “Affine equivalence in the Clifford hierarchy,” arXiv preprint (2025). [doi:10.48550/arXiv.2507.14370](https://doi.org/10.48550/arXiv.2507.14370); [arXiv:2507.14370](https://arxiv.org/abs/2507.14370).

**HRT26** Z. He, L. Robitaille, and X. Tan, “Characterization of permutation gates in the third level of the Clifford hierarchy,” in *21st Conference on the Theory of Quantum Computation, Communication and Cryptography (TQC 2026)*, LIPIcs **389**, 2:1–2:17 (2026); full version arXiv:2510.04993. [doi:10.4230/LIPIcs.TQC.2026.2](https://doi.org/10.4230/LIPIcs.TQC.2026.2); [arXiv:2510.04993](https://arxiv.org/abs/2510.04993).

**dSL26** N. de Silva and O. Lautsch, “The generalised semi-Clifford conjecture is false,” arXiv preprint, preliminary draft (2026). [doi:10.48550/arXiv.2609.11903](https://doi.org/10.48550/arXiv.2609.11903); [arXiv:2609.11903](https://arxiv.org/abs/2609.11903).

**Zha26** Yuxuan Zhang, “Third-level Clifford-hierarchy gates on at most six qubits are semi-Clifford” (Zenodo manuscript collection v1.2, 2026-09-29. [Manuscript](https://zenodo.org/records/23032999/files/semi-clifford-six-qubits.pdf)). [doi:10.5281/zenodo.23032999](https://doi.org/10.5281/zenodo.23032999).
