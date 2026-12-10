---
id: "01M91W5DQ1M4X18X8BYY3NSS3F"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["bosonic-channels","classical-capacity","gaussian-quantum-information"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "The finite-energy boundary of the optical multiple-access channel"
aliases: ["op-f6b3fc288ec9e053","op_f6b3fc288ec9e053","01M91W5DQ1M4X18X8BYY3NSS3F"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_f6b3fc288ec9e053.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_f6b3fc288ec9e053","ulid":"01M91W5DQ1M4X18X8BYY3NSS3F","aliases":["op_f6b3fc288ec9e053","01M91W5DQ1M4X18X8BYY3NSS3F","op-f6b3fc288ec9e053"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.001Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["bosonic-channels","classical-capacity","gaussian-quantum-information"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"The finite-energy boundary of the optical multiple-access channel","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Bosonic channels","Classical capacity","Gaussian quantum information"],"statement":"Alice and Bob send independent classical messages through the two input ports of a lossless beam splitter with transmissivity $0<\\eta<1$. For input annihilation operators $a,b$ and output operators $c,d$, its unitary $U_\\eta$ is specified up to a global phase by\n\\begin{equation}\n\\begin{aligned}\nU_\\eta^\\dagger c\\,U_\\eta &= \\sqrt{\\eta}\\,a+\\sqrt{1-\\eta}\\,b,\\\\\nU_\\eta^\\dagger d\\,U_\\eta &= -\\sqrt{1-\\eta}\\,a+\\sqrt{\\eta}\\,b.\n\\end{aligned}\n\\label{eq:q16-beam-splitter}\n\\end{equation}\nThe receiver gets port $C$ through the channel $\\mathcal B_\\eta(\\omega)=\\operatorname{Tr}_D(U_\\eta\\omega U_\\eta^\\dagger)$. A block of $n$ uses applies $\\mathcal B_\\eta^{\\otimes n}$ to codewords $\\rho_x^{A^n}\\otimes\\sigma_y^{B^n}$. Each sender may entangle their own modes across uses. Let $\\bar\\rho_{A^n}$ and $\\bar\\sigma_{B^n}$ be the averages of the respective codewords over uniform messages. For separate mean photon budgets $N_A$ and $N_B$, the codeword averages must satisfy\n\\begin{equation}\n\\frac1n\\sum_{j=1}^n\\operatorname{Tr}(\\bar\\rho_{A^n}a_j^\\dagger a_j)\\le N_A,\n\\qquad\n\\frac1n\\sum_{j=1}^n\\operatorname{Tr}(\\bar\\sigma_{B^n}b_j^\\dagger b_j)\\le N_B.\n\\label{eq:q16-energy}\n\\end{equation}\nFor given $\\eta$ and finite budgets $N_A,N_B$, what is the exact boundary of the unassisted rate pairs $(R_A,R_B)$, in bits per use, achievable when a joint measurement on the received modes decodes both messages with vanishing average error?","source":"Yen and Shapiro studied independent optical transmitters sharing a beam splitter. They gave the coherent-state capacity region and bounds for arbitrary quantum codewords \\sourcecite{ref:q16-ys05}{YS05}.","progress":["Coherent-state encodings achieve the unrestricted sum-rate bound $g(\\eta N_A+(1-\\eta)N_B)$, where $g(x):=(x+1)\\log_2(x+1)-x\\log_2 x$ for $x>0$ and $g(0):=0$ \\sourcecite{ref:q16-ys05}{YS05}.","Anderson and Bash derived bounds for a thermal-noise bosonic multiple-access channel and studied the rates attainable with Gaussian inputs \\sourcecite{ref:q16-ab22}{AB22}."],"references":[{"key":"YS05","label":"ref:q16-ys05","tex":"B. J. Yen and J. H. Shapiro, ``Multiple-Access Bosonic Communications,'' \\emph{Physical Review A} \\textbf{72}, 062312 (2005). \\href{https://doi.org/10.1103/PhysRevA.72.062312}{doi:10.1103/PhysRevA.72.062312}; \\href{https://arxiv.org/abs/quant-ph/0506171}{arXiv:quant-ph/0506171}."},{"key":"AB22","label":"ref:q16-ab22","tex":"Evan J.D. Anderson and Boulat A. Bash, \\emph{Fundamental Limits of Thermal-noise Lossy Bosonic Multiple Access Channel}. Preprint (2022). \\href{https://arxiv.org/abs/2207.00139}{arXiv:2207.00139}."}],"comment":"Knowing the maximum sum rate fixes one constraint on the boundary. Rates attainable by each individual sender under the two separate energy budgets are also needed.","contributors":[]}}
---
## Source

Yen and Shapiro studied independent optical transmitters sharing a beam splitter. They gave the coherent-state capacity region and bounds for arbitrary quantum codewords [YS05](https://doi.org/10.1103/PhysRevA.72.062312).

## Progress

Coherent-state encodings achieve the unrestricted sum-rate bound $g(\eta N_A+(1-\eta)N_B)$, where $g(x):=(x+1)\log_2(x+1)-x\log_2 x$ for $x>0$ and $g(0):=0$ [YS05](https://doi.org/10.1103/PhysRevA.72.062312).

Anderson and Bash derived bounds for a thermal-noise bosonic multiple-access channel and studied the rates attainable with Gaussian inputs [AB22](https://arxiv.org/abs/2207.00139).

## Comment

Knowing the maximum sum rate fixes one constraint on the boundary. Rates attainable by each individual sender under the two separate energy budgets are also needed.

## References

**YS05** B. J. Yen and J. H. Shapiro, “Multiple-Access Bosonic Communications,” *Physical Review A* **72**, 062312 (2005). [doi:10.1103/PhysRevA.72.062312](https://doi.org/10.1103/PhysRevA.72.062312); [arXiv:quant-ph/0506171](https://arxiv.org/abs/quant-ph/0506171).

**AB22** Evan J.D. Anderson and Boulat A. Bash, *Fundamental Limits of Thermal-noise Lossy Bosonic Multiple Access Channel*. Preprint (2022). [arXiv:2207.00139](https://arxiv.org/abs/2207.00139).
