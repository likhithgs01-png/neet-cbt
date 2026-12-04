window.NEET_TESTS.push({
  "id": "nrts-01-neet-2027",
  "title": "Real Test Series [01] Dropper NEET (26/07/2026)",
  "category": "rts-phase-1",
  "durationMinutes": 180,
  "syllabus": {
    "physics": "Basic Maths & Calculus (Mathematical Tools)",
    "chemistry": "Some Basic Concepts of Chemistry",
    "biology": "Cell - The Unit of Life, Structural Organization in Animals (Animal Tissues & Frog)"
  },
  "questions": [
    {
      "subject": "Physics",
      "question": "Evaluate the indefinite integral: $\\displaystyle\\int \\dfrac{1}{x\\sqrt{x}}\\,dx$ (where $x > 0$)",
      "options": [
        "$-\\dfrac{2}{\\sqrt{x}} + C$",
        "$-\\dfrac{1}{2\\sqrt{x}} + C$",
        "$2\\sqrt{x} + C$",
        "$-\\dfrac{2}{3x\\sqrt{x}} + C$"
      ],
      "answer": 0,
      "explanation": "Rewriting the integrand as $x^{-3/2}$ and applying the power rule: $\\int x^{-3/2}\\,dx = \\dfrac{x^{-1/2}}{-1/2} + C = -\\dfrac{2}{\\sqrt{x}} + C$."
    },
    {
      "subject": "Physics",
      "question": "In an experiment involving the intensity of a sound wave, a numerical parameter $S$ is defined as: $S = 200 \\times \\log_{10}(1.25)$. Given that $\\ln(2) \\approx 0.693$ and $\\ln(5) \\approx 1.609$, the integer value closest to $S$ is:",
      "options": [
        "$10$",
        "$23$",
        "$19$",
        "$59$"
      ],
      "answer": 2,
      "explanation": "$\\ln(1.25) = \\ln(5/4) = \\ln 5 - 2\\ln 2 = 1.609 - 1.386 = 0.223$, and $\\ln 10 = \\ln 2 + \\ln 5 = 2.302$. Thus $S = 200\\left(\\dfrac{0.223}{2.302}\\right) \\approx 19.38$, closest to $19$."
    },
    {
      "subject": "Physics",
      "question": "In a simplified simulation of a mechanical system, the dimensionless response $g$ depends on a dimensionless control parameter $x$ according to $g(x) = (x^3 - 2x)^3(x^2 + 2)^{3/2}$. The exact rate of change of the response at $x = 2$ is:",
      "options": [
        "$3264\\sqrt{6}$",
        "$2840\\sqrt{6}$",
        "$3120\\sqrt{6}$",
        "$2950\\sqrt{6}$"
      ],
      "answer": 0,
      "explanation": "By the product rule: $g'(x) = 3(x^3 - 2x)^2(3x^2 - 2)(x^2 + 2)^{3/2} + 3x(x^3 - 2x)^3(x^2 + 2)^{1/2}$. At $x = 2$: $g'(2) = 3(16)(10)(6\\sqrt{6}) + 6(64)\\sqrt{6} = 2880\\sqrt{6} + 384\\sqrt{6} = 3264\\sqrt{6}$."
    },
    {
      "subject": "Physics",
      "question": "Evaluate the definite integral: $\\displaystyle\\int_{0}^{\\pi} \\sin^2 x\\,dx$",
      "options": [
        "$\\pi/2$",
        "$\\pi$",
        "$0$",
        "$2\\pi$"
      ],
      "answer": 0,
      "explanation": "Using $\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}$: $\\int_0^\\pi \\dfrac{1 - \\cos 2x}{2}\\,dx = \\left[\\dfrac{x}{2} - \\dfrac{\\sin 2x}{4}\\right]_0^\\pi = \\dfrac{\\pi}{2}$."
    },
    {
      "subject": "Physics",
      "question": "During the calibration of a physical instrument, its response $R$ varies with a dimensionless control parameter $x$. The rate of change of the response with respect to $x$ is given by $\\dfrac{dR}{dx} = 3x^2 + 2\\sec^2 x - \\cos x$. Which of the following represents $R$ as a function of $x$?",
      "options": [
        "$x^3 + 2\\tan x - \\sin x + C$",
        "$x^3 + 2\\tan x + \\sin x + C$",
        "$x^3 - 2\\tan x - \\sin x + C$",
        "$3x^3 + 2\\tan x - \\sin x + C$"
      ],
      "answer": 0,
      "explanation": "Integrating term by term: $R(x) = \\int (3x^2 + 2\\sec^2 x - \\cos x)\\,dx = x^3 + 2\\tan x - \\sin x + C$."
    },
    {
      "subject": "Physics",
      "question": "Find $\\log 81$ if $\\log 3 = 0.477$ is given.",
      "options": [
        "$1.431$",
        "$1.908$",
        "$2.385$",
        "$0.954$"
      ],
      "answer": 1,
      "explanation": "$\\log 81 = \\log(3^4) = 4\\log 3 = 4 \\times 0.477 = 1.908$."
    },
    {
      "subject": "Physics",
      "question": "In a signal-calibration experiment, a logarithmic response $R$ is defined as $R = \\log_{10}\\left(\\dfrac{135}{16}\\right)$. Given that $\\log_{10} 2 = a$ and $\\log_{10} 3 = b$, the exact value of $R$ in terms of $a$ and $b$ is:",
      "options": [
        "$3b - 5a + 1$",
        "$3b - 4a - 1$",
        "$2b - 5a + 1$",
        "$3b + 5a - 1$"
      ],
      "answer": 0,
      "explanation": "$R = \\log_{10}(3^3 \\times 5) - \\log_{10}(2^4) = 3\\log_{10} 3 + \\log_{10} 5 - 4\\log_{10} 2$. Since $\\log_{10} 5 = 1 - \\log_{10} 2 = 1 - a$, $R = 3b + (1 - a) - 4a = 3b - 5a + 1$."
    },
    {
      "subject": "Physics",
      "question": "In an optical-response model, the dimensionless output $f$ of a detector depends on a dimensionless angular control parameter $\\theta$ according to $f(\\theta) = \\sin^3\\left[\\ln\\left(\\theta^2 + \\sqrt{\\theta^4 + 1}\\right)\\right]$. If a parameter $u$ is defined as $u = \\ln\\left(\\theta^2 + \\sqrt{\\theta^4 + 1}\\right)$, then the derivative $f'(\\theta)$ with respect to $\\theta$ is:",
      "options": [
        "$\\dfrac{6\\theta\\sin^2 u\\cos u}{\\sqrt{\\theta^4 + 1}}$",
        "$\\dfrac{3\\theta\\sin 2u}{\\sqrt{\\theta^4 + 1}}$",
        "$\\dfrac{6\\theta^2\\sin^2 u}{\\sqrt{\\theta^4 + 1}}$",
        "$3\\theta\\sin^2 u\\cos u$"
      ],
      "answer": 0,
      "explanation": "$\\dfrac{du}{d\\theta} = \\dfrac{2\\theta + \\frac{2\\theta^3}{\\sqrt{\\theta^4+1}}}{\\theta^2 + \\sqrt{\\theta^4+1}} = \\dfrac{2\\theta}{\\sqrt{\\theta^4+1}}$. By the chain rule, $f'(\\theta) = 3\\sin^2 u\\cos u \\cdot \\dfrac{du}{d\\theta} = \\dfrac{6\\theta\\sin^2 u\\cos u}{\\sqrt{\\theta^4 + 1}}$."
    },
    {
      "subject": "Physics",
      "question": "During the calibration of a strain sensor, a flexible transparent strip is subjected to gradually increasing deformation. Let $x$ denote a dimensionless deformation parameter. The dimensionless output $f$ of the sensor is found experimentally to vary with $x$ according to $f(x) = x^2(3x^2 + 1)^{5/2}$. The instantaneous sensitivity of the sensor is defined as the rate of change of its output $f(x)$ with respect to the deformation parameter $x$. What is the value of the sensor's instantaneous sensitivity at the deformation $x = 1$?",
      "options": [
        "$184$",
        "$144$",
        "$212$",
        "$168$"
      ],
      "answer": 0,
      "explanation": "$f'(x) = 2x(3x^2 + 1)^{5/2} + x^2\\left[\\dfrac{5}{2}(3x^2 + 1)^{3/2}(6x)\\right] = 2x(3x^2 + 1)^{5/2} + 15x^3(3x^2 + 1)^{3/2}$. At $x = 1$: $f'(1) = 2(4)^{5/2} + 15(4)^{3/2} = 64 + 120 = 184$."
    },
    {
      "subject": "Physics",
      "question": "If $y = 4\\cos\\theta^4$, then the derivative $\\dfrac{dy}{d\\theta}$ is:",
      "options": [
        "$-16\\theta^3\\sin\\theta^4$",
        "$16\\theta^3\\cos\\theta^4$",
        "$-4\\theta^3\\sin\\theta^4$",
        "$-16\\theta^2\\sin\\theta^4$"
      ],
      "answer": 0,
      "explanation": "By the chain rule: $\\dfrac{dy}{d\\theta} = 4(-\\sin\\theta^4)(4\\theta^3) = -16\\theta^3\\sin\\theta^4$."
    },
    {
      "subject": "Physics",
      "question": "In a simplified one-dimensional mechanical model, the force acting on a particle depends on its position $x$ according to $F(x) = 3x^2 - 2x$. A scalar quantity $\\zeta$, representing the accumulated effect of the force as the particle moves from $x = -3$ to $x = 2$, is defined as the integral of the force with respect to position over this interval. The value of $\\zeta$ is (Assume dimensional consistency):",
      "options": [
        "$32$",
        "$40$",
        "$28$",
        "$44$"
      ],
      "answer": 1,
      "explanation": "$\\zeta = \\int_{-3}^{2} (3x^2 - 2x)\\,dx = [x^3 - x^2]_{-3}^{2} = (8 - 4) - (-27 - 9) = 4 - (-36) = 40$."
    },
    {
      "subject": "Physics",
      "question": "A parameter $x$ satisfies $3x^2 - 7x - 6 = 0$. What are the possible values of $x$?",
      "options": [
        "$-2,\\ 1$",
        "$-3,\\ \\dfrac{2}{3}$",
        "$2,\\ -1$",
        "$3,\\ -\\dfrac{2}{3}$"
      ],
      "answer": 3,
      "explanation": "Factoring: $(3x + 2)(x - 3) = 0 \\Rightarrow x = 3$ or $x = -\\dfrac{2}{3}$."
    },
    {
      "subject": "Physics",
      "question": "In a ray-optics setup, two light rays travel along straight paths in the $xy$-plane. Their paths are represented by $2x - y + 5 = 0$ and $x + 3y - 1 = 0$. A third light ray $L$ is required to pass through the point where these two reference rays intersect. The ray $L$ must also be perpendicular to another reference path represented by $3x + 4y - 7 = 0$. Which of the following equations represents the path of ray $L$?",
      "options": [
        "$3x - 4y + 11 = 0$",
        "$4x + 3y - 11 = 0$",
        "$4x - 3y + 11 = 0$",
        "$3x + 4y + 11 = 0$"
      ],
      "answer": 2,
      "explanation": "Solving $2x - y + 5 = 0$ and $x + 3y - 1 = 0$ gives intersection $(-2, 1)$. Slope of $3x + 4y - 7 = 0$ is $-3/4$, so perpendicular slope is $4/3$. Line through $(-2, 1)$: $y - 1 = \\dfrac{4}{3}(x + 2) \\Rightarrow 4x - 3y + 11 = 0$."
    },
    {
      "subject": "Physics",
      "question": "The readings recorded at successive stages of an experiment are found to follow AP sequence and are $5, 8, 11, 14, \\dots$. If the final reading is $59$, what is the sum of all the readings?",
      "options": [
        "$576$",
        "$608$",
        "$624$",
        "$640$"
      ],
      "answer": 1,
      "explanation": "$a = 5, d = 3, l = 59 \\Rightarrow 59 = 5 + 3(n - 1) \\Rightarrow n = 19$. Sum $S_{19} = \\dfrac{19}{2}(5 + 59) = 19 \\times 32 = 608$."
    },
    {
      "subject": "Physics",
      "question": "A computer-controlled mechanical piston moves forward in successive steps. The distance covered in each step is a constant multiple of the distance covered in the preceding step, so the stepwise distances form a geometric sequence. The piston covers a total distance of $21\\text{ mm}$ during the first three steps and $189\\text{ mm}$ during the first six steps. What distance does the piston cover during the tenth step?",
      "options": [
        "$768\\text{ mm}$",
        "$1024\\text{ mm}$",
        "$1536\\text{ mm}$",
        "$3072\\text{ mm}$"
      ],
      "answer": 2,
      "explanation": "$S_6 = S_3(1 + r^3) \\Rightarrow 189 = 21(1 + r^3) \\Rightarrow r^3 = 8 \\Rightarrow r = 2$. Then $a(1 + 2 + 4) = 21 \\Rightarrow a = 3\\text{ mm}$. Tenth step: $a_{10} = 3 \\times 2^9 = 1536\\text{ mm}$."
    },
    {
      "subject": "Physics",
      "question": "At each of five identical stages, a measured quantity is multiplied by $1.02$. Using the first-order binomial approximation, estimate the final multiplication factor.",
      "options": [
        "$1.08$",
        "$1.10$",
        "$1.12$",
        "$1.20$"
      ],
      "answer": 1,
      "explanation": "$(1.02)^5 = (1 + 0.02)^5 \\approx 1 + 5(0.02) = 1.10$."
    },
    {
      "subject": "Physics",
      "question": "A simple pendulum has a time period of $2.00\\text{ s}$. Its length is increased by $4\\%$. The new time period $T$ is related to the original time period $T_0$ by $T = T_0\\sqrt{1.04}$. Using binomial approximation, estimate the new time period correct to two decimal places.",
      "options": [
        "$2.02\\text{ s}$",
        "$2.04\\text{ s}$",
        "$2.08\\text{ s}$",
        "$1.96\\text{ s}$"
      ],
      "answer": 1,
      "explanation": "$(1 + 0.04)^{1/2} \\approx 1 + \\dfrac{0.04}{2} = 1.02$, so $T \\approx 2.00 \\times 1.02 = 2.04\\text{ s}$."
    },
    {
      "subject": "Physics",
      "question": "A graph is described by $y = x^3 - 4x^2 + 5x + 2$. What is the slope of the graph at $x = 2$?",
      "options": [
        "$-1$",
        "$0$",
        "$1$",
        "$2$"
      ],
      "answer": 2,
      "explanation": "$\\dfrac{dy}{dx} = 3x^2 - 8x + 5$. At $x = 2$: slope $= 3(4) - 8(2) + 5 = 12 - 16 + 5 = 1$."
    },
    {
      "subject": "Physics",
      "question": "A force of magnitude $F$ acts on a body at an acute angle $\\theta$ with the horizontal. Its horizontal and vertical components are $F\\cos\\theta$ and $F\\sin\\theta$, respectively. During the calibration of two force sensors, their readings are represented by $R_1 = 4F\\sin\\theta + 7F\\cos\\theta$ and $R_2 = 5F\\sin\\theta - 2F\\cos\\theta$. If the readings satisfy $\\dfrac{R_1}{R_2} = \\dfrac{3}{2}$, then the value of $\\tan\\theta$ is:",
      "options": [
        "$\\dfrac{7}{20}$",
        "$\\dfrac{20}{7}$",
        "$\\dfrac{13}{6}$",
        "$\\dfrac{6}{13}$"
      ],
      "answer": 1,
      "explanation": "$\\dfrac{4\\sin\\theta + 7\\cos\\theta}{5\\sin\\theta - 2\\cos\\theta} = \\dfrac{3}{2} \\Rightarrow 8\\sin\\theta + 14\\cos\\theta = 15\\sin\\theta - 6\\cos\\theta \\Rightarrow 20\\cos\\theta = 7\\sin\\theta \\Rightarrow \\tan\\theta = \\dfrac{20}{7}$."
    },
    {
      "subject": "Physics",
      "question": "A varying quantity is represented by $F(x) = 3x^2 - 4x + 5$. Find the area enclosed with its graph from $x = 1$ to $x = 3$ and $x$-axis.",
      "options": [
        "$16$",
        "$18$",
        "$20$",
        "$22$"
      ],
      "answer": 2,
      "explanation": "$A = \\int_1^3 (3x^2 - 4x + 5)\\,dx = [x^3 - 2x^2 + 5x]_1^3 = (27 - 18 + 15) - (1 - 2 + 5) = 24 - 4 = 20$."
    },
    {
      "subject": "Physics",
      "question": "During the calibration of a rotating mechanical shaft, a sensor records a dimensionless torque-response signal that varies with the angular position $\\theta$ as $R(\\theta) = 2 + 3\\sin^2(3\\theta)$. A calibration quantity $K$ is defined as the accumulated response while the shaft rotates from $\\theta = 0$ to $\\theta = \\dfrac{\\pi}{6}$: $K = \\displaystyle\\int_{0}^{\\pi/6} R(\\theta)\\,d\\theta$. The value of $K$ is:",
      "options": [
        "$\\dfrac{5\\pi}{12}$",
        "$\\dfrac{7\\pi}{12}$",
        "$\\dfrac{3\\pi}{4}$",
        "$\\dfrac{7\\pi}{6}$"
      ],
      "answer": 1,
      "explanation": "Using $\\sin^2(3\\theta) = \\dfrac{1 - \\cos 6\\theta}{2}$, $R(\\theta) = \\dfrac{7}{2} - \\dfrac{3}{2}\\cos 6\\theta$. Integrating over $[0, \\pi/6]$: $K = \\left[\\dfrac{7\\theta}{2} - \\dfrac{\\sin 6\\theta}{4}\\right]_0^{\\pi/6} = \\dfrac{7\\pi}{12}$."
    },
    {
      "subject": "Physics",
      "question": "Two points marked on a coordinate plane are $A(-2, 5)$ and $B(8, -5)$. A point $P$ divides the line segment $AB$ internally in the ratio $AP : PB = 3 : 2$. What are the coordinates of $P$?",
      "options": [
        "$(2, 1)$",
        "$(3, -1)$",
        "$(4, -1)$",
        "$(4, 1)$"
      ],
      "answer": 2,
      "explanation": "By the section formula: $x_P = \\dfrac{3(8) + 2(-2)}{5} = 4$ and $y_P = \\dfrac{3(-5) + 2(5)}{5} = -1$, so $P = (4, -1)$."
    },
    {
      "subject": "Physics",
      "question": "A particle moves along a straight line. It covers $11\\text{ m}$ during the first second, and the distance covered in each successive second is $4\\text{ m}$ more than that covered in the preceding second. If the distance covered during the final second is $247\\text{ m}$, what is the total distance travelled by the particle?",
      "options": [
        "$7480\\text{ m}$",
        "$7620\\text{ m}$",
        "$7860\\text{ m}$",
        "$7740\\text{ m}$"
      ],
      "answer": 3,
      "explanation": "$a = 11, d = 4, l = 247 \\Rightarrow 247 = 11 + 4(n - 1) \\Rightarrow n = 60$. Total distance $S_{60} = \\dfrac{60}{2}(11 + 247) = 30 \\times 258 = 7740\\text{ m}$."
    },
    {
      "subject": "Physics",
      "question": "A narrow laser beam travels along a straight path in the $xy$-plane. The beam makes an angle of $120^\\circ$ with the positive $x$-axis and crosses the $y$-axis at $y = 3\\sqrt{3}$. Which of the following equations represents the path of the laser beam?",
      "options": [
        "$\\sqrt{3}x + y + 3\\sqrt{3} = 0$",
        "$\\sqrt{3}x - y + 3\\sqrt{3} = 0$",
        "$x + \\sqrt{3}y - 9 = 0$",
        "$\\sqrt{3}x + y - 3\\sqrt{3} = 0$"
      ],
      "answer": 3,
      "explanation": "Slope $m = \\tan 120^\\circ = -\\sqrt{3}$ and $y$-intercept $c = 3\\sqrt{3}$. Hence $y = -\\sqrt{3}x + 3\\sqrt{3} \\Rightarrow \\sqrt{3}x + y - 3\\sqrt{3} = 0$."
    },
    {
      "subject": "Physics",
      "question": "The cross-section of a parabolic mirror is drawn in the $xy$-plane. Its vertex is at the origin, and it opens towards the negative $x$-axis. The curve passes through the point $(-5, 10)$. Which equation may represent the mirror?",
      "options": [
        "$y^2 = -20x$",
        "$y^2 = 20x$",
        "$x^2 = -20y$",
        "$x^2 = 20y$"
      ],
      "answer": 0,
      "explanation": "Standard equation opening along the negative $x$-axis: $y^2 = 4ax$ ($a < 0$). Substituting $(-5, 10)$ gives $100 = -20a \\Rightarrow a = -5$, so $y^2 = -20x$."
    },
    {
      "subject": "Physics",
      "question": "A parabolic curve is represented in the $xy$-plane by $y^2 = 8x$. What is the area bounded and enclosed between the curve and the line $x = 8$ lying in $xy$-plane?",
      "options": [
        "$\\dfrac{128}{3}$",
        "$\\dfrac{256}{3}$",
        "$64$",
        "$\\dfrac{512}{3}$"
      ],
      "answer": 1,
      "explanation": "At $x = 8$, $y = \\pm 8$. By symmetry: $A = 2\\int_0^8 \\left(8 - \\dfrac{y^2}{8}\\right)dy = 2\\left[8y - \\dfrac{y^3}{24}\\right]_0^8 = 2\\left(64 - \\dfrac{64}{3}\\right) = \\dfrac{256}{3}$."
    },
    {
      "subject": "Physics",
      "question": "In an idealised optics experiment, a set of light beams passes through successive beam-splitting stages. After the first stage, there are $4$ beams. At every new stage afterwards, each existing beam splits into $3$ new beams. How many light beams are present after the eighth stage?",
      "options": [
        "$8748$",
        "$2916$",
        "$26244$",
        "$972$"
      ],
      "answer": 0,
      "explanation": "This forms a GP with $a = 4, r = 3$. After the 8th stage: $a_8 = 4 \\times 3^7 = 4 \\times 2187 = 8748$."
    },
    {
      "subject": "Physics",
      "question": "The sensor output $R$ changes with the angular position $\\theta$. The rate of change of the output is given by $\\dfrac{dR}{d\\theta} = 6\\cos(2\\theta) - 9\\sin(3\\theta)$. Which of the following represents the sensor output $R(\\theta)$?",
      "options": [
        "$R(\\theta) = 3\\sin(2\\theta) + 3\\cos(3\\theta) + C$",
        "$R(\\theta) = 3\\sin(2\\theta) - 3\\cos(3\\theta) + C$",
        "$R(\\theta) = 6\\sin(2\\theta) + 9\\cos(3\\theta) + C$",
        "$R(\\theta) = -3\\sin(2\\theta) + 3\\cos(3\\theta) + C$"
      ],
      "answer": 0,
      "explanation": "Integrating: $R(\\theta) = \\int [6\\cos(2\\theta) - 9\\sin(3\\theta)]\\,d\\theta = 3\\sin(2\\theta) + 3\\cos(3\\theta) + C$."
    },
    {
      "subject": "Physics",
      "question": "A sound pulse undergoes repeated reflections between two walls. After each reflection, it retains $99.8\\%$ of its energy just before that reflection. Using only the first-order binomial approximation, estimate the fraction of the initial energy remaining after $15$ reflections.",
      "options": [
        "$0.970$",
        "$0.985$",
        "$0.960$",
        "$0.990$"
      ],
      "answer": 0,
      "explanation": "Remaining fraction $= (0.998)^{15} = (1 - 0.002)^{15} \\approx 1 - 15(0.002) = 0.970$."
    },
    {
      "subject": "Physics",
      "question": "Find the area of the region bounded by the curve $y = 3x^2 + 2x$, the $x$-axis, and the vertical lines $x = 1$ and $x = 4$.",
      "options": [
        "$78$",
        "$84$",
        "$72$",
        "$64$"
      ],
      "answer": 0,
      "explanation": "$A = \\int_1^4 (3x^2 + 2x)\\,dx = [x^3 + x^2]_1^4 = (64 + 16) - (1 + 1) = 80 - 2 = 78$."
    },
    {
      "subject": "Physics",
      "question": "A particle moves along a straight line from the point $P(1, -2)$ to the point $Q(1 + 4\\sqrt{3}, 2)$ in the $xy$-plane. Find the acute angle made by its path with the positive $y$-axis.",
      "options": [
        "$60^\\circ$",
        "$30^\\circ$",
        "$45^\\circ$",
        "$90^\\circ$"
      ],
      "answer": 0,
      "explanation": "$\\Delta x = 4\\sqrt{3}$ and $\\Delta y = 4$, so angle with positive $x$-axis is $\\tan\\alpha = \\dfrac{4}{4\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\alpha = 30^\\circ$. Angle with positive $y$-axis $= 90^\\circ - 30^\\circ = 60^\\circ$."
    },
    {
      "subject": "Physics",
      "question": "In a sensor-calibration experiment, two positive dimensionless response factors $a$ and $b$ satisfy $a^{4x^2} = b^{9y^2}$, where $a \\neq 1$ and $b \\neq 1$. Which of the following relations is correct? ($x \\neq 0, y \\neq 0$)",
      "options": [
        "$\\dfrac{\\log a}{\\log b} = \\dfrac{3y}{2x}$",
        "$\\dfrac{\\log a}{\\log b} = \\dfrac{9y^2}{4x^2}$",
        "$\\dfrac{\\log a}{\\log b} = \\dfrac{4x^2}{9y^2}$",
        "None of the above"
      ],
      "answer": 1,
      "explanation": "Taking logarithms on both sides: $4x^2\\log a = 9y^2\\log b \\Rightarrow \\dfrac{\\log a}{\\log b} = \\dfrac{9y^2}{4x^2}$."
    },
    {
      "subject": "Physics",
      "question": "A ball is released from a certain height. After every bounce, it rises to $3/5$ of the height reached before that bounce. If the height reached after the first bounce is $8\\text{ m}$, what is the sum of the maximum heights reached by the ball after all the bounces?",
      "options": [
        "$16\\text{ m}$",
        "$18\\text{ m}$",
        "$20\\text{ m}$",
        "$24\\text{ m}$"
      ],
      "answer": 2,
      "explanation": "Infinite GP with $a = 8$ and $r = 3/5$: $S_\\infty = \\dfrac{a}{1 - r} = \\dfrac{8}{1 - 3/5} = 20\\text{ m}$."
    },
    {
      "subject": "Physics",
      "question": "For a particle bound in a force field, its potential energy is given by $U = 4x^2$. The graph of potential energy $U$ versus position $x$ is a:",
      "options": [
        "straight line with positive slope passing through the origin",
        "parabola symmetric about the potential energy ($U$) axis",
        "parabola symmetric about the position ($x$) axis",
        "rectangular hyperbola"
      ],
      "answer": 1,
      "explanation": "Since $U = 4x^2$ is even in $x$, its graph is an upward-opening parabola symmetric about the $U$-axis with vertex at the origin."
    },
    {
      "subject": "Physics",
      "question": "The path of a laser beam in the $xy$-plane is represented by $(3 - 2\\sqrt{2})x - \\left(\\dfrac{\\sqrt{2} - 1}{\\sqrt{2} + 1}\\right)y = 2$. What angle does the laser beam make with the positive $x$-axis?",
      "options": [
        "$30^\\circ$",
        "$45^\\circ$",
        "$150^\\circ$",
        "$135^\\circ$"
      ],
      "answer": 1,
      "explanation": "Rationalizing $\\dfrac{\\sqrt{2} - 1}{\\sqrt{2} + 1} = (\\sqrt{2} - 1)^2 = 3 - 2\\sqrt{2}$. Dividing the line equation by $(3 - 2\\sqrt{2})$ gives $x - y = \\text{const} \\Rightarrow$ slope $m = 1 \\Rightarrow \\theta = 45^\\circ$."
    },
    {
      "subject": "Physics",
      "question": "The net force acting on a particle depends on a dimensionless displacement $x$ as $F(x) = F_0(6x^2 + 5x - 4)$, where $F_0$ is a non-zero constant. The particle is in equilibrium when the net force on it is zero. Which of the following gives the possible equilibrium values of $x$?",
      "options": [
        "$x = -\\dfrac{4}{3},\\ \\dfrac{1}{2}$",
        "$x = \\dfrac{4}{3},\\ \\dfrac{1}{2}$",
        "$x = -\\dfrac{1}{2},\\ \\dfrac{4}{3}$",
        "$x = -2,\\ \\dfrac{1}{3}$"
      ],
      "answer": 0,
      "explanation": "Factoring $6x^2 + 5x - 4 = (3x + 4)(2x - 1) = 0$ gives $x = -\\dfrac{4}{3}$ or $x = \\dfrac{1}{2}$."
    },
    {
      "subject": "Physics",
      "question": "Two sound sources are located at $A(14, 9)$ and $B(2, 3)$. A detector is placed at a point $P$ on the positive $x$-axis such that it is equidistant from both sources. What are the coordinates of $P$?",
      "options": [
        "$(9, 0)$",
        "$(10, 0)$",
        "$(11, 0)$",
        "$(12, 0)$"
      ],
      "answer": 2,
      "explanation": "Let $P = (x, 0)$. Setting $PA^2 = PB^2$: $(x - 14)^2 + 81 = (x - 2)^2 + 9 \\Rightarrow -28x + 277 = -4x + 13 \\Rightarrow 24x = 264 \\Rightarrow x = 11$."
    },
    {
      "subject": "Physics",
      "question": "In a simplified model of an elastic system, a dimensionless response $g(x)$ depends on a dimensionless deformation parameter $x$ according to $g(x) = 5x^{2/3} + \\dfrac{\\alpha}{3}x^{1/3}$, where $\\alpha = 8$ is a positive constant. Determine the value of $g'(x)$ at $x = \\alpha$.",
      "options": [
        "$13/3$",
        "$64/9$",
        "$17/9$",
        "$64/3$"
      ],
      "answer": 2,
      "explanation": "$g'(x) = \\dfrac{10}{3}x^{-1/3} + \\dfrac{\\alpha}{9}x^{-2/3}$. At $x = \\alpha = 8$: $g'(8) = \\dfrac{10}{3}\\left(\\dfrac{1}{2}\\right) + \\dfrac{8}{9}\\left(\\dfrac{1}{4}\\right) = \\dfrac{5}{3} + \\dfrac{2}{9} = \\dfrac{17}{9}$."
    },
    {
      "subject": "Physics",
      "question": "The differentiation of the function $f(x) = (4x - 3)^{5/2}$ with respect to $x$ is:",
      "options": [
        "$10(4x - 3)^{3/2}$",
        "$5(4x - 3)^{3/2}$",
        "$2(4x - 3)^{3/2}$",
        "$10(4x - 3)^{5/2}$"
      ],
      "answer": 0,
      "explanation": "By the chain rule: $f'(x) = \\dfrac{5}{2}(4x - 3)^{3/2} \\cdot 4 = 10(4x - 3)^{3/2}$."
    },
    {
      "subject": "Physics",
      "question": "During an experiment, the detector is rotated through an angle $\\theta$ from its initial position. Its output $y$ depends on the orientation $\\theta$ according to $y = 5\\sin^2(3\\theta) + 2\\cos^2(3\\theta)$, where the detector can be rotated from $\\theta = 0^\\circ$ to $\\theta = 90^\\circ$. At certain orientations, the detector gives its maximum possible output. What is the smallest positive angle of rotation at which this maximum output is obtained?",
      "options": [
        "$15^\\circ$",
        "$30^\\circ$",
        "$45^\\circ$",
        "$60^\\circ$"
      ],
      "answer": 1,
      "explanation": "$y = 2 + 3\\sin^2(3\\theta)$, which is maximum when $\\sin^2(3\\theta) = 1 \\Rightarrow 3\\theta = 90^\\circ \\Rightarrow \\theta = 30^\\circ$."
    },
    {
      "subject": "Physics",
      "question": "In a right-angled triangle, the base $B = 6$ and the angle adjacent to the base is $60^\\circ$. Find the perpendicular height $P$ of the triangle.",
      "options": [
        "$2\\sqrt{3}$",
        "$3\\sqrt{3}$",
        "$6\\sqrt{3}$",
        "$6$"
      ],
      "answer": 2,
      "explanation": "$\\tan 60^\\circ = \\dfrac{P}{B} \\Rightarrow \\sqrt{3} = \\dfrac{P}{6} \\Rightarrow P = 6\\sqrt{3}$."
    },
    {
      "subject": "Physics",
      "question": "In a ray-optics setup, two adjustable mirrors make acute angles $A$ and $B$ with a fixed reference line. During calibration, their angular settings satisfy $\\tan(2A + B) = \\sqrt{3}$ and $\\cot(3A - B) = \\sqrt{3}$. Given that both $2A + B$ and $3A - B$ are acute angles, determine $A$ and $B$.",
      "options": [
        "$A = 18^\\circ,\\ B = 24^\\circ$",
        "$A = 24^\\circ,\\ B = 18^\\circ$",
        "$A = 20^\\circ,\\ B = 20^\\circ$",
        "$A = 18^\\circ,\\ B = 36^\\circ$"
      ],
      "answer": 0,
      "explanation": "$2A + B = 60^\\circ$ and $3A - B = 30^\\circ$. Adding gives $5A = 90^\\circ \\Rightarrow A = 18^\\circ$, and $B = 60^\\circ - 36^\\circ = 24^\\circ$."
    },
    {
      "subject": "Physics",
      "question": "In a simplified ray-optics model, the possible straight-line paths of a light ray in the $xy$-plane are represented by the family of lines $(2\\lambda + 3)x + (3\\lambda - 2)y + (5\\lambda + 1) = 0$, where $\\lambda$ is a variable parameter. In the limiting case $\\lambda \\to \\infty$, determine the quadrants through which the corresponding limiting line passes.",
      "options": [
        "First, second, and third",
        "First, third, and fourth",
        "Second, third, and fourth",
        "First, second, and fourth"
      ],
      "answer": 2,
      "explanation": "Dividing by $\\lambda$ and taking $\\lambda \\to \\infty$ gives $2x + 3y + 5 = 0$. Its intercepts are $x = -5/2 < 0$ and $y = -5/3 < 0$, so it passes through the 2nd, 3rd, and 4th quadrants."
    },
    {
      "subject": "Physics",
      "question": "The equation of the straight-line having slope $\\dfrac{1}{\\sqrt{3}}$ and $y$-intercept $-3$ is:",
      "options": [
        "$y = \\dfrac{1}{\\sqrt{3}}x + 3$",
        "$y = \\dfrac{1}{\\sqrt{3}}x - 3$",
        "$y = \\sqrt{3}x - 3$",
        "$y = -\\dfrac{1}{\\sqrt{3}}x - 3$"
      ],
      "answer": 1,
      "explanation": "Using $y = mx + c$ with $m = \\dfrac{1}{\\sqrt{3}}$ and $c = -3$ gives $y = \\dfrac{1}{\\sqrt{3}}x - 3$."
    },
    {
      "subject": "Physics",
      "question": "In an optics experiment, two light rays are directed such that the angles $\\alpha$ and $\\beta$, made by them with two independent reference axes, are complementary to each other. It is given that: $\\tan\\alpha = \\dfrac{1}{2 + \\sqrt{3}}$. Consider the following statements:<br>(I) $\\sin^2\\alpha + \\sin^2\\beta = 1$<br>(II) $\\cos^2\\alpha - \\sin^2\\beta = 0$<br>(III) $\\tan\\alpha \\times \\tan\\beta = 0$<br>(IV) $\\cos^2\\alpha + \\cos^2\\beta = 1$<br>Which of the following gives the correct set of valid statements?",
      "options": [
        "(I) and (III) only",
        "(I), (II) and (IV) only",
        "(II) and (III) only",
        "(I), (III) and (IV)"
      ],
      "answer": 1,
      "explanation": "Since $\\beta = 90^\\circ - \\alpha$, $\\sin\\beta = \\cos\\alpha$, $\\cos\\beta = \\sin\\alpha$, and $\\tan\\beta = \\cot\\alpha$. Thus (I), (II), and (IV) are true, while (III) is false ($\\tan\\alpha\\tan\\beta = 1 \\neq 0$)."
    },
    {
      "subject": "Chemistry",
      "question": "A gaseous mixture is comprised of methane ($\\text{CH}_4$) and sulfur dioxide ($\\text{SO}_2$) in a gravimetric mass ratio of $1:8$. If the mixture behaves as an ideal gas at a constant temperature and pressure, what is the ratio of the number of molecules of $\\text{CH}_4$ to the number of molecules of $\\text{SO}_2$ in this mixture?",
      "options": [
        "$4 : 1$",
        "$2 : 1$",
        "$1 : 4$",
        "$1 : 2$"
      ],
      "answer": 3,
      "explanation": "Mole/molecule ratio $= \\dfrac{1/16}{8/64} = \\dfrac{1/16}{1/8} = 1 : 2$."
    },
    {
      "subject": "Chemistry",
      "question": "A complex crystalline solid contains three elements $X$, $Y$, and $Z$ in a molar ratio such that their mass fractions are in the ratio $1 : 2 : 3$. If the molar atomic masses of $X$, $Y$, and $Z$ are $10\\text{ u}$, $30\\text{ u}$, and $45\\text{ u}$ respectively, identify the empirical formula of the compound.",
      "options": [
        "$X_3Y_2Z_2$",
        "$X_2Y_3Z_3$",
        "$XY_2Z_2$",
        "$X_3YZ$"
      ],
      "answer": 0,
      "explanation": "Taking masses $10\\text{ g}, 20\\text{ g}, 30\\text{ g}$: moles are $X = 1$, $Y = 2/3$, $Z = 2/3$. Multiplying by $3$ gives $X_3Y_2Z_2$."
    },
    {
      "subject": "Chemistry",
      "question": "A binary solution is prepared by mixing a solute A and a solvent B such that the ratio of their molar masses $M_A : M_B$ is $4 : 1$. Given that the mass of solute A present is exactly $25\\%$ of the mass of solvent B, calculate the mole fraction of solute A in the resulting homogeneous mixture.",
      "options": [
        "$5.88 \\times 10^{-2}$",
        "$7.25 \\times 10^{-2}$",
        "$4.12 \\times 10^{-2}$",
        "$2.50 \\times 10^{-2}$"
      ],
      "answer": 0,
      "explanation": "Let $W_B = 100\\text{ g}, W_A = 25\\text{ g}$ and $M_B = x, M_A = 4x$. Then $n_A = 6.25/x$, $n_B = 100/x$, so $x_A = \\dfrac{6.25}{106.25} \\approx 5.88 \\times 10^{-2}$."
    },
    {
      "subject": "Chemistry",
      "question": "Consider $5.4\\text{ mL}$ of liquid $\\text{D}_2\\text{O}$ (deuterium oxide, density $\\rho = 1.11\\text{ g/mL}$). Calculate the total number of protons present in this sample. (Take Avogadro's number $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$)",
      "options": [
        "$0.6022 \\times 10^{24}$",
        "$1.805 \\times 10^{24}$",
        "$3.011 \\times 10^{24}$",
        "$0.3011 \\times 10^{24}$"
      ],
      "answer": 1,
      "explanation": "Mass $= 5.4 \\times 1.11 = 5.994\\text{ g}$; moles $= 5.994/20 = 0.2997\\text{ mol}$. Each $\\text{D}_2\\text{O}$ has $10$ protons, so total protons $= 0.2997 \\times 10 \\times 6.022 \\times 10^{23} \\approx 1.805 \\times 10^{24}$."
    },
    {
      "subject": "Chemistry",
      "question": "A $92\\%\\ w/w$ solution of $\\text{H}_2\\text{SO}_4$ has a density of $1.84\\text{ g/mL}$. If $25\\text{ mL}$ of this acid is diluted with distilled water to achieve a final volume of $1.2\\text{ L}$, determine the molarity of the resulting solution.",
      "options": [
        "$0.35\\text{ M}$",
        "$0.46\\text{ M}$",
        "$0.28\\text{ M}$",
        "$0.52\\text{ M}$"
      ],
      "answer": 0,
      "explanation": "$M_1 = \\dfrac{10 \\times 1.84 \\times 92}{98} = 17.27\\text{ M}$. Dilution: $M_2 = \\dfrac{17.27 \\times 25}{1200} \\approx 0.36\\text{ M}$ (closest option $0.35\\text{ M}$)."
    },
    {
      "subject": "Chemistry",
      "question": "Consider four gaseous samples each with a mass of $0.56\\text{ g}$:<br>(I) $\\text{C}_2\\text{H}_4$, (II) $\\text{N}_2$, (III) $\\text{O}_2$, and (IV) $\\text{C}_3\\text{H}_8$.<br>Identify the pair among these that contains an identical total number of molecules.",
      "options": [
        "(I) and (IV)",
        "(I) and (II)",
        "(II) and (IV)",
        "(III) and (IV)"
      ],
      "answer": 1,
      "explanation": "For equal masses, equal molecules require equal molar masses. Both $\\text{C}_2\\text{H}_4$ and $\\text{N}_2$ have molar mass $28\\text{ g/mol}$."
    },
    {
      "subject": "Chemistry",
      "question": "A complex heterocyclic organic compound is analyzed to contain $14.28\\%$ of Nitrogen by mass. If the compound is known to contain exactly $2$ atoms of Nitrogen per molecule, calculate the minimum possible molar mass of the compound in $\\text{g mol}^{-1}$.",
      "options": [
        "$146$",
        "$196$",
        "$212$",
        "$280$"
      ],
      "answer": 1,
      "explanation": "$\\dfrac{2 \\times 14}{M} \\times 100 = 14.28 \\Rightarrow M = \\dfrac{2800}{14.28} \\approx 196\\text{ g mol}^{-1}$."
    },
    {
      "subject": "Chemistry",
      "question": "Consider a mixture containing $45$ molecules of sulfur trioxide ($\\text{SO}_3$). Determine the number of molecules of ozone ($\\text{O}_3$) that would exhibit the exact same mass as the given quantity of sulfur trioxide.",
      "options": [
        "$100$",
        "$75$",
        "$50$",
        "$120$"
      ],
      "answer": 1,
      "explanation": "$45 \\times 80 = x \\times 48 \\Rightarrow x = \\dfrac{45 \\times 80}{48} = 75$ molecules."
    },
    {
      "subject": "Chemistry",
      "question": "A pharmaceutical laboratory produces tablets weighing $650\\text{ mg}$ each. Each tablet contains $150\\text{ mg}$ of magnesium gluconate with the chemical formula $\\text{C}_{12}\\text{H}_{22}\\text{MgO}_{14}$. Calculate the mass percentage of magnesium present in the entire tablet, given that the atomic masses are $\\text{C} = 12$, $\\text{H} = 1$, $\\text{O} = 16$, $\\text{Mg} = 24.3$.",
      "options": [
        "$1.3\\%$",
        "$2.4\\%$",
        "$0.9\\%$",
        "$3.1\\%$"
      ],
      "answer": 0,
      "explanation": "Molar mass of $\\text{C}_{12}\\text{H}_{22}\\text{MgO}_{14} = 414.3\\text{ g/mol}$. Mass of Mg $= \\dfrac{24.3}{414.3} \\times 150 = 8.80\\text{ mg}$. Percentage in $650\\text{ mg}$ tablet $= \\dfrac{8.80}{650}\\times 100 \\approx 1.35\\%$ (option $1.3\\%$)."
    },
    {
      "subject": "Chemistry",
      "question": "A patient with hyperacidity produces $5\\text{ L}$ of gastric juice daily with a constant $\\text{HCl}$ concentration of $0.12\\text{ M}$. To neutralize this acid, the patient consumes an antacid suspension containing $4.5\\text{ g}$ of $\\text{Mg(OH)}_2$ per $150\\text{ mL}$. Calculate the volume (in mL) of the suspension required for complete neutralization. (Molar mass: $\\text{Mg} = 24$, $\\text{O} = 16$, $\\text{H} = 1\\text{ g/mol}$)",
      "options": [
        "$420\\text{ mL}$",
        "$350\\text{ mL}$",
        "$580\\text{ mL}$",
        "$650\\text{ mL}$"
      ],
      "answer": 2,
      "explanation": "Moles of $\\text{HCl} = 0.12 \\times 5 = 0.6\\text{ mol}$, requiring $0.3\\text{ mol Mg(OH)}_2 = 0.3 \\times 58 = 17.4\\text{ g}$. Required volume $= \\dfrac{17.4}{4.5} \\times 150 = 580\\text{ mL}$."
    },
    {
      "subject": "Chemistry",
      "question": "A chemical process requires the complete conversion of $31.8\\text{ kg}$ of anhydrous $\\text{Na}_2\\text{CO}_3$ into $\\text{NaHCO}_3$ by reaction with $\\text{CO}_2$ and $\\text{H}_2\\text{O}$ ($\\text{Na}_2\\text{CO}_3 + \\text{CO}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{NaHCO}_3$). If the required $\\text{CO}_2$ is sourced entirely from the thermal decomposition of a high-purity $\\text{MgCO}_3$ sample ($\\text{MgCO}_3 \\rightarrow \\text{MgO} + \\text{CO}_2$), what is the minimum mass (in kg) of $\\text{MgCO}_3$ that must be decomposed? [Given Atomic Masses: $\\text{Na} = 23$, $\\text{C} = 12$, $\\text{O} = 16$, $\\text{Mg} = 24$]",
      "options": [
        "$12.6\\text{ kg}$",
        "$50.4\\text{ kg}$",
        "$25.2\\text{ kg}$",
        "$30.0\\text{ kg}$"
      ],
      "answer": 2,
      "explanation": "Moles of $\\text{Na}_2\\text{CO}_3 = 31800/106 = 300\\text{ mol}$, requiring $300\\text{ mol CO}_2$, hence $300\\text{ mol MgCO}_3 = 300 \\times 84\\text{ g} = 25.2\\text{ kg}$."
    },
    {
      "subject": "Chemistry",
      "question": "A gaseous mixture consists of $\\text{CH}_4$ and $\\text{SO}_2$ gases. Under what conditions will the average molecular mass of the mixture be exactly $32\\text{ g/mol}$?",
      "options": [
        "If the gases are present in a $1:1$ mole ratio.",
        "If the gases are present in a $2:1$ mass ratio.",
        "If the gases are present in a $2:1$ mole ratio.",
        "If the gases are present in a $3:1$ mass ratio."
      ],
      "answer": 2,
      "explanation": "$32 = \\dfrac{16n_1 + 64n_2}{n_1 + n_2} \\Rightarrow 16n_1 = 32n_2 \\Rightarrow n_1 : n_2 = 2 : 1$."
    },
    {
      "subject": "Chemistry",
      "question": "For the reaction: $3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\rightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)$, if $16.8\\text{ g}$ of $\\text{Fe}$ is reacted with $7.2\\text{ g}$ of $\\text{H}_2\\text{O}$, which of the following statements are correct? (Atomic masses: $\\text{Fe} = 56$, $\\text{H} = 1$, $\\text{O} = 16$)<br>(a) $\\text{Fe}$ is the limiting reagent.<br>(b) Both reactants are completely consumed as they are present in stoichiometric amounts.<br>(c) The mass of $\\text{Fe}_3\\text{O}_4$ produced is $23.2\\text{ g}$.<br>(d) The total mass of $\\text{H}_2$ gas produced is $0.8\\text{ g}$.",
      "options": [
        "a, b and d only",
        "b, c and d only",
        "a and c only",
        "a, b, c, d"
      ],
      "answer": 1,
      "explanation": "$n(\\text{Fe}) = 0.3\\text{ mol}$ and $n(\\text{H}_2\\text{O}) = 0.4\\text{ mol}$ match the exact $3:4$ stoichiometry (b). Products: $0.1\\text{ mol Fe}_3\\text{O}_4$ ($23.2\\text{ g}$, c) and $0.4\\text{ mol H}_2$ ($0.8\\text{ g}$, d)."
    },
    {
      "subject": "Chemistry",
      "question": "Three different compounds A, B and C containing only nitrogen and oxygen are analysed. The mass percent of nitrogen in compounds A, B, and C is $46.7\\%$, $36.8\\%$, and $30.4\\%$, respectively. These results are in accordance with:",
      "options": [
        "Law of conservation of mass",
        "Law of definite proportions",
        "Law of multiple proportions",
        "Law of reciprocal proportions"
      ],
      "answer": 2,
      "explanation": "Mass of O per $1\\text{ g}$ of N in A, B, C is $1.14, 1.72, 2.29$, which is in the simple ratio $2 : 3 : 4$, illustrating the Law of Multiple Proportions."
    },
    {
      "subject": "Chemistry",
      "question": "Two gaseous oxides of a metal M are analysed. In the first oxide, $3.2\\text{ g}$ of metal M combines with $1.6\\text{ g}$ of oxygen. In the second oxide, $4.8\\text{ g}$ of metal M combines with a certain mass of oxygen. If the masses of oxygen combining with a fixed mass of metal in the two oxides are in the ratio of $3 : 4$, what mass of oxygen is present in the second oxide?",
      "options": [
        "$2.4\\text{ g}$",
        "$3.2\\text{ g}$",
        "$1.6\\text{ g}$",
        "$4.8\\text{ g}$"
      ],
      "answer": 1,
      "explanation": "In oxide 1, $1\\text{ g}$ of M combines with $0.5\\text{ g}$ of O. In oxide 2, $1\\text{ g}$ of M combines with $0.5 \\times \\dfrac{4}{3} = \\dfrac{2}{3}\\text{ g}$ of O. Thus $4.8\\text{ g}$ of M combines with $4.8 \\times \\dfrac{2}{3} = 3.2\\text{ g}$ of O."
    },
    {
      "subject": "Chemistry",
      "question": "Bromine is commercialized from ocean water using a series of reactions:<br>(1) $2\\text{NaBr}(aq) + \\text{Cl}_2(g) \\rightarrow 2\\text{NaCl}(aq) + \\text{Br}_2(aq)$<br>(2) $3\\text{Br}_2(aq) + 3\\text{Na}_2\\text{CO}_3(aq) \\rightarrow 5\\text{NaBr}(aq) + \\text{NaBrO}_3(aq) + 3\\text{CO}_2(g)$<br>(3) $5\\text{NaBr}(aq) + \\text{NaBrO}_3(aq) + 6\\text{HCl}(aq) \\rightarrow 6\\text{NaCl}(aq) + 3\\text{Br}_2(l) + 3\\text{H}_2\\text{O}(l)$<br>If the process is initiated with $10.3\\text{ kg}$ of $\\text{NaBr}$ in step (1), and all bromine species are quantitatively carried forward, what is the total mass of $\\text{Br}_2$ (in kg) produced in the final step (3)? (Molar mass of $\\text{NaBr} = 103\\text{ g/mol}$, $\\text{Br}_2 = 160\\text{ g/mol}$)",
      "options": [
        "$4.0\\text{ kg}$",
        "$8.0\\text{ kg}$",
        "$16.0\\text{ kg}$",
        "$12.0\\text{ kg}$"
      ],
      "answer": 1,
      "explanation": "By POAC on Br atoms, $10.3\\text{ kg NaBr} = 100\\text{ mol Br atoms} \\to 50\\text{ mol Br}_2 = 50 \\times 160\\text{ g} = 8.0\\text{ kg}$."
    },
    {
      "subject": "Chemistry",
      "question": "$10.0\\text{ g}$ of pure calcium carbonate ($\\text{CaCO}_3$, molar mass $= 100\\text{ g/mol}$) is reacted with $100\\text{ mL}$ of $3.0\\text{ M}$ hydrochloric acid ($\\text{HCl}$) solution: $\\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\rightarrow \\text{CaCl}_2(aq) + \\text{CO}_2(g) + \\text{H}_2\\text{O}(l)$. Which of the following statement(s) are correct? (Assume ideal gas behavior for $\\text{CO}_2$)<br>(a) $\\text{CaCO}_3$ is the limiting reagent.<br>(b) After completion, $0.1\\text{ moles}$ of $\\text{HCl}$ remains unreacted in the solution.<br>(c) The volume of $\\text{CO}_2(g)$ produced is $2.48\\text{ L}$ at $1\\text{ bar}$ and $273\\text{ K}$.<br>(d) The volume of $\\text{CO}_2(g)$ produced is $2.48\\text{ L}$ at $1\\text{ bar}$ and $298\\text{ K}$.",
      "options": [
        "a and c only",
        "a, b and d only",
        "b and c only",
        "b and d only"
      ],
      "answer": 1,
      "explanation": "$0.1\\text{ mol CaCO}_3$ is limiting (a), consumes $0.2\\text{ mol}$ of $0.3\\text{ mol HCl}$ leaving $0.1\\text{ mol}$ unreacted (b), and forms $0.1\\text{ mol CO}_2$ occupying $0.1 \\times 24.8 = 2.48\\text{ L}$ at $1\\text{ bar}, 298\\text{ K}$ (d)."
    },
    {
      "subject": "Chemistry",
      "question": "Which of the following experimental observations correctly support(s) the respective law of chemical combination?<br>(a) Carbon combines with oxygen to form $\\text{CO}$ and $\\text{CO}_2$, illustrating the Law of Multiple Proportions.<br>(b) A sample of synthetic copper carbonate has the exact same elemental composition as a sample of natural copper carbonate, illustrating the Law of Definite Proportions.<br>(c) $1\\text{ L}$ of nitrogen gas reacts with $3\\text{ L}$ of hydrogen gas to form $2\\text{ L}$ of ammonia gas at the same temperature and pressure, illustrating Gay-Lussac's Law of Gaseous Volumes.<br>(d) When $10\\text{ g}$ of $\\text{CaCO}_3$ is heated in a closed vessel, the total mass of $\\text{CaO}$ and $\\text{CO}_2$ produced is exactly $10\\text{ g}$, illustrating the Law of Conservation of Mass.",
      "options": [
        "a, c and d only",
        "b, c and d only",
        "a, b and c only",
        "a, b, c, d"
      ],
      "answer": 3,
      "explanation": "All four observations (a, b, c, d) accurately illustrate their respective laws of chemical combination."
    },
    {
      "subject": "Chemistry",
      "question": "Chlorine has two naturally occurring isotopes: $^{35}\\text{Cl}$ (abundance $= 75.0\\%$) and $^{37}\\text{Cl}$ (abundance $= 25.0\\%$). If the number of $^{37}\\text{Cl}$ atoms present in a sample of pure anhydrous $\\text{NaCl}$ weighing $11.7\\text{ g}$ is represented as $x \\times 10^{22}$, find the value of $x$ to the nearest integer. (Use Avogadro's number $N_A = 6.0 \\times 10^{23}\\text{ mol}^{-1}$)",
      "options": [
        "$1$",
        "$2$",
        "$3$",
        "$4$"
      ],
      "answer": 2,
      "explanation": "Moles of $\\text{NaCl} = 11.7/58.5 = 0.2\\text{ mol} \\Rightarrow 12 \\times 10^{22}$ Cl atoms. Of these, $25\\%$ are $^{37}\\text{Cl}$, giving $3 \\times 10^{22}$ atoms ($x = 3$)."
    },
    {
      "subject": "Chemistry",
      "question": "A standard dose of $35.2\\text{ mg}$ of ascorbic acid (Vitamin C, $\\text{C}_6\\text{H}_8\\text{O}_6$, molar mass $= 176\\text{ g/mol}$) is administered. What is the total number of oxygen atoms present in this dose?",
      "options": [
        "$3.6 \\times 10^{20}$",
        "$7.2 \\times 10^{20}$",
        "$1.2 \\times 10^{20}$",
        "$1.2 \\times 10^{21}$"
      ],
      "answer": 1,
      "explanation": "Moles $= \\dfrac{35.2 \\times 10^{-3}}{176} = 2 \\times 10^{-4}\\text{ mol}$. Oxygen atoms $= 6 \\times 2 \\times 10^{-4} \\times 6.02 \\times 10^{23} \\approx 7.2 \\times 10^{20}$."
    },
    {
      "subject": "Chemistry",
      "question": "What mass of methane ($\\text{CH}_4$) must be mixed with $14.0\\text{ g}$ of nitrogen gas ($\\text{N}_2$) so that the resulting gaseous mixture contains an equal number of total atoms of carbon and nitrogen?",
      "options": [
        "$8.0\\text{ g}$",
        "$16.0\\text{ g}$",
        "$32.0\\text{ g}$",
        "$4.0\\text{ g}$"
      ],
      "answer": 1,
      "explanation": "$14.0\\text{ g N}_2 = 0.5\\text{ mol N}_2 = 1.0\\text{ mol N atoms}$. Equal C atoms require $1.0\\text{ mol CH}_4 = 16.0\\text{ g}$."
    },
    {
      "subject": "Chemistry",
      "question": "A gaseous mixture contains $3.01 \\times 10^{22}$ molecules of an unknown gas A and $6.02 \\times 10^{22}$ molecules of gas B (B is $\\text{CO}_2$, molar mass $= 44\\text{ g/mol}$). If the total mass of the mixture is $7.2\\text{ g}$, calculate the molecular mass of gas A (in $\\text{g/mol}$).",
      "options": [
        "$28$",
        "$56$",
        "$32$",
        "$64$"
      ],
      "answer": 1,
      "explanation": "$n_B = 0.1\\text{ mol} \\Rightarrow m_B = 4.4\\text{ g}$. Remaining mass $m_A = 7.2 - 4.4 = 2.8\\text{ g}$ for $n_A = 0.05\\text{ mol} \\Rightarrow M_A = 2.8/0.05 = 56\\text{ g/mol}$."
    },
    {
      "subject": "Chemistry",
      "question": "The empirical formula of an organic compound is $\\text{CH}_3\\text{O}$. If $0.04\\text{ moles}$ of the compound contains $0.36\\text{ g}$ of hydrogen atoms, determine the molecular formula of the compound.",
      "options": [
        "$\\text{C}_2\\text{H}_6\\text{O}_2$",
        "$\\text{CH}_3\\text{O}$",
        "$\\text{C}_4\\text{H}_{12}\\text{O}_4$",
        "$\\text{C}_3\\text{H}_9\\text{O}_3$"
      ],
      "answer": 3,
      "explanation": "$0.36\\text{ g H} = 0.36\\text{ mol H atoms}$ in $0.04\\text{ mol}$ compound $\\Rightarrow 9\\text{ H atoms per molecule}$. Since $\\text{CH}_3\\text{O}$ has $3$ H atoms, $n = 9/3 = 3 \\Rightarrow \\text{C}_3\\text{H}_9\\text{O}_3$."
    },
    {
      "subject": "Chemistry",
      "question": "Consider a sequential reaction system designed for industrial synthesis with continuous recycling of generated $Y$:<br>Step 1: $X + 3Y \\rightarrow Z$<br>Step 2: $Z + W \\rightarrow Y + 2U$<br>If the reaction starts with $4\\text{ moles}$ of $X$, $6\\text{ moles}$ of $Y$, and excess of $W$, which of the following statements are correct assuming $100\\%$ efficiency for both steps?<br>(a) $Y$ acts as the limiting reactant in the overall recycled process.<br>(b) The maximum moles of $U$ that can be produced is $6$.<br>(c) At the end of the reaction, $1\\text{ mole}$ of $X$ remains unreacted.<br>(d) The maximum moles of $U$ that can be produced is $4$.",
      "options": [
        "a, b and d only",
        "a, b and c only",
        "a and d only",
        "a, b, c, d"
      ],
      "answer": 1,
      "explanation": "Net reaction: $X + 2Y + W \\rightarrow 2U$. With $4\\text{ mol }X$ and $6\\text{ mol }Y$, $Y$ is limiting (a), yielding $6\\text{ mol }U$ (b) and leaving $4 - 3 = 1\\text{ mol }X$ unreacted (c)."
    },
    {
      "subject": "Chemistry",
      "question": "A gaseous mixture is obtained by heating a $1:2$ molar mixture of formic acid ($\\text{HCOOH}$) and oxalic acid ($\\text{H}_2\\text{C}_2\\text{O}_4$) with excess concentrated $\\text{H}_2\\text{SO}_4$. The total gaseous product (after removing water vapor) is passed through a concentrated $\\text{KOH}$ solution. What is the percentage decrease in the volume of the gas mixture?",
      "options": [
        "$20\\%$",
        "$40\\%$",
        "$50\\%$",
        "$60\\%$"
      ],
      "answer": 1,
      "explanation": "$1\\text{ mol HCOOH} \\to 1\\text{ mol CO}$; $2\\text{ mol H}_2\\text{C}_2\\text{O}_4 \\to 2\\text{ mol CO} + 2\\text{ mol CO}_2$. Total dry gas $= 5\\text{ mol}$ ($3\\text{ CO} + 2\\text{ CO}_2$). $\\text{KOH}$ absorbs $2\\text{ mol CO}_2 \\Rightarrow \\dfrac{2}{5}\\times 100 = 40\\%$ decrease."
    },
    {
      "subject": "Chemistry",
      "question": "A $3.0\\text{ m}$ (molal) aqueous solution of sucrose is mixed with a $5.0\\text{ m}$ (molal) aqueous solution of sucrose in a $1:3$ ratio by mass of their respective solvents (water). What is the molality of the resulting sucrose solution?",
      "options": [
        "$4.0\\text{ m}$",
        "$4.2\\text{ m}$",
        "$4.5\\text{ m}$",
        "$4.8\\text{ m}$"
      ],
      "answer": 2,
      "explanation": "With $1\\text{ kg}$ and $3\\text{ kg}$ of water, total moles $= 1(3.0) + 3(5.0) = 18.0\\text{ mol}$ in $4\\text{ kg}$ water $\\Rightarrow m = 18.0/4 = 4.5\\text{ m}$."
    },
    {
      "subject": "Chemistry",
      "question": "A sample of oleum is labelled as $109\\%$. If $18.0\\text{ g}$ of water is added to $300\\text{ g}$ of this oleum sample, what will be the composition of the resulting mixture?",
      "options": [
        "$298\\text{ g H}_2\\text{SO}_4$ and $20\\text{ g}$ free $\\text{SO}_3$",
        "$278\\text{ g H}_2\\text{SO}_4$ and $40\\text{ g}$ free $\\text{SO}_3$",
        "$318\\text{ g}$ pure $\\text{H}_2\\text{SO}_4$",
        "$258\\text{ g H}_2\\text{SO}_4$ and $60\\text{ g}$ free $\\text{SO}_3$"
      ],
      "answer": 1,
      "explanation": "$109\\%$ oleum has $40\\%$ free $\\text{SO}_3$. In $300\\text{ g}$ oleum: $180\\text{ g H}_2\\text{SO}_4$ and $120\\text{ g}$ free $\\text{SO}_3$. Adding $18\\text{ g}$ ($1\\text{ mol}$) $\\text{H}_2\\text{O}$ converts $80\\text{ g SO}_3$ into $98\\text{ g H}_2\\text{SO}_4$, leaving $278\\text{ g H}_2\\text{SO}_4$ and $40\\text{ g}$ free $\\text{SO}_3$."
    },
    {
      "subject": "Chemistry",
      "question": "An aerospace engine uses liquid toluene ($\\text{C}_7\\text{H}_8$, density $= 0.92\\text{ g/mL}$) as fuel and liquid oxygen as oxidizer. Assuming complete combustion to $\\text{CO}_2(g)$ and $\\text{H}_2\\text{O}(l)$, what mass of liquid oxygen (in kg) is required for the complete combustion of exactly $2.0\\text{ L}$ of toluene?",
      "options": [
        "$2.88\\text{ kg}$",
        "$5.76\\text{ kg}$",
        "$4.32\\text{ kg}$",
        "$11.52\\text{ kg}$"
      ],
      "answer": 1,
      "explanation": "Mass of toluene $= 2000 \\times 0.92 = 1840\\text{ g} = 20\\text{ mol}$ ($M = 92$). Combustion $\\text{C}_7\\text{H}_8 + 9\\text{O}_2 \\to 7\\text{CO}_2 + 4\\text{H}_2\\text{O}$ requires $20 \\times 9 = 180\\text{ mol O}_2 = 180 \\times 32\\text{ g} = 5.76\\text{ kg}$."
    },
    {
      "subject": "Chemistry",
      "question": "Monochloramine ($\\text{ClNH}_2$) reacts with anhydrous ammonia ($\\text{NH}_3$) to produce hydrazine ($\\text{N}_2\\text{H}_4$) and ammonium chloride ($\\text{NH}_4\\text{Cl}$): $\\text{ClNH}_2 + 2\\text{NH}_3 \\rightarrow \\text{N}_2\\text{H}_4 + \\text{NH}_4\\text{Cl}$. When $2.06\\text{ kg}$ of $\\text{ClNH}_2$ is reacted with $1.02\\text{ kg}$ of $\\text{NH}_3$, $0.80\\text{ kg}$ of hydrazine is isolated. Which of the following statements are correct? (Molar masses: $\\text{ClNH}_2 = 51.5$, $\\text{NH}_3 = 17.0$, $\\text{N}_2\\text{H}_4 = 32.0\\text{ g/mol}$)<br>(a) $\\text{NH}_3$ is the limiting reagent.<br>(b) The theoretical yield of hydrazine is $1.28\\text{ kg}$.<br>(c) The percentage yield of hydrazine is approximately $83.3\\%$.<br>(d) $\\text{ClNH}_2$ is in excess by $10\\text{ moles}$.",
      "options": [
        "b, c and d only",
        "a, c and d only",
        "a and c only",
        "a, b, c, d"
      ],
      "answer": 1,
      "explanation": "$n(\\text{ClNH}_2) = 40\\text{ mol}$, $n(\\text{NH}_3) = 60\\text{ mol}$. $\\text{NH}_3$ is limiting (a), leaving $40 - 30 = 10\\text{ mol ClNH}_2$ in excess (d). Theoretical yield $= 30 \\times 32\\text{ g} = 0.96\\text{ kg}$, so percentage yield $= (0.80/0.96)\\times 100 = 83.3\\%$ (c)."
    },
    {
      "subject": "Chemistry",
      "question": "A gaseous mixture of propane ($\\text{C}_3\\text{H}_8$) and butane ($\\text{C}_4\\text{H}_{10}$) in a volume ratio of $x : y$ occupies $50\\text{ mL}$ at STP. Upon complete combustion with excess oxygen, the volume of $\\text{CO}_2(g)$ produced is $180\\text{ mL}$ under the same conditions. What volume of $\\text{CO}_2(g)$ would be obtained if the initial mixture's volume ratio had been reversed to $y : x$?",
      "options": [
        "$150\\text{ mL}$",
        "$160\\text{ mL}$",
        "$170\\text{ mL}$",
        "$190\\text{ mL}$"
      ],
      "answer": 2,
      "explanation": "Solving $x + y = 50$ and $3x + 4y = 180$ gives $x = 20\\text{ mL}, y = 30\\text{ mL}$. Reversed ratio ($30\\text{ mL}$ propane, $20\\text{ mL}$ butane) produces $3(30) + 4(20) = 170\\text{ mL CO}_2$."
    },
    {
      "subject": "Chemistry",
      "question": "Match the solution mixtures given in Column-I with the concentrations given in Column-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">Column-I</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">Column-II</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">A. $9.5\\text{ g MgCl}_2$ and $7.45\\text{ g KCl}$ are diluted with water to $250\\text{ mL}$</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">P. $[\\text{Mg}^{2+}] = 0.6\\text{ M},\\ [\\text{K}^+] = 1.2\\text{ M},\\ [\\text{Cl}^-] = 2.4\\text{ M}$</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">B. $2.0\\text{ L}$ of $3.0\\text{ M KCl}$ and $3.0\\text{ L}$ of $1.0\\text{ M MgCl}_2$ are combined</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">Q. $[\\text{Mg}^{2+}] = 0.4\\text{ M},\\ [\\text{K}^+] = 0.4\\text{ M},\\ [\\text{Cl}^-] = 1.2\\text{ M}$</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">C. $200\\text{ mL}$ of $2.5\\text{ M KCl}$ is added to $300\\text{ mL}$ of $2.0\\text{ M MgCl}_2$</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">R. $[\\text{Mg}^{2+}] = 0.6\\text{ M},\\ [\\text{K}^+] = 0.2\\text{ M},\\ [\\text{Cl}^-] = 1.4\\text{ M}$</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">D. $100\\text{ mL}$ of $1.0\\text{ M HCl} + 100\\text{ mL}$ of $1.0\\text{ M KOH} + 200\\text{ mL}$ of $1.5\\text{ M MgCl}_2 + 100\\text{ mL}$ of $\\text{H}_2\\text{O}$</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">S. $[\\text{Mg}^{2+}] = 1.2\\text{ M},\\ [\\text{K}^+] = 1.0\\text{ M},\\ [\\text{Cl}^-] = 3.4\\text{ M}$</td></tr></tbody></table>",
      "options": [
        "A→P; B→Q; C→S; D→R",
        "A→Q; B→P; C→R; D→S",
        "A→Q; B→P; C→S; D→R",
        "A→P; B→Q; C→R; D→S"
      ],
      "answer": 2,
      "explanation": "A: $0.1\\text{ mol MgCl}_2, 0.1\\text{ mol KCl}$ in $0.25\\text{ L} \\to$ Q; B: $6\\text{ mol KCl}, 3\\text{ mol MgCl}_2$ in $5\\text{ L} \\to$ P; C: $0.5\\text{ mol KCl}, 0.6\\text{ mol MgCl}_2$ in $0.5\\text{ L} \\to$ S; D: $0.1\\text{ mol KCl}, 0.3\\text{ mol MgCl}_2$ in $0.5\\text{ L} \\to$ R."
    },
    {
      "subject": "Chemistry",
      "question": "Two sucrose solutions are mixed. One has a volume of $350\\text{ mL}$ and a concentration of $2.00\\text{ M}$ and the second has a volume of $650\\text{ mL}$ and a concentration of $1.20\\text{ M}$. The molarity of the final solution is:",
      "options": [
        "$1.48\\text{ M}$",
        "$1.60\\text{ M}$",
        "$1.54\\text{ M}$",
        "$1.35\\text{ M}$"
      ],
      "answer": 0,
      "explanation": "$M_3 = \\dfrac{2.00(350) + 1.20(650)}{350 + 650} = \\dfrac{700 + 780}{1000} = 1.48\\text{ M}$."
    },
    {
      "subject": "Chemistry",
      "question": "Suppose elements A and B combine to form two compounds $AB_2$ and $A_2B_3$. When $0.05\\text{ mole}$ of the former weighs $4.0\\text{ g}$ while $0.02\\text{ mole}$ of the latter weighs $3.0\\text{ g}$, what are the atomic weights of A and B respectively?",
      "options": [
        "$60,\\ 10$",
        "$40,\\ 20$",
        "$50,\\ 15$",
        "$30,\\ 25$"
      ],
      "answer": 0,
      "explanation": "$A + 2B = 4.0/0.05 = 80$ and $2A + 3B = 3.0/0.02 = 150$. Solving simultaneously gives $A = 60$ and $B = 10$."
    },
    {
      "subject": "Chemistry",
      "question": "Which of the following pairs of compounds illustrate the law of multiple proportions?<br>(I) $\\text{H}_2\\text{O}$ and $\\text{H}_2\\text{O}_2$<br>(II) $\\text{CO}$ and $\\text{CO}_2$<br>(III) $\\text{SO}_2$ and $\\text{H}_2\\text{SO}_4$<br>(IV) $\\text{Mn}_2\\text{O}_7$ and $\\text{MnO}_2$",
      "options": [
        "I, II, and IV",
        "I and II only",
        "II and III only",
        "I, II, III, and IV"
      ],
      "answer": 0,
      "explanation": "The law of multiple proportions applies to compounds formed by the same two elements: I, II, and IV qualify (III has a third element H)."
    },
    {
      "subject": "Chemistry",
      "question": "For the reaction $\\text{P}_4 + 6\\text{Cl}_2 \\rightarrow 4\\text{PCl}_3$, if $3.1\\text{ g}$ of $\\text{P}_4$ and $14.2\\text{ g}$ of $\\text{Cl}_2$ are reacted, which of the following statements is/are correct? (Given: Atomic weight of $\\text{P} = 31$, $\\text{Cl} = 35.5$)<br>(a) $\\text{P}_4$ is the limiting reagent.<br>(b) $3.55\\text{ g}$ of $\\text{Cl}_2$ is left in excess.<br>(c) $13.75\\text{ g}$ of $\\text{PCl}_3$ is formed.<br>(d) $\\text{Cl}_2$ is the limiting reagent.",
      "options": [
        "a and b only",
        "c and d only",
        "d only",
        "a, b and c only"
      ],
      "answer": 3,
      "explanation": "$n(\\text{P}_4) = 3.1/124 = 0.025\\text{ mol}$ and $n(\\text{Cl}_2) = 14.2/71 = 0.2\\text{ mol}$. $\\text{P}_4$ is limiting (a), consumes $0.15\\text{ mol Cl}_2$ leaving $0.05\\text{ mol}$ ($3.55\\text{ g}$, b), and forms $0.1\\text{ mol PCl}_3$ ($13.75\\text{ g}$, c)."
    },
    {
      "subject": "Chemistry",
      "question": "Which of the following solutions contain the same molar concentration?<br>(a) $58.5\\text{ g NaCl}$ in $2\\text{ L}$ solution.<br>(b) $24.5\\text{ g H}_2\\text{SO}_4$ in $500\\text{ mL}$ solution.<br>(c) $12.25\\text{ g BaCl}_2$ in $100\\text{ mL}$ solution.<br>(d) $12.0\\text{ mg Mg}^{2+}$ per $\\text{mL}$ of solution.<br>(Atomic weights: $\\text{Na} = 23, \\text{Cl} = 35.5, \\text{H} = 1, \\text{S} = 32, \\text{O} = 16, \\text{Ba} = 137.3, \\text{Mg} = 24$)",
      "options": [
        "(a), (b), and (d) only",
        "(a) and (c) only",
        "(b), (c), and (d) only",
        "All of the above"
      ],
      "answer": 0,
      "explanation": "Molarities: (a) $1/2 = 0.5\\text{ M}$; (b) $0.25/0.5 = 0.5\\text{ M}$; (c) $(12.25/208.3)/0.1 \\approx 0.59\\text{ M}$; (d) $(12\\text{ g/L})/24 = 0.5\\text{ M}$. Thus (a), (b), and (d) match."
    },
    {
      "subject": "Chemistry",
      "question": "The molality of a $1\\text{ L}$ solution with $x\\%\\ (w/v)$ $\\text{H}_2\\text{SO}_4$ is equal to $5.0$. The weight of the solvent present in the solution is $900\\text{ g}$. The value of $x$ is:",
      "options": [
        "$44.1$",
        "$52.3$",
        "$35.4$",
        "$68.2$"
      ],
      "answer": 0,
      "explanation": "$m = 5.0 = \\dfrac{W/98}{0.900} \\Rightarrow W = 441\\text{ g}$ in $1000\\text{ mL}$, which is $44.1\\%\\ (w/v)$."
    },
    {
      "subject": "Chemistry",
      "question": "A hydrate of magnesium sulfate ($\\text{MgSO}_4$) has $51.2\\%$ water by mass. What is its chemical formula? (Given: Mw of $\\text{MgSO}_4 = 120\\text{ g mol}^{-1}$)",
      "options": [
        "$\\text{MgSO}_4\\cdot 7\\text{H}_2\\text{O}$",
        "$\\text{MgSO}_4\\cdot 5\\text{H}_2\\text{O}$",
        "$\\text{MgSO}_4\\cdot 2\\text{H}_2\\text{O}$",
        "$\\text{MgSO}_4\\cdot \\text{H}_2\\text{O}$"
      ],
      "answer": 0,
      "explanation": "$\\dfrac{18n}{120 + 18n} = 0.512 \\Rightarrow 8.784n = 61.44 \\Rightarrow n \\approx 7$, so $\\text{MgSO}_4\\cdot 7\\text{H}_2\\text{O}$."
    },
    {
      "subject": "Chemistry",
      "question": "Two samples of $\\text{HNO}_3$ of $2.0\\text{ M}$ and $0.5\\text{ M}$ are mixed. Find which of the following volume combinations (in order of $2.0\\text{ M}$ and $0.5\\text{ M}$) can be used to prepare a $1.0\\text{ M HNO}_3$ solution. Assume no water is added.<br>(I) $10\\text{ mL},\\ 20\\text{ mL}$ &nbsp;&nbsp; (II) $30\\text{ mL},\\ 60\\text{ mL}$ &nbsp;&nbsp; (III) $40\\text{ mL},\\ 80\\text{ mL}$ &nbsp;&nbsp; (IV) $50\\text{ mL},\\ 100\\text{ mL}$",
      "options": [
        "I, II, III, IV",
        "I and II only",
        "II and III only",
        "I and IV only"
      ],
      "answer": 0,
      "explanation": "$2.0V_1 + 0.5V_2 = 1.0(V_1 + V_2) \\Rightarrow V_1 : V_2 = 1 : 2$. All four pairs have the $1:2$ ratio."
    },
    {
      "subject": "Chemistry",
      "question": "Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> For the reaction $A + 2B \\rightarrow C$, if $1\\text{ mol}$ of $A$ is mixed with $1\\text{ mol}$ of $B$, then $B$ is the limiting reagent.<br><b>Reason (R):</b> The limiting reagent is the reactant that is present in the least ratio of its initial moles to its stoichiometric coefficient in the balanced chemical equation.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
        "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
        "Assertion (A) is true but Reason (R) is false.",
        "Assertion (A) is false but Reason (R) is true."
      ],
      "answer": 0,
      "explanation": "Mole/coefficient ratio for $A$ is $1/1 = 1$, while for $B$ it is $1/2 = 0.5$ (least), making $B$ the limiting reagent. Reason correctly explains Assertion."
    },
    {
      "subject": "Chemistry",
      "question": "Three equal-volume flasks X, Y, and Z contain carbon dioxide ($\\text{CO}_2$), helium ($\\text{He}$), and dinitrogen monoxide ($\\text{N}_2\\text{O}$) respectively at the same temperature and pressure. The correct relationship between the masses of the gases in these flasks is:",
      "options": [
        "$m_X < m_Y < m_Z$",
        "$m_Y < m_X = m_Z$",
        "$m_X = m_Y = m_Z$",
        "$m_Y < m_X < m_Z$"
      ],
      "answer": 1,
      "explanation": "At equal $V, T, P$, all flasks contain equal moles $n$. Molar masses: $\\text{He} (4) < \\text{CO}_2 (44) = \\text{N}_2\\text{O} (44) \\Rightarrow m_Y < m_X = m_Z$."
    },
    {
      "subject": "Chemistry",
      "question": "Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> The molarity of an aqueous solution of sodium chloride decreases when heated from $25^\\circ\\text{C}$ to $60^\\circ\\text{C}$, whereas its molality remains unchanged.<br><b>Reason (R):</b> Molarity is defined per unit volume of solution, which expands on heating, while molality is defined per unit mass of solvent, which is temperature-independent.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
        "Both Assertion (A) and Reason (R) are true but Reason (R) is not the correct explanation of Assertion (A).",
        "Assertion (A) is true but Reason (R) is false.",
        "Assertion (A) is false but Reason (R) is true."
      ],
      "answer": 0,
      "explanation": "Heating expands solution volume (lowering molarity) without altering solvent mass (keeping molality constant). Reason correctly explains Assertion."
    },
    {
      "subject": "Chemistry",
      "question": "What mass of limestone ($\\text{CaCO}_3$, $90\\%$ pure by mass) must be heated to obtain $112\\text{ kg}$ of calcium oxide ($\\text{CaO}$)?",
      "options": [
        "$200\\text{ kg}$",
        "$222.2\\text{ kg}$",
        "$180\\text{ kg}$",
        "$100\\text{ kg}$"
      ],
      "answer": 1,
      "explanation": "$n(\\text{CaO}) = 112000/56 = 2000\\text{ mol} \\Rightarrow$ pure $\\text{CaCO}_3 = 2000 \\times 100\\text{ g} = 200\\text{ kg}$. At $90\\%$ purity, limestone needed $= 200/0.9 = 222.2\\text{ kg}$."
    },
    {
      "subject": "Chemistry",
      "question": "Which of the following contains the minimum number of oxygen atoms?",
      "options": [
        "$9\\text{ g}$ of water ($\\text{H}_2\\text{O}$)",
        "$0.2\\text{ moles}$ of carbon dioxide ($\\text{CO}_2$)",
        "$8\\text{ g}$ of ozone ($\\text{O}_3$)",
        "$3.011 \\times 10^{22}$ molecules of sulphur trioxide ($\\text{SO}_3$)"
      ],
      "answer": 3,
      "explanation": "Moles of O atoms: (1) $0.5$; (2) $0.4$; (3) $8/16 = 0.5$; (4) $3 \\times 0.05 = 0.15$ (minimum)."
    },
    {
      "subject": "Chemistry",
      "question": "Three elements Carbon (C), Hydrogen (H), and Oxygen (O) combine to form compounds as follows:<br>In methane ($\\text{CH}_4$), $12\\text{ g}$ of carbon combines with $4\\text{ g}$ of hydrogen.<br>In carbon dioxide ($\\text{CO}_2$), $12\\text{ g}$ of carbon combines with $32\\text{ g}$ of oxygen.<br>In water ($\\text{H}_2\\text{O}$), $2\\text{ g}$ of hydrogen combines with $16\\text{ g}$ of oxygen.<br>This data is a clear illustration of:",
      "options": [
        "Law of Conservation of Mass",
        "Law of Multiple Proportions",
        "Law of Reciprocal Proportions",
        "Law of Definite Proportions"
      ],
      "answer": 2,
      "explanation": "The H:O mass ratio combining with fixed $12\\text{ g}$ C is $4:32 = 1:8$, which equals the H:O mass ratio in water ($2:16 = 1:8$), illustrating the Law of Reciprocal Proportions."
    },
    {
      "subject": "Botany",
      "question": "If the quasi-fluid nature of the cell membrane were replaced by a rigid, non-dynamic structure, which of the following cellular processes would be most immediately impaired?",
      "options": [
        "Maintenance of a barrier between the cell and its environment.",
        "Protection of the nonpolar tails of phospholipids from the aqueous environment.",
        "Transport of water across the membrane via osmosis.",
        "Formation of intercellular junctions and endocytosis."
      ],
      "answer": 3,
      "explanation": "Membrane fluidity enables lateral movement of proteins and membrane remodeling needed for cell growth, formation of intercellular junctions, secretion, endocytosis, and cell division."
    },
    {
      "subject": "Botany",
      "question": "Given below are two statements:<br><b>Statement I:</b> The two subunits of $80\\text{S}$ eukaryotic ribosomes are $60\\text{S}$ and $40\\text{S}$.<br><b>Statement II:</b> The two subunits of $70\\text{S}$ prokaryotic ribosomes are $50\\text{S}$ and $30\\text{S}$.<br>In the light of the above statements, choose the most appropriate answer from the options given below:",
      "options": [
        "Both Statement I and Statement II are correct.",
        "Both Statement I and Statement II are incorrect.",
        "Statement I is correct but Statement II is incorrect.",
        "Statement I is incorrect but Statement II is correct."
      ],
      "answer": 0,
      "explanation": "Eukaryotic $80\\text{S}$ ribosomes consist of $60\\text{S} + 40\\text{S}$ subunits, while prokaryotic $70\\text{S}$ ribosomes consist of $50\\text{S} + 30\\text{S}$ subunits."
    },
    {
      "subject": "Botany",
      "question": "Match the contribution in List-I with the scientist in List-II who was responsible for it.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I (Contribution)</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II (Scientist)</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Provided the conclusive statement <i>Omnis cellula-e cellula</i> to finalize the cell theory.</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) Theodore Schwann</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Concluded, based on studies of plant tissues, that the presence of a cell wall is a unique character of plant cells.</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Matthias Schleiden</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) First described a live cell.</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) Rudolf Virchow</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Observed that all plants are composed of different kinds of cells which form the tissues of the plant.</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) Antonie Von Leeuwenhoek</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "(A)-(II), (B)-(I), (C)-(IV), (D)-(III)",
        "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
        "(A)-(I), (B)-(III), (C)-(II), (D)-(IV)"
      ],
      "answer": 0,
      "explanation": "Virchow: <i>Omnis cellula-e cellula</i> (III); Schwann: cell wall is unique to plant cells (I); Leeuwenhoek: first described a live cell (IV); Schleiden: plants are composed of cells forming tissues (II)."
    },
    {
      "subject": "Botany",
      "question": "Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> Mitochondria are the sites of aerobic respiration.<br><b>Reason (R):</b> The mitochondrial matrix contains $70\\text{S}$ ribosomes and a single circular DNA molecule.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both A and R are true and R is the correct explanation of A.",
        "Both A and R are true but R is NOT the correct explanation of A.",
        "A is true but R is false.",
        "A is false but R is true."
      ],
      "answer": 1,
      "explanation": "Both A and R are true, but having $70\\text{S}$ ribosomes and circular DNA makes mitochondria semi-autonomous—it does not explain why they carry out aerobic respiration."
    },
    {
      "subject": "Botany",
      "question": "The diagram shows a mitochondrion. Which statement correctly identifies a labeled part and its function?",
      "options": [
        "P forms the continuous limiting boundary of the organelle.",
        "The space between P and the inner membrane is the matrix, which contains enzymes for aerobic respiration.",
        "S decreases the surface area of the inner membrane to concentrate reactants for ATP synthesis.",
        "S contains $70\\text{S}$ ribosomes and a single circular DNA molecule."
      ],
      "answer": 0,
      "image": "data:image/jpeg;base64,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",
      "explanation": "P is the outer membrane, forming the smooth continuous limiting boundary of the mitochondrion. S represents cristae, which increase surface area; DNA and ribosomes reside in the matrix."
    },
    {
      "subject": "Botany",
      "question": "Select the combination of incorrect statements regarding the eukaryotic nucleus:<br>(A) The perinuclear space is a region between two parallel membranes of the nuclear envelope.<br>(B) The outer nuclear membrane is always smooth and lacks ribosomes.<br>(C) Nuclear pores allow bidirectional movement of RNA and protein molecules.<br>(D) Nucleoli are smaller and less numerous in cells actively carrying out protein synthesis.<br>(E) Chromatin contains DNA, histones, non-histone proteins, and RNA.",
      "options": [
        "(A), (C), (E)",
        "(B), (D)",
        "(A), (E)",
        "(B), (C), (D)"
      ],
      "answer": 1,
      "explanation": "(B) and (D) are incorrect: the outer nuclear membrane bears ribosomes and is continuous with ER, and nucleoli are larger and more numerous in cells actively synthesizing proteins."
    },
    {
      "subject": "Botany",
      "question": "Which structure in a cyanobacterium is functionally analogous to the thylakoids of a plant cell for the process of photosynthesis?",
      "options": [
        "Mesosome",
        "Chromatophore",
        "Gas vacuole",
        "Glycocalyx"
      ],
      "answer": 1,
      "explanation": "Chromatophores are membranous extensions into the cytoplasm of cyanobacteria containing photosynthetic pigments, analogous to chloroplast thylakoids."
    },
    {
      "subject": "Botany",
      "question": "Given below are two statements:<br><b>Statement I:</b> The cell wall of fungi is composed of cellulose, galactans and mannans.<br><b>Statement II:</b> The middle lamella in plants is a layer mainly composed of calcium carbonate.<br>In the light of the above statements, choose the most appropriate answer from the options given below:",
      "options": [
        "Both Statement I and Statement II are correct.",
        "Both Statement I and Statement II are incorrect.",
        "Statement I is correct but Statement II is incorrect.",
        "Statement I is incorrect but Statement II is correct."
      ],
      "answer": 1,
      "explanation": "Both are incorrect: fungal cell walls contain chitin (algae have cellulose, galactans, mannans), and middle lamella is mainly calcium pectate (not calcium carbonate)."
    },
    {
      "subject": "Botany",
      "question": "The classification of membrane proteins into 'integral' and 'peripheral' categories is based on which of the following criteria?",
      "options": [
        "Their specific function in transport.",
        "Their size and molecular weight.",
        "The ease with which they can be extracted from the membrane.",
        "Their location on either the inner or outer surface of the membrane."
      ],
      "answer": 2,
      "explanation": "Depending on ease of extraction, membrane proteins are classified as integral (partially/totally buried) or peripheral (lying on the surface)."
    },
    {
      "subject": "Botany",
      "question": "Match the plastids in List-I with the substance they primarily store or contain in List-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I (Plastid Type)</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II (Stored Substance/Pigment)</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Amyloplasts</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) Proteins</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Chromoplasts</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Oils and fats</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Elaioplasts</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) Fat soluble carotenoid pigments</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Aleuroplasts</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) Carbohydrates (starch)</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(I), (B)-(III), (C)-(IV), (D)-(II)",
        "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)",
        "(A)-(IV), (B)-(I), (C)-(II), (D)-(III)",
        "(A)-(II), (B)-(IV), (C)-(I), (D)-(III)"
      ],
      "answer": 1,
      "explanation": "Amyloplasts = starch (IV); Chromoplasts = fat-soluble carotenoids (III); Elaioplasts = oils & fats (II); Aleuroplasts = proteins (I)."
    },
    {
      "subject": "Botany",
      "question": "The tonoplast in a plant cell facilitates the accumulation of ions within the vacuole to a concentration much higher than that in the cytoplasm. This transport mechanism is an example of:",
      "options": [
        "osmosis",
        "facilitated diffusion",
        "simple diffusion",
        "active transport"
      ],
      "answer": 3,
      "explanation": "Movement of ions against their concentration gradient (from lower concentration in cytoplasm to higher concentration in vacuole) requires ATP and is active transport."
    },
    {
      "subject": "Botany",
      "question": "Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> The nucleolus is a membrane-bound organelle responsible for storing the cell's genetic material.<br><b>Reason (R):</b> The nucleolus is a site for active ribosomal RNA synthesis.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both A and R are true and R is the correct explanation of A.",
        "Both A and R are true but R is NOT the correct explanation of A.",
        "A is true but R is false.",
        "A is false but R is true."
      ],
      "answer": 3,
      "explanation": "Assertion is false because the nucleolus is NOT membrane-bound and does not store primary genetic material. Reason is true."
    },
    {
      "subject": "Botany",
      "question": "Identify the set of correct statements regarding the plant cell wall and related structures:<br>(A) The secondary wall is formed on the inner side of the primary cell wall, and its formation signals the end of cell growth.<br>(B) The middle lamella holds neighbouring cells together.<br>(C) Algae possess cell walls made of cellulose, hemicellulose, and pectins.<br>(D) Plasmodesmata are extensions of the cytoplasm that connect adjacent cells.<br>Choose the most appropriate answer from the options given below:",
      "options": [
        "(A), (B), (D)",
        "(C), (D) only",
        "(A), (B), (C)",
        "(B), (D) only"
      ],
      "answer": 0,
      "explanation": "(A), (B), and (D) are correct. (C) is incorrect because algal walls contain cellulose, galactans, mannans, and $\\text{CaCO}_3$ (higher plants have hemicellulose and pectins)."
    },
    {
      "subject": "Botany",
      "question": "The characteristic '$9+0$' arrangement and 'cartwheel' organisation, consisting of nine evenly spaced peripheral triplets of tubulin fibrils connected to a central hub, is a feature of the:",
      "options": [
        "bacterial flagellum",
        "axoneme of a cilium",
        "centriole",
        "eukaryotic chromosome"
      ],
      "answer": 2,
      "explanation": "Centrioles have a $9+0$ cartwheel organisation of nine peripheral tubulin triplets connected by radial spokes to a central proteinaceous hub."
    },
    {
      "subject": "Botany",
      "question": "The diagram shows a chloroplast. Which of the following correctly describes a functional aspect of a labeled part?",
      "options": [
        "The space inside P is called the lumen and it contains chlorophyll.",
        "P is the site for the synthesis of carbohydrates and contains $80\\text{S}$ ribosomes.",
        "The space enclosed by the membrane of R is called a lumen.",
        "P is arranged in stacks, and these stacks are connected by stroma lamellae."
      ],
      "answer": 2,
      "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUEBAQEAwUEBAQGBQUGCA0ICAcHCBALDAkNExAUExIQEhIUFx0ZFBYcFhISGiMaHB4fISEhFBkkJyQgJh0gISD/2wBDAQUGBggHCA8ICA8gFRIVICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICD/wAARCADYAaADASIAAhEBAxEB/8QAHQAAAgIDAQEBAAAAAAAAAAAAAAYFBwIECAMBCf/EAF8QAAEDAwEFBAUFCgkHBwsFAAIDBAUABhIBBxETIjIUQlJiFSExcoIjQVGSohYXJDNhcYGRstIIJTRTVnOUocJDRFdjg5OxNlRVZJXB0RgnNTdFdKOz0/DyRnWFw+P/xAAbAQACAwEBAQAAAAAAAAAAAAAABAIDBQYBB//EADQRAAICAQIEAwUIAgMBAAAAAAACAQMEERIFEyExIkFRFDJxkaEVQmGBscHh8CPRJFLxQ//aAAwDAQACEQMRAD8A7LooooAKKKKACiiigAooooAKKKKACiiigAoor5v9VAB+ivtKc3fdp26noMrOtUlS1IQR0PQlTLTuiOnz0ouNrjp+3ArRsyYktTyDjOUezpJH3c8vXu/NS73Vp7zAWx81Yaknp84/rqjzW2zzbdwDyfioAFz9STVElTSDyn4q10dmjM3qr6cuOZl3apieqqrogy+EOWs+zimOnnqR3KXLrclvaf8AtyO3/R2kP/GlCS2z7OYxFxqVwpOVG+uOqLbTUzLX8niqAR2e2O2cg5QtdgKwa5CfD71TPouM/wCjGf8AZw/drPnjqfdQ83wRq23m1zjzcxsLPPTIMkx0YEIn8VacbtrnJbPsOzCYVw696whj9YRpqS0FFIUkhFIB5dBDTERr7qRFykRVQ3HX8kPN5CffTuv/AEUyv9qSo++ndf8Aoplf7WlU3iONfKq+3L/SA3yKL3bnJxrrRs/2aTCJ7suU9D9XwjUkrt5s5q37S8jJ5uG71krHEIj+mp0SIekq+LACyXCXT0VDwHpkNWrx1/vIG8+tdr2zp4TcEbpaCovroIAe8Sy1+bX6Kak5+FVVBJCYZLKHruEAXAiL++kcoqKMCEoxmQkOOv4OHN9mlxfZlY6wYpQCLJXLIVmmSSol5SHpplOOV+cEt8F2iYa+zWsqoFDZ9LQbxZ3at9yzEzISFFfXipa4908uYtK3XN0bZbdMV1GcZdbc9NxA2RJA0iy+1y1pVcTos8w3KXnuoqrm+2SBbqN29yRspbrlT8Z21v8AJJe8oPLT7EzcVOMgfREgg+bn0qInlWgjK3ukiUoooqwAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKK8F10Wzc111RSST0yMy19Q6UAetazl42ZoGu6XBBIPaahaaaaVVkjtXXlJBWI2fxXptQdwnJmWLRDUtPF3t1Rp2Y7nHWjy9ppefV6haBkk2D3QHq5vFWbk8Qpo8Mz1Iy0KTrra3GPXxsbMiHlyqJ64mu13C3SLd6sjL5vzUsDDX/dKY6Xtc3o9qOu/WPhi4WXNlzn/wCFOjZi2YJcJozSaBvywSSEB+zXrlXN5PFrrI0TpBCXF2Esq2rfEiYxiSi565m5c/KrGXiIy73mqVlZaMhGByEvIIs2w+1VY8f/AMvhrSue4W1rwCsm5SNc8hSQbh1Lql0gNJ+kG1aGFy7RHYSE6rr8m060WnkSDxeIqzohn8b9SKqzGTnauK3/ACatWSlA7rlbFqiXukfMQ1D/AH1Ltbr5vLJbkj3tG70c/tcteb2Ul5U/4sjFkm/FwMsOcPNzd33ahHlpTztD8JuM49xv5iLQVRLm7uWNP04sv7yafEqfFzJ9yIj4lqWjfkLeHGbMwWZSTcclmLnTFUNPEPiHzUzOXLZmHEeOUmw+JYxD9quZZWEtlhLorvrtlEnoI659ndCB8Lv9I9OVSqezOblWbZWO2YqSTRXTJN3OTepEQ69JYCWQ/VpluE1+81kRA/Riyyf5HiJLjkNoVixB4SV2RaBeHtIn+zlUUvtg2dt2/HTuNN6P0NkTVL9mltLY3fuKAtGNixCQj6wFgTgx+IhGmP70N4qtQT++InG+rmGOiQSH9qoex4Kd7Jku9mq/7/Qj/v6WSRYpNpxX3I062U9sFvLBklA3MoPiGKP96t1vsYmhIe17UrgVH5xSFIP8JVJfebaa/jL4uoi3e0XoD/gqMpw2POSyKKPPX6EQ22qQblcUhgbkT9fMZxZiIeYiy6a2JLaExbN+LFRTyWPwBil9oqWntgnptJG2WN4XQo0QjDfOx7YJGrziIAHJy9W/KmJvZM83ZAg2uFyyRDp7QQuFfiLERotTAq0br1POXix6i9992ZFzgpYDoA6v5ckP+GpNhthtdYwQmWz6AWMsdCeo/JEXhEx5Sof2/OIriq5nGz1IQIeEccAll72VJsu/uCPyFOKjnYeMchIfeGhVwLvcnQVtfET78l1BLRRmCYSbQjPTMA4w5EPix6q3sC8JfqrlmdeMVolF05tNjMqmsAZAuSQpGRYjz8piPN01IPIOZtVcZN3bl52+kIZqO4yVF03SHxFpkXLU/sut/csj8yNdNV0a0vEnSKqCS6RJLpAqkXUCoZCVJLzZlEA6VkLckH9uviMVdCYrkKQmPeIOkqpmHndoit3jbLzaWpg8RFeKfa6Dwnol0jljyl71PL+8dqNnEkVwsYySSMcABIhBUS8RY0vOPfhvoj6SRmt0nRh5ZXHtStc0tJ5szuuNANM1WI6g6Dd5S6yL1eGn+0doFt3kgXop3qLpLXFZosOCqZflGqUjdv1nOVlW8q1k4ZwGuIi4bEYmPi3j01N6NNnd+qaPIWVRJ6PNo4jF+At9n3q0qeJ3V+G9PzI79O5f+VFUYnd927PDJO4EV7mt3QB4b1umPGb83Nxebm09dW1BXFDXJF6SMLIovWxa46mmXs1+jX6Na3aciu5dySWE1RRRTQBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQBjRv3DRvqs7iv526eO7cstp26TR3As+PHszQtfbkXePTw6VRZalS73noBOXZe0RaaSIOEln8g51xQYtNM1lfp5fo0/LVXXI/cv2bec2lzAx8ZkXBt9pl8rl0iZCWSpY93HGvZZvFbOoZ1OORWmZ14egcZXmWeuD5RAPCOX2a+RVvejnA3ReKuklcrj8UA6ZA1H+aRDy+KuXzOKS8eDov1kr117ENrN3i9bihbMK1s+K6gVcIiqsY+IUh5R+LmpYlIaTc6ZTV4zDsx/wCs8EfhEMasiTaybxMl11xjWuORAJDnj5i7tJTiGbO1eGxa6OT/AOcLZGP1irMx3syJ8Ef38xC2nJunSsT9EHUYvxoe75Nmtj7e2Er9k8sqd4HabeekaszeWx6fkA/kzlusDUFx8RifT8NQ7iPt6HInJIekHqRCJAjoOQF+yPVSstdmd7wkVNACEKufCkUmSmJAkfIOSvUI5EOQjjW0mPU3SzqXY1CYz7MizWZ8hqf3glJPWw33NRMesyd6Ok2UcuRk15cRyLvEORc1Wa1t58oGryPghJFUQVBy4Wy4+/vd4hL3qZW9hWkhZz63YGKZx7R82NuSqIDqRZDjvIvaWv56p211Lah2i8HJ3FP2TIxS5R7hyzcGTFcw72hGJAGpCQljy1dXZXdErWm3Q34yeWulcRBZp2rIqqiq5kFxwLLVJuAgG7wll1e9y1XFwurXg3K0VBtiuCbVPi9hRVJcEj8SplkID5RqSehswWS1VuHa25uACHLgqyZYn8COOVLkltFg43RG2tl9paOZBwYpICskLcMi73C6y+nIuWsia7d/i1n6QZ+S9lsdZK3uuKcsmi3pjB1cEzrgOJCPCDyj3QEcuarm2UbaIVGw0YiccO30lGqk0AWbM11VUh6D1EB5eXl+Glv72bKPX1mr/kfuguV50tt/yKXlwHqEabIeKXinKRQ8MIJCiQKCenAEiIuUserxV7dlUwmxupm0I9Mywxr7aUgP8Gsi4FQ8ZIiH9xFWKO3O2wH+OIWbifpJVmRiPxBS3JFP83KzS/QR0qPXE4lkSiDRcR7vMH71K1NW8dha7illU9jo6BuWBudj26ClUJBv06kieWOv5foqbriw5xWAlPukiROImGvOX808DQuZI/FoXm5q7BhJJOZt+Pl0h1EHqALCOvdyHfRdRC+JOxp4GbGWmvoU9LvZxlt8mbkihJ+lBx7ZF2wDdqZs1N5KmHiMSESx8vmqyG7mFueLCch3mj5ksOQkB9Hl10+b81VDAC6kdqd8Tdorgpc0TIFvbqniEkz1EckfLiQ8pd0qnWzWzrll3D63JZ5Yl3797tiOuiJkfeySPkVHzCPrrVyMZLKISfQaYZJNi2MCHmH9JVXkw1XSIsFNVRHuFzU3O2e15mHDGQg5cOniuGRIGX1SKkW4kNpZoKlIysVCAPfbNcS+Ezx/ZrBpxNj9HMXNqiYK3ujVLR02jUFuA6lXKbU0S/KenP8Ao8VdmItBRi0WKu5UQRFLXfzaFy41wwzZ+ktokLHwb3tz5d6HGfuN5gqY84j5tMh7vTXT619bQorklbIavsR5lo+Q6v0GI40/m1TsSFnqWcMRKa5mZ7laX7YMbajso58ao2bLOeMy1RMhVi33UIgXhPm92na24oY9mka4drcGGWkgZZmY9OJEXe93lpSua9JW9J9orJ2lqyty0nSTqYA1tFT1BUSDLTHuiORfa7tOHaBtd4jb0iqu9inWnaIqWEMkiS7oGQ94ftDWt7O2ViRXZPi9Toq9mSnLfv5SbMqyaSTU2z5sk5RLqBXTKqgntnTNs6SdW4WjNUDEtQJUh9nhMeYaudUSxETIcy0y5dcshpYlA8tcStmTi3TU3kc7mI9OsC7Y21iRYXElZ19kZCviDaQWEct5dwyHrHu58tWg8tVyyf8ApW0JPW33mfFWSSDJF1roPKJh0/EPiqlJ5gxfNyF4kBCIkWhlpzB7pd2mizLkue0bVY+nE3EzCmWXa88nDUCLvD3xreTI/wDrXO2fT1IYeU1kfAti2tqoKSiVvXpHFATBDyGZfg7j3D/7qtIDEhyH2VUrltbl72+SSvZ5eMVIcsD5ch8w9JVDpr3tYsyg5inJzNpCRE5j1RI3SGmOI8Iu8I7tOWt/D4olk7LukmnvgvWily17tt+7mGryDfaL6JFgqGumJpF9BDr69KY63yQUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAB81YHriOVfdddPpqqrnnnlzyi1qwDpZoyaqEEo+SEfXy6FwAPLlIsuYu7S91yUrvcAnLtc3TKObbtVyaDJDXCQlku7/AKpHX5y8Rd2tuNi4+IZAzjWwIIh8wD1F3iLxF5q9GbNrHs0mbFAEG6WmIAA4iNe9cLm5r5L9OxVM7hNkUvSG2a2Wa2mpps452/RRy5TWy0Af04mVSrp01h3BLyv4XNr8mjZHEiSHuj5R81Jt0SEZcUvGO4N9+FQjow1kG6uIpHgQkBF4eb7NHpt03Fk8jbakpRk6WLtss2T7Rlj4NSxItS7pY4+9WpXw1LqVsu6fgadONCrvu6Qb79F8/wCK5uHN2kWPAi245COJfaLzEWNe5w0vJNke272h487RseWW/wA2OX1a94+7Y5q34EHs7uqQX3etVwAgRfnMz37qwcFtLuUezpIMrQYKjifZy7U7IfexxD7VKZDOkcuqYVPqRyb9Y2VdIEe7XkfawgxSSTezC/4iOb8xe8fhGqZuCFc8LhOBB5PP1uMp4QSDm9ng+armlm9t2SsrGRSRz91uhyMM+Orl41lS6dKraZbKw7I3khLopXNLH2RUXBYgkBfsgPVl3quxZ07f+nJvS0W7o/8AS5IG3oOSs+KmmMVcMML9qk409EvzFEN46EWICe77NRT60ZWKfqycHdl1phI6/hnFEtypiPLlyeHvYlWNqT+qVvNIjXa087MwSBqilb0KSoCIAOmJHwi5viqXOSYgeY7UL9T188OqY/8Ayatih1fWHOghZZRHdwAYq9uiJiSMiyInD4wAvhxEfs167NYBg52sPY82TOEdHHiUeAaZZbi58S8Xsps1uJ1qtwWG2SJc/wDVrqjOARf3BSZNim32p27J3wkziI94iq3bS0C/IkkFsshWHwezEh5h5qYSmddrtrEmfyni7Vp6F/t7bShBPJsq7kT19blbmI/ir6bN2IFmeiZFzEQ8xFWkk42pQ7EBQSh71jsd6ToVtWrjUfN1CZfmxrUXvG5C5XOyiZFT/VvEcP2qwczhrQ+qP0/E0pWDUlYsdeYlzLLzUkv4dU8iSUPEfaRHyj9amtxOXy9yGM2fsI8i5RVk3uev1A05vrUk3XAS6zQn20S7U2zEebsTb8FR93HrL61U4+PpOkuYmZiwxV90PPSAuomPLtrdP+WPEh5Ug7w6F3ta6p2ZzwDsTt6XnHiDZNNiGbhZQQHDTlHXXw8tcqTGL5gohCtSjYANCzVV0w7Rpp3dB7o+arT2IWvAXLYCUnKruJDsbtbCOcKl2ZnzEQ4pa8u/Esq2rtiUaz5Bwnwb0g3rSWiJ245aLgpBaInW71eSt6UNLAH6J7s0iyx4oZac2nxaVOzFzwkluidr1iKRsgGnqfJNScNj84GPMHxVqXPJ2xcmMVERslOu2p/g60IiWTVUe8C3KA4+Uq24FfbGLUCuazGs4yZnkgbhyKUhj5scgMvq1OvI51HWNPibMS0kcrGbNjDfC7WlmSP80nP6kOnwnlSJcKWzpoJ8e6nd2rDzCkk6N2P6dB5R+KrbfyEe8P8AjDYxPEt/7o2P7QnSRcHpt3ccRDs7ESthk9PhN3czgIcbwkKWpZF4RIhpVFmW/koyaXeNsFfWdbrm7trsGkk5KGQAFl9EY9TQVW6Qjjnrr0iRZadNdEK7JC16L+ucPecJH+0GtKbmxrestAZRvezJleyJ8btzxwCQLf6kg7qRD3aZba24WRMJ9jl5pnDSyWmKyKy4Elv+kFRLEtPiqN7WWRrV5FtFCpXsYXDhnOyO4ZC5ZuQc3Fa0y27LKEq30I2+oachmIaYkJbyHXlpEh9bogbJZt10PTcM6EnbdoZ4uWGRa4E3MuXHHuFy1ZVz3KhtFA7VtfVRzCGenpWUHTclwhLfwki75Fj7foqCuZqUIzdSDR2DRigHrauOZIBHpEO8NXJm2IkI3vCuVY9OnJ7mrAzMdcUWLxjIFETDPXFVo4xSxLxYFy4lWT/S4HKROSkInAubl0Ef8dKjCKvYHpXc+smQ7EuAYIIgienZ+YiI8iE8u8PhrYm1Ip4k0l2LMFGrwxR0MsSESLlHpy5e7y5c1XZWOuVXzV7x3H8hXy8VXmPHHc0maL6ellcFAdsmWCrwQDEBDLH3iq4UxS4ACkIcHdyCI8uNQNkrQtuRrhWSaPknD3rcG0LAxHugI5EPxCNYwc7FLSTuIYvBVBJQiR1LQhIh8OJc3LXN5Ub48HkZlVexPxPrqJmoqW9L2cqi2WXUyetnBFwXWnu48p+Yacbbu9jcJLNlANjJtzxWYuDDPpEshxLmDm6q0qhJ620Jvs6qbxzHvmp5ou2h4GBf4h8Q0vTla+C35lu4m5q1XLZ+rcdoLnGzfKaiQHgk8xLLFXl71T9j7RXchIfc1ebRGIubUeKKCX4lUfIZa8+tLUFd7kJfS37oBFB6rr+BuQ5Ung/4T8tTs9bcZcbdIHyRC4QLNs4DUgVQPukJDzctdLh8Seidj9YLlctcdd476+1UFtXpK2rINLVvhfjoq66JMZkdC10XLwrERa4nVvZafTXWVXJau9J6FplRRRTABRRRQAUUUUAFFFFABRRRQAUUUUAFG7Sj5qWrruNvbEGb1XQ1Vz14TZEA1IlldekdNNKrZoWN0gQl5XK9Rfp2rAcL0s8S1NVwoWmLNH2anrp3i+jSo+HimcFFox7ENBAB9ZCOJGXeMvMVasFFKx6Kz+RNJeYfqdoeOBSx59e6PlHpqZ05ixrhuJZrZFm1e0FUyffbVKXne5XL6QjIWTKLtaOLUJabDXmX3dTdH/EY1sXxdil1On1q2/IEyhGH/p2YHlEB/mEi8XiLu17bO7FSvHSOnpNh2Cz43X+JogtP5Rrp0uFf8I/FTmJiJjV+05H5QaFFEJHNtj4R6kPFbN7hu3Z9IOW4L27BCyWGHhkTwVdEQliq4LzcuuNPdiK3kpZTKQsedZzsUA6JejZgNQcNTDlJLih9HmHfVxaB6t391UHK2oVi3jLzaLqZi4uWX7UMtElxeyql1gsjzaGGW8tNcfLV2NxGb3lbPyC53edZHxeW2tqDwxsiBaHr/lVZEldP1aBpUa5tTaBPaGNzXjozZFpztIZDsw7vMqXP9Uq1W0s6eNdFW/8ACGj00i0/y7FoCunwljj9WoaTHZ8oruu/aZJXkpqW/sTQyNI9fDwm/L9ao30PPiWenwgXNN5K2ZaLd1FWRHIy8mgOprkkXyLfHqNZYur7RVUba2Zy8H5zUm8MXb3mbmAYnj3T/wBUl5eoqd9ot7NgsOTtO27cStuP4GRgqnm5U06h+SDoHzGXw1Ycgs7SFubGIQEzZt+KsZ9WuA90aVbXGr3x3kz8lNkblN7YpIMGds62SaAMpuIIu0pZet1vL+UD4tC+zrpuq29fzb65cnQl3LxvIocJjKsyybvWypCql5eblIfKVTUZtuvKJEGtzWwhKF7NHbRxohl7wkOO/wDNjRDc7xa9SVGfXMbXnSS/XcVGPx1F5HtnO/1a8VISqkNqVkW9bju3Llte12xTAygJC0HEEnmhiQmBCXLlqPsKp0NuLbQdCdWTPB9PCAD0/aqFu7a9Ys/a7qMloy4o8OVUHIseZuYFkBjzd0tKZoh4fUZ9pobpug3oZnbr1Y29j3lJWPLCRcaDca6FokfhFFX1aaflDlpgUh9ryCOo/djDOxHvqxW8y+qW6kNhd6F12m1dbUrAWfQqun4LNotNSNcNCxFUwEs0sh5sRyr6kw2Eqj/F11OY0P5rV24R/uKmslt8dJLRieQe01ygZSt9KNWu7n7EzRbju948iGq2lT2bwb8lV3a91zvdEVyfq5e90h7tSbphsNQUzczgSio9Il2h2X1RqPc3LHot+BY9krkBDiLh4mLVIfh6jrGWJ166/SDNy28HUTJJ0nMulXt2j6DiWvrRjiHLi4+Mh/Z0q+NklqLs9n75aXbEh90KxuibdJAiQaAA8vSWGNc8y8TISbjV5cyukkfcbpciSXuj3veqf2aP55d3KQG66JdpGgkqiMXME37Olr3MO9zU49XNr0V9BDhl1T3Snn9C8I+Bv+x48I+2X0bLw6H4lo/RJBUB8PFHlL3iHKtk9o13Mz4Uns2dlj7Tj36TgS/WI0nKv02Q4tV9p8a93ZfK/hA/VIsSrRe3ttCbCPoxtJ3EPSSU5Cg1x91VIv2hqrl6/fifp+5vvZs8xzk9uEVEt+JIWhcTZUiEEgNuHOevsHlMvnrQe28pe8elJ7SZ/hMFddFm0KwVwBAu7mY8ypj9Wquum95zW5bWGYs4mIM34P1xRX7QBJB1ly83KPNXSwx8Utwbhg2yLlu9Di5hiQlv6SGvLa3SjmJGkkKbJsjWSsEbLsKOy9Cw7kfoPs5H+3UFMQ0QYkku2PDwuItIh+zVzOydH1IAPlI6V5YHQhkSQF7p41gJl2bvFP1KL/dKR0tpsi441szicU6+bsYqtyL4MsSr10mJptPw/wB8dQJW22TjjLLNUsTz06CWAeoB6uWmaabs18hdNMS7xFp/ipRcm5jelQnbIuUkiLIh08pf4a2abd/fqc1ObZS+p0rcN1xEHZyt06kDtnwh1Q0S1/lGp46AI+8W7Sql2eM87RL0jGIs3urpwiSO4vwc9Dy1SLujrpnoXLVXwbaZud4jabFfRSEi3Ll1D83Kq7AEluAXwkWPvF4auWYfrgyLaPaLfV7GSWBSsYH41q7T/wAqPmHHAh7w1tYmLGOjbp7nbYWRpMP5SeyMkuaRtnyBNnqCpgaRkORCJcp+6Q0rXDH+kEdQL5Dmy0VSHExL8mv00yPXiD55G3a24JN36YpLGemJlp3BHLzZctR0qHV7a47NonFyNU7SZnFa5ofVfMh7dnV4dy2hZJybtqoWCblY+cC7omRdVWDVOS6YGgqB78C05qsi0nLl5ajFd3zGSeOW/q07tU3pDJFhn4eRNmqt5G9KRjWXYGzeJ5AXSXeAu6Ql4q84G5XkNLt7cuh8CoLgIMJAwISXPIuQy6c8cferYUfIJODbDvVcClxeCHMWNLs/OR/o9ZpK25MOUTHHUEmfF/ZLl96o41jw2xo1g0CzZWKj5mNVjJNtou1V0xMC5f8A8SqAbzUxs+lQTeZyNpOFd2qxmZKxumHm9ocuv66QdnW0Nds9VhbgQcNI5VYhZO3y2SoD3UldC5h5ekquN8xZyUcsxfNgctHAYKpGOQmJVvUZFmG8f9S5W0HiNlY6YYA+iniLxqfrBVE8tCqQqh4PUNkb96LSOXO0XRauDFsIl2A/d6iEqu5m8bP2qbpouC6CumQGGu/QtK7SjITITehabVFFFNAFFFfMh+mgD7RRRQAUUUUAFFFFAGJdNVS6dObruvt3EcIQsUZA2S13Dx3GhGBmXexHpH4qar2ndYWEFFrrqUlIn2ZmA6+vMu9+YfbrUBGRzaKi0Y5pv4SWmORdRF3iLzVz3Gcqaq+UneSMyblVpf8AdT51I/cBaaugyzpPJ+77sc3LqL3y7o1N37eX3JxCSTFLtc7JHwI9p4z8ReQeoqpKeWe282QseFJeWu64T7RKu2/MriXXzd36B8I1mcMwYf8A5F3uwM4tENrbZ2gbLJsxpebxGGYpGGz+DVxWMv8A2y506ubvAJbsvFV7ObzsuETBs6uKKacLTDRHtIDhu+bHf6qopaKk2sCyhZiRVYsUEsW0BDGQgOn+tPqMu8Rco81Qi0OgzT1FvbMSgH/WtM1S+LmrzLuXIs016CObxSFfWIOnoq57enPVDzjF+eO/BuuJl+r21Me0cSrip4UOzXBy8baQToCySfMT4RAXvDzfWyq29nO3BCSYOIWZTfTcwwLcCsWzNUnSXdPUdOkvm1qmcXpurDD4hGT4dNJLlWtS13KpKr27GrGXUZtQItfs0hXQsGk+Nk2kLSA10b9rl5JumCWrVt04iQ9Jl9keapDW7L9luS37DKP0It2jmccCkI6e4GR1W0/FQMTeD59tZvHinLppKlHR+pIIqkHKAEA858vixqVffv1/A0GMUW0VdZfchZbDgWsisKsrLmORvzAshASLryIRIiqwHkEu8U5EFl/e6aj2zq8HjZFpZljIwkYmOKLmY04QCPdwRDm+tWDqxp+WAhuq+JN2B6Yk0j8WiP1RyIqzshWlo5k6RHl5iVqb46kRKw8KwMxmrhiIsh7irkc/q0jP5XZqkJpFexL5dQosTMSpuebNrfh5FvIpQCKjUdCBZV3oSohv75EeVJ8w/g3Msds2o/iRfEOKzslASatB8xd4vCNPY3KfSESZMO7FiW6JqR7C/bEBjqzG5FVTQMgHNoQljUJdtww722XHCUcElmlnvQMcksxz5scemresmw7IR40eu5t2ZDgiILdpRVVVV385eLq1rYvfZbb6VnzHAjOxb2quCvGVwAsS5scsae3Vpb7k/sXTwypZWwtOCZMHFrQ7iMc9sYaNUuz6h7McfUXLXm/h2LkyNzHNlS8SqIkX2hqndlxrSdsNnOy+704WTFLQnltyg6qts+8aQ9YAXVkO+npaf2wNXBoyOzuHkxHX+UMZDhifu581LZvC4aeYj6fobZILQzFIfwZqih/VJCH7NKklCqrKmKaRmfl5q2l7i2qLriDXZpEsxLXrdyXFEfhCoiYg9pco1VO5rzZwEZv5giQ7OGPhJY+aspMSxH8VkfqJZNEOnUrm8XsfAH2QlBdSyv4ti3LM/i8I/nqE2SXMvaG1GQ1lpFNIZJnxXSPBNYstC5AAQ5vVlXu9UtiMJWMsZqc1JkWK0ieRJh5jULq/NpUHYtwxFhbX4+Tm3TpySCawvFmieZGqqIiCXu8tdFRXHLlNNenz/wBGThIlV+kHTxbRYxZIFRtO7l0v55GILD7RZVEP78tI8k3qc3CkXScjGHoH1h31INNp6kyHEibOUcoF0k4lmyBF8GWVfHd5vgSInViKCAjzElONiL6uVIriadZSPnJ0FtatBVnpd472rxsvb6sbcDKDaG6dIx5kRqonyGOBdRCPNj5atSMjpeNYDceyWVaSlvu/lTgnZlwg1L28E+pIvIXLpVb2s7VmdrdwXZYzM05GEQRAolwAATxAtC4w5By55YkJeXHvVYMbGwNzvXE/s2uVxa1wZb38ZiIgSvz8ZuXz7+9pWzEKlOnb6hSkImkG4rtJh2+vBuqFmrada8pEq21Wb5fkMN+Vay152I8QIkryjcS/ndSAvtV6uZ/aDFmaVxWWymxEcdXEQ54Ra/Ar/wB1LD+4racZE82VzgrF1F6LSP7Vc1dj1u+7SPyn9gtiNCJnLusdHMRuRB2XgbJGZF7vLVZTMy8eoLqwEe4aMhEuI5eDh6u9iH007PZ/lMYDZs6bGOnqN3gjp8Q41V11uZBTRVzPrt0Q3ZDHNMsVvyEXt1p/FpSJ7HMXIjWdDasiZkmdqSEFbjZZ2q6eBJtZRXQg9HLAZDnl3sgx5fMVWlaF5FcsqctaT9lGXGr6pWGe7xZS5hu+VRPuq68vTUNPW+6g9iEUzjCIjdM9DcOEdMsdOXPH4cqeRsp/athNYgoVtfNpNUxWRRENEpFvlpkRJEPKfe17pU97atiTE/A6Ojf5nn2xB9cr1pJRsnbrpUBPsj0BFED6SwPpMS8XLUA+mJVVJZIyjFRZqEBrABDl7xdNQk1cEk2WRaQ89KxjdAxP0fd7YldR5ekNRHKl+ct2QlpJqqvMhMrPywSaMtCAFS0yLEEh6ukubKo3UJk0dfIbyl9ox9PNTaRk9J+ebw7N4g5WV1x1BtzcveyLu1ZFxduCESZxo8MT+QSAMuc8eURqNt61oy3reSTd2xIJuA3mo5SZmBDl3chLLGtR48g4qUjJJpJEINVxPs5KFhjlzYiXernH2PZCJE6R9TGSqK40gcLGjF2dmtFFz7S5VyJdbz5dPw8o0wGZAPTWgToLeem8EiXtqSxVE0ufspl1Fj4SqQXETQFdBQF0D6FQLICH3qx8utuZLqMtGnYRLoio+WBUJBqCuemOpbubd7w18sO717aeNbQnHLp5HmQgzfrDp8hl0pGXeHwlUhLiPNSBONWrpoqg6DRRI+bXf+1TuFbujlN2MV8p67fwOlTAFUiSVAVAIeYCHISpTjJOT2bP9UnRG8ss/WBCGSrAyL9jfrS7s0ueTTZNIC7HWhOFUxKPcK5ZOEvARF1GPL8JVZqzdJdA0F0hUSPlMDHISrXx8l8OzwdYNxG8x9QXRctwcIKCokemQmOvq1r39tUxa8m+sOZC3pV8S9tutfwFyrprk1WM92iBF4fXy1cu8fprtsfIS5N6DJlVSbcbluiyNnD68bZk0m6zDVLe2cNhVBQTU0EvX7R15v7qsCVuWAg9B9MTLVllroIgqoIkW/2bh9tVn/CZMD/g43GY66ahr2fXf/twpoDVuCY2r2rs6K+W9wRE8k3Zg9csHEaTf5LcJFgYK682mn01Yez28mV/WFFXUzRJAHwZEievrSPQtRIfrDrVB3/IXzpbNpWvecqzibGnkEWzqWiWx8VLINMUlSMy0EC+cq6ItK3oe1bTjoCBT0CPZpaJo82Wqnz5EXe119u/8tADFRRRQAUUVGzEklEwzuTWTMkmqJKloPtLd81RYCu37op7aI6UFwJMYEOAnoB9ThQeci90fV1VsSsmxhIh3Lya+iDRqkSqhl3R0/xV4QLZVGGQUclqTp1qTpbXXUSIjMsiqr7vclfu0EbTTUytyBIHElqPS4c9QI+YR6irjJR8/N0jsFVM32QkC8pOm1YSe1u50CF88DgxLE9PxCXSAj5j6ip92fWoNrtUpCaS7Xds4Pa5Bb/m4F0gPhEemq/l4p9fukheKCBnb1qLB2FENOV4YEPGP3REdw10JFM2Mky0mmLwJBo/00caKh0mPdH3RpjjV0LVyKey99DSypjpTX2gVJxgxgYOQmjPEEEzcOVj5jLQfNXJ03telZZc02KDaIbFl8qr8qqWmXKXN0lXQ38I6b9BbKTYJGSbiXWFqIj4Oo/s1xImea5EAAR5ZZn3RqvguKr0862PgYj0p6FoQL1J8744Ra9wPS/ziQPFHT63/dT7AXs5sG/o+fkbhYKm6MI99HMUM9EmmWWQlp68sqpqLeNjXBN45eSXN/Jm3IJfFVkLIdotZZm8XirRiXCe40gHjuV8ekfz07amyyNe0/3+9ClP8T6nUwqXzeo6EhnZ8CpzaKlpoT5wHiEelLL8uWtIG0/Z1GW85teViWyPDF2aL13KaksKuphiArGXMIEXqyHp6qfthdwncOxqFXXc6uHLMCaLGQbi5C5d/wAGNWK8YtJFgsxfNk3LZcMFEldN4mP0a1nRZ7PdpEGx7ylFoSH3NJJILXTP2Er3UJMPSEcX9Ur4firfO5pJZDiFt1toUvGEUAl9pWm0LFnoESCyrxUj4/1lpGSLbtrcfKBEQmA/EVVnIXDdHpw4qDtC0bplUjxXNi2IQQ98yHDLy5ZVovZVam7UrmNDVkFrOmNeBJ3lcO0J0P8AmMcB8EvKQhoOP1qWLjtdrwUWsvbTC2WJkItYZoiC8i9LuiRD01YS7LbBIMOE8u2MttIfYjDR+RCPhzMqVoy0J61ZFaTir2WKQV/GOXDVJcy8uR8wj5RIaRS2lZ6OZmRZUveR/wBnOxmFYwTp9dNusCkpHUSFsKWn4EkOnIloXi8WvipikNlEci3caWzOSsCaqWoGkkuThurp9BJK5fZ1GkZttN2iQCuhSrZhcrTTq4AdkWHTy+shL7NW/ad3wt5wWknDLkQjrgsiqOCqB6dQGPd1p1X3dRijJpujak66HOtpKQIWYyiNqEKsk0jllWUddLLeBoYkQ8JUw5kiHm6uWrGZ27Ku0ElbL25u1WJBpgDvVF4X1tdxVD20hdURtEvppbyjV849JG6eW87xAVkVeYFUle6RD6iEuWsJVDY+7Xyu/ZpJW28DXE+EwVEMv61vylTdk6oMk25tHaMX8q2xKpJfPwWaKRfryKka5IfZnFrmveV+u597jpvbOHxOtS/MkGOnwlWbiN/g6np/nTjwhg9V1/UWtbWkracYHDsfZw/cq4Y6LG2FgHxEeJFpWE8/H6R+hRd2EqSfTEs0NhZ1ua27EjpzO3KWgqkPewDu/ppJhnEZFX/b/ZGnbmbJ+BPBV1z7UqRYfHqOdWLcLC5ZZmq7uqTbQUSOmWrJoe4fjVLmL9FVRNbl26SsdoozhGiwEgsBcIlVctBEtO8OnVzU5jaT08v75+ZgLMrfB2dL7OrIcjk5tqJQL5j4IIkX6RxqCW2W2ceo6trcj1T8InoeX6C15qmY/ZVYizBu5eQpPjVTE9SdvFnHr1H5szKtO5NmVgRVryss1toE12bRVcOzrKgW8RIh6SpL2euG0h5OmeveVjs3gUHVwXQ5sxdCLuiJkjVbhqGCL1oWIkkQ+HICHIekqcZB9Yl3SQNbvYrWbeaXIKiihN1S1+lJbTlPT9dJ+zBCIkohpZIznoa+YPJ0wkUcj0VSWEVsSy6w+VxICLu0+SdwLpN9Yna3ZfFSS9kmxb9saq/l1AdCNP8AT+ute2IVOh4vbQ9zgdpcUllD3sjLtNOgJRmK3q/rQ5vs1DSD3ahokQnDWqqXjHVwP2ca8WMBs0f68ayb5UjS8DGVJL7CuQj9Wvshb0mKBf8AnVltUt3NlINvZ9SsCyJ39frH+ii73RGnEtoiyR+kphhEIl3mzbH7ZY1T00TPRU0Iw3ErJEeCzvVXPk1LQdREvZvL8lPdws7IZutRlLoczixerhk4NYsvcDEaWTalJXhbMdKtQhYly9TBPTMQMhy6yx6N3zVp4vTr/BgLq98RJ0pbAW9ddnjDuUiJxGp9neRyyZIKtxIccSHLp8w15R8q82ZOvR8mTh7Zhlig75lTi/CB97herlLu0iXLMS9s3M1ZuV+03tHKAEU4Ef8A020VLHgrCPeHm5vLTrKWdJqiZXjfEmm9MNCNGPR0QaBv7mWBZe8RVnWUQnjj3JOk09C10lWMoyBygoi9arjloY4mBjXIlwsHlmXC7Ftxs7PmdJJHpHJg45ixHyllVmWlZ8/BG9XsC8VkowNf5FKALhFc+9jjiQD5hpSviWeOtpMancsF6Ccy8a4hXjrjcVuuJDkkYH7w68pYlzUzwtYS2a4fVZgYqeJbY3mdBtXKTxki8Q5kVwEwLykOVJm0eHUfRLKVbCBOo1yKunFHICEuoSGtDYlMeldksYkX46NI2B5dXIXKRVYDpAXbJw0ItRFdMktSHzDjWbas03SnoIMu1tCtI96uguYxSCQkfM7gVTxLLxty6cS8NaxKQyxfxVMK2zJFqP4G4HhevqxIC5Pq1uM2DOWgUkHyXENqRJZ8wmkQFjyl3Sr4zaPJJ0rCoLm7j2B4u1nwCqRCQ8opFjykPmpJ7IbXd00K/eFtzMTTZdYXhRMgWXKfMPL7o1CRQObsuzgKi0FilibhJsRDy+8XVTRLbPbSah2yTkF2wBpzGqqAD+zS23lGMUDgNnbV5Mu1dcSWNEeCOP8ArSx0+rV9M1skxX39dNI+Yo1C797/AKFkycIzkoYo0g0TEAxRMR5kCHpIe8JDW9DXxGIxKza6JNtHyUbyOuLyCY91UBLqEh8NVq2lbtllxQuOaRtYCIREGaYmR/7YuUPdxqbGxYeMXazke2UkJVmXFFVypxyceXn5R+HGvK4SmNlza/D/AGMoysT8heCd0xy0fbVpvbgRX0x7SsPZ2wl4sz6vhr7ZA3nKOCsm8b01iFGQCLZvHBgs8Tx9ZcZXeRY+wsdKc4eZZzzDtjEtcR14SoEOJJGPUBeatK4oRzKotXcZIFHyrAyXaOBATxLHmEhLukPLWvgZ8UWbNNIGInQcoawrWgVO0sYgFHv/ADtyRLrfXPfrp+ilva7Zdx7RLGd2hEuo9g2eYEqu5zIxwPQtwiPq7unz0z2VcX3R2yi8caCD5L5F0mG/5NUfUXtpn06a7NWhl3KWiI3tFWb2dfcZfCbF+jq0BoerXLceghjn6x5D72m6o7Zxa192YxTgJaeYTkM3IgarGJi6SS7gEXr0PH4as6irACiiigDHu0kbRDJaKj4cUE1fSL5INc1McRAuLrr5ujdu81O+nsqu7jUbOtokegCfFWZMlTMsPxXFIRD1/TriVJZtnLpmQkVdot2KWlaBuWiBLyb0xaMER6iWPlH4R6qq5WKeQFqRVhQquqly3GsQuHA9QkfMsuXujyj8NSj542u7bC9l+OSkJaCJIJFlkkTkhyM8fKPLy+GmjZHFnPzEntMkUuZ9k0ihL/JNBLr/ADmXr/NWVVt4fh85vfc1qF9mo5jd27FoQEBG27bbK3o9IRZNUdER08Wne3+9XO1tN7ksq8LmgWL6VYtW743AJR6QuxBEyyEibHzEGOu7JLw81dQaY7saozbnAKMJOB2iRguBfN1gj1ybrk3LgmREJZj04l4uXm9dYPDsiZuZH+8Z/kVhtyILxtAJh5f7F67iMuBHIxSrRVXMh0LITPuj5a5hTTNZUExDUjPXERHveGu2JK5XK0I7hbju93CdtTNFQbht4uMAkPNisliBdXUNc87N7BVmdtTeKaArMQ8c81VUeCmQgqiBcpeXLlrsFbk1TMlbDRb+wqcSagvOSvY89MtW7bTnH3iLppmWs6JteOdSooJj2cMzcLaEZkXh3l4qvy5HERBsCkLjkU49Et+IFrksrr4QDqIqqKdbubmSOfuFscFaMd8qi0ca4quC7pK+bwhXKrk33vrZ0gxMqh58UyeH8Hy5VoC/3Fsyq/ASuFPV23SMuUVsi1x0H5tSH9mutO9XBDnWRYSrG7RardrcPUlmbHpPgpFlj5dSEdfrV3JBTDO4bcYzTAsmr1EVg93XSrspddHg0sC7fXt9BMvV++nLkbWBGPTj0VEO2SzxIsTSb5YiA690j13+v6NCr1YJJNYsIqz4pBjHIaY6ODDk+Ee/r5qXLnuGHtHbikvNYqRU9Egi6V1DIWfCMsDPX5gLPHfVkqNReNAVjHQGxIOTVvrllp71KZlF01w9XWB6RGlYYlxykZVyqY6cw8XhD9UaQpSGihyxyy8WZVbzlgkkRfIakQ97dlS5JQ66wEabXUQ+cz5RH4qxa3tVtDGy6ZeOhTLlmbYiKPklkiHukpmP1Spk2JSbnTbTIR3qR1dRXFdJBryKmBiIH72JFUBdszCs3Bx0YPpmW6eC25gS8xmPTUPsqVGH2/QXb5EDdugW1crCXL6wLFL83L6vzV1OGrd3MjApZMiJktK52dvM9vcihKy60JISjVu7YTbY8CaGPyXBPfyloWGWJU9GttZjEsOwwN3NN3qcAqTNU9PcxMftUlXzcMYO2mMaw8ejdZuoxVtMRSZArmgBZaYiXLxR5ix13bxrehGFoyCuNjbS5S2HOnKcQq5HekXh7O4EiD82lardazrDfcXTeeWJbKRFXvZSQY/s1HOXO1KTTwawsHBB3jHU3qo/oxER+tU4pbW0jH5Pabool3T7Cjvpfm7XXBrxbw2rv+zj1Cb1Fol/8IR1rnrIjd/E/wDhC33StrojIWMdC6vq5l7gk+pNnkJ5F+RIOn4sqri5RdPGhyLpuDVt0tYzX16kWo4iRj9PN06VZ6ruy40zQsWBWuB8fLq5SAhRy8RLF1fDSPcTCTbOkpOXc6KzxniwYt9OQC8o/wCKmsedsxr/AH8vI5i2JW3UvyxVNpLvZxBPIW6oZ80JoAho9jzAxx5SHUhP1466Y9NSj9LapJMnEfITkHHt1ktUjJozJUyHXlLdmWOn1SpW2SzN8p7KolGNs9k+Zo5pZ+lMTI8yy3jhy82vip2Wm77McVNmyhf1UkH7tLXe0cydmh1C7mQqdayYq2otKHcpOE26CvFaSyR4uEFfERD093y1Mt9o18Wy109KoMbyjEdPU74gt3Ih5u4XvctOSzfaBIpkKdiRTbfpjvfS5Fp9UEub61L/AN4NzPGqvdFw+jwVH+QwIcJHf5s8s/qjV1TusaXTH6iHs18WapPQ8k7z2aXdEN5eesKTS4+mQm5hCdCQ+LMNCHdS8/U2IAWSVvKZ/MAwSvN9mrJk4S+7Ttx2+abQG6kdHNjVwkI1IsQAcseTD6KrFwO0eRgEpyTuNkyN034xgiwxMALmx5tSHpxryYr11idI+MjORpCdSJfLZMFdLcsQo1kXW5kQ0aoiPix6vs0sWwwmRm1v4jQulGebqx7TtJEkCXLkaqWnNikOOOXeq4dluzNrP2ewuW93D6bWeGThBo7V17Omllrh8lpylkOJeunYkWrLb5EIGiCTZe3lmrYBHHTQhVHUg0+GmqHSLeXBTRh7J5hVdq2yhE2Vs/2gzi+ryWXmUidP1tciSRISSAcu6I4j9ar8nUTWd9AEG7TUtMebd4ary3Yds+ti69j8ueC0cuarYtfaTYzzSVD3C1x94amLPuR3INFbWuHclc8MGDgC9XbEdPVo4DxCXz+aq+KeOrYnkPHo8YMVT47Hexdh30uUviHvVT+1hYZSyHbOXbATpkYO0zDlFUQLmx8JY5ctW7OqJpoGqanCIOk+nGqHu264WWbPYklVZQz0INQjtBVEcuX1l0j9asHhy2TZD+kmVkXSrQ0EvsMX9C3rdNrk51VbvARk0DWLnPePMPm6vs1fLhy2Zok5dOUkEhHIjVMQEfrVwy1krkbvLfnGTvsbhgrrHivrroqYF3chx3ftVekPASblwErcIM7wSUHiom+dHiOv9ViQDj5RrX4lWi2c2x9NS9bIeNTK4docMwl5htbyikus8ISQVaBkkKpdXP0417Wswv3V/IW88l0LfJXQXZHgLhyvl3RMuX7JV7z0XOTsiiXZY2JZINyQSSb5KkOXV3RGmVmQXJEtGLxcmNwRJ5IkHKZY9JiPeEu9WdNtCrPL7z+YRMeRpI2Dbzdx2qRBaZe6f5xIq8Yv0D0j+ga3pABFARHlEdOkemvVC4ciVaXGl6LfIFzOD0xbrj4hPul5Sr68SUWbkogPHDxpcw/WrBvi7fq86kLuqCJJJioBgoIqAXtEq2rQnlGrpK33hamB/wAmWLXpHwFWEjoXNylUAxbKvbqj0mxCJgrxSy6cRp+hIlJhjDpsdL4WCzWJq25dBvkySGJkiEXehZZILd1Ufe6S+GrC0x16S7tJqqQrImkY5CY4l7tbVpSpKCtb7tNcXcdp6lVRLFdLumJZFlXlNk2RpPkb54TgubTuJG8ojeKBqglLI6a4iqjzc+O7X1jllv8ALV0IqJrIAqiWhgemmolp8+lV+7atn7Jdm8Q0XbrhgYH0lpUXs6ll4mfk7Ck1y3IH2iM1VVyI2+vc5i115fo+iu04Rmb45bDKNr0Lcor5X2ukJBRRRQBiXsqjr7upe2Gl6XYqqiarIQZNEOYh36DkOXmIlfsjV3668tcnbSZBrP33H2wzeCSMlPau1dEgLFVJEByE/Fzhj8NI5VM3QifiTqrmx4SPMiUId2hZVs7OWZl6WuVXN8qOuRAkRZrK+LpLGum4pg2ioxrEsUxSbM0QRSDTuiI4j/wqn9niATm2K57gLhKN4RFKKacnrAy51S0+LIausPUNclx7K328leyDubZrZsjtB6jUdcMOhP2zJQrgRJN6gaHNpvxIh3CX6PbUiNeulc+jyrQ0CqHPuz55NA1O009ojZrNxSurRaJn0BdDkPSSJ5CRCQ+Ysae1oPaJqGpSG0CGiG2mm8ziWAJHu95UipSveJKL2utxZ2q1uRjcrYlXcc5xDNZHvImXSeJakQ97dXpqz2ctl9O17E5xBz1cHVpmP6OfGu7WznUQ8ToQPAVdnMBJcVmu+v65unTVIyeq5e+XIkNa09FO3SAXZtPeIR8a11zZwjcsgE+7l/OnTc1kLnUQ7HZuzRG32/SLmXMAEf8AYhzF9atF/b8NbSoXbtHuA5mW37m3FDp18DduPe82OVYrxEN06z85+fkVWJDr1KukGch2V7fE0z1bKkn2WHjMecM+UeXxn9mulbDhVbb2fQcG4PJZm1BI/wA9JltWrK3LcbW87rY9gas95RUOWuRJZf5Zb6T3ewe7Vsaa+uvLbNF2EcXH5WslNbT1ZNhtQst/DRoSTg0XaLhoeugi8RxDJLm5SPvDpr4a8YeNseVdb7IvGTsmS3/KxAuOFwi/91V5fq6Y1J7a26qsVa7sJE4kGs0mZyABv7LvAxAtfLnqGmvvVqzcgxFJJptgsLRxw+QZli27Q3PzcnOH5sa18adaBme5JLWxtHEiFLaW5US+YyZtsv2aUbitePQAl772kvF0i0/FO34oAY/1SWOhe7Xgoz/g+K79Up3RsG/8TqbkMfhKvAHexiMUytqIWm3pcoizjVTMvjVHGsm7Xd5/QotXwiY9k2nZyjNncBkh0lIrNySR+HT2mVILcIKNv+FGSbBLpouhKT7apoInqfIO/wB3PL8w1b0qneNytzSbRYWlE7ufIxNyQ+97AqoJaP5QK2kEXcdEOQVNwsGQulsuVLLv05jN1/v6nPr4L4k6AlY23Hoxilp3LbVtvY1YnDHsSwEIq44kJkJDkJdJDW6/uKFkkgDals0B2rpyjLRjcXrc/MJDzj9WsnUJIqRYemtjEW+SMBIjjHKWfr8IEIl9qlhGP2epvRaigvbclprjwXCq0WsP+1/FH8NQi2yrp5fM6cyUY/wfHIETOfeR/wBKQ6OBx+EhrxbnspiNeLFR33RKj0cKGVJUi/rSHCp77l70ingOoVUJRIdCLRGZTBfl8qwYmXvFUgV8lHIA2uuBcWosXQsqBOmSvxpesfiGlHs39EjX85Km8QkyN8yzqUCBaW82sgXAZJPZc9CIx8g6cmfxVH6W+KE76It5Uriu97pzvFNcxahr3z1HlSD58e9T+beFvNkaDy5oF61y9bZk5SL6xFzD8NQ33C2ZFPDUg3hxSxe0o6UJIi97EqtS2F7rMGZZWm7c8F12dbTe0bNjreanqqmzS3aql7TPXmIv06660w41zgpCSoiRtL1uVP8A/kjP9qoWSSmo9ms+eX3cSaKGmZn20hxGo6xa3cv+0a08O2Tp18/YxTBV9JO0WjZId5rLniI6fn1pEPasydmSdtwE3cAjp+PaNsEfrq6jv0/LpXOVnXvZaoFNXxdsnLvRPJlHyGizhFmPjLLlM/s1YB7Z9m7gcTdy0l3fxJAHwgPLVl+M1UdFmTQ5vh3GzdN2XtdEylCy9jP2VvpHoquzbrpauHumnsHXXUhHDxCNad+7QIFzZErHqNX8HIkjwm7d82wyLLHESHIOnzVsMNoGzadXSjibax5nriiTtEkhI9e6J9I/FjRdEFERTBaQXaGqkIfiVkidAeXdEe7SU2RzIW5NBSx5L8h2aEdAsWLXcLdugCQaafRoNK+0KFfP4lpOQe4ZuBW7az3liKu7rSL8hjvGqQsW9r3jbhQsyKZhFRsoe6P9M5K6s9cdSIRESyLQu6JF3dauD73CkvqK17XNIXAfq/BdC7O2/wB0G7L9NSdOTZzZkcR4degkXXe9uTrSHu60Xqil3M9NSSZoImqZb/UbdwI9I+3q1qMdP7j2qS6S8Kxa2bNwimRquVtTfIl3tNEhxySLzakNPz2xF7XkSuHZs3ax7kgEHkWY4t34D7PX3D8366VpZ5aV5vgB8Tm0rwZ9AKl2dykXkPpVDL3qvnIR/FX/ADH5ehVbO2BKdat0X6qG15WTeu8y4T4jyjj/ANkGIgX5/rV9eHGJNQVhVWajQSx/BtRwIakJp3fccmTWVasrmREfxokKCxe8PMJfDjVUSUYpMzzSEj7KJtLSCmCQ8bQfeLXH5hqSJNni1+Xb+DnMqWvbYpAyTR44mJuIYa6ksLkXqbcT05x35luHyjXUkOi2Z20xTQIRbi2E8i17uNVpaOzoICXu6IByi7kgbAKzhHpSIgIuEOXm71P1qslZ2LjIhUcY9g0RF8Y9KqoiPyXmHxVXxmjnU16SbkYXIoRvU1JVKal4GSkGq5Rse3VEEVhAs1x7xD5agGSbtnLIxEmu87WQEKTsz+VSV8hj3S5ate8kUkbIdJJBw0khARAO6OQ0sTACtPQKBcxC4M/hECy/w1kRoqxWkdCtojsR61wvGDAGtysQl2RcmrlH8aWXTkBcpF5q03GkC5a8KDknkeYaZA2Rzb4+bHvUTfpBWXjG0Yggu4EyX0ScEQgWPTlXkekiF1slJqNZtNV0VUsm6hGJcvmqlV1r366SLNvmsV5hzJsED7XccwuBD0GoWJfZp5saFSYwgSSqZ9uehkZK65EI90aiDjWcrdLGFkC14RIm7w3F8ruxHHL9P2asYQEAERHER6aMnImK4Se8ldES0b57mNRkv25okEvFKAm9Z65CJhkKod4C+GpbcNHLgQl0/PWfXZKTrA3qM7ZdN2zRdhlguAnpl5qWrzYueysp6PSRUewzgXeJ6cyoD1AJd2te0nica6dW08ckWKhLM+KXrJLXuD4sebzY405F3sq26bZpeLULFbrqMluzzC5IJrLxy6RoLhpqWiSgngW71hrqPz6VN1UdjvG1sXrJ2kozTaN5RQ5JiolygZcvFDd4vZr5qt0a+h0XRckPAyfaKKKaAx16a4otFou+263LILlxG8T2gAz16CNci5fhEq7X7tcWWmzdFdG1htiaTtV2riJDiQiRK414sazA9gxrbBbWw9sr97j046S0TdzbxZ+ZD3h1MsPsjVqhrVebHFE1djFqYEJYsREt2vTroRVYAFur5VnPL5LzPqK2zMtqbI1mNeWlZ6e2lFBZIS5bXYXTGg1dGo3cNz47R2iWKrVXTpMNahEU9rUUHASkoCfSDl0WdpmisWn5cOWnrSs8q1KMyytdqST0gQ1Y/atLFg6uOGgUS9usY1JdX9avLW9BbP4SCkPS6ory0yWmJSMgrxlvdHf6g092nHfX3fpV85djxpMk9IPo9NZ1hWVVQx6V7tdhTuDZq9aptdXwoKJOFGg6/wAoAD01MPz476ibdVu1nAtX1jSjW8LbV0+TZSC3CctdPBxu9j7NxjlVr60iyGzxr6SXl7XlHlryK2uSxsdR4K5fSaWvKX91a+LlQkbHK2ghnF0SHE19I7H5LtA95vqivp9atU7ivN2nqhC7M+xD8yki/ABH/ZD1VO+jtrbbXhpXDASQaexV2zNM/wBQFjWBW/tQkNCF9ekdEpa92MYZF9Yy9VQtWt53RoeSvQQLhteVdMzkdpN1N20YBZejmmnZ2/ukXWdZWdZhXfMx8n6NKMsyLPRVmioGBvzHpLD2gGhevzVYcXsut5q/CVmDd3JJp7tQdSy3GwLyj06fVp/0x0HGhGhBWMVN++TKtF/GR0o0NrJMUXrc9MSSWDQx+1WhNXJGQKkeMoaiAP1xbJrYcgmXSJl3d9TumvLXkTMdR0rJfZs9hNdXOz+cViNB1y9GOR7QyPyiJcwfnGo/W9mbFUojaDFK2y9L1aLEJLM3HmFXHH4Sq3a1nKDd4iTZ2gmukXtBUdC01/RUGit/fghKRJUEts/se7m5LpR8PLAXQsyUASD4gqvXOx9nEqn6OciIF7EZFsDsfrFzVeL3ZXs9fuCcr2qzBUvaSOSX7BDUKpsYtwTIoyYnovTX2A2flj+osq9idnuPMfUUfHf7klOlbhMgHi2JaMnj3g7Q3P7J40o7Q0Ihvs/lP/NyjEuOGIg6bzBmCZZD/ki6vdq/F9kNwppn6P2hOFPAD5kCv2uqqe23WjeNubMXDqbeQjtoblNLQ24Kirlr7OXpp3GeXtWJkU5eUrxu0mDlwVleEPMP6622aq4kJCWmQ/67Co/ucxD8WlbbbHIclG3xjXTuOP2LFhZ52kkLeR0zjz5DJU9F0vdLvD71W/bl7OraSSjpjiO4MhHhON/FNoJdI5d9L8vUNURD4jr2gOCkA9ThpziP9al3gp2inTlg4BBskmoB6Z9hJYcDHxtzLlIfIVc7mUK+ooWvOTEHHbTNnzlV+gDdWQJwLjPk0DDUcsvDkQ104KqayWiqR6GB6b9CEt461+dduyQBtahzeR6rlo1cqjpHiHaBEMSyAQ7w8xfa8NdGRkkg0jCf2Dd6kUGmpaqxLj8Ibo6+4XOl8OVIZmHpWiLPkO1aVodDalvpcuaNtKWZdlulCPXR7ou9RHH82tU+0vXaBegu0NVUI+EYOdG7mQhM+M6LHLBLPox7xVPfcZZySQqfcW+kjLmJw+MzM/MWRVjtj+z+/PX8CzfujU2U9kuz95qYxEzIJol/m7GWLAfh9dR7WMhYGVWtXZXFIr3AsGL+WWMlRYAXeM+8fhAaVroty0AAUkreWhjNTE3ICYcIe8QkJUQ0lMbOmuVpyreUhiPNSOeGOReIgV6t/vU3Rqy6w0z+EiXtFKP4+g6PI2CshwEegWi7sWBLuHJ/jnhkrzmfvFW/syXSc7OY9dAtCAzWxIekvlTqp5zaTGX7tMZIRKCibcIZwLkVhxMFtBI8PNT9sJy+8ZbWXgV/+aVaWYjexI9nfU1sm1WorhRzuhMVLQkxL+YIqSUzJ5dcYXztWarhT4+UcacLwci1s+TVUxEeCQ8xUhRxuYy33ExIJZPXuGCOOPlAP/vxVzlvRNfkZbBKcNnccK8VIQDimkRl08wFjWlck/H+n4wE0HTkmbgiMkkCMcSHp3+zw0xsLbEDOQmtzuQVxLUT0yBDyCPTy1JKhy493djjSEXpXMQ3XQr06aFbvpRyzftZVKNfiq1LmEksRIC6hptirwhZYzTSVUQMObFyBJfaLlrF8h1UtPG4kJCW4hLulVsPXasQ0Ge13JjTQsQFQWAVUjFQC9hAWQlX2qpYyjq21eK0LiMsslm/l8vhq00VRcN0lwLkPQSGoXU8vr5DNNyWxrBHzfaUmaUkzHQnUcp2pIS0yyxEshHzEJFT1GvkJSLayDb8S4TEw5qWK+WY67M4kLaVX0LsZCq2EzIj4J+LLwly/FV2M25NnoMqb13A5asGk8xHJxEuQdYeMB6xHzY5VaENKs5uDaS8erxWrpPRVMvp0pPWTFVA0jyxMSEsermrQ2ar+iXcrY6znUwjtRcMNFTyPVufzfl0EvV+muy4Lk96Z+JenoWlRRRXVFh816a582jtDtPa40u0x4cJPoAweKjpiKTkNdeEZ/kId45V0Dv9lR0zCRlwwzmHmGab1i4DBRJUd4lQs7Z1LabJqeHg51smdb7N55azppTRpb71cnEO+1HFIDPXI0DLu83TV4AQmImJaEJaZDqNU9ObK7vhWSsfEA2vS2T1x0jJA8HSAZdIqlynj5sdar4JecsbmZyF02ghmQ6R8xHG9bZeQx6R90q5niXA4yLJupnSZ8h2yuuyd6T38jqsdeWvUd9cxM9vtxtWeLpzbMqsPfAnDci+Egr5/wCUtOaHiUDD/nFy4L9kK5/7Ey1nt9RaaGWTqHTWs9K5k/8AKFuVz8mxiIsVS9mCb1X9lKsFtpW3VcRXYQ2hJF0ijAOS/bxq9OC5XnB7snzOoNNazrlz7q9v8skCScZOtj7xIwiSX2jVr1+57+EesYmLucUAtPWJvmTfH6udNrwO/wA5glovqdP+v8la7h4zb6fhTtFD+sPQf+Nc0JbG9r0wZryMks2VL17nNwrF/ckA17D/AAcb0klx9MS9vYaerI+1uj+2Y02nA583PdU9S/X952nGocd9csYgn9Jug/8AGl8ts2y0T4f3cRmp/QKuX/Cq7D+DO5EdNAu2NbB4UIFH/iZFTBFfwfGrLmc3tLFr/wBTQbt/2QKm14OnnJ5rX6m672+bNmyvCSlHb4v+qMVT0L7NZabbbeXb6qx9tXU+/qok/wDiVeZ/werZWV4ji6bqcev16FJY/sjpUu02GbPmyeKjaSdl4nEo4LX9ur14XSvc8h6vxFdxt70RLFPZrdBe+iAftFXkG3pdQeXZzMj77puP7R04HsK2XrFkrbXE992tr/jr594TZN/Q9D/fKfvVb9nUeh5zKtfMQJzawhcUE7h5HZtKKtXQEGv4a1yH6CHn6tOrSo21Nu02wbJW3NWfJSEqzD8do6R0JVLuFrkXrLHTm3fPVofeF2Tf0Qb/AO+U/epau7+D1YbiCNe3LcbtZZqWiyIEsrg43e1I+bpL2b+71VZ7BRppoe76fSQ+/i+x/wDVzJ/25v8AvVj9/GQ/0cyn9ubfv1s2xsr2O3PAN5VnaOiWp6kk4RNdYTbqj1gfP6iEqnfvCbKP6Jpf2lb9+o/Z1Hoe8yn0kW/v2SH+juS/t7b9+j79kh/o8kP+0W379Mn3hdlH9EUv7Qr+/X37w+yn+iKP9oV/fqP2bR6BzKfSRa+/ZIf6PX//AGg2/epdvG+2N92y4t24dmkiqzW10PlkmwmBadJDrlylVjfeF2Tb/wDkej/aFf36PvCbJv6JIf79X96pLg1K25YDmU+knIbjZXDmoXAaXIgGXqA3jEyH4s+asB2YtEy+TKb+NwxL/wDtrsD7wuyj+hrf/fK/vVl94bZNoP8AyMafXP8AepvlQQlqP+n1OJZmGXtORaunjF+hGq8qcjikRiXmJIiAh8pVIcMU0gIhYG1cacUNFTIWi/nSMeZI/EFdHXpsfK3mbl5ZUdpJQa+n4fbKmuQmHzm3LXpP591UOjArwAHOWlIpPbUWUxdtpBr2j0efeFVLq5fEPNSeTi6xvQjZjJZG+n5ENsutJ3cN6vZNCHfv2MSJmqMS5EFUiMiwJIi6ukuWny+HPZoleXGSN8tHCKQO8RYSrI+kAWAvxoV0DsntKBtSw0Ag3zaTF+ZO1n7cMAX11LXpHujpp6t1Je0wbemdrltsJOCTXYRyyXpV/h0cYSBFI/LkQlWEuVzsrl6dIKpTptN7ZU3K0m6lhXG807RNAMrGvzHHthGA6qj74l3fDVgPGi6I8AnOokOmOmQjy0huEYuFjA2dbSW5FGIn/Ec+W8dNR7gkqPrSVHlHLvVIrI7RoBuINF2V6ROPyPay4TkR8qo8qvL3ixpfidCXdY6T9A26KalwJr8IiUAFwx90qqeaZR4qku0SBJYebUCDkPykNPszeLpMDSfbPZxsr1EKS6S4/WHWqvuS55M0jXbW8cXwhI9VpBfTp90eYvdpDEx7IbSTmc1JZvCetpRMdK7QzlUGpICMWqgZpDiAKnyFl4ixKrUsl/EWRs2joBR8L12y0VEG6PMqr8qWPL4ipB2VEpG21ccvMKgoq4AXuorcvJiXCLHu5DVp2qrHuYtkIwbtk6cIgqr+BkkGfvkNa3FHdMdE01OnWqKcKtG79TCRF1c6jFd8lqzjA00V1Yq9Zn/re7ylUPeTs0WTRsg1VcuFXAqiKQ90Ocvs03Si7GNFIVU1+KrkQAA5kWPVyjSHPSi8lMwTaDUNCSBxmmk5SJIiLu9XdLmrkq4stviXjpAkWIm5bS0WlJszEswEjDvD5SrRV0LmGo3gxkw9WGMVWgrjEBJwkl8kReYh6THLvVrNn19MHhoT8M0kkh05FmhCll9YhqF+NDNLROh7obLlLeFLbxHu481MK0zIEP8AyQUH3l0v3qV5Fa7X6qotWKcbH7xIjPEz+Eh6apppbXvAjkVq0C1NmkzQxVHnVLAQ7xVZ8K17DAsmfE4nCTEc/FVSSurRuuKZKm+MVx7StnmQjlzc3iKrmRw7OlwxxDcOI07kxMVwpXipCxOhnUTImUdOQs4nhubr8FbMiHJJXk7vhLEqlq13zYXjBw1IixVAh5SxpKl9jxI8sjwWvh5h8VLsiv6Gvq3LhNUk2uhmyc6D3gMeUi8oljW1bbly7tpko8IidAHCW1LvGPKRfWryu2KOatCQjwIhM08gIQyLIebprexLeTerFy9J1LcEt9faWbOmPT9nxkrquiusukPGJHTcOenqIf0FTNX0RW3QXhRRRUwPm4ax4Ya+3TKs6KAPLs6H80H1a+8FL+bD9VelFAannoklp7Ex0/RWe4a+0UAfNw0bhr7RQAbq+bhr7RQAbqKKKACiiigAooooAK+EI6+2vtFAFaSrN5aV7hdEQ0VXiJUwRlmyAZagfSDrQfslu+bmqyA1y9e+tGSZOHrFVBCQWYqF0rNxDMfriWn91c/bJHW0u/7ennzzac/bPY2TWYIaAwaEiWGO4jHhZF7e6Q0AdJeqiqZ2J7TJm+RuCBuhqilPW467K5VbjuSX5iHLQfm1yAquagAooooAKKKKAMd2lVBf2y546lVrxsZQGM+Wn4S2PT8Hkh+g9O6fnq4K+a0E0eUnVTkG25OVtqRfSdks1EFW6v8AHdnOdcCAu8SOXSXzjjylTa3u20Jq5H088/CbUuhslGyYraYnHOwyEBVHqASEscvFjVjbQNmyF18Gah3OkTc7ES7JIAPqU0/mlR74a/3fNVDuWTtzcDhAmaVs363SwcsXA5NpZHwl3VQLxdQ0hdho786vo36mhEJkrrHSf1LVPS5LTiyhZyKO97TIcUXKOgG6QT7omGv47TzDzfkpURPZ2Cp/cdtFeWksXUxJwSQiXmRWEhH3RxrXsecleIcLbc59z0s30+Wtab+XR95ur14e7ljv6aaJR1drsCQntlbKUHxM3oGP/wAURrmsl2Vphu/y/iRB1ZfCwgz0lJtwIXe2Vmol83yCOZfENVU6ihvW7YeDTfSEn6QdCkcg55QEOoyAMR7o9VXQVq3G+VIojZrDwBdWjh64AiH4QHmrUnoYbFjiTRkCmb7uECYNFd2AM0i6zAO4A9WXlrzFuXfCJ78/D9jLXGe26Cum7RJvHSERAYrhcs8MXGqqkRl2dHESLIuYchrrXlxER5cR6a512Swzae2kjNMc1YG1GQx7NUwxFVYh5y8XVkWVdDOFgbtzXXUFNJICIyLuiNe8Wt3WRTHlH1NPKfVtkeQnSmLm+TVTL+SteEfL0kRZf4aV5pqm5v6CTSdmyfGCotlh06D7pF4h8tTcQBkks+XS4azxYlS9fdLpqMeMY9a92wyaWKTptg2c5Y8BYS5S+19muepeOeJ69STknML21FteLP0XK9Kb4DIQXx84Y4j5SrbOFuztguY+7NVWWOQorNwXEviHEqwdP3bJuMVeMUrMtTLEHzdDiiY+IwHpL6w1pHHWg2VIEpoI/v8ABJ8bfDLm6Mhxr2yevT/ZM9+wX6s6VAnkb2fHlMmOJl8OVJ8y2UZoF90dzrqpJGRCAcgZeERDmqedIWrjkV1ARf8A7oqX+Kl9/wCgWS4JoRrmQelzaK4kQj8ZdQ1Wjzr/ABECN/YgR0ynooY5sItCcAY5CI8X/wC/NVw1U0S3k3V6NV0i50FdSMUuhAPCXmKrZqOZ9yAoXagUUUUiXwZWnp2OUlo4d/CIhdh6yIRy5SHm8wkXLTcXTyjSZG4J3o0xyE3DZUTxLqEccf2ipyMxADNQsQES3kWvTWtRMtCsWKZbKRxsUSEh1yeOS1Ee7rxz9VP+nz0h7LdFQsJvoolwx7Q41At2PFDilifmy09e+nzT56+lU+4oyFFFFMAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAeauvyR/mrlzYW1vhza95JWpLw7EDn3I6k+ZmqYFy8w6iY6fRykNdLSScksxUTi3KLZyXSoslqqI/CJD/xquNlezKW2bBINSuZGVZyLo3qwqMyBQVS05sSz9nw0AbuyzZex2bRz8hkFpWWlnHaH8gsGOqp+vX1ad3TmL9dWXRRQAUUUUAFFFFABRRRQBgVJ98WFB3zFJtpMDSdtyzavm+uKzU/EBf91OVFALMrOsHJ10wEpEpAz2mW4coyb6/IXJEpkXD08Z486Rer5shr1h5O9mzLi2XfsbdDEREQRmPlTDy8UCEsverqUgFRPUTESHX2jrpv30gz2x3Z7PuNXrmASaPNTzJ0wMmypa/lIN1V3U03RpYmpormK66XJr+pVqlx7ZXOCRMbYjRLlNwKqq5D5hDlqr3mshLXQ5tm1JE7iuuRDhStwOMSSZI94Ax5Q92ukXGwmyXKfDfO596hv/EuJhwYfqyqfj9luzyPR1SZ2dFICXtwbDvL8+vz0tXhUURM0JETJBr6UX/DGkitZlqR9l2kygIzIkkByNXvKmXUZe9WN4LqhEBHJfjX6go83h71aM3s0fQnFcw7mfk2ZuB4bFpLqtyapF7RDTfiQ6eHl9VRr/Ztq4ZFNPJu8IsENPUk4eauDS8wiJGXrrlcjh90uzP89DM0YkgDBMQHu6Y14OmrZ81Ns6SFVE9PWJUsoWwxbLgqN93goQ91VmqY/VJLGpbswf0tnv8Asf8A/wAaxm4ZdDbl/SSvZJmzXueEEWyCiMzHhp6gdmQrB5cukq8XV2xCLjhvLZnRVLqIGoKiPxCVQshMxTV6DZptL0SdpKYrIyMdiOPhLEBIamhWkP6bWl5fUf8A9WpNiXR76a/OP2JbZNZe4YMlgaoQMy7VMesGeAfarWWRn5LgoM49CJbhqWayx/LEJd7Ef3qkiWfa/wD62tL7f/1a1dQ2guXCowK9ryzUMflgXMebzCJFjUYxrO6LH9+JVyd3eCUiYlrDstGzbeoXUax9apeIvEVSNLnYNrf/AEZbn9oVreZs9oYgYyMLEKnv9RN3pCP2hKlnwrddzTHzPdkkrRWp2W8/6PMv+0B/crH0ffC7xABYxUejzcVVVwS5fCIiNUxhWzOn7hsk2Y4TVvdrwsSBu0VJQR6gzIcfrY1L3U4VTgTZs0u0vX+vZ0G+/HikXUOXd5ajwWh7YFZJJU5adV0L5INBNyrkWQgWPSAkXUXTTlbVuSHpH07cOiZOtwk1aac3YMh5xy72vm/RXR8NwHsaJ+7BYiDREMBjIlowAjMG6IpDqe7It35vVUnRRXeQXhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABur5uGiigAxH6NKMR+iiigDUVj49YyUVYoKHr7dST011rD0RGb9/o5r/uRoorzQA9ERn/RzX/cjWK0TGrsFmKjFAm6+mKiQhjof591FFR5a+gEH97qyf6Ns/qUfe6sn+jbP6lFFR5FfoBAvNi1gPnpuijnSBH3G7xVIB/MIlurcb7KbPRVbEqg9eJtRIEUXbxVVMNNfKWtFFe8iv0Aa42CiIdAEI2PRbAHswCpSiip6aAFFFFegf//Z",
      "explanation": "P is the stroma (which has $70\\text{S}$, not $80\\text{S}$ ribosomes) and R is a thylakoid; the space enclosed by the thylakoid membrane is called the lumen."
    },
    {
      "subject": "Botany",
      "question": "Unlike a typical bacterium, a <i>Mycoplasma</i> cell would be unaffected by an antibiotic that specifically inhibits the formation of the:",
      "options": [
        "ribosome",
        "plasma membrane",
        "bacterial cell wall",
        "flagellum"
      ],
      "answer": 2,
      "explanation": "<i>Mycoplasma</i> naturally lack a cell wall, making them unaffected by antibiotics that inhibit cell wall synthesis."
    },
    {
      "subject": "Botany",
      "question": "Match the chromosome type in List-I with its description based on the centromere position in List-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I (Chromosome Type)</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II (Description)</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Metacentric</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) Centromere is situated close to its end, forming one extremely short and one very long arm.</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Sub-metacentric</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Has a terminal centromere.</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Acrocentric</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) Has middle centromere forming two equal arms.</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Telocentric</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) Centromere slightly away from the middle, resulting into one shorter and one longer arm.</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)",
        "(A)-(II), (B)-(I), (C)-(IV), (D)-(III)",
        "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)"
      ],
      "answer": 3,
      "explanation": "Metacentric = middle (III); Sub-metacentric = slightly away from middle (IV); Acrocentric = close to end (I); Telocentric = terminal (II)."
    },
    {
      "subject": "Botany",
      "question": "Which of the following sets contains ONLY organelles whose functions are NOT coordinated with the endomembrane system?",
      "options": [
        "Golgi complex, Lysosomes, Vacuoles",
        "Mitochondria, Chloroplast, Peroxisomes",
        "Endoplasmic reticulum, Mitochondria, Vacuoles",
        "Peroxisomes, Lysosomes, Chloroplast"
      ],
      "answer": 1,
      "explanation": "Mitochondria, chloroplasts, and peroxisomes are excluded from the endomembrane system."
    },
    {
      "subject": "Botany",
      "question": "How many of the following statements accurately describe microbodies?<br>(A) They are minute vesicles not bound by any membrane.<br>(B) They contain various enzymes.<br>(C) They are considered part of the endomembrane system.<br>(D) They are present in both plant and animal cells.",
      "options": [
        "One",
        "Two",
        "Three",
        "Four"
      ],
      "answer": 1,
      "explanation": "Only two statements—(B) and (D)—are accurate. Microbodies ARE membrane-bound minute vesicles (A false) and are NOT part of the endomembrane system (C false)."
    },
    {
      "subject": "Botany",
      "question": "Given below are two statements:<br><b>Statement I:</b> The two membranes of a mitochondrion have their own specific enzymes associated with the mitochondrial function.<br><b>Statement II:</b> Mitochondria are able to make some of their own proteins and they divide by fission.<br>In the light of the above statements, choose the most appropriate answer from the options given below:",
      "options": [
        "Both Statement I and Statement II are correct.",
        "Both Statement I and Statement II are incorrect.",
        "Statement I is correct but Statement II is incorrect.",
        "Statement I is incorrect but Statement II is correct."
      ],
      "answer": 0,
      "explanation": "Both statements are direct NCERT facts regarding mitochondria."
    },
    {
      "subject": "Botany",
      "question": "The stroma of a chloroplast is the site where:",
      "options": [
        "light energy is trapped by chlorophyll pigments.",
        "enzymes catalyse the synthesis of carbohydrates.",
        "thylakoids are arranged in stacks called cristae.",
        "the initial steps of aerobic respiration occur."
      ],
      "answer": 1,
      "explanation": "Chloroplast stroma contains enzymes required for the synthesis of carbohydrates and proteins."
    },
    {
      "subject": "Botany",
      "question": "Select the combination of incorrect statements regarding prokaryotic cells:<br>(A) The cell envelope is a loosely bound three-layered structure.<br>(B) Mesosomes are essentially infoldings of the cell membrane involved in DNA replication.<br>(C) Pili are surface structures that play a major role in motility.<br>(D) Inclusion bodies are not bound by any membrane system.<br>(E) Gas vacuoles are examples of membrane-bound organelles.<br>Choose the most appropriate answer from the options given below:",
      "options": [
        "(B), (D) only",
        "(A), (C) only",
        "(B), (E) only",
        "(A), (C), (E)"
      ],
      "answer": 3,
      "explanation": "(A), (C), and (E) are incorrect: the cell envelope is TIGHTLY bound, pili do NOT play a role in motility, and gas vacuoles are non-membrane-bound inclusion bodies."
    },
    {
      "subject": "Botany",
      "question": "Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> The cell membrane maintains its fluid nature, which is important for cell growth and secretion.<br><b>Reason (R):</b> The quasi-fluid nature of lipid enables flip-flop movement of proteins within the bilayer.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both A and R are true and R is the correct explanation of A.",
        "Both A and R are true but R is NOT the correct explanation of A.",
        "A is true but R is false.",
        "A is false but R is true."
      ],
      "answer": 2,
      "explanation": "Assertion is true. Reason is false because the quasi-fluid nature of lipids enables LATERAL movement of proteins within the overall bilayer, not flip-flop movement of proteins."
    },
    {
      "subject": "Botany",
      "question": "The significant variation in the shape of cells, such as the branched structure of a nerve cell versus the biconcave disc of an erythrocyte, primarily reflects a difference in their:",
      "options": [
        "location within the organism",
        "age and maturity",
        "specific function",
        "prokaryotic vs. eukaryotic nature"
      ],
      "answer": 2,
      "explanation": "Per NCERT, the shape of the cell may vary with the function they perform."
    },
    {
      "subject": "Botany",
      "question": "Match the bacterial shape in List-I with its description in List-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I (Shape)</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II (Description)</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Bacillus</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) Comma shaped</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Coccus</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Spiral</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Vibrio</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) Rod like</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Spirillum</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) Spherical</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
        "(A)-(II), (B)-(I), (C)-(IV), (D)-(III)",
        "(A)-(III), (B)-(I), (C)-(II), (D)-(IV)",
        "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)"
      ],
      "answer": 0,
      "explanation": "Bacillus = rod like (III); Coccus = spherical (IV); Vibrio = comma shaped (I); Spirillum = spiral (II)."
    },
    {
      "subject": "Botany",
      "question": "A key structural difference between the genetic material of <i>Escherichia coli</i> and a human cheek cell is that the genetic material in <i>E. coli</i> is:",
      "options": [
        "organised into multiple linear chromosomes.",
        "not enclosed within a double membrane.",
        "complexed with basic histone proteins.",
        "enclosed in a single-membraned nucleus."
      ],
      "answer": 1,
      "explanation": "<i>E. coli</i> is prokaryotic, so its genetic material is basically naked and not enveloped by a double nuclear membrane."
    },
    {
      "subject": "Botany",
      "question": "While prokaryotic cells lack the extensive internal compartmentalisation of eukaryotes, they possess all of the following EXCEPT:",
      "options": [
        "a mechanism for protein synthesis using ribosomes.",
        "a selectively permeable plasma membrane.",
        "membrane-bound organelles like lysosomes.",
        "a semi-fluid cytoplasmic matrix for cellular activities."
      ],
      "answer": 2,
      "explanation": "Prokaryotic cells lack membrane-bound organelles such as lysosomes."
    },
    {
      "subject": "Botany",
      "question": "In some bacteria, small bristle-like fibres sprouting out of the cell are known as fimbriae, while elongated tubular structures made of a special protein are called pili. Which statement accurately contrasts their roles?",
      "options": [
        "Pili are primarily for motility, while fimbriae are for attachment.",
        "Both structures are primarily involved in motility.",
        "Fimbriae are for attachment, while pili do not play a role in motility.",
        "Fimbriae are for motility, while pili are for attachment."
      ],
      "answer": 2,
      "explanation": "Fimbriae help bacteria attach to surfaces/host tissues, and neither pili nor fimbriae play a role in motility (flagella handle motility)."
    },
    {
      "subject": "Botany",
      "question": "In an animal cell, a single organelle gives rise to the basal body of a flagellum and also organises the microtubules of the spindle apparatus during mitosis. This versatile organelle is the:",
      "options": [
        "Ribosome",
        "Lysosome",
        "Centrosome",
        "Golgi apparatus"
      ],
      "answer": 2,
      "explanation": "Centrioles in the centrosome form basal bodies of cilia/flagella and spindle fibres that give rise to the spindle apparatus during animal cell division."
    },
    {
      "subject": "Botany",
      "question": "A structure that appears as a small fragment on a chromosome due to a non-staining secondary constriction at a constant location is referred to as:",
      "options": [
        "an acrocentric chromosome",
        "a kinetochore",
        "a chromatid",
        "the satellite"
      ],
      "answer": 3,
      "explanation": "A non-staining secondary constriction at a constant location gives the appearance of a small fragment called a satellite."
    },
    {
      "subject": "Botany",
      "question": "The differential reaction of bacteria to the Gram staining procedure, a cornerstone of bacterial classification, is a direct consequence of the chemical and structural differences in their:",
      "options": [
        "Ribosomes",
        "Genetic material",
        "Cell envelopes",
        "Flagella"
      ],
      "answer": 2,
      "explanation": "Bacteria are classified as Gram positive or Gram negative based on differences in their cell envelopes and the manner in which they respond to Gram's staining procedure."
    },
    {
      "subject": "Botany",
      "question": "Read the following statements (I–IV) carefully and choose the option with the correct set of statements:<br>I. The cytoskeleton is an elaborate network of filamentous nucleoprotein structures.<br>II. It is composed of microtubules, microfilaments and intermediate filaments.<br>III. This network of structures is found present in the cytoplasm.<br>IV. The functions of the cytoskeleton are limited exclusively to mechanical support and maintenance of the shape of the cell.",
      "options": [
        "I and II only",
        "II and III only",
        "II, III, and IV only",
        "I, II, and III only"
      ],
      "answer": 1,
      "explanation": "II and III are correct. I is false (proteinaceous, not nucleoprotein) and IV is false (cytoskeleton is also involved in motility)."
    },
    {
      "subject": "Botany",
      "question": "A microbiologist observes that a non-resistant bacterial population acquires antibiotic resistance after being cultured with a resistant strain. This transfer of a phenotypic trait is most likely mediated by genetic information located on a:",
      "options": [
        "Mesosome",
        "Plasmid",
        "Ribosome",
        "Chromatophore"
      ],
      "answer": 1,
      "explanation": "Plasmids are small circular extrachromosomal DNA molecules in bacteria that confer unique phenotypic traits such as resistance to antibiotics."
    },
    {
      "subject": "Botany",
      "question": "The distinct polarity of the Golgi apparatus, with a <i>cis</i> (forming) face and a <i>trans</i> (maturing) face, is fundamentally important for:",
      "options": [
        "synthesising the ATP required for vesicle transport.",
        "ensuring the unidirectional flow and sequential processing of materials.",
        "attaching to the outer membrane of the nucleus.",
        "replicating its own genetic material independently."
      ],
      "answer": 1,
      "explanation": "Vesicles from ER fuse at the <i>cis</i> face, move sequentially through cisternae for modification, and depart from the <i>trans</i> face."
    },
    {
      "subject": "Botany",
      "question": "When a cell engulfs a food particle via endocytosis, a food vacuole is formed. The digestion of the contents of this vacuole is accomplished by the action of enzymes that are packaged by the Golgi and stored within:",
      "options": [
        "Peroxisomes",
        "Mitochondria",
        "Ribosomes",
        "Lysosomes"
      ],
      "answer": 3,
      "explanation": "Lysosomes are membrane-bound vesicular structures formed by packaging in the Golgi apparatus and are rich in hydrolytic digestive enzymes."
    },
    {
      "subject": "Botany",
      "question": "Neutral solutes are able to move across the plasma membrane by simple diffusion along the concentration gradient. However, polar molecules require what to facilitate their transport across the nonpolar lipid bilayer?",
      "options": [
        "Utilisation of ATP",
        "A carrier protein of the membrane",
        "A non-specific channel",
        "Engulfment by the cell"
      ],
      "answer": 1,
      "explanation": "Since polar molecules cannot pass through the nonpolar lipid bilayer, they require a carrier protein of the membrane to facilitate their transport."
    },
    {
      "subject": "Botany",
      "question": "Regarding the cellular space that can occupy up to $90$ percent of a plant cell's volume, which of the following statements about its structure and contents is accurate?",
      "options": [
        "It is bounded by a double membrane and primarily stores materials beneficial for immediate cellular use.",
        "It is enclosed by a single membrane called the tonoplast and contains materials that are not useful for the cell.",
        "It is a membrane-less region within the cytoplasm dedicated exclusively to storing excretory products.",
        "It is a single-membrane bound space that solely contains water and sap to maintain cellular volume."
      ],
      "answer": 1,
      "explanation": "The plant vacuole is bound by a single membrane (tonoplast) and contains water, sap, excretory product, and other materials not useful for the cell."
    },
    {
      "subject": "Botany",
      "question": "For the cytoplasm of one plant cell to be connected to the cytoplasm of a neighbouring cell, a channel must traverse which of the following layers in sequence?",
      "options": [
        "Primary wall → Secondary wall → Middle lamella → Primary wall",
        "Cell membrane → Primary wall → Middle lamella → Primary wall → Cell membrane",
        "Tonoplast → Cytoplasm → Primary wall → Middle lamella → Primary wall",
        "Cell membrane → Middle lamella → Primary wall → Cell membrane"
      ],
      "answer": 1,
      "explanation": "Plasmodesmata traverse from one cell to the next across: cell membrane → primary wall → middle lamella → primary wall → cell membrane."
    },
    {
      "subject": "Botany",
      "question": "Which of the following is the most accurate description of the structure and dimensions of the components forming the Golgi bodies?",
      "options": [
        "They consist of a fixed number of flat, disc-shaped sacs stacked parallel to each other near the nucleus.",
        "They are composed of parallelly stacked, flat, disc-shaped cisternae measuring $0.5\\text{ nm}$ to $1.0\\text{ nm}$ in diameter.",
        "They consist of a varied number of parallelly stacked, flat, disc-shaped cisternae with a diameter ranging from $0.5\\ \\mu\\text{m}$ to $1.0\\ \\mu\\text{m}$.",
        "They are densely stained reticular structures composed of spherical sacs with a radius of $0.5\\ \\mu\\text{m}$ to $1.0\\ \\mu\\text{m}$."
      ],
      "answer": 2,
      "explanation": "Golgi bodies consist of a varied number of flat, disc-shaped sacs (cisternae) of $0.5\\ \\mu\\text{m}$ to $1.0\\ \\mu\\text{m}$ diameter stacked parallel to each other."
    },
    {
      "subject": "Botany",
      "question": "The extensive length of DNA in a eukaryotic cell is compacted into chromosomes by its association with:",
      "options": [
        "only non-histone proteins.",
        "basic proteins called histones, non-histone proteins, and RNA.",
        "acidic proteins and RNA.",
        "the inner membrane of the nuclear envelope."
      ],
      "answer": 1,
      "explanation": "Chromatin contains DNA, basic proteins called histones, some non-histone proteins, and also RNA."
    },
    {
      "subject": "Botany",
      "question": "Given below are two statements:<br><b>Statement I:</b> In prokaryotes, the glycocalyx, if it is a loose sheath, is called the slime layer.<br><b>Statement II:</b> The cell wall in prokaryotes determines the shape of the cell but offers no protection from bursting or collapsing.<br>In the light of the above statements, choose the most appropriate answer from the options given below:",
      "options": [
        "Both Statement I and Statement II are correct.",
        "Both Statement I and Statement II are incorrect.",
        "Statement I is correct but Statement II is incorrect.",
        "Statement I is incorrect but Statement II is correct."
      ],
      "answer": 2,
      "explanation": "Statement I is true. Statement II is false because the prokaryotic cell wall provides strong structural support preventing the bacterium from bursting or collapsing."
    },
    {
      "subject": "Botany",
      "question": "While the bacterial flagellum is a simple structure, the eukaryotic flagellum has a complex core called the axoneme. Which statement correctly describes a key structural difference between them?",
      "options": [
        "Bacterial flagella possess a $9+2$ array, while eukaryotic flagella do not.",
        "Eukaryotic flagella emerge from a centriole-like structure, while bacterial flagella do not.",
        "Bacterial flagella are covered by the plasma membrane, unlike eukaryotic flagella.",
        "Both types of flagella are structurally identical but differ in their movement."
      ],
      "answer": 1,
      "explanation": "Eukaryotic cilia and flagella emerge from centriole-like basal bodies (and are covered by plasma membrane with a $9+2$ axoneme), unlike bacterial flagella."
    },
    {
      "subject": "Botany",
      "question": "The finding that the membrane of a human erythrocyte contains approximately $52\\%$ protein and $40\\%$ lipids strongly suggests that:",
      "options": [
        "the membrane is primarily a passive barrier.",
        "membrane functions are heavily reliant on protein activities.",
        "lipids are solely responsible for the membrane's selective permeability.",
        "the membrane's structure is static and rigid."
      ],
      "answer": 1,
      "explanation": "The high protein proportion ($52\\%$) reflects extensive protein-mediated membrane functions such as transport, signaling, and enzymatic activity."
    },
    {
      "subject": "Botany",
      "question": "A cell specialized for secreting large quantities of proteins would be expected to have:",
      "options": [
        "very few ribosomes and a small nucleolus.",
        "an extensive rough endoplasmic reticulum and a large nucleolus.",
        "a well-developed smooth endoplasmic reticulum and many lysosomes.",
        "its chromatin in a permanently condensed state."
      ],
      "answer": 1,
      "explanation": "Protein-secreting cells contain extensive RER and large, active nucleoli for vigorous ribosome production."
    },
    {
      "subject": "Botany",
      "question": "The number and shape of chloroplasts can vary greatly. In the green alga <i>Chlamydomonas</i>, the number of chloroplasts per cell is typically ______, whereas in a mesophyll cell it can be ______.",
      "options": [
        "$1;\\ 20\\text{–}40$",
        "$20\\text{–}40;\\ 1$",
        "$2\\text{–}4;\\ 5\\text{–}10$",
        "$5\\text{–}10;\\ 2\\text{–}4$"
      ],
      "answer": 0,
      "explanation": "Chloroplast number varies from $1$ per cell in <i>Chlamydomonas</i> to $20\\text{–}40$ per cell in the mesophyll."
    },
    {
      "subject": "Zoology",
      "question": "Read the following statements regarding epithelial tissues carefully and identify the anatomically correct description.",
      "options": [
        "Unicellular glandular epithelium consists of isolated glandular cells like the goblet cells of the alimentary canal, which secrete hormones directly into the fluid bathing the gland.",
        "Exocrine glands secrete mucus, saliva, and digestive enzymes through ducts, while all cells in the epithelium are held together with abundant intercellular material.",
        "Compound epithelium, which is made of more than one layer of cells, plays a major role in secretion and absorption across the moist surface of the buccal cavity.",
        "Some of the columnar or cuboidal cells get specialised for secretion and are called glandular epithelium, which can be multicellular, consisting of a cluster of cells like the salivary gland."
      ],
      "answer": 3,
      "explanation": "Option (4) is correct. Goblet cells secrete mucus (not hormones); epithelial cells have little intercellular material; compound epithelium has a limited role in secretion/absorption."
    },
    {
      "subject": "Zoology",
      "question": "Given below are two statements:<br><b>Statement I:</b> The smooth muscle fibres are fusiform, unbranched, and their functioning is involuntary.<br><b>Statement II:</b> Cardiac muscle fibres are striated, branched, and their functioning is involuntary.<br>In the light of the above statements, choose the most appropriate answer from the options given below:",
      "options": [
        "Both Statement I and Statement II are correct.",
        "Both Statement I and Statement II are incorrect.",
        "Statement I is correct but Statement II is incorrect.",
        "Statement I is incorrect but Statement II is correct."
      ],
      "answer": 0,
      "explanation": "Both statements accurately characterize smooth muscle fibres and cardiac muscle fibres."
    },
    {
      "subject": "Zoology",
      "question": "In the circulatory system of a frog, blood collected by the vena cava is delivered to the right atrium via the:",
      "options": [
        "Conus arteriosus",
        "Hepatic portal vein",
        "Renal portal vein",
        "Sinus venosus"
      ],
      "answer": 3,
      "explanation": "In frogs, a triangular structure called sinus venosus receives blood through the vena cava and joins the right atrium."
    },
    {
      "subject": "Zoology",
      "question": "Match the epithelial tissue in List-I with its primary role in List-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I (Epithelium)</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II (Primary Role)</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Squamous Epithelium in alveoli</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) Secretion and Absorption with increased surface area</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Cuboidal Epithelium in PCT with microvilli</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Movement of particles in a specific direction</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Columnar Epithelium in intestine</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) Formation of a diffusion boundary</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Ciliated Epithelium in bronchioles</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) Secretion and Absorption</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "(A)-(III), (B)-(IV), (C)-(II), (D)-(I)",
        "(A)-(IV), (B)-(I), (C)-(II), (D)-(III)",
        "(A)-(II), (B)-(III), (C)-(IV), (D)-(I)"
      ],
      "answer": 0,
      "explanation": "Squamous = diffusion boundary (III); Cuboidal with microvilli = secretion/absorption with increased surface area (I); Columnar = secretion & absorption (IV); Ciliated = directional particle movement (II)."
    },
    {
      "subject": "Zoology",
      "question": "Areolar connective tissue, which serves as a support framework for epithelium, contains all the following components EXCEPT:",
      "options": [
        "Macrophages",
        "Fibroblasts",
        "Chondrocytes",
        "Mast cells"
      ],
      "answer": 2,
      "explanation": "Areolar tissue contains fibroblasts, macrophages, and mast cells; chondrocytes are the cells of cartilage."
    },
    {
      "subject": "Zoology",
      "question": "Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> Compound epithelium has a limited role in secretion and absorption.<br><b>Reason (R):</b> Compound epithelium consists of more than one layer of cells, with the primary function of protection.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both A and R are true and R is the correct explanation of A.",
        "Both A and R are true but R is NOT the correct explanation of A.",
        "A is true but R is false.",
        "A is false but R is true."
      ],
      "answer": 0,
      "explanation": "Because compound epithelium is multi-layered primarily for protection against chemical and mechanical stresses, it has a limited role in secretion and absorption."
    },
    {
      "subject": "Zoology",
      "question": "How many of the following statements are correct?<br>I. Ligaments, which attach one bone to another, are an example of dense irregular connective tissue.<br>II. In all connective tissues except blood, cells secrete fibres of structural proteins called collagen or elastin.<br>III. The excess of nutrients not used immediately are converted into fats and stored in areolar tissue.<br>IV. Bone marrow in some bones is a site for the production of blood cells.<br>V. The intercellular material of cartilage is solid and pliable.",
      "options": [
        "Two",
        "Three",
        "Four",
        "Five"
      ],
      "answer": 1,
      "explanation": "Three statements (II, IV, V) are correct. Ligaments are dense REGULAR connective tissue (I false), and excess nutrients are stored as fats in ADIPOSE tissue (III false)."
    },
    {
      "subject": "Zoology",
      "question": "Evaluate the structural and functional variations of muscle tissues and select the entirely accurate statement.",
      "options": [
        "In a typical muscle such as the biceps, striated smooth muscle fibres are bundled together in a parallel fashion and enclosed by a sheath of tough connective tissue.",
        "Cardiac muscle tissue is a contractile tissue present only in the heart, where gap junctions fuse the plasma membranes but do not allow the cells to contract as a unit.",
        "Smooth muscle fibres taper at both ends and show striations, making them involuntary as their functioning cannot be directly controlled by thought.",
        "Muscle fibres contract in response to stimulation, then relax and return to their uncontracted state in a coordinated fashion, playing an active role in all movements of the body."
      ],
      "answer": 3,
      "explanation": "Option (4) is accurate. Biceps contain skeletal (not smooth) muscle; cardiac communication junctions enable contraction as a unit; smooth muscles do not show striations."
    },
    {
      "subject": "Zoology",
      "question": "A connective tissue that attaches a skeletal muscle to a bone is structurally characterized by:",
      "options": [
        "Fibroblasts and fibres oriented differently in the skin.",
        "Chondrocytes enclosed in small cavities within a pliable matrix.",
        "Collagen fibres present in rows between parallel bundles of fibres.",
        "Loosely arranged cells and fibres in a semi-fluid ground substance."
      ],
      "answer": 2,
      "explanation": "Tendons (attaching skeletal muscle to bone) are dense regular connective tissue in which collagen fibres lie in rows between many parallel bundles of fibres."
    },
    {
      "subject": "Zoology",
      "question": "The figure below shows a type of contractile tissue. Which labelled part allows the tissue to function as a single coordinated unit?",
      "options": [
        "Q, which controls cellular activities.",
        "R, which are involved in the contraction mechanism.",
        "P, which are communication junctions.",
        "P, the connective tissue sheath enclosing the fibres."
      ],
      "answer": 2,
      "image": "data:image/jpeg;base64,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",
      "explanation": "The figure depicts cardiac muscle tissue; label P indicates intercalated discs (communication junctions) that allow cardiac cells to contract as a single coordinated unit."
    },
    {
      "subject": "Zoology",
      "question": "Regarding the system for control and coordination in <i>Rana tigrina</i>, which of the following compound statements is biologically correct?",
      "options": [
        "The chemical coordination of various organs in the frog is achieved by hormones secreted by prominent endocrine glands, which include the pituitary, thyroid, and the exocrine salivary glands.",
        "The nervous system of the frog is highly evolved and organised exclusively into a central nervous system and a peripheral nervous system without autonomic nervous system.",
        "Frogs possess well-developed prominent endocrine glands such as the pituitary, thyroid, parathyroid, thymus, pineal body, and gall bladder.",
        "The system for control and coordination in the frog is highly evolved, including both a neural system and endocrine glands, where the prominent endocrine glands include the pancreatic islets, adrenals, and gonads."
      ],
      "answer": 3,
      "explanation": "Option (4) is correct. Frogs have CNS, PNS, and ANS, and prominent endocrine glands include pituitary, thyroid, parathyroid, thymus, pineal body, pancreatic islets, adrenals, and gonads (not salivary glands or gall bladder)."
    },
    {
      "subject": "Zoology",
      "question": "Given below are two statements:<br><b>Statement I:</b> The body of an adult frog is divisible into head and trunk, with a distinct neck absent.<br><b>Statement II:</b> The frog never drinks water but can absorb it through its skin, which is kept dry by mucus.<br>In the light of the above statements, choose the most appropriate answer from the options given below:",
      "options": [
        "Both Statement I and Statement II are correct.",
        "Both Statement I and Statement II are incorrect.",
        "Statement I is correct but Statement II is incorrect.",
        "Statement I is incorrect but Statement II is correct."
      ],
      "answer": 2,
      "explanation": "Statement I is true. Statement II is false because frog skin is kept MOIST (not dry) by mucus."
    },
    {
      "subject": "Zoology",
      "question": "Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> Most of the cartilages in vertebrate embryos are replaced by bones in adults.<br><b>Reason (R):</b> Limb bones, such as the long bones of the legs, serve weight-bearing functions.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both A and R are true and R is the correct explanation of A.",
        "Both A and R are true but R is NOT the correct explanation of A.",
        "A is true but R is false.",
        "A is false but R is true."
      ],
      "answer": 1,
      "explanation": "Both A and R are true NCERT facts, but R describes a function of limb bones rather than explaining embryonic ossification across the skeleton."
    },
    {
      "subject": "Zoology",
      "question": "Which of the following statements regarding the anatomy of <i>Rana tigrina</i> are correct?<br>I. The alimentary canal is relatively short as the frog is a carnivore.<br>II. The final digestion of food occurs in the intestine.<br>III. In males, ureters emerge from the testes and act as a urinogenital duct.<br>IV. Ovaries are situated near the kidneys with a direct functional connection.<br>V. The heart is covered by a protective membrane called the pericardium.<br>Choose the correct combination of statements:",
      "options": [
        "I, II and V",
        "I, II and III",
        "II, IV and V",
        "I, III and IV"
      ],
      "answer": 0,
      "explanation": "I, II, and V are correct. Ureters emerge from kidneys (not testes, III false), and ovaries have no functional connection with kidneys (IV false)."
    },
    {
      "subject": "Zoology",
      "question": "The strength of bone is primarily attributed to its ground substance being rich in:",
      "options": [
        "Fluid plasma and elastin fibres",
        "Calcium salts and collagen fibres",
        "Mast cells and modified polysaccharides",
        "Elastin fibres and calcium salts"
      ],
      "answer": 1,
      "explanation": "Bones have a hard and non-pliable ground substance rich in calcium salts and collagen fibres which give bone its strength."
    },
    {
      "subject": "Zoology",
      "question": "Match the structure in a frog (List-I) with its correct location or associated feature (List-II).<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Tympanum</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) First part of small intestine</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Duodenum</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Common chamber</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Cloaca</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) On either side of eyes</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Copulatory pad</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) First digit of the forelimb of males</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(IV), (B)-(I), (C)-(II), (D)-(III)",
        "(A)-(II), (B)-(III), (C)-(IV), (D)-(I)",
        "(A)-(III), (B)-(II), (C)-(I), (D)-(IV)",
        "(A)-(III), (B)-(I), (C)-(II), (D)-(IV)"
      ],
      "answer": 3,
      "explanation": "Tympanum = on either side of eyes (III); Duodenum = first part of small intestine (I); Cloaca = common chamber (II); Copulatory pad = first digit of male forelimb (IV)."
    },
    {
      "subject": "Zoology",
      "question": "To prevent leakage of substances across a tissue and to facilitate intercellular communication via rapid ion transfer, the respective cell junctions involved are:",
      "options": [
        "Tight junctions and Gap junctions",
        "Adhering junctions and Tight junctions",
        "Gap junctions and Adhering junctions",
        "Adhering junctions and Synaptic clefts"
      ],
      "answer": 0,
      "explanation": "Tight junctions help stop substances from leaking across a tissue; gap junctions connect cytoplasm for rapid transfer of ions and small molecules."
    },
    {
      "subject": "Zoology",
      "question": "Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> Skeletal muscle fibres are said to be 'striated'.<br><b>Reason (R):</b> Skeletal muscle fibres are bundled together in a parallel fashion and several bundles are enclosed by a tough connective tissue sheath.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both A and R are true and R is the correct explanation of A.",
        "Both A and R are true but R is NOT the correct explanation of A.",
        "A is true but R is false.",
        "A is false but R is true."
      ],
      "answer": 1,
      "explanation": "Both A and R are true, but striations arise from alternating light/dark bands of actin and myosin myofibrils, not from parallel bundling in a connective tissue sheath."
    },
    {
      "subject": "Zoology",
      "question": "Given below are two statements:<br><b>Statement I:</b> In an aquatic environment, the skin of a frog acts as a primary respiratory organ.<br><b>Statement II:</b> On land, a frog relies solely on its lungs for gaseous exchange.<br>In the light of the above statements, choose the most appropriate answer from the options given below:",
      "options": [
        "Both Statement I and Statement II are correct.",
        "Both Statement I and Statement II are incorrect.",
        "Statement I is correct but Statement II is incorrect.",
        "Statement I is incorrect but Statement II is correct."
      ],
      "answer": 2,
      "explanation": "Statement I is true. Statement II is false because on land frogs respire via buccal cavity, skin, AND lungs."
    },
    {
      "subject": "Zoology",
      "question": "Read the following statements regarding the circulatory system of a frog and select the correct option:<br>A. The blood vascular system is well-developed and of the open type.<br>B. The red blood cells (RBCs) are nucleated and contain haemoglobin.<br>C. A special venous connection called the hepatic portal system exists between the liver and intestine.<br>D. Lymph is identical to blood in its composition without any exceptions.<br>How many of the above statements are correct?",
      "options": [
        "One",
        "Two",
        "Three",
        "Four"
      ],
      "answer": 1,
      "explanation": "Two statements (B and C) are correct. Frogs have a CLOSED vascular system (A false), and lymph lacks a few proteins and RBCs compared to blood (D false)."
    },
    {
      "subject": "Zoology",
      "question": "How many of the following statements regarding the nervous system and sense organs of a frog are incorrect?<br>I. The hind-brain consists of the cerebellum and medulla oblongata.<br>II. The fore-brain is characterized by a pair of optic lobes.<br>III. The eyes are simple, possessing only a single unit.<br>IV. The ear functions both for hearing and balancing.<br>V. The tympanum is a component of the external ear.",
      "options": [
        "One",
        "Two",
        "Three",
        "Four"
      ],
      "answer": 1,
      "explanation": "Two statements (II and V) are incorrect: optic lobes belong to the mid-brain (II), and external ears are absent in frogs (V)."
    },
    {
      "subject": "Zoology",
      "question": "Adipose tissue, a type of loose connective tissue, primarily stores fats that are formed from:",
      "options": [
        "Nutrients absorbed directly from the intestine.",
        "Excess nutrients not required for immediate use.",
        "Modified polysaccharides from the tissue matrix.",
        "Fibres secreted by fibroblasts."
      ],
      "answer": 1,
      "explanation": "Excess nutrients which are not used immediately are converted into fats and stored in adipose tissue."
    },
    {
      "subject": "Zoology",
      "question": "Match the connective tissue in List-I with the nature of its matrix/intercellular material in List-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I (Tissue)</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II (Matrix Characteristic)</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Bone</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) Solid and pliable</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Cartilage</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Fluid</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Blood</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) Hard and non-pliable</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Areolar Tissue</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) Semi-fluid matrix</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(I), (B)-(III), (C)-(II), (D)-(IV)",
        "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "(A)-(III), (B)-(I), (C)-(II), (D)-(IV)",
        "(A)-(II), (B)-(IV), (C)-(I), (D)-(III)"
      ],
      "answer": 2,
      "explanation": "Bone = hard and non-pliable (III); Cartilage = solid and pliable (I); Blood = fluid (II); Areolar tissue = semi-fluid matrix (IV)."
    },
    {
      "subject": "Zoology",
      "question": "In a frog, nitrogenous wastes are transported by the blood to the kidney, where they are:",
      "options": [
        "Stored before excretion",
        "Converted to uric acid",
        "Separated and excreted",
        "Reabsorbed into the blood"
      ],
      "answer": 2,
      "explanation": "Excretory wastes are carried by blood into the kidney where they are separated and excreted."
    },
    {
      "subject": "Zoology",
      "question": "In the given diagram of the frog's anatomy, identify:<br>(i) Thin-walled structure located ventral to the rectum.<br>(ii) Structure having Bidder's canal.<br>(iii) Common chamber for digestive, urinary and reproductive system.",
      "options": [
        "(i)-W, (ii)-S, (iii)-R",
        "(i)-P, (ii)-T, (iii)-V",
        "(i)-W, (ii)-S, (iii)-T",
        "(i)-P, (ii)-T, (iii)-W"
      ],
      "answer": 3,
      "image": "data:image/jpeg;base64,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",
      "explanation": "In the frog anatomy diagram: P = thin-walled urinary bladder ventral to rectum (i), T = kidney containing Bidder's canal (ii), and W = cloaca, the common chamber (iii)."
    },
    {
      "subject": "Zoology",
      "question": "Glandular epithelia such as goblet cells and salivary glands are fundamentally different based on:",
      "options": [
        "The nature of their secretion (oil vs. saliva).",
        "Their mode of secretion (exocrine vs. endocrine).",
        "The number of cells constituting the gland.",
        "Their location in the body (alimentary canal vs. pharynx)."
      ],
      "answer": 2,
      "explanation": "Goblet cells are unicellular (isolated glandular cells), while salivary glands are multicellular (clusters of cells)."
    },
    {
      "subject": "Zoology",
      "question": "A multi-layered epithelium with a protective function is expected to be found in all the following locations EXCEPT:",
      "options": [
        "The dry surface of the skin",
        "The moist surface of the buccal cavity",
        "The tubular parts of nephrons",
        "The inner lining of pancreatic ducts"
      ],
      "answer": 2,
      "explanation": "Tubular parts of nephrons are lined by simple cuboidal epithelium (not compound epithelium) for secretion and absorption."
    },
    {
      "subject": "Zoology",
      "question": "Given below are two statements: One is labelled as Assertion (A) and the other is labelled as Reason (R).<br><b>Assertion (A):</b> The coordinated contraction of the heart is made possible by intercalated discs.<br><b>Reason (R):</b> Intercalated discs/communication junctions connect the cytoplasm of adjoining cardiac cells for rapid transfer of ions.<br>In the light of the above statements, choose the correct answer from the options given below:",
      "options": [
        "Both A and R are true and R is the correct explanation of A.",
        "Both A and R are true but R is NOT the correct explanation of A.",
        "A is true but R is false.",
        "A is false but R is true."
      ],
      "answer": 0,
      "explanation": "Communication junctions (intercalated discs) connect adjoining cardiac cells for rapid ion transfer so when one cell receives a signal to contract, neighbours are also stimulated to contract as a unit."
    },
    {
      "subject": "Zoology",
      "question": "Identify the number of incorrect statements regarding the frog:<br>I. They are poikilotherms that exhibit aestivation and hibernation.<br>II. The ventral side of the body is olive green with dark spots.<br>III. Fore limbs are larger and more muscular than hind limbs.<br>IV. In males, a copulatory pad is present on the first digit of the forelimb.<br>V. Fertilisation is external and development is indirect.",
      "options": [
        "One",
        "Two",
        "Three",
        "Four"
      ],
      "answer": 1,
      "explanation": "Two statements (II and III) are incorrect: the DORSAL side is olive green with dark spots (ventral is pale yellow), and HIND limbs are larger and more muscular than forelimbs."
    },
    {
      "subject": "Zoology",
      "question": "In the neural tissue of our body, the non-excitable cells that protect and support neurons constitute:",
      "options": [
        "Approximately one-quarter of the tissue volume",
        "Less than half of the tissue volume",
        "More than one-half of the tissue volume",
        "A volume equal to that of the neurons"
      ],
      "answer": 2,
      "explanation": "Neuroglia make up more than one-half the volume of neural tissue in our body."
    },
    {
      "subject": "Zoology",
      "question": "Match the anatomical features or structures of a frog in List-I with their corresponding correct numerical value or description in List-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Cranial nerves</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) 10–12 in number</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Vasa efferentia</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Double fold of peritoneum</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Ova laid by a mature female at a time</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) 10 pairs</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Mesorchium</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) 2500 to 3000</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(III), (B)-(I), (C)-(II), (D)-(IV)",
        "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "(A)-(I), (B)-(III), (C)-(IV), (D)-(II)",
        "(A)-(IV), (B)-(I), (C)-(III), (D)-(II)"
      ],
      "answer": 1,
      "explanation": "Cranial nerves = 10 pairs (III); Vasa efferentia = 10–12 (I); Ova laid = 2500–3000 (IV); Mesorchium = double fold of peritoneum (II)."
    },
    {
      "subject": "Zoology",
      "question": "In adult vertebrates, cartilage is NOT found in which of the following locations?",
      "options": [
        "Between adjacent vertebrae",
        "Tip of the nose",
        "The main matrix of limb bones",
        "Outer ear joints"
      ],
      "answer": 2,
      "explanation": "Cartilage is found in the tip of the nose, outer ear joints, and between adjacent bones of the vertebral column, while the main matrix of adult limb bones is bone tissue."
    },
    {
      "subject": "Zoology",
      "question": "How many of the following statements about connective tissue are correct?<br>I. The protein fibres of connective tissue are secreted by mast cells.<br>II. The intercellular matrix is always composed of modified polysaccharides.<br>III. Tendons and ligaments are examples of dense regular connective tissue.<br>IV. Osteocytes are enclosed in cavities called lacunae within the bone matrix.<br>V. Blood is considered a connective tissue because it connects the brain and spinal cord.",
      "options": [
        "Two",
        "Three",
        "Four",
        "One"
      ],
      "answer": 0,
      "explanation": "Only two statements (III and IV) are correct. Fibres are secreted by fibroblasts (I false), blood plasma is not a polysaccharide matrix (II false), and blood connects all body organs via transport (V false)."
    },
    {
      "subject": "Zoology",
      "question": "In frogs, sense organs vary significantly in their level of structural complexity. Which of the following represent well-organised structures rather than mere cellular aggregations around nerve endings?",
      "options": [
        "Sensory papillae and taste buds",
        "Nasal epithelium and eyes",
        "Eyes and internal ears",
        "Internal ears and organs of touch"
      ],
      "answer": 2,
      "explanation": "In frogs, eyes and internal ears are well-organised structures, while organs of touch, taste, and smell are cellular aggregations around nerve endings."
    },
    {
      "subject": "Zoology",
      "question": "Trace the digestive pathway and associated glandular secretions in a frog to identify the true physiological statement.",
      "options": [
        "The frog's alimentary canal is short because frogs are carnivores, meaning the mouth opens directly into the oesophagus without passing through a pharynx.",
        "Partially digested food called chyme is passed from the stomach to the duodenum, which receives bile from the pancreas and pancreatic juices from the gall bladder.",
        "Digestion of food takes place in the stomach by the action of HCl and pancreatic juices, after which the chyme enters the first part of the small intestine.",
        "The duodenum receives bile from the gall bladder and pancreatic juices from the pancreas through a common bile duct, where bile emulsifies fat."
      ],
      "answer": 3,
      "explanation": "Option (4) accurately describes duodenal digestion in frogs: bile from the gall bladder and pancreatic juices from the pancreas enter the duodenum via a common bile duct."
    },
    {
      "subject": "Zoology",
      "question": "In the male frog, sperm travels from the testes to the Bidder's canal via the vasa efferentia, and from the Bidder's canal, it communicates with the:",
      "options": [
        "Urinary bladder",
        "Seminal vesicle",
        "Urinogenital duct",
        "Cloaca directly"
      ],
      "answer": 2,
      "explanation": "Path of sperm in male frogs: Testes → vasa efferentia → kidney → Bidder's canal → urinogenital duct → cloaca."
    },
    {
      "subject": "Zoology",
      "question": "The ground substance of areolar tissue, which consists of modified polysaccharides, is secreted by:",
      "options": [
        "Macrophages",
        "Mast cells",
        "Fibroblasts",
        "Lymphocytes"
      ],
      "answer": 2,
      "explanation": "Fibroblasts produce and secrete both fibres and the modified polysaccharide ground substance in areolar tissue."
    },
    {
      "subject": "Zoology",
      "question": "Analyse the following anatomical configurations of the excretory system in male and female frogs, and select the correct option.",
      "options": [
        "The excretory system of the frog consists of a pair of kidneys, ureters, cloaca, and urinary bladder, situated a little anteriorly in the body cavity on both sides of the vertebral column.",
        "Two ureters emerge from the kidneys in male frogs and act as the urinogenital duct which opens directly into the urinary bladder.",
        "The frog excretes uric acid and thus is a uricotelic animal, with excretory wastes being carried by blood into the kidney where they are separated and excreted.",
        "In female frogs, the ureters and oviduct open separately into the cloaca, and a thin-walled urinary bladder is present which opens into the cloaca."
      ],
      "answer": 3,
      "explanation": "Option (4) is correct. Kidneys lie posteriorly (1 false); male urinogenital duct opens into cloaca (2 false); frogs excrete urea / are ureotelic (3 false)."
    },
    {
      "subject": "Zoology",
      "question": "Match the primary tissue type in List-I with its main function in List-II.<table style=\"width:100%;border-collapse:collapse;margin:10px 0 8px;font-size:0.9em;\"><thead><tr><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-I (Tissue Type)</th><th style=\"padding:7px 10px;border:1px solid var(--border-color);background:var(--bg-card);text-align:left;width:50%;\">List-II (Main Function)</th></tr></thead><tbody><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(A) Epithelial</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(I) Contraction and Movement</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(B) Connective</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(II) Control and Coordination</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(C) Muscular</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(III) Covering and Lining</td></tr><tr><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(D) Neural</td><td style=\"padding:7px 10px;border:1px solid var(--border-color);vertical-align:top;width:50%;\">(IV) A special type of it transports nutrients in the body</td></tr></tbody></table>Choose the correct answer from the options given below:",
      "options": [
        "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)",
        "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)"
      ],
      "answer": 3,
      "explanation": "Epithelial = covering & lining (III); Connective = blood transports nutrients (IV); Muscular = contraction & movement (I); Neural = control & coordination (II)."
    },
    {
      "subject": "Zoology",
      "question": "The structural arrangement of dense irregular connective tissue, which is present in tissues like the skin, is specifically characterised by which of the following features?",
      "options": [
        "A diffusion boundary",
        "Fibres and fibroblasts that are compactly packed, showing an irregular pattern of orientation",
        "A framework for fat storage",
        "High tensile strength in a single direction to hold muscle with bone"
      ],
      "answer": 1,
      "explanation": "Dense irregular connective tissue (present in skin) has fibroblasts and many fibres (mostly collagen) oriented differently in a compact arrangement."
    },
    {
      "subject": "Zoology",
      "question": "Which of the following statements provides the most rigorously accurate characterization of neural tissue physiology?",
      "options": [
        "Neural tissue exerts the greatest control over the body's responsiveness, with neuroglial cells being the excitable units that make up less than one-half the volume of neural tissue.",
        "When a neuron is suitably stimulated, a chemical disturbance is generated which swiftly travels along its plasma membrane to reach the input zone.",
        "Arrival of the disturbance at the neuron's endings, or output zone, triggers events that exclusively cause the inhibition of adjacent neurons and other cells.",
        "Neurons, the unit of the neural system, are excitable cells, while the neuroglial cells which constitute the rest of the neural system protect and support the neurons."
      ],
      "answer": 3,
      "explanation": "Option (4) is accurate: neurons are excitable units, whereas neuroglia make up more than half the volume and protect and support neurons."
    },
    {
      "subject": "Zoology",
      "question": "The efficiency of absorption for digested food in the frog's intestine is significantly increased by:",
      "options": [
        "Its reduced length due to carnivory.",
        "The action of HCl secreted from its walls.",
        "Numerous finger-like folds in the inner wall.",
        "Rapid movement of food into the rectum."
      ],
      "answer": 2,
      "explanation": "Digested food is absorbed by numerous finger-like folds in the inner wall of the intestine called villi and microvilli."
    },
    {
      "subject": "Zoology",
      "question": "The suitability of simple squamous epithelium for forming a diffusion boundary is a direct consequence of its:",
      "options": [
        "Multi-layered structure",
        "Minimal cellular thickness",
        "Ability to secrete mucus",
        "Presence of surface cilia"
      ],
      "answer": 1,
      "explanation": "Simple squamous epithelium consists of a single thin layer of flattened cells, minimizing diffusion distance."
    },
    {
      "subject": "Zoology",
      "question": "Read the detailed descriptions of specialised connective tissues below and identify the correct structural framework.",
      "options": [
        "The intercellular material of cartilage is solid and non-pliable, resisting compression, while the bone matrix is hard and pliable due to calcium salts.",
        "Blood is a fluid connective tissue containing plasma, RBCs, WBCs, and platelets, where the cells actively secrete collagen fibres into the circulating plasma.",
        "Bones have a hard and non-pliable ground substance rich in calcium salts, where the bone cells, called chondrocytes, are present in spaces called lacunae.",
        "Cartilage is present in the tip of the nose, outer ear joints, and between adjacent bones of the vertebral column, while its cells are enclosed in small cavities within the matrix secreted by them."
      ],
      "answer": 3,
      "explanation": "Option (4) is completely accurate. Cartilage is solid and pliable (1 reversed); blood cells do not secrete fibres (2 false); bone cells are osteocytes (3 false)."
    },
    {
      "subject": "Zoology",
      "question": "Consider the following physiological features associated with the vascular pathways and body fluids of <i>Rana tigrina</i>. Which option correctly identifies them?",
      "options": [
        "The blood vascular system involves the heart, blood vessels, and blood, where the blood carries nutrients, gases, and water, and the RBCs are enucleated.",
        "A triangular structure called the conus arteriosus joins the right atrium and receives blood through the major veins called the vena cava.",
        "The lymphatic system of the frog consists of lymph, lymph channels, and lymph nodes, where the lymph is identical to blood but lacks WBCs.",
        "The blood is composed of plasma and cells, and a special venous connection between the kidneys and lower parts of the body is called the renal portal system."
      ],
      "answer": 3,
      "explanation": "Option (4) is correct. Frog RBCs are nucleated (1 false); sinus venosus (not conus arteriosus) joins the right atrium (2 false); lymph lacks RBCs and a few proteins (3 false)."
    }
  ]
});
