---
id: "01M1HME780VVDD86Q565CV668W"
type: "Problem"
schemaVersion: "1.0"
revision: 4
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T06:43:30.574Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["cryptography","quantum-foundations"]
topicIds: ["secret-key-distillation","device-independent-cryptography","bell-nonlocality"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Secret key from every Bell-nonlocal behavior"
aliases: ["op-299c3becfd760123","op_299c3becfd760123","01M1HME780VVDD86Q565CV668W","v2-secret-key-from-every-bell-nonlocal-behavior","open-problem-v2-problem-30"]
authoredCatalog: {"status":"Solved","sourcePath":"database/problems_json/op_299c3becfd760123.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_299c3becfd760123","ulid":"01M1HME780VVDD86Q565CV668W","aliases":["op_299c3becfd760123","01M1HME780VVDD86Q565CV668W","op-299c3becfd760123","v2-secret-key-from-every-bell-nonlocal-behavior","open-problem-v2-problem-30"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":2,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-09-04T22:04:59Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["cryptography","quantum-foundations"],"topicIds":["secret-key-distillation","device-independent-cryptography","bell-nonlocality"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Secret key from every Bell-nonlocal behavior","status":"Solved","fields":["Cryptography","Quantum Foundations"],"topics":["Secret-key distillation","Device-independent cryptography","Bell nonlocality"],"statement":"Does every finite-alphabet Bell-nonlocal behavior have a strictly positive\nasymptotic secret-key rate against arbitrary individual nonsignalling attacks?\nLet $P(a,b\\mid x,y)$ be bipartite and nonsignalling, and suppose that it has no\nlocal decomposition of the form\n\\begin{equation}\n  P(a,b\\mid x,y)\n  =\\int_\\Lambda \\mu(d\\lambda)\\,\n    P_A(a\\mid x,\\lambda)P_B(b\\mid y,\\lambda).\n  \\label{eq:p30-local-decomposition}\n\\end{equation}\nThus Eq.~\\eqref{eq:p30-local-decomposition} fails for every probability\nmeasure $\\mu$ and local response functions $P_A,P_B$.  Alice and Bob receive\nindependent copies of $P$; on each copy, an adversary may hold an arbitrary\nnonsignalling extension.  The honest parties may choose their inputs, process\nall outputs locally, and communicate publicly.  The question asks whether\nsome such protocol always extracts secret key at a nonzero asymptotic rate.","source":"Gisin explicitly asks whether every Bell-nonlocal behavior can yield secret\nkey against nonsignalling individual attacks\n\\sourcecite{ref:p30-gisin}{Gis09}.","progress":["Gisin posed the implication from Bell nonlocality to positive secret\n  key specifically for nonsignalling adversaries restricted to individual\n  attacks \\sourcecite{ref:p30-gisin}{Gis09}.","Bell nonlocality is necessary for secrecy in this adversarial model,\n  and explicit nonlocal families admit positive-key protocols.  These results\n  do not prove sufficiency for every behavior that violates\n  Eq.~\\eqref{eq:p30-local-decomposition}\n  \\sourcecite{ref:p30-acin}{AGM06}.","Some nonlocal correlations obtained from noisy two-qubit Werner\n  states have zero key rate for the broad class of standard\n  device-independent protocols that announce measurements before classical\n  postprocessing.  This is not an impossibility theorem for all protocols or\n  for the full individual nonsignalling-adversary model\n  \\sourcecite{ref:p30-farkas}{FBJLA21}.","Bipartite bound information exists for finite classical sources:\n  there are distributions with zero key rate and positive formation cost.\n  Those sources have no Bell inputs and hence do not settle the implication\n  for Bell-nonlocal behaviors \\sourcecite{ref:p30-pauwels}{PGR26}.","Yu-Xuan Zhang reported a counterexample in \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/193}{issue \\#193} and the \\href{https://github.com/Naixu-Guo/quantum-open-problems/issues/192#issuecomment-7673314178}{earlier discussion} \\sourcecite{ref:299c-z26}{Z26}. Theorems 1 and 2 of Zhang and Chen \\sourcecite{ref:299c-zc26}{ZC26} give binary quantum correlations with CHSH value $2+2q/3$ for $0<q\\leq10^{-6}$. A fixed individual nonsignalling attack gives zero secret key rate even with adaptive private settings and two way public communication."],"references":[{"key":"Gis09","label":"ref:p30-gisin","tex":"N. Gisin, ``Bell Inequalities: Many Questions, a Few Answers,'' in\n  W. C. Myrvold and J. Christian (eds.), \\emph{Quantum Reality, Relativistic\n  Causality, and Closing the Epistemic Circle}, The Western Ontario Series in\n  Philosophy of Science \\textbf{73}, 125--138 (Springer, 2009).\n  \\href{https://doi.org/10.1007/978-1-4020-9107-0_9}{doi:10.1007/978-1-4020-9107-0\\_9};\n  \\href{https://arxiv.org/abs/quant-ph/0702021}{arXiv:quant-ph/0702021}."},{"key":"AGM06","label":"ref:p30-acin","tex":"A. Ac\\'in, N. Gisin, and L. Masanes, ``From Bell's Theorem to Secure Quantum\n  Key Distribution,'' \\emph{Physical Review Letters} \\textbf{97}, 120405\n  (2006). \\href{https://doi.org/10.1103/PhysRevLett.97.120405}{doi:10.1103/PhysRevLett.97.120405};\n  \\href{https://arxiv.org/abs/quant-ph/0510094}{arXiv:quant-ph/0510094}."},{"key":"FBJLA21","label":"ref:p30-farkas","tex":"M. Farkas, M. Balanz\\'o-Juand\\'o, K. \\L{}ukanowski, J. Ko{\\l}ody\\'nski, and\n  A. Ac\\'in, ``Bell Nonlocality Is Not Sufficient for the Security of Standard\n  Device-Independent Quantum Key Distribution Protocols,'' \\emph{Physical\n  Review Letters} \\textbf{127}, 050503 (2021).\n  \\href{https://doi.org/10.1103/PhysRevLett.127.050503}{doi:10.1103/PhysRevLett.127.050503};\n  \\href{https://arxiv.org/abs/2103.02639}{arXiv:2103.02639}."},{"key":"PGR26","label":"ref:p30-pauwels","tex":"J. Pauwels, N. Gisin, and R. Renner, ``Bipartite Bound Information Exists,''\n  arXiv:2607.25838 (2026).\\newline\n  \\href{https://doi.org/10.48550/arXiv.2607.25838}{doi:10.48550/arXiv.2607.25838};\n  \\href{https://arxiv.org/abs/2607.25838}{arXiv:2607.25838}."},{"key":"Z26","label":"ref:299c-z26","tex":"Yu-Xuan Zhang, ``Bell nonlocality does not imply distillable secret key'' (Zenodo preprint, 2026-12-13). \\href{https://doi.org/10.5281/zenodo.25155795}{doi:10.5281/zenodo.25155795}."},{"key":"ZC26","label":"ref:299c-zc26","tex":"Yu-Xuan Zhang and Jing-Ling Chen, ``Bell Nonlocality without Distillable Secret Key'' (Zenodo preprint v3, 2026-12-16). \\href{https://doi.org/10.5281/zenodo.25298869}{doi:10.5281/zenodo.25298869}."}],"comment":"The answer is negative. In the preprint \\sourcecite{ref:299c-zc26}{ZC26}, for every accepted public transcript, Eve's guessing probability is at least the square of the probability that Alice and Bob agree. As agreement tends to certainty, Eve can therefore predict the key with probability tending to one."}}
---
## Source

Gisin explicitly asks whether every Bell-nonlocal behavior can yield secret key against nonsignalling individual attacks [Gis09](https://doi.org/10.1007/978-1-4020-9107-0_9).

## Progress

Gisin posed the implication from Bell nonlocality to positive secret key specifically for nonsignalling adversaries restricted to individual attacks [Gis09](https://doi.org/10.1007/978-1-4020-9107-0_9).

Bell nonlocality is necessary for secrecy in this adversarial model, and explicit nonlocal families admit positive-key protocols. These results do not prove sufficiency for every behavior that violates Eq. (1) [AGM06](https://doi.org/10.1103/PhysRevLett.97.120405).

Some nonlocal correlations obtained from noisy two-qubit Werner states have zero key rate for the broad class of standard device-independent protocols that announce measurements before classical postprocessing. This is not an impossibility theorem for all protocols or for the full individual nonsignalling-adversary model [FBJLA21](https://doi.org/10.1103/PhysRevLett.127.050503).

Bipartite bound information exists for finite classical sources: there are distributions with zero key rate and positive formation cost. Those sources have no Bell inputs and hence do not settle the implication for Bell-nonlocal behaviors [PGR26](https://doi.org/10.48550/arXiv.2607.25838).

Yu-Xuan Zhang reported a counterexample in [issue #193](https://github.com/Naixu-Guo/quantum-open-problems/issues/193) and the [earlier discussion](https://github.com/Naixu-Guo/quantum-open-problems/issues/192#issuecomment-7673314178) [Z26](https://doi.org/10.5281/zenodo.25155795). Theorems 1 and 2 of Zhang and Chen [ZC26](https://doi.org/10.5281/zenodo.25298869) give binary quantum correlations with CHSH value $2+2q/3$ for $0<q\leq10^{-6}$. A fixed individual nonsignalling attack gives zero secret key rate even with adaptive private settings and two way public communication.

## Comment

The answer is negative. In the preprint [ZC26](https://doi.org/10.5281/zenodo.25298869), for every accepted public transcript, Eve’s guessing probability is at least the square of the probability that Alice and Bob agree. As agreement tends to certainty, Eve can therefore predict the key with probability tending to one.

## References

**Gis09** N. Gisin, “Bell Inequalities: Many Questions, a Few Answers,” in W. C. Myrvold and J. Christian (eds.), *Quantum Reality, Relativistic Causality, and Closing the Epistemic Circle*, The Western Ontario Series in Philosophy of Science **73**, 125–138 (Springer, 2009). [doi:10.1007/978-1-4020-9107-0_9](https://doi.org/10.1007/978-1-4020-9107-0_9); [arXiv:quant-ph/0702021](https://arxiv.org/abs/quant-ph/0702021).

**AGM06** A. Acín, N. Gisin, and L. Masanes, “From Bell’s Theorem to Secure Quantum Key Distribution,” *Physical Review Letters* **97**, 120405 (2006). [doi:10.1103/PhysRevLett.97.120405](https://doi.org/10.1103/PhysRevLett.97.120405); [arXiv:quant-ph/0510094](https://arxiv.org/abs/quant-ph/0510094).

**FBJLA21** M. Farkas, M. Balanzó-Juandó, K. Łukanowski, J. Kołodyński, and A. Acín, “Bell Nonlocality Is Not Sufficient for the Security of Standard Device-Independent Quantum Key Distribution Protocols,” *Physical Review Letters* **127**, 050503 (2021). [doi:10.1103/PhysRevLett.127.050503](https://doi.org/10.1103/PhysRevLett.127.050503); [arXiv:2103.02639](https://arxiv.org/abs/2103.02639).

**PGR26** J. Pauwels, N. Gisin, and R. Renner, “Bipartite Bound Information Exists,” arXiv:2607.25838 (2026).
 [doi:10.48550/arXiv.2607.25838](https://doi.org/10.48550/arXiv.2607.25838); [arXiv:2607.25838](https://arxiv.org/abs/2607.25838).

**Z26** Yu-Xuan Zhang, “Bell nonlocality does not imply distillable secret key” (Zenodo preprint, 2026-12-13). [doi:10.5281/zenodo.25155795](https://doi.org/10.5281/zenodo.25155795).

**ZC26** Yu-Xuan Zhang and Jing-Ling Chen, “Bell Nonlocality without Distillable Secret Key” (Zenodo preprint v3, 2026-12-16). [doi:10.5281/zenodo.25298869](https://doi.org/10.5281/zenodo.25298869).
