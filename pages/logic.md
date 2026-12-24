# Problem Set 1: Logic and Proof

## 1. Truth tables

Show that $p \to q$ and $\neg q \to \neg p$ are equivalent.

$$ \begin{array}{c|c|c|c|c|c}
p & q & \neg p & \neg q & p \to q & \neg q \to \neg p \\ \hline
T & T & F & F & T & T \\
T & F & F & T & F & F \\
F & T & T & F & T & T \\
F & F & T & T & T & T
\end{array} $$

The last two columns agree, so $(p \to q) \equiv (\neg q \to \neg p)$. $\square$

## 2. Laws

Simplify $\neg(p \lor (\neg p \land q))$:

$$ \begin{align*}
\neg(p \lor (\neg p \land q)) &\equiv \neg p \land \neg(\neg p \land q) && \text{De Morgan} \\
&\equiv \neg p \land (p \lor \neg q) && \text{De Morgan, double negation} \\
&\equiv (\neg p \land p) \lor (\neg p \land \neg q) && \text{distributive law} \\
&\equiv \bot \lor (\neg p \land \neg q) \\
&\equiv \neg p \land \neg q && \text{identity}
\end{align*} $$

## 3. Quantifiers

Negate $\forall \varepsilon > 0\ \exists \delta > 0\ \forall x\, (0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon)$.

$$ \exists \varepsilon > 0\ \forall \delta > 0\ \exists x\ \bigl( 0 < |x - a| < \delta \;\wedge\; |f(x) - L| \geq \varepsilon \bigr) $$

Which are true? $\exists! x \in \mathbb{R} : x^2 = 0$, $\nexists x \in \mathbb{Q} : x^2 = 2$, $\forall n \in \mathbb{N}, n \mid n^2$.

## 4. Inference

$$ \frac{\Gamma \vdash A \to B \qquad \Gamma \vdash A}{\Gamma \vdash B}\ (\to\!E) \qquad \frac{\Gamma, A \vdash B}{\Gamma \vdash A \to B}\ (\to\!I) $$

$$ \begin{array}{rl} 1. & p \lor q \\ 2. & \neg p \\ \hline \therefore & q \end{array} $$

## 5. A proof by contraposition

**Claim.** If $n^2$ is even, then $n$ is even.

**Proof.** Suppose $n$ is odd, so $n = 2k + 1$ for some $k \in \mathbb{Z}$. Then $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, which is odd. $\blacksquare$

**Claim.** There are infinitely many primes.

**Proof.** Suppose $p_1, p_2, \ldots, p_n$ are all of them, and let $N = p_1 p_2 \cdots p_n + 1 = 1 + \prod_{i=1}^{n} p_i$. Some prime $p$ divides $N$, but $N \equiv 1 \pmod{p_i}$ for every $i$. $\Rightarrow\!\Leftarrow$

## 6. Strong induction

Let $a_1 = 1$, $a_2 = 3$ and $a_n = a_{n-1} + a_{n-2}$ for $n \geq 3$. Prove $a_n < \left(\frac{7}{4}\right)^n$.

$$ a_{k+1} = a_k + a_{k-1} < \left(\tfrac{7}{4}\right)^k + \left(\tfrac{7}{4}\right)^{k-1} = \left(\tfrac{7}{4}\right)^{k-1}\left(\tfrac{7}{4} + 1\right) < \left(\tfrac{7}{4}\right)^{k-1}\left(\tfrac{7}{4}\right)^2 = \left(\tfrac{7}{4}\right)^{k+1} $$
