# Homework 4: Proofs and Matrices

Let $f\colon A \to B$ be a function. We say $f$ is **injective** if $\forall x, y \in A$, $f(x) = f(y) \implies x = y$, and **surjective** if $\forall b \in B\ \exists a \in A$ such that $f(a) = b$.

## Problem 1

Prove that $\sqrt{2}$ is irrational.

**Proof.** Suppose for contradiction that $\sqrt{2} = \frac{p}{q}$ with $p, q \in \mathbb{Z}$, $q \neq 0$ and $\gcd(p, q) = 1$. Then $p^2 = 2q^2$, so $2 \mid p^2$ and hence $2 \mid p$. Write $p = 2k$. Then
$$ 4k^2 = 2q^2 \implies q^2 = 2k^2, $$
so $2 \mid q$ as well, which contradicts $\gcd(p,q) = 1$. $\blacksquare$

## Problem 2

Use induction to show that for all $n \ge 1$,
$$ \sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}. $$

- **Base case.** For $n = 1$, both sides are $1$.
- **Inductive step.** Assume $P(k)$. Then

$$ \begin{aligned} \sum_{i=1}^{k+1} i^2 &= \frac{k(k+1)(2k+1)}{6} + (k+1)^2 \\ &= \frac{(k+1)\bigl(2k^2 + 7k + 6\bigr)}{6} \\ &= \frac{(k+1)(k+2)(2k+3)}{6}. \end{aligned} $$

## Problem 3

Solve $A\mathbf{x} = \mathbf{b}$ where $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 5 \\ 6 \end{bmatrix}$. Row reduce:

$$ \left[\begin{array}{cc|c} 1 & 2 & 5 \\ 3 & 4 & 6 \end{array}\right] \xrightarrow{R_2 \to R_2 - 3R_1} \left[\begin{array}{cc|c} 1 & 2 & 5 \\ 0 & -2 & -9 \end{array}\right] \xrightarrow{-\frac{1}{2} R_2} \left[\begin{array}{cc|c} 1 & 2 & 5 \\ 0 & 1 & \frac{9}{2} \end{array}\right] $$

so $x_2 = \frac{9}{2}$ and $x_1 = 5 - 2x_2 = -4$. Check: $\det A = -2 \neq 0$, so the solution is unique, and $\operatorname{rank} A = 2$.

## Problem 4

(a) Let $A, B \subseteq U$. Show $\overline{A \cup B} = \overline{A} \cap \overline{B}$.

(b) How many ways are there to choose $k$ of $n$ people? $\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$.

(c) Show $7^{100} \equiv 1 \pmod{4}$, and that $\lfloor x \rfloor + \lceil -x \rceil = 0$ for $x \in \mathbb{R}$.

$$ |x| = \begin{cases} x & \text{if } x \ge 0, \\ -x & \text{otherwise.} \end{cases} $$

This costs $5 and that costs $10, which is not math, and neither is `$x$`.

## Problem 5

Find the eigenvalues of $M = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.
$$ \det(M - \lambda I) = \begin{vmatrix} 2-\lambda & 1 \\ 1 & 2-\lambda \end{vmatrix} = (2-\lambda)^2 - 1 = (\lambda - 1)(\lambda - 3), $$
so $\lambda_1 = 1$, $\lambda_2 = 3$, with $\mathbf{v}_1 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ and $\mathbf{v}_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. Finally, $\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}$ and $\lim_{x \to 0} \frac{\sin x}{x} = 1$.
