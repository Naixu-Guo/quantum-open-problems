---
id: "01M91W5DNEZMMVHRWAQWANKQEZ"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-05T03:55:07.355Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["matrix-and-entropy-inequalities","open-quantum-systems"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Exact tensorization of the qudit depolarizing log-Sobolev constant"
aliases: ["op-3966c7ac3eee354b","op_3966c7ac3eee354b","01M91W5DNEZMMVHRWAQWANKQEZ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_3966c7ac3eee354b.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_3966c7ac3eee354b","ulid":"01M91W5DNEZMMVHRWAQWANKQEZ","aliases":["op_3966c7ac3eee354b","01M91W5DNEZMMVHRWAQWANKQEZ","op-3966c7ac3eee354b"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:43.950Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["matrix-and-entropy-inequalities","open-quantum-systems"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Exact tensorization of the qudit depolarizing log-Sobolev constant","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Matrix and entropy inequalities","Open quantum systems"],"statement":"Consider $n$ identical qudits, each subject to independent depolarizing noise with the same full-rank stationary state $\\sigma$ on $\\mathbb C^d$, where $d\\geq3$ and $\\operatorname{Tr}\\sigma=1$. On a single qudit the noise gradually replaces an observable $X$ by its stationary mean times the identity $I$. In the Heisenberg picture, the semigroup and its generator are given by Eq.~\\eqref{eq:q11-noise} for $t\\geq0$.\n\\begin{equation}\n\\begin{aligned}\nT_t(X)&:=e^{-t}X+(1-e^{-t})\\operatorname{Tr}(\\sigma X)I,\\\\\n\\mathcal L(X)&:=X-\\operatorname{Tr}(\\sigma X)I,\\qquad T_t=e^{-t\\mathcal L}.\n\\end{aligned}\n\\label{eq:q11-noise}\n\\end{equation}\nOn $n$ qudits the stationary state is $\\tau:=\\sigma^{\\otimes n}$ and $T_t^{\\otimes n}=e^{-t\\mathcal L_n}$. The generator $\\mathcal L_n$ is the sum of $n$ local generators, each acting as $\\mathcal L$ on one site and as the identity map on the others.\n\nThe order-two logarithmic Sobolev inequality compares the entropy of an observable with the rate at which the noise dissipates its squared norm. Take a positive definite observable $X$ on all $n$ sites. Set $Y:=(\\tau^{1/4}X\\tau^{1/4})^2$, $m:=\\operatorname{Tr}Y$, and $\\rho_X:=Y/m$. The number $m$ is the squared weighted $L_2$ norm of $X$. Using the ordinary matrix trace and natural logarithms, define the weighted entropy and Dirichlet form by Eq.~\\eqref{eq:q11-functionals}.\n\\begin{equation}\n\\begin{aligned}\n\\operatorname{Ent}_{2,\\tau}(X)&:=m\\operatorname{Tr}\\bigl[\\rho_X(\\ln\\rho_X-\\ln\\tau)\\bigr],\\\\\n\\mathcal E_n(X)&:=\\operatorname{Tr}\\bigl[\\tau^{1/2}X\\tau^{1/2}\\mathcal L_n(X)\\bigr].\n\\end{aligned}\n\\label{eq:q11-functionals}\n\\end{equation}\nThe Dirichlet form is half the initial rate of decrease of the squared weighted norm under $T_t^{\\otimes n}$. The optimal constant $\\alpha_n$ is the largest $\\alpha$ for which $\\alpha\\operatorname{Ent}_{2,\\tau}(X)\\leq\\mathcal E_n(X)$ holds for every such $X$. Scalar multiples of the identity have zero entropy and zero Dirichlet form, so they impose no constraint. For a single site, writing $\\lambda$ for the smallest eigenvalue of $\\sigma$, the known value is $\\alpha_1=(1-2\\lambda)/\\ln((1-\\lambda)/\\lambda)$ \\sourcecite{ref:q11-bdr20}{BDR20}.\n\nDoes $\\alpha_n=\\alpha_1$ hold for every positive integer $n$ and every such $\\sigma$, even when the observable acts jointly on all $n$ qudits?","source":"Dong, Gao, Ou, Yao and Zhou pose exact tensorization of the logarithmic Sobolev constant beyond qubits in their discussion of open problems \\sourcecite{ref:q11-dgo26}{DGO26}.","progress":["Beigi, Datta and Rouzé evaluated the single-site constant for the generalized depolarizing semigroup and proved exact tensorization in local dimension two \\sourcecite{ref:q11-bdr20}{BDR20}.","In every local dimension and at every tensor power, Dong and coauthors lower-bound the product constant by $2/(3\\ln 2)$ times the single-site value \\sourcecite{ref:q11-dgo26}{DGO26}."],"references":[{"key":"DGO26","label":"ref:q11-dgo26","tex":"Yangjing Dong, Li Gao, Fengning Ou, Penghui Yao, and Haigang Zhou, \\emph{Dimension-Free Approximate Tensorization of Quantum Hypercontractivity for Qudit Depolarizing Semigroups}. Preprint (2026). \\href{https://arxiv.org/abs/2606.17729}{arXiv:2606.17729}."},{"key":"BDR20","label":"ref:q11-bdr20","tex":"Salman Beigi, Nilanjana Datta, and Cambyse Rouzé, \\emph{Quantum reverse hypercontractivity: its tensorization and application to strong converses}. Communications in Mathematical Physics 376(2), 753-794 (2020). \\href{https://arxiv.org/abs/1804.10100}{arXiv:1804.10100}. \\href{https://doi.org/10.1007/s00220-020-03739-8}{doi:10.1007/s00220-020-03739-8}."}],"comment":"Testing the product inequality on an observable supported on one site gives the single-site value as an upper bound. The question is whether one can attain this bound for every blocklength.","contributors":[]}}
---
## Source

Dong, Gao, Ou, Yao and Zhou pose exact tensorization of the logarithmic Sobolev constant beyond qubits in their discussion of open problems [DGO26](https://arxiv.org/abs/2606.17729).

## Progress

Beigi, Datta and Rouzé evaluated the single-site constant for the generalized depolarizing semigroup and proved exact tensorization in local dimension two [BDR20](https://doi.org/10.1007/s00220-020-03739-8).

In every local dimension and at every tensor power, Dong and coauthors lower-bound the product constant by $2/(3\ln 2)$ times the single-site value [DGO26](https://arxiv.org/abs/2606.17729).

## Comment

Testing the product inequality on an observable supported on one site gives the single-site value as an upper bound. The question is whether one can attain this bound for every blocklength.

## References

**DGO26** Yangjing Dong, Li Gao, Fengning Ou, Penghui Yao, and Haigang Zhou, *Dimension-Free Approximate Tensorization of Quantum Hypercontractivity for Qudit Depolarizing Semigroups*. Preprint (2026). [arXiv:2606.17729](https://arxiv.org/abs/2606.17729).

**BDR20** Salman Beigi, Nilanjana Datta, and Cambyse Rouzé, *Quantum reverse hypercontractivity: its tensorization and application to strong converses*. Communications in Mathematical Physics 376(2), 753-794 (2020). [arXiv:1804.10100](https://arxiv.org/abs/1804.10100). [doi:10.1007/s00220-020-03739-8](https://doi.org/10.1007/s00220-020-03739-8).
