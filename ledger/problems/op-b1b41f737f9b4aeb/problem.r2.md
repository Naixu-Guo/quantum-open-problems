---
id: "01M1HME780G3PDHGCZMWV9MP71"
type: "Problem"
schemaVersion: "1.0"
revision: 2
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-06T07:50:41.964Z"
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
relatedProblemIds: []
title: "Tough error models"
aliases: ["op-b1b41f737f9b4aeb","op_b1b41f737f9b4aeb","01M1HME780G3PDHGCZMWV9MP71","v2-tough-error-models","open-problem-v2-problem-14"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_b1b41f737f9b4aeb.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_b1b41f737f9b4aeb","ulid":"01M1HME780G3PDHGCZMWV9MP71","aliases":["op_b1b41f737f9b4aeb","01M1HME780G3PDHGCZMWV9MP71","op-b1b41f737f9b4aeb","v2-tough-error-models","open-problem-v2-problem-14"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-04T22:04:59Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Tough error models","status":"Solved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory"],"statement":"Determine $c(e,n)$ and construct tough error models in the sense of\n\\sourcecite{ref:p14-krueger-werner}{KW05}.  Let\n$H=\\mathbb{C}^n$, and let an $e$-dimensional error model be a complex linear\nsubspace $E\\subseteq\\operatorname{End}(H)$ with $1\\le e\\le n^2$.  A linear\nsubspace $C\\subseteq H$ corrects $E$ exactly when, for every $A,B\\in E$, there\nis a scalar $\\lambda(A,B)\\in\\mathbb{C}$ such that\n\\begin{equation}\n  P_C A^\\dagger B P_C=\\lambda(A,B)P_C,\n  \\label{eq:p14-error-correction-condition}\n\\end{equation}\nwhere $P_C$ is the orthogonal projector onto $C$.  Define the guaranteed code\ndimension by\n\\begin{equation}\n  c(e,n)\n  :=\\min_{\\substack{E\\subseteq\\operatorname{End}(H)\\\\\n                    \\dim E=e}}\n    \\max\\left\\{\n      \\dim C:\n      \\begin{array}{l}\n        C\\subseteq H\\text{ is a linear subspace, and}\\\\\n        \\forall A,B\\in E\\ \\exists\\lambda(A,B)\\in\\mathbb{C}:\\\n        P_C A^\\dagger B P_C=\\lambda(A,B)P_C\n      \\end{array}\n    \\right\\}.\n  \\label{eq:p14-guaranteed-code-dimension}\n\\end{equation}\nDetermine $c(e,n)$ in Eq.~\\eqref{eq:p14-guaranteed-code-dimension}, exactly\nor with asymptotically matching bounds, and exhibit explicit tough error\nmodels whose largest correcting code is close to this value.","source":"Kr\\\"uger and Werner explicitly introduce the extremal function $c(e,n)$ and\nask for tough error models attaining its scale\n\\sourcecite{ref:p14-krueger-werner}{KW05}.","progress":["Zhang proves the bounds in Eq.~\\eqref{eq:p14-matching-bounds} for every $n\\ge1$ and $1\\le e\\le n^2$ in Theorem~1.1 of his preprint.\n\\begin{equation}\n  \\max\\!\\left\\{1,\\left\\lfloor\\frac{n+1}{e^2+1}\\right\\rfloor\\right\\}\n  \\le c(e,n)\\le\n  \\left\\lceil\\frac{n}{e^2+1}\\right\\rceil.\n  \\label{eq:p14-matching-bounds}\n\\end{equation}\nThe bounds differ by at most one. Explicit error spaces attain the upper bound, so their largest correcting codes are within one dimension of the worst possible value. In particular, $c(e,n)\\sim n/(e^2+1)$ whenever $n/(e^2+1)\\to\\infty$, including when $e$ varies with $n$. This resolves the asymptotically matching-bounds alternative in the statement \\sourcecite{ref:p14-zhang}{Zha26}. The report is linked in \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/154}{GitHub \\#154}.","The compression condition in\n  Eq.~\\eqref{eq:p14-error-correction-condition} is the Knill--Laflamme\n  criterion for perfect correction of the linear error space $E$\n  \\sourcecite{ref:p14-knill-laflamme-viola}{KLV00}.","The earlier Knill--Laflamme--Viola existence argument and the projection\n  construction recorded in the source gave the ceiling-sensitive bounds\n  \\begin{equation}\n    \\left\\lceil\n      \\frac{\\left\\lceil n/e^2\\right\\rceil}{e^2+1}\n    \\right\\rceil\n    \\le c(e,n)\n    \\le\\left\\lceil\\frac{n}{e}\\right\\rceil.\n    \\label{eq:p14-known-bounds}\n  \\end{equation}\n  The upper bound uses an error space spanned by nearly equal-rank orthogonal\n  projections.  These earlier bounds leave a polynomial gap in $e$\n  \\sourcecite{ref:p14-knill-laflamme-viola}{KLV00},\n  \\sourcecite{ref:p14-krueger-werner}{KW05}.","The one-error case can be settled exactly.  For\n  $E=\\operatorname{span}\\{A\\}$, the condition is a scalar compression of the\n  Hermitian matrix $A^\\dagger A$.  The Hermitian higher-rank numerical-range\n  formula therefore gives\n  \\begin{equation}\n    c(1,n)=\\left\\lceil\\frac{n}{2}\\right\\rceil.\n    \\label{eq:p14-one-error-exact}\n  \\end{equation}\n  A positive matrix with simple spectrum makes\n  Eq.~\\eqref{eq:p14-one-error-exact} sharp\n  \\sourcecite{ref:p14-choi-et-al}{CKZ06}.  At the other extreme, the upper\n  construction in Eq.~\\eqref{eq:p14-known-bounds} (extending the span of $n$\n  rank-one coordinate projections to an $e$-dimensional subspace when\n  $e>n$), together with the trivial one-dimensional code, gives $c(e,n)=1$\n  for $e\\ge n$.","Before the bounds in Eq.~\\eqref{eq:p14-matching-bounds}, Weaver's quantum Tur\\'an framework interpreted scalar compressions as quantum anticliques \\sourcecite{ref:p14-weaver}{Wea19}. Allen and Kornell's low-dimensional anticlique theorem applied to\n$\\mathcal{V}_E:=\\operatorname{span}(\\{I\\}\\cup\\{A^\\dagger B:A,B\\in E\\})$.\nSince $\\dim\\mathcal{V}_E\\le5$ when $e=2$, it gave $c(2,n)\\ge\\lceil n/9\\rceil$, improving the historical lower bound of order $n/20$ \\sourcecite{ref:p14-allen-kornell}{AK25}."],"references":[{"key":"KLV00","label":"ref:p14-knill-laflamme-viola","tex":"E. Knill, R. Laflamme, and L. Viola,\n  ``Theory of Quantum Error Correction for General Noise,''\n  \\emph{Physical Review Letters} \\textbf{84}, 2525--2528 (2000).\n  \\href{https://doi.org/10.1103/PhysRevLett.84.2525}{doi:10.1103/PhysRevLett.84.2525};\n  \\href{https://arxiv.org/abs/quant-ph/9908066}{arXiv:quant-ph/9908066}."},{"key":"CKZ06","label":"ref:p14-choi-et-al","tex":"M.-D. Choi, D. W. Kribs, and K. Życzkowski,\n  ``Higher-Rank Numerical Ranges and Compression Problems,''\n  \\emph{Linear Algebra and its Applications} \\textbf{418}, 828--839 (2006).\n  \\href{https://doi.org/10.1016/j.laa.2006.03.019}{doi:10.1016/j.laa.2006.03.019};\n  \\href{https://arxiv.org/abs/math/0511278}{arXiv:math/0511278}."},{"key":"KW05","label":"ref:p14-krueger-werner","tex":"O. Krüger and R. F. Werner (eds.),\n  ``Some Open Problems in Quantum Information Theory,''\n  arXiv:quant-ph/0504166 (2005).\n  \\href{https://doi.org/10.48550/arXiv.quant-ph/0504166}{doi:10.48550/arXiv.quant-ph/0504166};\n  \\href{https://arxiv.org/abs/quant-ph/0504166}{arXiv:quant-ph/0504166}."},{"key":"Wea19","label":"ref:p14-weaver","tex":"N. Weaver,\n  ``The `Quantum' Turán Problem for Operator Systems,''\n  \\emph{Pacific Journal of Mathematics} \\textbf{301}, 335--349 (2019).\n  \\href{https://doi.org/10.2140/pjm.2019.301.335}{doi:10.2140/pjm.2019.301.335}."},{"key":"AK25","label":"ref:p14-allen-kornell","tex":"A. L. Allen and A. Kornell,\n  ``The Quantum Ramsey Numbers $QR(2,k)$,''\n  \\emph{Linear and Multilinear Algebra} \\textbf{73}, 3959--3964 (2025).\n  \\href{https://doi.org/10.1080/03081087.2025.2578529}{doi:10.1080/03081087.2025.2578529};\n  \\href{https://arxiv.org/abs/2507.04128}{arXiv:2507.04128}."},{"key":"Zha26","label":"ref:p14-zhang","tex":"Y. Zhang, ``Scalar compressions and asymptotically optimal tough error models,'' Preprint (2026), version 1.1. \\href{https://doi.org/10.5281/zenodo.24207864}{doi:10.5281/zenodo.24207864}."}],"comment":"The original statement accepts asymptotically matching bounds together with explicit tough error models. The preprint supplies the bounds in Eq.~\\eqref{eq:p14-matching-bounds} and explicit tough error models for arbitrary complex linear error spaces \\sourcecite{ref:p14-zhang}{Zha26}. The lower bound uses a scalar-compression theorem for a $D$-dimensional operator system, with rank $k$ guaranteed when $2\\le k\\le n$ and $n\\ge Dk-1$ (Theorem~2.1). The error spaces in the statement need not contain the identity or satisfy a trace-preserving Kraus normalization.\n\nExact finite values remain undetermined for some parameters. For example, Eq.~\\eqref{eq:p14-matching-bounds} leaves $1\\le c(2,6)\\le2$. The preprint resolves the stated asymptotic alternative while leaving this integer-rounding question open."}}
---
## Source

