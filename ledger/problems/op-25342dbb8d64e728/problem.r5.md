---
id: "01M2M9FB96NK6Y6EMA2PM3M8DM"
type: "Problem"
schemaVersion: "1.0"
revision: 5
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-23T08:13:56.914Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["channel-simulation","one-shot-and-finite-blocklength-bounds"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "High-dimensional crossover of optimized port-based teleportation"
aliases: ["op-25342dbb8d64e728","op_25342dbb8d64e728","01M2M9FB96NK6Y6EMA2PM3M8DM"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_25342dbb8d64e728.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_25342dbb8d64e728","ulid":"01M2M9FB96NK6Y6EMA2PM3M8DM","aliases":["op_25342dbb8d64e728","01M2M9FB96NK6Y6EMA2PM3M8DM","op-25342dbb8d64e728"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-16T05:01:47.686Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["channel-simulation","one-shot-and-finite-blocklength-bounds"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"High-dimensional crossover of optimized port-based teleportation","status":"Solved","fields":["Quantum Information Theory"],"topics":["Channel simulation","One-shot and finite-blocklength bounds"],"statement":"What is the high-dimensional crossover fidelity of optimized deterministic port-based teleportation?\n\nLet $F_d^*(N)$ be the maximum entanglement fidelity of teleporting an unknown $d$-dimensional state with $N$ ports, optimizing both the resource state and Alice's measurement while Bob only selects a port. Use\n\n\\begin{equation}\nF_e(\\mathcal T)=\\operatorname{Tr}\\!\\left[\\Phi_d(\\operatorname{id}\\otimes\\mathcal T)(\\Phi_d)\\right],\n\\qquad\n\\Phi_d=\\frac1d\\sum_{a,b=1}^d|aa\\rangle\\langle bb|.\n\\label{eq:2534-1}\n\\end{equation}\n\nFor each fixed $c>0$, define\n\n\\begin{equation}\nN_d=\\max\\{1,\\lfloor cd^2\\rfloor\\},\n\\qquad\n\\varphi(c)=\\lim_{d\\to\\infty}F_d^*(N_d).\n\\label{eq:2534-2}\n\\end{equation}\n\nDoes the limit in Eq.~\\eqref{eq:2534-2} exist for every $c>0$, and if so, what is $\\varphi(c)$? Equation~\\eqref{eq:2534-1} fixes the fidelity convention.","source":"The question is explicitly posed or retained as open in the cited primary literature \\sourcecite{ref:2534-christandl21}{Christandl21}\\sourcecite{ref:2534-yoshida26}{Yoshida26}.  The statement is rewritten here to make its hypotheses and success criterion self-contained.","progress":["Finite-resource optimization is already characterized by a teleportation-matrix eigenvalue. In particular,\n  \\begin{equation}\nF_d^*(N)=\\frac{N}{d^2}\\qquad(1\\leq N\\leq d).\n\\label{eq:2534-4}\n\\end{equation}\n  This exact regime does not reach $N\\sim c d^2$ for fixed positive $c$. \\sourcecite{ref:2534-mozrzymas18}{Mozrzymas18}\n\nThe displayed definitions, constraints, and target bounds are recorded in Eqs.~\\eqref{eq:2534-4}.","The optimized exact probabilistic protocol has success probability\n  \\begin{equation}\np_d^*(N)=\\frac{N}{N+d^2-1}.\n\\label{eq:2534-5}\n\\end{equation}\n  Converting failure into an arbitrary port output gives a deterministic protocol with fidelity at least $p_d^*(N)$. Consequently,\n  \\begin{equation}\n\\liminf_{d\\to\\infty}F_d^*(N_d)\\geq\\frac{c}{1+c}.\n\\label{eq:2534-6}\n\\end{equation}\n  Section 8 explicitly identifies the fixed-ratio limit as an open direction. \\sourcecite{ref:2534-christandl21}{Christandl21}\n\nThe displayed definitions, constraints, and target bounds are recorded in Eqs.~\\eqref{eq:2534-5}, \\eqref{eq:2534-6}.","An elementary no-signalling consequence of the protocol model gives\n  \\begin{equation}\nF_d^*(N)\\leq\\min\\left\\{1,\\frac{N}{d^2}\\right\\}.\n\\label{eq:2534-7}\n\\end{equation}\n  Indeed, for a fixed port $B_i$, its subnormalized reference–output state in branch $i$ is bounded above by the unconditional state $\\mathbb I_R/d\\otimes\\rho_{B_i}$. Its overlap with $\\Phi_d$ is therefore at most $1/d^2$; summing over $N$ selected-port branches proves the bound. Combining this derivation with the preceding lower bound yields the useful, not claimed sharp, bracket\n  \\begin{equation}\n\\frac{c}{1+c}\n  \\leq\\liminf_{d\\to\\infty}F_d^*(N_d)\n  \\leq\\limsup_{d\\to\\infty}F_d^*(N_d)\n  \\leq\\min\\{1,c\\}.\n\\label{eq:2534-8}\n\\end{equation}\n  This paragraph supplies a direct derivation rather than attributing the bracket to a new theorem of the cited paper. \\sourcecite{ref:2534-christandl21}{Christandl21}\n\nThe displayed definitions, constraints, and target bounds are recorded in Eqs.~\\eqref{eq:2534-7}, \\eqref{eq:2534-8}.","The 2026 correspondence relates the problem to unitary estimation with $N_d-1$ queries, but its order estimate $1-F_d^*(N)=\\Theta(d^4N^{-2})$ does not determine $\\varphi(c)$. In particular, a fixed-$d$ expansion cannot be substituted into this joint limit without uniform error control. \\sourcecite{ref:2534-yoshida26}{Yoshida26}","Historical GitHub report (2026-09-24): Yuxuan Zhang (GitHub: yuxuanzhang1995) reported a candidate formula for the joint high-dimensional port-based-teleportation crossover limit. \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/109}{Issue \\#109}.","The main theorem of Zhang \\sourcecite{ref:2534-zha26}{Zha26} establishes the optimized entanglement-fidelity limit for each fixed port ratio $c>0$. It equals $c$ for $0<c\\leq1/4$ and is given by a one-parameter integral formula above that threshold."],"references":[{"key":"Mozrzymas18","label":"ref:2534-mozrzymas18","tex":"M. Mozrzymas, M. Studziński, S. Strelchuk, and M. Horodecki, \"Optimal Port-based Teleportation,\" \\emph{New Journal of Physics} 20, 053006 (2018). \\href{https://doi.org/10.1088/1367-2630/aab8e7}{doi:10.1088/1367-2630/aab8e7}; \\href{https://arxiv.org/abs/1707.08456}{arXiv:1707.08456}."},{"key":"Christandl21","label":"ref:2534-christandl21","tex":"M. Christandl, F. Leditzky, C. Majenz, G. Smith, F. Speelman, and M. Walter, \"Asymptotic performance of port-based teleportation,\" \\emph{Communications in Mathematical Physics} 381, 379–451 (2021). \\href{https://doi.org/10.1007/s00220-020-03884-0}{doi:10.1007/s00220-020-03884-0}; \\href{https://arxiv.org/abs/1809.10751}{arXiv:1809.10751}."},{"key":"Yoshida26","label":"ref:2534-yoshida26","tex":"S. Yoshida, Y. Koizumi, M. Studziński, M. T. Quintino, and M. Murao, \"One-to-One Correspondence between Deterministic Port-Based Teleportation and Unitary Estimation,\" \\emph{IEEE Transactions on Information Theory} 72, 2358–2377 (2026). \\href{https://doi.org/10.1109/TIT.2026.3658543}{doi:10.1109/TIT.2026.3658543}; \\href{https://arxiv.org/abs/2408.11902}{arXiv:2408.11902}."},{"key":"Zha26","label":"ref:2534-zha26","tex":"Yuxuan Zhang, ``The high-dimensional crossover of optimized port-based teleportation'' (Zenodo manuscript collection v1.0, 2026-09-26. \\href{https://zenodo.org/records/22969546/files/pbt-crossover.pdf}{Manuscript}). \\href{https://doi.org/10.5281/zenodo.22969546}{doi:10.5281/zenodo.22969546}."}],"comment":"This determines the joint limit when the number of ports grows quadratically in the local dimension, with both the resource and the measurement optimized.","contributors":[]}}
---
## Source

The question is explicitly posed or retained as open in the cited primary literature [Christandl21](https://doi.org/10.1007/s00220-020-03884-0)[Yoshida26](https://doi.org/10.1109/TIT.2026.3658543). The statement is rewritten here to make its hypotheses and success criterion self-contained.

## Progress

Finite-resource optimization is already characterized by a teleportation-matrix eigenvalue. In particular,

$$
F_d^*(N)=\frac{N}{d^2}\qquad(1\leq N\leq d).
\tag{3}
$$

This exact regime does not reach $N\sim c d^2$ for fixed positive $c$. [Mozrzymas18](https://doi.org/10.1088/1367-2630/aab8e7)

The displayed definitions, constraints, and target bounds are recorded in Eqs. (3).

The optimized exact probabilistic protocol has success probability

$$
p_d^*(N)=\frac{N}{N+d^2-1}.
\tag{4}
$$

Converting failure into an arbitrary port output gives a deterministic protocol with fidelity at least $p_d^*(N)$. Consequently,

$$
\liminf_{d\to\infty}F_d^*(N_d)\geq\frac{c}{1+c}.
\tag{5}
$$

Section 8 explicitly identifies the fixed-ratio limit as an open direction. [Christandl21](https://doi.org/10.1007/s00220-020-03884-0)

The displayed definitions, constraints, and target bounds are recorded in Eqs. (4), (5).

An elementary no-signalling consequence of the protocol model gives

$$
F_d^*(N)\leq\min\left\{1,\frac{N}{d^2}\right\}.
\tag{6}
$$

Indeed, for a fixed port $B_i$, its subnormalized reference–output state in branch $i$ is bounded above by the unconditional state $\mathbb I_R/d\otimes\rho_{B_i}$. Its overlap with $\Phi_d$ is therefore at most $1/d^2$; summing over $N$ selected-port branches proves the bound. Combining this derivation with the preceding lower bound yields the useful, not claimed sharp, bracket

$$
\frac{c}{1+c}
 \leq\liminf_{d\to\infty}F_d^*(N_d)
 \leq\limsup_{d\to\infty}F_d^*(N_d)
 \leq\min\{1,c\}.
\tag{7}
$$

This paragraph supplies a direct derivation rather than attributing the bracket to a new theorem of the cited paper. [Christandl21](https://doi.org/10.1007/s00220-020-03884-0)

The displayed definitions, constraints, and target bounds are recorded in Eqs. (6), (7).

The 2026 correspondence relates the problem to unitary estimation with $N_d-1$ queries, but its order estimate $1-F_d^*(N)=\Theta(d^4N^{-2})$ does not determine $\varphi(c)$. In particular, a fixed-$d$ expansion cannot be substituted into this joint limit without uniform error control. [Yoshida26](https://doi.org/10.1109/TIT.2026.3658543)

Historical GitHub report (2026-09-24): Yuxuan Zhang (GitHub: yuxuanzhang1995) reported a candidate formula for the joint high-dimensional port-based-teleportation crossover limit. [Issue #109](https://github.com/Naixu-Guo/quantum-open-problems/issues/109).

The main theorem of Zhang [Zha26](https://doi.org/10.5281/zenodo.22969546) establishes the optimized entanglement-fidelity limit for each fixed port ratio $c>0$. It equals $c$ for $0<c\leq1/4$ and is given by a one-parameter integral formula above that threshold.

## Comment

This determines the joint limit when the number of ports grows quadratically in the local dimension, with both the resource and the measurement optimized.

## References

**Mozrzymas18** M. Mozrzymas, M. Studziński, S. Strelchuk, and M. Horodecki, "Optimal Port-based Teleportation," *New Journal of Physics* 20, 053006 (2018). [doi:10.1088/1367-2630/aab8e7](https://doi.org/10.1088/1367-2630/aab8e7); [arXiv:1707.08456](https://arxiv.org/abs/1707.08456).

**Christandl21** M. Christandl, F. Leditzky, C. Majenz, G. Smith, F. Speelman, and M. Walter, "Asymptotic performance of port-based teleportation," *Communications in Mathematical Physics* 381, 379–451 (2021). [doi:10.1007/s00220-020-03884-0](https://doi.org/10.1007/s00220-020-03884-0); [arXiv:1809.10751](https://arxiv.org/abs/1809.10751).

**Yoshida26** S. Yoshida, Y. Koizumi, M. Studziński, M. T. Quintino, and M. Murao, "One-to-One Correspondence between Deterministic Port-Based Teleportation and Unitary Estimation," *IEEE Transactions on Information Theory* 72, 2358–2377 (2026). [doi:10.1109/TIT.2026.3658543](https://doi.org/10.1109/TIT.2026.3658543); [arXiv:2408.11902](https://arxiv.org/abs/2408.11902).

**Zha26** Yuxuan Zhang, “The high-dimensional crossover of optimized port-based teleportation” (Zenodo manuscript collection v1.0, 2026-09-26. [Manuscript](https://zenodo.org/records/22969546/files/pbt-crossover.pdf)). [doi:10.5281/zenodo.22969546](https://doi.org/10.5281/zenodo.22969546).
