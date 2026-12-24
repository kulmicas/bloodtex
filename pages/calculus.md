# Problem Set 5: Calculus and Everyday Math

## 1. Limits and derivatives

$$ f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}, \qquad \left.\frac{dy}{dx}\right|_{x=1} = 3, \qquad \frac{d^2 y}{dx^2}, \qquad f^{(n)}(x), \qquad \dot{x} = -\ddot{y} $$

$$ \frac{\partial^2 u}{\partial t^2} = c^2 \nabla^2 u, \qquad \nabla f = \left( \frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}, \frac{\partial f}{\partial z} \right), \qquad \nabla \cdot \mathbf{F}, \qquad \nabla \times \mathbf{F} $$

$\lim_{x \to 0^+} \ln x = -\infty$, $\lim_{n\to\infty} \left(1 + \frac{1}{n}\right)^n = e$, $\sup_{n} a_n$, $\limsup_{n \to \infty} a_n$.

## 2. Integrals

$$ \int_0^{\pi/2} \sin^2 x \, dx = \left[ \frac{x}{2} - \frac{\sin 2x}{4} \right]_0^{\pi/2} = \frac{\pi}{4}, \qquad \int u\,dv = uv - \int v\,du $$

$$ \iint_D (x^2 + y^2)\, dA = \int_0^{2\pi} \!\! \int_0^1 r^2 \cdot r \, dr \, d\theta = \frac{\pi}{2}, \qquad \oint_C \mathbf{F} \cdot d\mathbf{r} = \iint_S (\nabla \times \mathbf{F}) \cdot d\mathbf{S} $$

$$ \int \frac{dx}{\sqrt{1 - x^2}} = \arcsin x + C, \qquad \int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}, \qquad \int \frac{1}{x}\,dx = \ln|x| + C $$

## 3. Series

$$ e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots, \qquad \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}, \qquad e^{i\pi} + 1 = 0 $$

$$ \sum_{k=0}^{n} ar^k = a\,\frac{1 - r^{n+1}}{1 - r} \quad (r \neq 1), \qquad f(x) \approx f(a) + f'(a)(x-a) + \frac{f''(a)}{2}(x-a)^2 $$

## 4. Algebra

$$ x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}, \qquad \sqrt[3]{x^3 + y^3}, \qquad \cfrac{1}{1 + \cfrac{1}{1 + \cfrac{1}{1 + \cdots}}} = \frac{\sqrt5 - 1}{2} $$

$$ \frac{\cancel{(x-1)}(x+1)}{\cancel{(x-1)}} = x + 1, \qquad \underbrace{a + a + \cdots + a}_{n \text{ times}} = na, \qquad \overbrace{1 + 2 + \cdots + n}^{\text{sum}} = \boxed{\frac{n(n+1)}{2}} $$

$45^\circ = \frac{\pi}{4}$ rad, $\triangle ABC \sim \triangle DEF$, $\angle ABC = 90^\circ$, $50\%$ of $\$20$ is $\$10$, $3.6 \times 10^{-3}\,\mathrm{m/s^2}$, $|x| \leq 2$, $a \ne b$, $\sin^2\theta + \cos^2\theta = 1$, $\tfrac12$, $a/b$, $x'$, $x''_1$.

## 5. A long derivation

$$ \begin{align}
(a+b)^3 &= (a+b)(a+b)^2 \\
        &= (a+b)(a^2 + 2ab + b^2) \\
        &= a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3 \notag \\
        &= a^3 + 3a^2b + 3ab^2 + b^3 \tag{$\ast$}
\end{align} $$

$$ \int_0^1 x^2 (1-x)^3\, dx = \int_0^1 x^2 (1 - 3x + 3x^2 - x^3)\, dx = \int_0^1 (x^2 - 3x^3 + 3x^4 - x^5)\, dx = \frac13 - \frac34 + \frac35 - \frac16 = \frac{20 - 45 + 36 - 10}{60} = \frac{1}{60} $$