Krüger and Werner explicitly introduce the extremal function $c(e,n)$ and ask for tough error models attaining its scale [KW05](https://doi.org/10.48550/arXiv.quant-ph/0504166).

## Progress

Zhang proves the bounds in Eq. (3) for every $n\ge1$ and $1\le e\le n^2$ in Theorem 1.1 of his preprint.

$$
\max\!\left\{1,\left\lfloor\frac{n+1}{e^2+1}\right\rfloor\right\}
 \le c(e,n)\le
 \left\lceil\frac{n}{e^2+1}\right\rceil.
\tag{3}
$$

The bounds differ by at most one. Explicit error spaces attain the upper bound, so their largest correcting codes are within one dimension of the worst possible value. In particular, $c(e,n)\sim n/(e^2+1)$ whenever $n/(e^2+1)\to\infty$, including when $e$ varies with $n$. This resolves the asymptotically matching-bounds alternative in the statement [Zha26](https://doi.org/10.5281/zenodo.24207864). The report is linked in [GitHub #154](https://github.com/Naixu-Guo/quantum-open-problems/issues/154).

The compression condition in Eq. (1) is the Knill–Laflamme criterion for perfect correction of the linear error space $E$ [KLV00](https://doi.org/10.1103/PhysRevLett.84.2525).

The earlier Knill–Laflamme–Viola existence argument and the projection construction recorded in the source gave the ceiling-sensitive bounds

$$
\left\lceil
 \frac{\left\lceil n/e^2\right\rceil}{e^2+1}
 \right\rceil
 \le c(e,n)
 \le\left\lceil\frac{n}{e}\right\rceil.
 \tag{4}
$$

The upper bound uses an error space spanned by nearly equal-rank orthogonal projections. These earlier bounds leave a polynomial gap in $e$ [KLV00](https://doi.org/10.1103/PhysRevLett.84.2525), [KW05](https://doi.org/10.48550/arXiv.quant-ph/0504166).

The one-error case can be settled exactly. For $E=\operatorname{span}\{A\}$, the condition is a scalar compression of the Hermitian matrix $A^\dagger A$. The Hermitian higher-rank numerical-range formula therefore gives

$$
c(1,n)=\left\lceil\frac{n}{2}\right\rceil.
 \tag{5}
$$

A positive matrix with simple spectrum makes Eq. (5) sharp [CKZ06](https://doi.org/10.1016/j.laa.2006.03.019). At the other extreme, the upper construction in Eq. (4) (extending the span of $n$ rank-one coordinate projections to an $e$-dimensional subspace when $e>n$), together with the trivial one-dimensional code, gives $c(e,n)=1$ for $e\ge n$.

Before the bounds in Eq. (3), Weaver’s quantum Turán framework interpreted scalar compressions as quantum anticliques [Wea19](https://doi.org/10.2140/pjm.2019.301.335). Allen and Kornell’s low-dimensional anticlique theorem applied to $\mathcal{V}_E:=\operatorname{span}(\{I\}\cup\{A^\dagger B:A,B\in E\})$. Since $\dim\mathcal{V}_E\le5$ when $e=2$, it gave $c(2,n)\ge\lceil n/9\rceil$, improving the historical lower bound of order $n/20$ [AK25](https://doi.org/10.1080/03081087.2025.2578529).

## Comment

The original statement accepts asymptotically matching bounds together with explicit tough error models. The preprint supplies the bounds in Eq. (3) and explicit tough error models for arbitrary complex linear error spaces [Zha26](https://doi.org/10.5281/zenodo.24207864). The lower bound uses a scalar-compression theorem for a $D$-dimensional operator system, with rank $k$ guaranteed when $2\le k\le n$ and $n\ge Dk-1$ (Theorem 2.1). The error spaces in the statement need not contain the identity or satisfy a trace-preserving Kraus normalization.

Exact finite values remain undetermined for some parameters. For example, Eq. (3) leaves $1\le c(2,6)\le2$. The preprint resolves the stated asymptotic alternative while leaving this integer-rounding question open.

## References

**KLV00** E. Knill, R. Laflamme, and L. Viola, “Theory of Quantum Error Correction for General Noise,” *Physical Review Letters* **84**, 2525–2528 (2000). [doi:10.1103/PhysRevLett.84.2525](https://doi.org/10.1103/PhysRevLett.84.2525); [arXiv:quant-ph/9908066](https://arxiv.org/abs/quant-ph/9908066).

**CKZ06** M.-D. Choi, D. W. Kribs, and K. Życzkowski, “Higher-Rank Numerical Ranges and Compression Problems,” *Linear Algebra and its Applications* **418**, 828–839 (2006). [doi:10.1016/j.laa.2006.03.019](https://doi.org/10.1016/j.laa.2006.03.019); [arXiv:math/0511278](https://arxiv.org/abs/math/0511278).

**KW05** O. Krüger and R. F. Werner (eds.), “Some Open Problems in Quantum Information Theory,” arXiv:quant-ph/0504166 (2005). [doi:10.48550/arXiv.quant-ph/0504166](https://doi.org/10.48550/arXiv.quant-ph/0504166); [arXiv:quant-ph/0504166](https://arxiv.org/abs/quant-ph/0504166).

**Wea19** N. Weaver, “The ‘Quantum’ Turán Problem for Operator Systems,” *Pacific Journal of Mathematics* **301**, 335–349 (2019). [doi:10.2140/pjm.2019.301.335](https://doi.org/10.2140/pjm.2019.301.335).

**AK25** A. L. Allen and A. Kornell, “The Quantum Ramsey Numbers $QR(2,k)$,” *Linear and Multilinear Algebra* **73**, 3959–3964 (2025). [doi:10.1080/03081087.2025.2578529](https://doi.org/10.1080/03081087.2025.2578529); [arXiv:2507.04128](https://arxiv.org/abs/2507.04128).

**Zha26** Y. Zhang, “Scalar compressions and asymptotically optimal tough error models,” Preprint (2026), version 1.1. [doi:10.5281/zenodo.24207864](https://doi.org/10.5281/zenodo.24207864).
