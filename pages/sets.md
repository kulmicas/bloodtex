# Problem Set 2: Sets, Relations and Functions

## 1. Set algebra

Let $A = \{1, 2, 3\}$ and $B = \{x \in \mathbb{Z} \mid x^2 < 10\}$. Find $A \cup B$, $A \cap B$, $B \setminus A$, $A \times \{0,1\}$ and $\mathcal{P}(A)$.

$$ A \mathbin{\triangle} B = (A \setminus B) \cup (B \setminus A) = \left\{\, x \;\middle|\; x \in A \oplus x \in B \,\right\} $$

$|\mathcal{P}(A)| = 2^{|A|} = 8$, and $\varnothing \subseteq A \subsetneq \mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}$.

$$ \overline{\bigcup_{i \in I} A_i} = \bigcap_{i \in I} \overline{A_i}, \qquad \left(\bigcap_{n=1}^{\infty} A_n\right)^{\!c} = \bigcup_{n=1}^{\infty} A_n^c $$

$$ |A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C| $$

## 2. Relations

Define $\sim$ on $\mathbb{Z}$ by $a \sim b \iff 5 \mid (a - b)$. Show it is an equivalence relation.

- **Reflexive.** $a - a = 0 = 5 \cdot 0$, so $a \sim a$.
- **Symmetric.** If $a \sim b$ then $a - b = 5k$, so $b - a = 5(-k)$ and $b \sim a$.
- **Transitive.** If $a \sim b$ and $b \sim c$ then $a - c = (a-b) + (b-c) = 5k + 5\ell = 5(k+\ell)$.

The classes are $[0]_\sim, [1]_\sim, \dots, [4]_\sim$, and $\mathbb{Z}/{\sim} = \mathbb{Z}/5\mathbb{Z}$. A partial order has $x \preceq y \land y \preceq x \implies x = y$; here $x \not\sim y$, $x \nleq y$, $x \notin A$, $A \not\subseteq B$.

## 3. Functions

$$ f \colon \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}, \qquad x \mapsto \frac{3x + 1}{x - 2} $$

Injective: if $\frac{3x+1}{x-2} = \frac{3y+1}{y-2}$ then $(3x+1)(y-2) = (3y+1)(x-2)$, so $-7x = -7y$.

$$ (g \circ f)(x) = g\bigl(f(x)\bigr), \quad f^{-1}(y) = \frac{2y+1}{y-3}, \quad f[A] = \{ f(a) : a \in A \}, \quad f^{-1}[B] = \{ x : f(x) \in B \} $$

$$ \chi_A(x) = \begin{cases} 1 & x \in A \\ 0 & x \notin A \end{cases} \qquad f\restriction_A \qquad f\colon A \hookrightarrow B \qquad g\colon A \twoheadrightarrow B $$

## 4. Countable sets

$\aleph_0 = |\mathbb{N}| = |\mathbb{Q}| < |\mathbb{R}| = 2^{\aleph_0} = \mathfrak{c}$. The map

$$ \pi(m, n) = \frac{(m + n)(m + n + 1)}{2} + n $$

is a bijection $\mathbb{N}^2 \xrightarrow{\ \cong\ } \mathbb{N}$, and so $\lvert \mathbb{N} \times \mathbb{N} \rvert = \aleph_0$.
