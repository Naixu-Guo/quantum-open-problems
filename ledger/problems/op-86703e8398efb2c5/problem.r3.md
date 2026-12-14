---
id: "01M91W5E5B5Q9VQ02CT7ZM5ZAC"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-channel-structure","quantum-separability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5E4J6YR3SA5JYQC092ZD","01M91W5DZW4E0R2W08QDN2B46M","01M91W5E0MDX9K3MV7M0KDYYYJ"]
title: "Does local entanglement annihilation at every tensor power imply entanglement breaking?"
aliases: ["op-86703e8398efb2c5","op_86703e8398efb2c5","01M91W5E5B5Q9VQ02CT7ZM5ZAC"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_86703e8398efb2c5.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_86703e8398efb2c5","ulid":"01M91W5E5B5Q9VQ02CT7ZM5ZAC","aliases":["op_86703e8398efb2c5","01M91W5E5B5Q9VQ02CT7ZM5ZAC","op-86703e8398efb2c5"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.459Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-channel-structure","quantum-separability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5E4J6YR3SA5JYQC092ZD","01M91W5DZW4E0R2W08QDN2B46M","01M91W5E0MDX9K3MV7M0KDYYYJ"]},"title":"Does local entanglement annihilation at every tensor power imply entanglement breaking?","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum channel structure","Quantum separability"],"statement":"Must a finite-dimensional quantum channel $\\mathcal N:A\\to B$ be entanglement breaking if applying it to every subsystem always leaves the outputs fully separable?\n\nMore precisely, suppose that for every integer $n\\geq2$ and every state $\\rho$ on $A^{\\otimes n}$ we have\n\\begin{equation}\n\\mathcal N^{\\otimes n}(\\rho)\\in\\mathsf{SEP}(B_1:\\cdots:B_n),\\qquad B_i\\simeq B.\n\\label{eq:p41-separability}\n\\end{equation}\nHere $\\mathsf{SEP}(B_1:\\cdots:B_n)$ is the set of states fully separable across all $n$ output systems. The conclusion would mean that $(\\operatorname{id}_R\\otimes\\mathcal N)(\\tau_{RA})$ is separable across $R:B$ for every finite reference $R$ and every input state $\\tau_{RA}$.","source":"Moravčíková and Ziman introduce the hierarchy of locally entanglement-annihilating channels \\sourcecite{ref:p41-mz10}{MZ10}. Christandl, Müller-Hermes and Wolf discuss its all-powers version in Section III.5 \\sourcecite{ref:p41-cmw19}{CMW19}.","progress":["Lemma III.2 of Christandl, Müller-Hermes and Wolf proves that an all-powers locally entanglement-annihilating channel is entanglement breaking whenever its input or output is a qubit \\sourcecite{ref:p41-cmw19}{CMW19}."],"references":[{"key":"MZ10","label":"ref:p41-mz10","tex":"L. Moravčíková and M. Ziman, ``Entanglement-annihilating and entanglement-breaking channels,'' \\emph{Journal of Physics A: Mathematical and Theoretical} \\textbf{43}, 275306 (2010). \\href{https://arxiv.org/abs/1006.2502}{arXiv:1006.2502}."},{"key":"CMW19","label":"ref:p41-cmw19","tex":"M. Christandl, A. Müller-Hermes and M. M. Wolf, ``When do composed maps become entanglement breaking?,'' \\emph{Annales Henri Poincaré} \\textbf{20}, 2295--2322 (2019). \\href{https://arxiv.org/abs/1807.01266}{arXiv:1807.01266}."}],"comment":"The unresolved case has input and output dimensions at least three. Equation~\\eqref{eq:p41-separability} tests inputs on which every factor passes through the channel. Entanglement breaking tests separability from a reference on which the channel does not act.","contributors":[]}}
---
## Source

Moravčíková and Ziman introduce the hierarchy of locally entanglement-annihilating channels [MZ10](https://arxiv.org/abs/1006.2502). Christandl, Müller-Hermes and Wolf discuss its all-powers version in Section III.5 [CMW19](https://doi.org/10.1007/s00023-019-00774-7).

## Progress

Lemma III.2 of Christandl, Müller-Hermes and Wolf proves that an all-powers locally entanglement-annihilating channel is entanglement breaking whenever its input or output is a qubit [CMW19](https://doi.org/10.1007/s00023-019-00774-7).

## Comment

The unresolved case has input and output dimensions at least three. Equation (1) tests inputs on which every factor passes through the channel. Entanglement breaking tests separability from a reference on which the channel does not act.

## References

**MZ10** L. Moravčíková and M. Ziman, “Entanglement-annihilating and entanglement-breaking channels,” *Journal of Physics A: Mathematical and Theoretical* **43**, 275306 (2010). [arXiv:1006.2502](https://arxiv.org/abs/1006.2502).

**CMW19** M. Christandl, A. Müller-Hermes and M. M. Wolf, “When do composed maps become entanglement breaking?,” *Annales Henri Poincaré* **20**, 2295–2322 (2019). [arXiv:1807.01266](https://arxiv.org/abs/1807.01266).
