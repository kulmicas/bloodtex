# Problem Set 4: Linear Algebra

$\newcommand{\R}{\mathbb{R}} \newcommand{\vv}[1]{\mathbf{#1}} \newcommand{\T}{^{\mathsf{T}}} \DeclareMathOperator{\Span}{span} \newcommand{\ip}[2]{\langle #1, #2 \rangle}$

## 1. Elimination

$$ \begin{bmatrix} 1 & 2 & 1 \\ 2 & 6 & 1 \\ 1 & 1 & 4 \end{bmatrix} \xrightarrow[R_3 - R_1]{R_2 - 2R_1} \begin{bmatrix} 1 & 2 & 1 \\ 0 & 2 & -1 \\ 0 & -1 & 3 \end{bmatrix} \xrightarrow{R_3 + \frac12 R_2} \begin{bmatrix} 1 & 2 & 1 \\ 0 & 2 & -1 \\ 0 & 0 & \frac52 \end{bmatrix} = U $$

$$ A = LU = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 1 & -\frac12 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & 1 \\ 0 & 2 & -1 \\ 0 & 0 & \frac52 \end{bmatrix} $$

$$ \begin{cases} x + 2y - z = 3 \\ 2x - y + 3z = 9 \\ -x + y + z = 2 \end{cases} \quad\leadsto\quad \left[ \begin{array}{rrr|r} 1 & 2 & -1 & 3 \\ 2 & -1 & 3 & 9 \\ -1 & 1 & 1 & 2 \end{array} \right] $$

## 2. General matrices

$$ A = (a_{ij})_{m \times n} = \begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{pmatrix}, \qquad (AB)_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj} $$

$$ \begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}, \qquad \left[\begin{array}{c|c} A & B \\ \hline 0 & D \end{array}\right] $$

## 3. Subspaces

Let $T \colon \R^3 \to \R^2$ be linear, $T(\vv{x}) = A\vv{x}$. Show $\ker T = \{\vv{x} \in \R^3 : A\vv{x} = \vv{0}\}$ is a subspace. $\dim \ker T + \dim \operatorname{im} T = 3$, $\Span\{\vv{v}_1, \vv{v}_2\}$, $\operatorname{Nul} A = (\operatorname{Row} A)^\perp$, $V = U \oplus W$.

$$ c_1 \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix} + c_2 \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix} + c_3 \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix} $$

## 4. Determinants and eigenvalues

$$ \det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} a_{i,\sigma(i)}, \qquad \begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a \begin{vmatrix} e & f \\ h & i \end{vmatrix} - b \begin{vmatrix} d & f \\ g & i \end{vmatrix} + c \begin{vmatrix} d & e \\ g & h \end{vmatrix} $$

$A\vv{v} = \lambda\vv{v}$ with $\vv{v} \ne \vv{0}$; $\det(A - \lambda I) = 0$; $\operatorname{tr} A = \sum_i \lambda_i$.

$$ A = P D P^{-1}, \quad D = \begin{bmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{bmatrix}, \quad A^k = P \begin{bmatrix} \lambda_1^k & & 0 \\ & \ddots & \\ 0 & & \lambda_n^k \end{bmatrix} P^{-1} $$

## 5. Orthogonality

$\ip{\vv u}{\vv v} = \vv{u}\T\vv{v}$, $\|\vv{v}\| = \sqrt{\vv{v} \cdot \vv{v}}$, $\vv{u} \perp \vv{v}$, $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\overrightarrow{AB}$, $\vec{v}$.

$$ \operatorname{proj}_{\vv u} \vv v = \frac{\ip{\vv u}{\vv v}}{\ip{\vv u}{\vv u}}\, \vv u, \qquad \hat{\vv x} = (A\T A)^{-1} A\T \vv b, \qquad A = U \Sigma V\T $$

$$ |\ip{\vv u}{\vv v}| \le \|\vv u\|\,\|\vv v\|, \qquad \left\| \sum_{i} \vv{v}_i \right\| \le \sum_i \| \vv{v}_i \| $$
