---
id: "01M2M9FBZT1N3HH3MV5SRK29N1"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-14T05:36:41.531Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-resource-theory","quantum-error-correction"]
topicIds: ["quantum-magic","quantum-coding-theory","resource-conversion"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M2M9FAXBSQS2W1SPQPBYXRSQ"]
title: "Qutrit magic-distillation thresholds beyond the ternary Golay code"
aliases: ["op-953280faa99bec1d","op_953280faa99bec1d","01M2M9FBZT1N3HH3MV5SRK29N1"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_953280faa99bec1d.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_953280faa99bec1d","ulid":"01M2M9FBZT1N3HH3MV5SRK29N1","aliases":["op_953280faa99bec1d","01M2M9FBZT1N3HH3MV5SRK29N1","op-953280faa99bec1d"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-16T05:01:48.410Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory","quantum-error-correction"],"topicIds":["quantum-magic","quantum-coding-theory","resource-conversion"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M2M9FAXBSQS2W1SPQPBYXRSQ"]},"title":"Qutrit magic-distillation thresholds beyond the ternary Golay code","status":"Unsolved","fields":["Quantum Resource Theory","Quantum Error Correction"],"topics":["Quantum magic","Quantum coding theory","Resource conversion"],"statement":"Does any finite qutrit stabilizer-code protocol distill depolarized Strange states above the threshold of the ternary Golay code?\n\nLet\n\\begin{equation}\n  \\ket{S}=\\frac{\\ket{1}-\\ket{2}}{\\sqrt2},\n  \\qquad\n  \\rho_S(\\varepsilon)=(1-\\varepsilon)\\ket{S}\\bra{S}\n       +\\varepsilon\\frac{I_3}{3},\n  \\qquad 0\\leq\\varepsilon\\leq1.\n  \\label{eq:9532-1}\n\\end{equation}\nLet $\\mathcal C_{\\mathrm{fin}}$ be the class of finite $n$-to-$1$ qutrit stabilizer-code protocols, with no fixed upper bound on $n$. A protocol $\\mathcal P$ acts on $\\rho_S(\\varepsilon)^{\\otimes n}$ by accepted syndrome projection, Clifford correction and decoding, and Clifford twirling back to the family in Eq.~\\eqref{eq:9532-1}. Write $F_{\\mathcal P}(\\varepsilon)$ for its output mixing parameter. Define its threshold by\n\\begin{equation}\n  \\varepsilon_*(\\mathcal P):=\\sup\\left\\{a\\in[0,1]:\n  \\lim_{r\\to\\infty}F_{\\mathcal P}^{\\circ r}(\\varepsilon)=0\n  \\text{ for every }0<\\varepsilon<a\\right\\},\n  \\label{eq:9532-2}\n\\end{equation}\nrequiring nonzero acceptance probability at every finite iteration. Each threshold in Eq.~\\eqref{eq:9532-2} is obtained by repeating one fixed protocol.\nWrite $\\varepsilon_G=\\varepsilon_*(\\mathcal P_G)\\approx0.38715$ for the threshold of the $[[11,1,5]]_3$ ternary Golay protocol.\nA positive answer requires one $\\mathcal P\\in\\mathcal C_{\\mathrm{fin}}$ with $\\varepsilon_*(\\mathcal P)>\\varepsilon_G$.","source":"Prakash asks for Strange-state distillation codes with thresholds above the ternary Golay benchmark and for a sequence approaching the Wigner-positivity boundary \\sourcecite{ref:9532-prakash20}{Prakash20}, Section~7. Prakash and Singhal retain the best-attainable-threshold question \\sourcecite{ref:9532-prakash26}{Prakash26}, Introduction and Section~V.","progress":["Prakash obtained cubic suppression of small depolarizing noise with the ternary Golay protocol \\sourcecite{ref:9532-prakash20}{Prakash20}, Section~5.\nThis gives $\\varepsilon_G$ as a lower bound on the optimal threshold\n\\begin{equation}\n  \\varepsilon_{\\mathrm{opt}}:=\n  \\sup_{\\mathcal P\\in\\mathcal C_{\\mathrm{fin}}}\\varepsilon_*(\\mathcal P).\n  \\label{eq:9532-optimal}\n\\end{equation}","Stabilizer operations preserve nonnegative discrete Wigner functions. The states in Eq.~\\eqref{eq:9532-1} have nonnegative Wigner functions for $\\varepsilon\\geq3/4$, so they cannot be distilled to $\\ket{S}$. Together with the Golay construction, this gives\n\\begin{equation}\n  \\varepsilon_G\\leq\\varepsilon_{\\mathrm{opt}}\\leq\\frac34.\n  \\label{eq:9532-bounds}\n\\end{equation}\nThe upper bound in Eq.~\\eqref{eq:9532-bounds} is the Wigner-positivity limit \\sourcecite{ref:9532-prakash20}{Prakash20}, Sections~5 and~7, \\sourcecite{ref:9532-prakash26}{Prakash26}, Introduction.","Prakash and Singhal searched codes with full transversal Clifford symmetry for $n\\leq23$ and codes with transversal $H^2$ for $n\\leq9$, where $H$ is the qutrit Fourier transform. They found $646$ inequivalent indecomposable $23$-qutrit CSS Strange-state distillers with cubic suppression, with no threshold exceeding Golay's. These searches cover restricted code classes \\sourcecite{ref:9532-prakash26}{Prakash26}, Sections~IV--V. Their Appendix~B also confirms that the earlier $13$- and $29$-qutrit proposals do not distill Strange states, consistent with the published erratum \\sourcecite{ref:9532-sharma24}{Sharma24}.","Zurel, Jana, and de Silva evaluated qutrit quantum quadratic-residue codes through blocklength $47$. Their non-Golay distillers at lengths $17$, $23$, $41$, and $47$ have depolarizing thresholds approximately $0.34394$, $0.16636$, $0.31877$, and $0.04864$, respectively. All are below the Golay threshold \\sourcecite{ref:9532-zurel26}{Zurel26}, Section~4.3.2 and Table~3."],"references":[{"key":"Prakash20","label":"ref:9532-prakash20","tex":"S. Prakash, “Magic state distillation with the ternary Golay code,” \\emph{Proceedings of the Royal Society A} \\textbf{476}, 20200187 (2020). \\href{https://doi.org/10.1098/rspa.2020.0187}{doi:10.1098/rspa.2020.0187}; \\href{https://arxiv.org/abs/2003.02717v2}{arXiv:2003.02717v2}."},{"key":"Prakash26","label":"ref:9532-prakash26","tex":"S. Prakash and R. Singhal, “Search for high-threshold qutrit magic-state distillation routines,” \\emph{Physical Review A} \\textbf{113}, 042404 (2026). \\href{https://doi.org/10.1103/61q5-f754}{doi:10.1103/61q5-f754}; \\href{https://arxiv.org/abs/2408.00436v2}{arXiv:2408.00436v2}."},{"key":"Zurel26","label":"ref:9532-zurel26","tex":"M. Zurel, S. Jana, and N. de Silva, “High-threshold magic state distillation with quantum quadratic residue codes,” \\emph{Quantum Science and Technology} \\textbf{11}, 045052 (2026). \\href{https://doi.org/10.1088/2058-9565/aea362}{doi:10.1088/2058-9565/aea362}; \\href{https://arxiv.org/abs/2603.18560v2}{arXiv:2603.18560v2}."},{"key":"Sharma24","label":"ref:9532-sharma24","tex":"A. K. Sharma and S. S. Garani, “Erratum: Near-threshold qudit stabilizer codes with efficient encoding circuits for magic-state distillation [Phys. Rev. A 109, 062426 (2024)],” \\emph{Physical Review A} \\textbf{110}, 049902 (2024). \\href{https://doi.org/10.1103/PhysRevA.110.049902}{doi:10.1103/PhysRevA.110.049902}."}],"comment":"A single finite protocol above $\\varepsilon_G$ would settle this question.\nA negative answer requires a bound for every finite code, beyond the classes searched so far.\nDetermining the exact supremum in Eq.~\\eqref{eq:9532-optimal} within the interval in Eq.~\\eqref{eq:9532-bounds} is a stronger problem.\nThe supremum need not be attained by a finite code.\nThe threshold criterion requires positive acceptance at each finite step but imposes no lower bound on asymptotic yield.","contributors":[]}}
---
## Source

Prakash asks for Strange-state distillation codes with thresholds above the ternary Golay benchmark and for a sequence approaching the Wigner-positivity boundary [Prakash20](https://doi.org/10.1098/rspa.2020.0187), Section 7. Prakash and Singhal retain the best-attainable-threshold question [Prakash26](https://doi.org/10.1103/61q5-f754), Introduction and Section V.

## Progress

Prakash obtained cubic suppression of small depolarizing noise with the ternary Golay protocol [Prakash20](https://doi.org/10.1098/rspa.2020.0187), Section 5. This gives $\varepsilon_G$ as a lower bound on the optimal threshold

$$
\varepsilon_{\mathrm{opt}}:=
 \sup_{\mathcal P\in\mathcal C_{\mathrm{fin}}}\varepsilon_*(\mathcal P).
\tag{3}
$$

Stabilizer operations preserve nonnegative discrete Wigner functions. The states in Eq. (1) have nonnegative Wigner functions for $\varepsilon\geq3/4$, so they cannot be distilled to $\ket{S}$. Together with the Golay construction, this gives

$$
\varepsilon_G\leq\varepsilon_{\mathrm{opt}}\leq\frac34.
\tag{4}
$$

The upper bound in Eq. (4) is the Wigner-positivity limit [Prakash20](https://doi.org/10.1098/rspa.2020.0187), Sections 5 and 7, [Prakash26](https://doi.org/10.1103/61q5-f754), Introduction.

Prakash and Singhal searched codes with full transversal Clifford symmetry for $n\leq23$ and codes with transversal $H^2$ for $n\leq9$, where $H$ is the qutrit Fourier transform. They found $646$ inequivalent indecomposable $23$-qutrit CSS Strange-state distillers with cubic suppression, with no threshold exceeding Golay’s. These searches cover restricted code classes [Prakash26](https://doi.org/10.1103/61q5-f754), Sections IV–V. Their Appendix B also confirms that the earlier $13$- and $29$-qutrit proposals do not distill Strange states, consistent with the published erratum [Sharma24](https://doi.org/10.1103/PhysRevA.110.049902).

Zurel, Jana, and de Silva evaluated qutrit quantum quadratic-residue codes through blocklength $47$. Their non-Golay distillers at lengths $17$, $23$, $41$, and $47$ have depolarizing thresholds approximately $0.34394$, $0.16636$, $0.31877$, and $0.04864$, respectively. All are below the Golay threshold [Zurel26](https://doi.org/10.1088/2058-9565/aea362), Section 4.3.2 and Table 3.

## Comment

A single finite protocol above $\varepsilon_G$ would settle this question. A negative answer requires a bound for every finite code, beyond the classes searched so far. Determining the exact supremum in Eq. (3) within the interval in Eq. (4) is a stronger problem. The supremum need not be attained by a finite code. The threshold criterion requires positive acceptance at each finite step but imposes no lower bound on asymptotic yield.

## References

**Prakash20** S. Prakash, “Magic state distillation with the ternary Golay code,” *Proceedings of the Royal Society A* **476**, 20200187 (2020). [doi:10.1098/rspa.2020.0187](https://doi.org/10.1098/rspa.2020.0187); [arXiv:2003.02717v2](https://arxiv.org/abs/2003.02717v2).

**Prakash26** S. Prakash and R. Singhal, “Search for high-threshold qutrit magic-state distillation routines,” *Physical Review A* **113**, 042404 (2026). [doi:10.1103/61q5-f754](https://doi.org/10.1103/61q5-f754); [arXiv:2408.00436v2](https://arxiv.org/abs/2408.00436v2).

**Zurel26** M. Zurel, S. Jana, and N. de Silva, “High-threshold magic state distillation with quantum quadratic residue codes,” *Quantum Science and Technology* **11**, 045052 (2026). [doi:10.1088/2058-9565/aea362](https://doi.org/10.1088/2058-9565/aea362); [arXiv:2603.18560v2](https://arxiv.org/abs/2603.18560v2).

**Sharma24** A. K. Sharma and S. S. Garani, “Erratum: Near-threshold qudit stabilizer codes with efficient encoding circuits for magic-state distillation [Phys. Rev. A 109, 062426 (2024)],” *Physical Review A* **110**, 049902 (2024). [doi:10.1103/PhysRevA.110.049902](https://doi.org/10.1103/PhysRevA.110.049902).
