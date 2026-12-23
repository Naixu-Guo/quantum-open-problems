---
id: "01M2JDAKND20N4AGZ4FDRNCFCG"
type: "Problem"
schemaVersion: "1.0"
revision: 2
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-23T08:13:56.914Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-error-correction"]
topicIds: ["quantum-coding-theory"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M2JDAHKFFSTV9TZPGCX3QD7N"]
title: "Minimal permutation-invariant qubit code for two errors"
aliases: ["op-a72722e455d85d55","op_a72722e455d85d55","01M2JDAKND20N4AGZ4FDRNCFCG"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_a72722e455d85d55.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_a72722e455d85d55","ulid":"01M2JDAKND20N4AGZ4FDRNCFCG","aliases":["op_a72722e455d85d55","01M2JDAKND20N4AGZ4FDRNCFCG","op-a72722e455d85d55"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-15T11:30:37.869Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M2JDAHKFFSTV9TZPGCX3QD7N"]},"title":"Minimal permutation-invariant qubit code for two errors","status":"Solved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory"],"statement":"Is nineteen the least number of physical qubits on which a two-dimensional code\ncontained in the fully symmetric subspace corrects every error on at most two\nqubits?  Let $\\operatorname{Sym}^n(\\mathbb C^2)\\subseteq(\\mathbb C^2)^{\\otimes n}$\nbe the subspace of vectors fixed by every permutation of the $n$ qubits, and let\n$d(\\mathcal Q)$ be the distance of a subspace $\\mathcal Q$, so that\n$\\mathcal Q$ corrects arbitrary errors on two qubits exactly when\n$d(\\mathcal Q)\\geq5$.  Define\n\\begin{equation}\n  n_{\\min}^{\\mathrm{PI}}(2):=\\min\\bigl\\{n\\in\\mathbb N:\\\n    \\exists\\,\\mathcal Q\\subseteq\\operatorname{Sym}^n(\\mathbb C^2),\\\n    \\dim\\mathcal Q=2,\\ d(\\mathcal Q)\\geq5\\bigr\\}.\n  \\label{eq:a727-nmin}\n\\end{equation}\nEquivalently, write an orthonormal logical basis in the Dicke states,\n\\begin{equation}\n  \\lvert a_L\\rangle=\\sum_{w=0}^{n}c_{a,w}\\lvert D_w^n\\rangle,\n  \\qquad\n  \\lvert D_w^n\\rangle=\\binom nw^{-1/2}\n    \\sum_{x\\in\\{0,1\\}^n:\\ \\lvert x\\rvert=w}\\lvert x\\rangle,\n  \\qquad a\\in\\{0,1\\},\n  \\label{eq:a727-dicke}\n\\end{equation}\nwhere $\\lvert x\\rvert$ is the Hamming weight of the bit string $x$ and the\ncoefficients $c_{a,w}$ are arbitrary complex numbers, and require\n\\begin{equation}\n  \\langle a_L\\rvert E\\lvert b_L\\rangle=c_E\\,\\delta_{ab}\n  \\qquad\\text{for every Pauli operator } E \\text{ with } \\operatorname{wt}(E)<5,\n  \\label{eq:a727-kl}\n\\end{equation}\nwith $c_E\\in\\mathbb C$ independent of $a,b\\in\\{0,1\\}$ and $\\operatorname{wt}(E)$\nthe number of qubits on which $E$ acts nontrivially.  Permutation invariance is\npointwise invariance of every code vector, not merely invariance of the code\nprojector under relabelling qubits.  The question is whether the minimum in\nEq.~\\eqref{eq:a727-nmin} equals $19$; equality means that\nEq.~\\eqref{eq:a727-kl} is solvable for $n=19$ and for no $n\\leq18$, over all\ncomplex coefficients and both parities of $n$.","source":"This is the case $t=2$ of Conjecture~3.1 of Bond, Min\\'a\\v{r}, Ozols,\nSafavi-Naini, and Visnevskyi, which asserts that the least length of a\npermutation-invariant qubit code correcting $t$ arbitrary errors is\n$3t^2+3t+1$; the value $19$ for $t=2$ is reported explicitly in Section~3.1 and\nFigs.~1 and~2 \\sourcecite{ref:a727-bond-et-al}{BMO+26}.","progress":["Bond and collaborators minimize a Knill--Laflamme cost function over\n  unrestricted complex Dicke coefficients and over the Pollatsek--Ruskai family,\n  accepting a solution when the cost is below $10^{-18}$ and the gradient below\n  $10^{-20}$, with up to $1000$ random starts per length.  In both searches the\n  first $t=2$ solutions appear at $n=19$ (Section~3.1, Fig.~1).  Numerical\n  minimization to a tolerance is not an exact certificate, and unsuccessful\n  local searches at shorter lengths do not exclude codes there\n  \\sourcecite{ref:a727-bond-et-al}{BMO+26}.","A nineteen-qubit code is established by Aydin, Alekseyev, and Barg.  For odd\n  $n$ and real $q_0,q_2,\\dots,q_{n-1}$ they consider the unnormalized codewords\n  \\begin{equation}\n    \\lvert c_0\\rangle=\\sum_{l=0}^{(n-1)/2}q_{2l}\\binom{n}{2l}^{1/2}\\lvert D_{2l}^n\\rangle,\n    \\qquad\n    \\lvert c_1\\rangle=\\sum_{l=0}^{(n-1)/2}q_{n-2l-1}\\binom{n}{2l+1}^{1/2}\\lvert D_{2l+1}^n\\rangle,\n    \\label{eq:a727-pr-form}\n  \\end{equation}\n  and Proposition~7.1 reduces Eq.~\\eqref{eq:a727-kl} for this form to\n  quadratic equations in the $q_{2l}$.  For $n=19$ these are nine equations,\n  and Section~7 reports a real solution with $q_0=1$, $q_2\\approx0.0477572$,\n  $q_4\\approx-0.0267249$, $q_6\\approx-0.00506367$, $q_8\\approx0.00332914$,\n  $q_{10}\\approx0.00527235$, $q_{12}\\approx-0.000947223$,\n  $q_{14}\\approx0.0152707$, $q_{16}\\approx0.00888631$, and\n  $q_{18}\\approx0.32678$.  The solution was computed with the polynomial-system\n  solver msolve, whose output encloses each variable in an interval containing\n  an exact solution, and was cross-checked in Mathematica.  Hence\n  $n_{\\min}^{\\mathrm{PI}}(2)\\leq19$.  The same section's remark that no shorter\n  $t=2$ code exists concerns the form in Eq.~\\eqref{eq:a727-pr-form} and is\n  stated without proof \\sourcecite{ref:a727-aab}{AAB24}.","The same paper gives an explicit closed-form benchmark: the code\n  $Q_{4,2,4,-}$ of Theorem~5.3 and Example~5, with orthonormal codewords\n  \\begin{equation}\n    \\begin{aligned}\n      \\lvert c_0\\rangle&=\\sqrt{\\tfrac{5}{68}}\\,\\lvert D_0^{21}\\rangle\n        +\\sqrt{\\tfrac{7}{12}}\\,\\lvert D_8^{21}\\rangle\n        +\\sqrt{\\tfrac{35}{102}}\\,\\lvert D_{17}^{21}\\rangle,\\\\\n      \\lvert c_1\\rangle&=\\sqrt{\\tfrac{35}{102}}\\,\\lvert D_4^{21}\\rangle\n        -\\sqrt{\\tfrac{7}{12}}\\,\\lvert D_{13}^{21}\\rangle\n        -\\sqrt{\\tfrac{5}{68}}\\,\\lvert D_{21}^{21}\\rangle,\n    \\end{aligned}\n    \\label{eq:a727-21-qubit}\n  \\end{equation}\n  corrects arbitrary errors on two qubits.  Theorem~5.3 gives length\n  $4t^2+2t+1$ for general $t$, which is $21$ at $t=2$\n  \\sourcecite{ref:a727-aab}{AAB24}.","Kubischta and Teixeira show that linear-programming bounds from intrinsic\n  $\\mathrm{SU}(2)$ MacWilliams identities apply to every permutation-invariant\n  qubit code, with intrinsic depth equal to qubit distance (Proposition~B2 of\n  version~2), and state in Appendix~B-D that no permutation-invariant\n  $((n,2,3))$ code exists for $n<7$ \\sourcecite{ref:a727-kubischta-teixeira}{KT26}.\n  Teixeira gives the transform matrix for every $n$ in closed form as a\n  terminating ${}_4F_3$ hypergeometric series (Corollary~1 and Eq.~(87))\n  \\sourcecite{ref:a727-teixeira}{Tei26}.  Neither preprint states a\n  distance-five bound, so these tools do not yet decide the lengths\n  $n\\leq18$.","Theorem 1 of Zhang \\sourcecite{ref:a727-zha26}{Zha26} (\\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/151}{issue \\#151}) excludes every two-dimensional code of distance at least five in the symmetric subspace of $n\\leq18$ qubits. The exclusion covers complex amplitudes and both parities of the block length."],"references":[{"key":"BMO+26","label":"ref:a727-bond-et-al","tex":"L. J. Bond, J. Min\\'a\\v{r}, M. Ozols, A. Safavi-Naini, and V. Visnevskyi,\n  ``Permutation-invariant codes: a numerical study and qudit constructions,''\n  arXiv preprint (2026).\n  \\href{https://arxiv.org/abs/2603.10981}{arXiv:2603.10981}."},{"key":"AAB24","label":"ref:a727-aab","tex":"A. Aydin, M. A. Alekseyev, and A. Barg, ``A family of permutationally\n  invariant quantum codes,'' \\emph{Quantum} \\textbf{8}, 1321 (2024).\n  \\href{https://doi.org/10.22331/q-2024-04-30-1321}{doi:10.22331/q-2024-04-30-1321};\n  \\href{https://arxiv.org/abs/2310.05358}{arXiv:2310.05358}."},{"key":"KT26","label":"ref:a727-kubischta-teixeira","tex":"E. Kubischta and I. Teixeira, ``MacWilliams identities for intrinsic quantum\n  codes,'' arXiv preprint, version 2 (2026).\n  \\href{https://arxiv.org/abs/2604.16023}{arXiv:2604.16023}."},{"key":"Tei26","label":"ref:a727-teixeira","tex":"I. Teixeira, ``Orthogonal polynomials and the MacWilliams transform for\n  permutation-invariant qudit codes,'' arXiv preprint (2026).\n  \\href{https://arxiv.org/abs/2605.15372}{arXiv:2605.15372}."},{"key":"Zha26","label":"ref:a727-zha26","tex":"Yuxuan Zhang, ``Nineteen qubits are necessary and sufficient for symmetric quantum codes correcting two errors'' (Zenodo preprint v1.0, 2026-11-10). \\href{https://doi.org/10.5281/zenodo.24191305}{doi:10.5281/zenodo.24191305}."}],"comment":"Together with the known $19$-qubit construction, the lower bound fixes the minimum at $19$. This is the two-error case of the \\href{https://qiqc-op.com/problem/op_2fba72464e1b4de4/}{permutation-invariant code length problem}.","contributors":[]}}
---
## Source

