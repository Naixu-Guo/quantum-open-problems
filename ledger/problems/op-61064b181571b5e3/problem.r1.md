---
id: "01MB2EZRF4JRN9YT6NQQCP60GQ"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-30T07:20:42.515Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-error-correction"]
topicIds: ["quantum-coding-theory","decoding-algorithms"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M1HME7800GAYCEBF3MNS33JF"]
title: "The depolarizing threshold of the square toric code"
aliases: ["op-61064b181571b5e3","op_61064b181571b5e3","01MB2EZRF4JRN9YT6NQQCP60GQ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_61064b181571b5e3.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_61064b181571b5e3","ulid":"01MB2EZRF4JRN9YT6NQQCP60GQ","aliases":["op_61064b181571b5e3","01MB2EZRF4JRN9YT6NQQCP60GQ","op-61064b181571b5e3"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-30T03:13:04.996Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-error-correction"],"topicIds":["quantum-coding-theory","decoding-algorithms"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M1HME7800GAYCEBF3MNS33JF"]},"title":"The depolarizing threshold of the square toric code","status":"Unsolved","fields":["Quantum Error Correction"],"topics":["Quantum coding theory","Decoding algorithms"],"statement":"Consider maximum likelihood decoding of the square toric code under independent depolarizing noise with perfect syndrome measurements.\n\nFor each integer $L\\geq 3$, take an $L\\times L$ square lattice with periodic boundaries and put one qubit on each edge. The stabilizer generators are products of Pauli $X$ on the edges incident to each vertex and products of Pauli $Z$ on the edges bounding each face. Their common $+1$ eigenspace encodes two qubits.\n\nFix the error probability $p\\in[0,3/4]$. Each qubit independently undergoes the identity with probability $1-p$ or one of the Pauli operators $X$, $Y$, $Z$ with probability $p/3$ each. The syndrome is the list of signs obtained by measuring the generators perfectly.\n\nTwo Pauli errors are in the same class if they differ by a product of the generators, up to phase. Given the syndrome, the decoder chooses a class with the largest conditional probability, summing the probabilities of all errors in each class. It fails if the actual error belongs to a different class.\n\nWrite $P_L(p)$ for this failure probability and define the threshold by\n\\begin{equation}\n  p_{\\mathrm{ML}}:=\\sup\\{p\\in[0,3/4]:\\lim_{L\\to\\infty}P_L(p)=0\\}.\n  \\label{eq:61064b18-threshold}\n\\end{equation}\n\nFor $0<x<1$, let $h_2(x):=-x\\log_2 x-(1-x)\\log_2(1-x)$ be the binary entropy in bits, with endpoint values defined by continuity. The hashing point $p_{\\mathrm h}$ is the unique solution in $(0,3/4)$ of\n\\begin{equation}\n  h_2(p_{\\mathrm h})+p_{\\mathrm h}\\log_2 3=1.\n  \\label{eq:61064b18-hashing}\n\\end{equation}\n\nDoes the decoding threshold $p_{\\mathrm{ML}}$ equal the hashing point $p_{\\mathrm h}$?","source":"The \\href{https://pubphys.com/problems/qi-fault-tolerance-noise-surface-code-hashing-bound}{PubPhys problem on the toric code} explicitly asks whether the threshold equals the hashing point. The comparison comes from the statistical mechanics analysis of Bombín and coauthors \\sourcecite{ref:61064b18-bombin}{BAOKM12}.","progress":["Bombín and coauthors express the probability weights of competing error classes in terms of a disordered eight-vertex model. Their simulations give a threshold estimate of $0.189\\pm0.003$, consistent with the duality prediction $p_{\\mathrm h}\\approx0.18929$ \\sourcecite{ref:61064b18-bombin}{BAOKM12}, Sections~IV--VI.","Ohzeki obtains estimates of $0.18929$, $0.18886$, and $0.18852$ by applying duality to different finite clusters. These are the entries for depolarizing noise with zero loss in Table~II of \\sourcecite{ref:61064b18-ohzeki}{Ohz12}. The table gives no bound on the error of the cluster approximation."],"references":[{"key":"BAOKM12","label":"ref:61064b18-bombin","tex":"H. Bombín, R. S. Andrist, M. Ohzeki, H. G. Katzgraber, and M. A. Martin-Delgado, ``Strong Resilience of Topological Codes to Depolarization,'' \\emph{Physical Review X} \\textbf{2}, 021004 (2012). \\href{https://doi.org/10.1103/PhysRevX.2.021004}{doi:10.1103/PhysRevX.2.021004}. \\href{https://arxiv.org/abs/1202.1852}{arXiv:1202.1852}."},{"key":"Ohz12","label":"ref:61064b18-ohzeki","tex":"M. Ohzeki, ``Error threshold estimates for surface code with loss of qubits,'' \\emph{Physical Review A} \\textbf{85}, 060301(R) (2012). \\href{https://doi.org/10.1103/PhysRevA.85.060301}{doi:10.1103/PhysRevA.85.060301}. \\href{https://arxiv.org/abs/1202.2593}{arXiv:1202.2593}."}],"comment":"An arbitrarily small strict separation in either direction would settle the question. The \\href{https://qiqc-op.com/problem/op_4830398d0c2feb5f/}{Pauli hashing rate problem} allows the code family to vary. Here the family is fixed and its two logical qubits give a rate that tends to zero.","contributors":[]}}
---
## Source

The [PubPhys problem on the toric code](https://pubphys.com/problems/qi-fault-tolerance-noise-surface-code-hashing-bound) explicitly asks whether the threshold equals the hashing point. The comparison comes from the statistical mechanics analysis of Bombín and coauthors [BAOKM12](https://doi.org/10.1103/PhysRevX.2.021004).

## Progress

Bombín and coauthors express the probability weights of competing error classes in terms of a disordered eight-vertex model. Their simulations give a threshold estimate of $0.189\pm0.003$, consistent with the duality prediction $p_{\mathrm h}\approx0.18929$ [BAOKM12](https://doi.org/10.1103/PhysRevX.2.021004), Sections IV–VI.

Ohzeki obtains estimates of $0.18929$, $0.18886$, and $0.18852$ by applying duality to different finite clusters. These are the entries for depolarizing noise with zero loss in Table II of [Ohz12](https://doi.org/10.1103/PhysRevA.85.060301). The table gives no bound on the error of the cluster approximation.

## Comment

An arbitrarily small strict separation in either direction would settle the question. The [Pauli hashing rate problem](https://qiqc-op.com/problem/op_4830398d0c2feb5f/) allows the code family to vary. Here the family is fixed and its two logical qubits give a rate that tends to zero.

## References

**BAOKM12** H. Bombín, R. S. Andrist, M. Ohzeki, H. G. Katzgraber, and M. A. Martin-Delgado, “Strong Resilience of Topological Codes to Depolarization,” *Physical Review X* **2**, 021004 (2012). [doi:10.1103/PhysRevX.2.021004](https://doi.org/10.1103/PhysRevX.2.021004). [arXiv:1202.1852](https://arxiv.org/abs/1202.1852).

**Ohz12** M. Ohzeki, “Error threshold estimates for surface code with loss of qubits,” *Physical Review A* **85**, 060301(R) (2012). [doi:10.1103/PhysRevA.85.060301](https://doi.org/10.1103/PhysRevA.85.060301). [arXiv:1202.2593](https://arxiv.org/abs/1202.2593).
