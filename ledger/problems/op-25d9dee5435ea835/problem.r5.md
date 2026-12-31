---
id: "01M22P0HY0R1RBEABK7MZW488E"
type: "Problem"
schemaVersion: "1.0"
revision: 5
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-23T08:13:56.914Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: "2024"
areaIds: ["quantum-algorithms"]
topicIds: ["hamiltonian-simulation","computational-complexity-and-computability"]
keywords: ["low-energy dynamics","spectral gap amplification","polynomial approximation","precision dependence"]
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Optimal precision dependence of low-energy Hamiltonian simulation"
aliases: ["op-25d9dee5435ea835","op_25d9dee5435ea835","01M22P0HY0R1RBEABK7MZW488E"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_25d9dee5435ea835.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_25d9dee5435ea835","ulid":"01M22P0HY0R1RBEABK7MZW488E","aliases":["op_25d9dee5435ea835","01M22P0HY0R1RBEABK7MZW488E","op-25d9dee5435ea835"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-09T08:54:34.688Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":"2024","areaIds":["quantum-algorithms"],"topicIds":["hamiltonian-simulation","computational-complexity-and-computability"],"keywords":["low-energy dynamics","spectral gap amplification","polynomial approximation","precision dependence"],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Optimal precision dependence of low-energy Hamiltonian simulation","status":"Solved","fields":["Quantum Algorithms"],"topics":["Hamiltonian simulation","Computational complexity and computability"],"statement":"What is the tight precision dependence of worst-case query complexity for low-energy simulation in the regime \\eqref{eq:leprecision-regime}?\nLet $A\\in\\mathbb{C}^{N\\times N}$, $\\lVert A\\rVert\\leq1$, $H=\\lambda A^\\dagger A$, and $P_\\Delta=\\mathbf{1}_{[0,\\Delta]}(H)$, where $\\lambda>0$ and $0<\\Delta\\leq\\lambda$. Assume an exact block encoding $(\\langle0^m\\rvert\\otimes I_N)V_A(\\lvert0^m\\rangle\\otimes I_N)=A$, with controlled and inverse calls. Count these queries; input-state preparation is excluded.\nFor known $t>0$ and $0<\\epsilon<1/2$, a unitary simulator $W$ must satisfy \\eqref{eq:leprecision-error} uniformly on the promised subspace:\n\\begin{equation}\n \\sup_{\\substack{\\lVert\\psi\\rVert=1\\\\P_\\Delta\\lvert\\psi\\rangle=\\lvert\\psi\\rangle}}\n \\left\\lVert W(\\lvert0^a\\rangle\\lvert\\psi\\rangle)\n -\\lvert0^a\\rangle e^{-itH}\\lvert\\psi\\rangle\\right\\rVert\\leq\\epsilon.\n \\label{eq:leprecision-error}\n\\end{equation}\nHere $a$ counts workspace qubits. Consider asymptotic families with $\\epsilon\\to0$ satisfying\n\\begin{equation}\n \\epsilon=o(t\\Delta),\\qquad\n t\\Delta=o\\bigl(\\log(1/\\epsilon)\\bigr),\\qquad\n \\log(1/\\epsilon)=o(t\\lambda).\n \\label{eq:leprecision-regime}\n\\end{equation}\nDetermine whether the known $O(\\sqrt{t\\lambda\\log(1/\\epsilon)})$ upper bound has optimal precision dependence.","source":"Zlokapa and Somma explicitly leave the intermediate-regime precision gap open in Sections~1 and~7 \\sourcecite{ref:leprecision-zlokapa-somma}{ZS24}. The error convention and nontrivial-regime restriction are made explicit here.","progress":["Lemma~1.2 and Section~2.2 give $O(t\\sqrt{\\lambda\\Gamma}+\\sqrt{\\lambda/\\Gamma}\\log(1/\\epsilon))$ queries for $\\Delta\\leq\\Gamma\\leq\\lambda$. Choosing $\\Gamma=\\log(1/\\epsilon)/t$ gives the stated upper bound; polynomial tolerance $O(\\epsilon^2)$ suffices for \\eqref{eq:leprecision-error} \\sourcecite{ref:leprecision-zlokapa-somma}{ZS24}.","Section~5.5 proves $\\Omega(\\sqrt{t\\lambda})$ on explicit nontrivial intermediate-regime families, without matching the precision factor \\sourcecite{ref:leprecision-zlokapa-somma}{ZS24}.","Historical GitHub report (2026-09-22): Yuxuan Zhang (GitHub: yuxuanzhang1995) reported a candidate tight precision-dependent query bound for low-energy Hamiltonian simulation. \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/96}{Issue \\#96}.","Theorem 1.1 of Zhang \\sourcecite{ref:leprecision-zha26}{Zha26} gives matching upper and lower query bounds of order $\\sqrt{TL/\\log(2+L/s)}$, where $T=t\\lambda$, $s=t\\Delta$ and $L=\\log(1/\\epsilon)$, in the stated asymptotic regime."],"references":[{"key":"ZS24","label":"ref:leprecision-zlokapa-somma","tex":"A. Zlokapa and R. D. Somma, ``Hamiltonian simulation for low-energy states with optimal time dependence,'' \\emph{Quantum} \\textbf{8}, 1449 (2024).\n\\href{https://doi.org/10.22331/q-2024-08-27-1449}{doi:10.22331/q-2024-08-27-1449};\n\\href{https://arxiv.org/abs/2404.03644}{arXiv:2404.03644}."},{"key":"Zha26","label":"ref:leprecision-zha26","tex":"Yuxuan Zhang, ``Optimal precision dependence of low-energy Hamiltonian simulation'' (Zenodo manuscript collection v1.0, 2026-09-26. \\href{https://zenodo.org/records/22969546/files/low-energy-precision.pdf}{Manuscript}). \\href{https://doi.org/10.5281/zenodo.22969546}{doi:10.5281/zenodo.22969546}."}],"comment":"Since $s=o(L)$, the logarithmic denominator improves on the earlier upper bound. This result uses factor access and controls vector error, including the ancillary workspace."}}
---
## Source

Zlokapa and Somma explicitly leave the intermediate-regime precision gap open in Sections 1 and 7 [ZS24](https://doi.org/10.22331/q-2024-08-27-1449). The error convention and nontrivial-regime restriction are made explicit here.

## Progress

Lemma 1.2 and Section 2.2 give $O(t\sqrt{\lambda\Gamma}+\sqrt{\lambda/\Gamma}\log(1/\epsilon))$ queries for $\Delta\leq\Gamma\leq\lambda$. Choosing $\Gamma=\log(1/\epsilon)/t$ gives the stated upper bound; polynomial tolerance $O(\epsilon^2)$ suffices for (1) [ZS24](https://doi.org/10.22331/q-2024-08-27-1449).

Section 5.5 proves $\Omega(\sqrt{t\lambda})$ on explicit nontrivial intermediate-regime families, without matching the precision factor [ZS24](https://doi.org/10.22331/q-2024-08-27-1449).

Historical GitHub report (2026-09-22): Yuxuan Zhang (GitHub: yuxuanzhang1995) reported a candidate tight precision-dependent query bound for low-energy Hamiltonian simulation. [Issue #96](https://github.com/Naixu-Guo/quantum-open-problems/issues/96).

Theorem 1.1 of Zhang [Zha26](https://doi.org/10.5281/zenodo.22969546) gives matching upper and lower query bounds of order $\sqrt{TL/\log(2+L/s)}$, where $T=t\lambda$, $s=t\Delta$ and $L=\log(1/\epsilon)$, in the stated asymptotic regime.

## Comment

Since $s=o(L)$, the logarithmic denominator improves on the earlier upper bound. This result uses factor access and controls vector error, including the ancillary workspace.

## References

**ZS24** A. Zlokapa and R. D. Somma, “Hamiltonian simulation for low-energy states with optimal time dependence,” *Quantum* **8**, 1449 (2024). [doi:10.22331/q-2024-08-27-1449](https://doi.org/10.22331/q-2024-08-27-1449); [arXiv:2404.03644](https://arxiv.org/abs/2404.03644).

**Zha26** Yuxuan Zhang, “Optimal precision dependence of low-energy Hamiltonian simulation” (Zenodo manuscript collection v1.0, 2026-09-26. [Manuscript](https://zenodo.org/records/22969546/files/low-energy-precision.pdf)). [doi:10.5281/zenodo.22969546](https://doi.org/10.5281/zenodo.22969546).
