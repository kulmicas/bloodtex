# Problem Set 3: Counting, Graphs and Algorithms

## 1. Counting

$$ P(n, k) = \frac{n!}{(n-k)!}, \qquad \binom{n}{k} = \binom{n}{n-k} = \binom{n-1}{k-1} + \binom{n-1}{k}, \qquad \left(\!\!\binom{n}{k}\!\!\right) = \binom{n+k-1}{k} $$

$$ (x+y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k \quad\text{so}\quad \sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0 $$

$$ D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!} = \left\lfloor \frac{n!}{e} + \frac{1}{2} \right\rfloor, \qquad \binom{n}{k_1, k_2, \dots, k_m} = \frac{n!}{k_1!\, k_2! \cdots k_m!} $$

Stirling numbers: ${n \brace k} = k {n-1 \brace k} + {n-1 \brace k-1}$ and ${n \brack k}$.

## 2. Number theory

Find $\gcd(252, 198)$ by Euclid's algorithm, and $x, y$ with $252x + 198y = \gcd(252, 198)$.

$$ \begin{aligned}
252 &= 1 \cdot 198 + 54 \\
198 &= 3 \cdot 54 + 36 \\
54 &= 1 \cdot 36 + 18 \\
36 &= 2 \cdot 18 + 0
\end{aligned} \qquad\therefore\quad \gcd = 18 $$

Fermat: $a^{p-1} \equiv 1 \pmod p$ when $p \nmid a$. Euler: $a^{\varphi(n)} \equiv 1 \pmod n$ with $\varphi(n) = n \prod_{p \mid n} \left(1 - \frac{1}{p}\right)$. Compute $3^{200} \bmod 7$, and solve

$$ \left\{ \begin{array}{l} x \equiv 2 \pmod 3 \\ x \equiv 3 \pmod 5 \\ x \equiv 2 \pmod 7 \end{array} \right. \implies x \equiv 23 \pmod{105} $$

## 3. Recurrences

Solve $a_n = 5a_{n-1} - 6a_{n-2}$ with $a_0 = 1$, $a_1 = 0$. The characteristic equation is $r^2 - 5r + 6 = 0$, so $r \in \{2, 3\}$ and $a_n = \alpha 2^n + \beta 3^n$.

$$ F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}, \qquad \varphi = \frac{1 + \sqrt{5}}{2}, \qquad \psi = \frac{1 - \sqrt 5}{2} $$

$$ T(n) = 2T\!\left(\left\lfloor \frac{n}{2} \right\rfloor\right) + \Theta(n) \implies T(n) = \Theta(n \log n) $$

$$ f(n) = O(g(n)) \iff \exists c > 0\ \exists n_0\ \forall n \ge n_0 : 0 \le f(n) \le c\,g(n) $$

$\log n \ll \sqrt{n} \ll n \ll n \log n \ll n^2 \ll 2^n \ll n!$, and $\log_2 8 = 3$, $\lg n$, $\ln x$.

## 4. Graphs

Let $G = (V, E)$ with $|V| = n$. Then $\sum_{v \in V} \deg(v) = 2|E|$. For a planar graph $|V| - |E| + |F| = 2$. $K_{3,3}$ and $K_5$ are not planar; $\chi(G) \le \Delta(G) + 1$, $G \cong H$, $\overline{G}$, $C_n$, $u \leftrightarrow v$, $u \rightsquigarrow v$.

$$ A^k_{ij} = \#\{\text{walks of length } k \text{ from } v_i \text{ to } v_j\}, \qquad A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix} $$

## 5. Probability

$$ \Pr[A \mid B] = \frac{\Pr[B \mid A]\,\Pr[A]}{\Pr[B]}, \qquad \mathbb{E}[X] = \sum_{x} x \cdot \Pr[X = x], \qquad \operatorname{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2 $$

$$ X \sim \mathrm{Bin}(n, p), \quad \Pr[X = k] = \binom{n}{k} p^k (1-p)^{n-k}, \quad f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{(x-\mu)^2}{2\sigma^2} \right) $$

$$ G(x) = \sum_{n \ge 0} a_n x^n = \frac{1}{1 - x - x^2}, \qquad \sum_{\substack{1 \le i < j \le n \\ i + j \text{ even}}} 1 $$