This is the case $t=2$ of Conjecture 3.1 of Bond, Minář, Ozols, Safavi-Naini, and Visnevskyi, which asserts that the least length of a permutation-invariant qubit code correcting $t$ arbitrary errors is $3t^2+3t+1$; the value $19$ for $t=2$ is reported explicitly in Section 3.1 and Figs. 1 and 2 [BMO+26](https://arxiv.org/abs/2603.10981).

## Progress

Bond and collaborators minimize a Knill–Laflamme cost function over unrestricted complex Dicke coefficients and over the Pollatsek–Ruskai family, accepting a solution when the cost is below $10^{-18}$ and the gradient below $10^{-20}$, with up to $1000$ random starts per length. In both searches the first $t=2$ solutions appear at $n=19$ (Section 3.1, Fig. 1). Numerical minimization to a tolerance is not an exact certificate, and unsuccessful local searches at shorter lengths do not exclude codes there [BMO+26](https://arxiv.org/abs/2603.10981).

A nineteen-qubit code is established by Aydin, Alekseyev, and Barg. For odd $n$ and real $q_0,q_2,\dots,q_{n-1}$ they consider the unnormalized codewords

$$
\lvert c_0\rangle=\sum_{l=0}^{(n-1)/2}q_{2l}\binom{n}{2l}^{1/2}\lvert D_{2l}^n\rangle,
 \qquad
 \lvert c_1\rangle=\sum_{l=0}^{(n-1)/2}q_{n-2l-1}\binom{n}{2l+1}^{1/2}\lvert D_{2l+1}^n\rangle,
 \tag{4}
$$

and Proposition 7.1 reduces Eq. (3) for this form to quadratic equations in the $q_{2l}$. For $n=19$ these are nine equations, and Section 7 reports a real solution with $q_0=1$, $q_2\approx0.0477572$, $q_4\approx-0.0267249$, $q_6\approx-0.00506367$, $q_8\approx0.00332914$, $q_{10}\approx0.00527235$, $q_{12}\approx-0.000947223$, $q_{14}\approx0.0152707$, $q_{16}\approx0.00888631$, and $q_{18}\approx0.32678$. The solution was computed with the polynomial-system solver msolve, whose output encloses each variable in an interval containing an exact solution, and was cross-checked in Mathematica. Hence $n_{\min}^{\mathrm{PI}}(2)\leq19$. The same section’s remark that no shorter $t=2$ code exists concerns the form in Eq. (4) and is stated without proof [AAB24](https://doi.org/10.22331/q-2024-04-30-1321).

The same paper gives an explicit closed-form benchmark: the code $Q_{4,2,4,-}$ of Theorem 5.3 and Example 5, with orthonormal codewords

$$
\begin{aligned}
 \lvert c_0\rangle&=\sqrt{\tfrac{5}{68}}\,\lvert D_0^{21}\rangle
 +\sqrt{\tfrac{7}{12}}\,\lvert D_8^{21}\rangle
 +\sqrt{\tfrac{35}{102}}\,\lvert D_{17}^{21}\rangle,\\
 \lvert c_1\rangle&=\sqrt{\tfrac{35}{102}}\,\lvert D_4^{21}\rangle
 -\sqrt{\tfrac{7}{12}}\,\lvert D_{13}^{21}\rangle
 -\sqrt{\tfrac{5}{68}}\,\lvert D_{21}^{21}\rangle,
 \end{aligned}
 \tag{5}
$$

corrects arbitrary errors on two qubits. Theorem 5.3 gives length $4t^2+2t+1$ for general $t$, which is $21$ at $t=2$ [AAB24](https://doi.org/10.22331/q-2024-04-30-1321).

Kubischta and Teixeira show that linear-programming bounds from intrinsic $\mathrm{SU}(2)$ MacWilliams identities apply to every permutation-invariant qubit code, with intrinsic depth equal to qubit distance (Proposition B2 of version 2), and state in Appendix B-D that no permutation-invariant $((n,2,3))$ code exists for $n<7$ [KT26](https://arxiv.org/abs/2604.16023). Teixeira gives the transform matrix for every $n$ in closed form as a terminating ${}_4F_3$ hypergeometric series (Corollary 1 and Eq. (87)) [Tei26](https://arxiv.org/abs/2605.15372). Neither preprint states a distance-five bound, so these tools do not yet decide the lengths $n\leq18$.

Theorem 1 of Zhang [Zha26](https://doi.org/10.5281/zenodo.24191305) ([issue #151](https://github.com/Naixu-Guo/quantum-open-problems/issues/151)) excludes every two-dimensional code of distance at least five in the symmetric subspace of $n\leq18$ qubits. The exclusion covers complex amplitudes and both parities of the block length.

## Comment

Together with the known $19$-qubit construction, the lower bound fixes the minimum at $19$. This is the two-error case of the [permutation-invariant code length problem](https://qiqc-op.com/problem/op_2fba72464e1b4de4/).

## References

**BMO+26** L. J. Bond, J. Minář, M. Ozols, A. Safavi-Naini, and V. Visnevskyi, “Permutation-invariant codes: a numerical study and qudit constructions,” arXiv preprint (2026). [arXiv:2603.10981](https://arxiv.org/abs/2603.10981).

**AAB24** A. Aydin, M. A. Alekseyev, and A. Barg, “A family of permutationally invariant quantum codes,” *Quantum* **8**, 1321 (2024). [doi:10.22331/q-2024-04-30-1321](https://doi.org/10.22331/q-2024-04-30-1321); [arXiv:2310.05358](https://arxiv.org/abs/2310.05358).

**KT26** E. Kubischta and I. Teixeira, “MacWilliams identities for intrinsic quantum codes,” arXiv preprint, version 2 (2026). [arXiv:2604.16023](https://arxiv.org/abs/2604.16023).

**Tei26** I. Teixeira, “Orthogonal polynomials and the MacWilliams transform for permutation-invariant qudit codes,” arXiv preprint (2026). [arXiv:2605.15372](https://arxiv.org/abs/2605.15372).

**Zha26** Yuxuan Zhang, “Nineteen qubits are necessary and sufficient for symmetric quantum codes correcting two errors” (Zenodo preprint v1.0, 2026-11-10). [doi:10.5281/zenodo.24191305](https://doi.org/10.5281/zenodo.24191305).
