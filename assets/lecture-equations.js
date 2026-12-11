window.LECTURE_EQUATIONS = [
  {
    "id": "tr-flux",
    "topic": "Transformer",
    "title": "Coupled-winding flux linkage",
    "tex": "\\boldsymbol{\\lambda}=\\mathbf{L}\\mathbf{i},\\qquad\\mathbf{v}=\\mathbf{R}\\mathbf{i}+\\dot{\\boldsymbol{\\lambda}}",
    "symbols": "λ linkage (Wb-turn), L inductance (H), i (A)",
    "meaning": "Linear magnetics and consistent winding-dot polarity.",
    "source": "Coupled-winding formulation in Module 4, pp. 7–9",
    "lesson": "transformer.html"
  },
  {
    "id": "tr-refer",
    "topic": "Transformer",
    "title": "Stator-side referral",
    "tex": "a=N_1/N_2,\\qquad v'_2=av_2,\\qquad i'_2=i_2/a,\\qquad Z'_2=a^2 Z_2",
    "symbols": "N turns, a turns ratio, Z impedance (Ω)",
    "meaning": "Ideal transformer referral preserves power under consistent port signs.",
    "source": "Winding referral in Module 4, p. 10",
    "lesson": "transformer.html"
  },
  {
    "id": "im-ccpd",
    "topic": "Induction machine",
    "title": "Coupled-circuit flux states",
    "tex": "\\mathbf{i}=\\mathbf{L}(\\theta_r)^{-1}\\boldsymbol{\\lambda},\\qquad\\dot{\\boldsymbol{\\lambda}}=\\begin{bmatrix}\\mathbf{v}_{abcs}\\\\\\mathbf{0}\\end{bmatrix}-\\mathbf{R}\\mathbf{i}",
    "symbols": "λ linkage (Wb-turn), L (H), R (Ω), v (V)",
    "meaning": "The rotor is shorted. Solve L i = λ before calculating the six electrical derivatives.",
    "source": "Module 4 pp. 8–9",
    "lesson": "induction.html"
  },
  {
    "id": "im-poles",
    "topic": "Induction machine",
    "title": "Pole pairs, synchronous speed, and slip",
    "tex": "p=P/2,\\quad\\omega_r=p\\omega_m,\\quad n_{\\mathrm{syn}}=120f_s/P,\\quad s=(\\omega_s-\\omega_r)/\\omega_s",
    "symbols": "P poles, fₛ hertz, n rpm, ω rad/s",
    "meaning": "The rotor electrical angle advances by p revolutions per mechanical revolution.",
    "source": "Module 4 p. 5",
    "lesson": "induction.html"
  },
  {
    "id": "im-park",
    "topic": "Induction machine",
    "title": "Amplitude-invariant Park transformation",
    "tex": "\\mathbf{K}(\\gamma)=\\frac23\\begin{bmatrix}\\cos\\gamma&\\cos(\\gamma-2\\pi/3)&\\cos(\\gamma+2\\pi/3)\\\\\\sin\\gamma&\\sin(\\gamma-2\\pi/3)&\\sin(\\gamma+2\\pi/3)\\\\1/2&1/2&1/2\\end{bmatrix}",
    "symbols": "γ electrical frame angle (rad), rows q then d then zero",
    "meaning": "Use γ=θ for stator quantities and γ=θ−θᵣ for rotor quantities.",
    "source": "Module 4 pp. 10–11",
    "lesson": "induction.html"
  },
  {
    "id": "im-state-qd",
    "topic": "Induction machine",
    "title": "Arbitrary-frame state equations",
    "tex": "\\begin{aligned}\\dot\\lambda_{qs}&=v_{qs}-r_si_{qs}-\\omega\\lambda_{ds}\\\\\\dot\\lambda_{ds}&=v_{ds}-r_si_{ds}+\\omega\\lambda_{qs}\\\\\\dot\\lambda'_{qr}&=v'_{qr}-r'_ri'_{qr}-(\\omega-\\omega_r)\\lambda'_{dr}\\\\\\dot\\lambda'_{dr}&=v'_{dr}-r'_ri'_{dr}+(\\omega-\\omega_r)\\lambda'_{qr}\\end{aligned}",
    "symbols": "λ linkage (Wb-turn), ω reference speed (electrical rad/s), ωᵣ rotor speed",
    "meaning": "Set the reference speed to zero, rotor speed, or synchronous speed for the three frame choices.",
    "source": "Module 4 pp. 11, 13, 15",
    "lesson": "induction.html"
  },
  {
    "id": "im-torque",
    "topic": "Induction machine",
    "title": "Electromagnetic torque and shaft state",
    "tex": "T_e=\\tfrac32p(\\lambda_{ds}i_{qs}-\\lambda_{qs}i_{ds}),\\qquad J\\dot\\omega_m=T_e-T_L-B\\omega_m",
    "symbols": "Torque N·m, J kg·m², ω mechanical rad/s",
    "meaning": "The cross product gives torque. The shaft responds to the net torque.",
    "source": "Module 4 pp. 14–16",
    "lesson": "induction.html"
  },
  {
    "id": "sm-pu",
    "topic": "Synchronous machine",
    "title": "Swing equation",
    "tex": "H=J\\omega_{m,b}^2/(2S_b),\\quad 2H\\dot\\omega_{\\mathrm{pu}}=T_m-T_e-D(\\omega_{\\mathrm{pu}}-1),\\quad\\dot\\delta=\\omega_b(\\omega_{\\mathrm{pu}}-1)",
    "symbols": "H s, δ electrical rad, torque and speed per unit",
    "meaning": "Positive prime-mover torque accelerates the generator. Subtract electromagnetic torque and damping.",
    "source": "Module 5 pp. 25, 27, 30",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-sstac",
    "topic": "Synchronous machine",
    "title": "Steady-state torque–angle curve",
    "tex": "T_{e,\\mathrm{SS}}=\\frac{E_{xfd}V_s}{x_d}\\sin\\delta+\\frac{V_s^2}{2}\\left(\\frac1{x_q}-\\frac1{x_d}\\right)\\sin2\\delta",
    "symbols": "V, E, x, T in per unit, δ electrical rad",
    "meaning": "Assumes negligible stator resistance and rated frequency. The saliency torque vanishes when x_d = x_q.",
    "source": "Module 5 p. 30",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-attac",
    "topic": "Synchronous machine",
    "title": "Approximate transient torque–angle curve",
    "tex": "T_{e,\\mathrm{AT}}=\\frac{E'_qV_s}{x'_d}\\sin\\delta+\\frac{V_s^2}{2}\\left(\\frac1{x_q}-\\frac1{x'_d}\\right)\\sin2\\delta",
    "symbols": "E′q transient EMF, x′d transient reactance, per unit",
    "meaning": "Uses approximately constant early field linkage and neglects damper action and detailed electrical transients.",
    "source": "Module 5 pp. 31–32",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-area",
    "topic": "Synchronous machine",
    "title": "Critical first-swing equal area",
    "tex": "\\int_{\\delta_0}^{\\delta_c}(T_m-T_{e,f})\\,d\\delta=\\int_{\\delta_c}^{\\delta_u}(T_{e,p}-T_m)\\,d\\delta",
    "symbols": "δ₀ initial, δ꜀ critical clearing, δᵤ unstable post-fault angle",
    "meaning": "Assumes negligible damping. Compare fault acceleration to the maximum post-clearing deceleration area.",
    "source": "Module 5 pp. 32–34",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-cct",
    "topic": "Synchronous machine",
    "title": "Terminal-fault critical clearing time",
    "tex": "\\Delta t_c=\\sqrt{\\frac{4H(\\delta_c-\\delta_0)}{\\omega_bT_m}}",
    "symbols": "H seconds, ωb electrical rad/s, torque per unit",
    "meaning": "Assumes zero electromagnetic torque during a terminal fault, fixed mechanical torque, and initial synchronous speed.",
    "source": "Module 5 p. 34",
    "lesson": "synchronous.html"
  },
  {
    "id": "cv-pwm",
    "topic": "Converters",
    "title": "Linear modulation voltage ceilings",
    "tex": "\\widehat V_{\\phi,1}^{\\mathrm{SPWM}}\\le V_{\\mathrm{dc}}/2,\\qquad\\widehat V_{\\phi,1}^{\\mathrm{SVM,THI}}\\le V_{\\mathrm{dc}}/\\sqrt3",
    "symbols": "V̂φ,1 phase fundamental peak (V)",
    "meaning": "Adding common-mode content extends the linear voltage range in a three-wire machine without changing the phase-to-phase voltages.",
    "source": "Module 6 pp. 15–19, 24",
    "lesson": "drives.html"
  },
  {
    "id": "drive-vhz",
    "topic": "Drives",
    "title": "Elementary V/Hz and flux weakening",
    "tex": "|\\lambda_s|\\approx V_{\\phi,\\mathrm{pk}}/|\\omega_s|,\\qquad V^\\star=\\min(V_{\\phi,b}|\\omega_s^\\star|/\\omega_b,V_{\\phi,\\max})",
    "symbols": "λ Wb-turn, V phase peak volts, ω electrical rad/s",
    "meaning": "Neglects stator resistance and assumes sinusoidal quasi-steady operation. At low frequency the resistance drop matters.",
    "source": "Module 7 pp. 2–4",
    "lesson": "drives.html"
  },
  {
    "id": "drive-ifoc",
    "topic": "Drives",
    "title": "Indirect field-oriented slip and torque",
    "tex": "\\tau_r=L'_r/r'_r,\\quad\\omega^\\star_{\\mathrm{sl}}=\\frac{L_mi^\\star_{qs}}{\\tau_r\\lambda_{dr}^{\\prime\\star}},\\quad T_e=\\tfrac32p\\frac{L_m}{L'_r}\\lambda'_{dr}i_{qs}",
    "symbols": "τᵣ s, ω slip electrical rad/s, L H, λ Wb-turn",
    "meaning": "Assumes rotor-flux alignment. An incorrect rotor time constant detunes the estimated field angle.",
    "source": "Module 7 pp. 18–22",
    "lesson": "drives.html"
  },
  {
    "id": "bldc-voltage",
    "topic": "Brushless DC",
    "title": "Round-rotor PM flux and voltage states",
    "tex": "\\begin{aligned}\\lambda_q&=L_si_q,& \\lambda_d&=L_si_d+\\lambda'_m\\\\\\dot\\lambda_q&=v_q-r_si_q-\\omega_r\\lambda_d,&\\dot\\lambda_d&=v_d-r_si_d+\\omega_r\\lambda_q\\end{aligned}",
    "symbols": "λ Wb-turn, current A, voltage V, ω electrical rad/s",
    "meaning": "Equal q- and d-axis inductances give the round-rotor case used in .",
    "source": "Module 8 pp. 13–14",
    "lesson": "bldc.html"
  },
  {
    "id": "bldc-torque",
    "topic": "Brushless DC",
    "title": "Torque and back EMF coefficients",
    "tex": "T_e=K_Ti_q,\\quad K_T=\\tfrac32p\\lambda'_m,\\quad K_E=p\\lambda'_m",
    "symbols": "p pole pairs, Kₜ N·m/A, Kₑ V·s/rad",
    "meaning": "The 3/2 factor follows from the amplitude-invariant qd convention. Kₑ multiplies mechanical speed to obtain peak phase back EMF.",
    "source": "Module 8 pp. 14–16",
    "lesson": "bldc.html"
  },
  {
    "id": "num-modes",
    "topic": "Numerical methods",
    "title": "Linearized modes",
    "tex": "A=\\left.\\frac{\\partial f}{\\partial x}\\right|_{x_0},\\quad \\det(\\lambda I-A)=0,\\quad \\tau_i\\approx-1/\\operatorname{Re}\\lambda_i",
    "symbols": "λ eigenvalue s⁻¹, τ decay time s for damped modes",
    "meaning": "An abc snapshot need not be a steady equilibrium. Exclude neutral integrator modes from a stiffness ratio.",
    "source": "Linearized state-space formulation",
    "lesson": "labs.html"
  },
  {
    "id": "num-euler",
    "topic": "Numerical methods",
    "title": "Explicit Euler stability region",
    "tex": "R(z)=1+z,\\qquad z=h\\lambda,\\qquad |1+h\\lambda|<1",
    "symbols": "h step s, λ mode s⁻¹",
    "meaning": "For a real negative mode the bound is h<2/|λ|. Increasing h beyond the limit can amplify a damped physical mode.",
    "source": "Explicit Euler stability derivation",
    "lesson": "labs.html"
  },
  {
    "id": "num-backward",
    "topic": "Numerical methods",
    "title": "Implicit Euler stability",
    "tex": "R(z)=\\frac1{1-z},\\qquad z=h\\lambda",
    "symbols": "R amplification, h step s",
    "meaning": "A coarse implicit step can heavily damp oscillation and smear events even when the method stays stable.",
    "source": "Backward Euler stability derivation",
    "lesson": "labs.html"
  },
  {
    "id": "tr-common-link",
    "topic": "Transformer",
    "title": "Common and leakage linkages",
    "tex": "\\lambda_m=L_m(i_1+i'_2),\\quad \\lambda_1=L_{\\ell1}i_1+\\lambda_m,\\quad\\lambda'_2=L'_{\\ell2}i'_2+\\lambda_m",
    "symbols": "Lₘ magnetizing and Lℓ leakage in H",
    "meaning": "Both currents enter dots. Port-current convention changes the corresponding sign.",
    "source": "Derived from Module 4, pp. 7–9",
    "lesson": "transformer.html"
  },
  {
    "id": "tr-input-z",
    "topic": "Transformer",
    "title": "Input impedance with load",
    "tex": "Z_{\\mathrm{in}}=r_1+sL_{\\ell1}+\\frac{sL_m(r'_2+R'_L+sL'_{\\ell2})}{sL_m+r'_2+R'_L+sL'_{\\ell2}}",
    "symbols": "s Laplace variable, R′L referred load (Ω)",
    "meaning": "The primary leakage branch feeds the magnetizing branch in parallel with the loaded secondary.",
    "source": "Transformer equivalent-circuit reduction",
    "lesson": "transformer.html"
  },
  {
    "id": "tr-coenergy",
    "topic": "Transformer",
    "title": "Linear coenergy and torque",
    "tex": "W'_m=\\tfrac12\\mathbf{i}^{\\mathsf T}\\mathbf L(\\theta)\\mathbf i,\\qquad T_e=\\left.\\frac{\\partial W'_m}{\\partial \\theta_m}\\right|_{\\mathbf i}",
    "symbols": "W′ₘ J, θₘ mechanical radians, Tₑ N·m",
    "meaning": "Take the derivative at fixed current. Rotor motion makes L depend on angle.",
    "source": "Module 4 p. 9",
    "lesson": "transformer.html"
  },
  {
    "id": "tr-coreloss",
    "topic": "Transformer",
    "title": "Shunt core-loss branch",
    "tex": "i_c=v_m/R_c,\\qquad p_c=v_m^2/R_c",
    "symbols": "vₘ branch voltage, R꜀ Ω",
    "meaning": "The shunt resistance represents lumped core loss. A history-dependent fit may be used.",
    "source": "Transformer core-loss extension",
    "lesson": "transformer.html"
  },
  {
    "id": "im-supply",
    "topic": "Induction machine",
    "title": "Balanced three-phase supply",
    "tex": "v_{ks}=\\sqrt{2/3}\\,V_{LL,\\mathrm{rms}}\\cos(\\omega_s t+\\alpha_k),\\quad \\boldsymbol\\alpha=(0,-2\\pi/3,2\\pi/3)",
    "symbols": "VLL,rms line RMS volts, α phase offsets",
    "meaning": "This conversion gives phase-peak voltage from line RMS for a balanced supply.",
    "source": "Balanced three-phase excitation",
    "lesson": "induction.html"
  },
  {
    "id": "im-self-L",
    "topic": "Induction machine",
    "title": "Symmetric phase self and mutual inductance",
    "tex": "L_{kk}=L_{\\ell s}+L_{ms},\\quad L_{kj}=-L_{ms}/2\\quad (j\\ne k),\\quad L_m=\\tfrac32 L_{ms}",
    "symbols": "all inductances H",
    "meaning": "The mutual factor is the cosine of 120 electrical degrees in the sinusoidal-winding model.",
    "source": "Module 4 pp. 7–8",
    "lesson": "induction.html"
  },
  {
    "id": "im-sr-mutual",
    "topic": "Induction machine",
    "title": "Position-dependent rotor–stator coupling",
    "tex": "[\\mathbf L'_{sr}]_{kj}=L_{ms}\\cos(\\theta_r+\\alpha_k-\\alpha_j),\\quad \\mathbf L=\\begin{bmatrix}\\mathbf L_s&\\mathbf L'_{sr}\\\\(\\mathbf L'_{sr})^\\mathsf T&\\mathbf L_r'\\end{bmatrix}",
    "symbols": "θᵣ rotor electrical rad, L H",
    "meaning": "The relative winding angle changes the mutual coupling. The two off-diagonal blocks express reciprocity.",
    "source": "Module 4 pp. 6–9",
    "lesson": "induction.html"
  },
  {
    "id": "im-abc-torque",
    "topic": "Induction machine",
    "title": "Torque from relative winding position",
    "tex": "T_e=p\\,\\mathbf i_s^\\mathsf T\\frac{\\partial\\mathbf L'_{sr}}{\\partial\\theta_r}\\mathbf i'_r",
    "symbols": "p pole pairs, i A, L H, θᵣ electrical rad",
    "meaning": "The factor p converts a derivative with respect to electrical angle into mechanical torque.",
    "source": "Module 4 p. 9",
    "lesson": "induction.html"
  },
  {
    "id": "im-inv-park",
    "topic": "Induction machine",
    "title": "Reconstruct phases from qd0",
    "tex": "x_k=x_q\\cos(\\gamma+\\alpha_k)+x_d\\sin(\\gamma+\\alpha_k)+x_0,\\qquad x_0=(x_a+x_b+x_c)/3",
    "symbols": "x any voltage, current, or linkage component",
    "meaning": "The same phase currents must be recovered from different frames when each run uses the corresponding angle.",
    "source": "Module 4 pp. 11, 17",
    "lesson": "induction.html"
  },
  {
    "id": "im-park-derivative",
    "topic": "Induction machine",
    "title": "Reference-frame derivative",
    "tex": "\\frac d{dt}(\\mathbf K\\boldsymbol\\lambda)=\\mathbf K\\dot{\\boldsymbol\\lambda}+\\dot{\\mathbf K}\\mathbf K^{-1}\\boldsymbol\\lambda_{qd0}",
    "symbols": "K Park transform, λ linkage",
    "meaning": "The derivative of the rotating basis produces the cross-axis speed-voltage terms.",
    "source": "Module 4 pp. 10–13",
    "lesson": "induction.html"
  },
  {
    "id": "im-leakage-m",
    "topic": "Induction machine",
    "title": "Shared magnetizing linkage on each axis",
    "tex": "\\lambda_{\\eta s}=L_{\\ell s}i_{\\eta s}+\\lambda_{m\\eta},\\quad\\lambda'_{\\eta r}=L'_{\\ell r}i'_{\\eta r}+\\lambda_{m\\eta},\\quad\\lambda_{m\\eta}=L_m(i_{\\eta s}+i'_{\\eta r}),\\quad\\eta\\in\\{q,d\\}",
    "symbols": "λ Wb-turn, i A, L H",
    "meaning": "Each axis has the same common-linkage structure as the two-winding transformer.",
    "source": "Module 4 pp. 12–15",
    "lesson": "induction.html"
  },
  {
    "id": "im-current-recovery",
    "topic": "Induction machine",
    "title": "Recover magnetizing flux and winding current",
    "tex": "L_a=\\left(L_m^{-1}+L_{\\ell s}^{-1}+(L'_{\\ell r})^{-1}\\right)^{-1},\\quad\\lambda_{m\\eta}=L_a\\left(\\frac{\\lambda_{\\eta s}}{L_{\\ell s}}+\\frac{\\lambda'_{\\eta r}}{L'_{\\ell r}}\\right),\\quad i_{\\eta s}=\\frac{\\lambda_{\\eta s}-\\lambda_{m\\eta}}{L_{\\ell s}}",
    "symbols": "Lₐ parallel inductance H, η q or d",
    "meaning": "The magnetizing linkage can be recovered algebraically from the winding states.",
    "source": "Module 4 p. 15",
    "lesson": "induction.html"
  },
  {
    "id": "im-scaled-flux",
    "topic": "Induction machine",
    "title": "Physical and scaled flux linkage",
    "tex": "\\psi=\\omega_b\\lambda,\\quad X=\\omega_bL,\\quad\\dot\\psi_{qs}=\\omega_b(v_{qs}-r_si_{qs})-\\omega\\psi_{ds}",
    "symbols": "ψ V, λ Wb-turn, X Ω, ωᵦ rad/s",
    "meaning": "This is dimensional rescaling. Per-unit normalization separately divides by the appropriate base.",
    "source": "Module 4 pp. 14–15",
    "lesson": "induction.html"
  },
  {
    "id": "im-powers",
    "topic": "Induction machine",
    "title": "Balanced active and reactive power",
    "tex": "P_s=\\tfrac32(v_{qs}i_{qs}+v_{ds}i_{ds}),\\qquad Q_s=\\tfrac32(v_{qs}i_{ds}-v_{ds}i_{qs})",
    "symbols": "P W, Q var, qd variables in phase-peak units",
    "meaning": "Active power is a dot product. The reactive sign follows the course’s positive-sine d-axis.",
    "source": "Derived from Module 4, pp. 10–11",
    "lesson": "induction.html"
  },
  {
    "id": "im-ag-power",
    "topic": "Induction machine",
    "title": "Rotor branch and air-gap power",
    "tex": "Z'_r=r'_r/s+jX'_{\\ell r},\\quad P_{\\mathrm{ag}}=3|I'_r|^2r'_r/s,\\quad P_{\\mathrm{Cu},r}=sP_{\\mathrm{ag}},\\quad P_{\\mathrm{conv}}=(1-s)P_{\\mathrm{ag}}",
    "symbols": "s slip, I′ᵣ phase RMS A, P W",
    "meaning": "Sinusoidal steady state with referred rotor quantities. At zero slip use the open-branch limit.",
    "source": "Induction-machine energy balance",
    "lesson": "induction.html"
  },
  {
    "id": "im-thevenin-torque",
    "topic": "Induction machine",
    "title": "Thevenin torque–slip characteristic",
    "tex": "T_e=\\frac{3|V_{\\mathrm{th}}|^2(r'_r/s)}{\\omega_{m,\\mathrm{syn}}[(R_{\\mathrm{th}}+r'_r/s)^2+(X_{\\mathrm{th}}+X'_{\\ell r})^2]}",
    "symbols": "Vₜₕ phase RMS V, R/X Ω, ωm,syn mechanical rad/s",
    "meaning": "Use s=1 for starting torque. Peak torque is found with the maximum-torque condition.",
    "source": "Thevenin equivalent-circuit derivation",
    "lesson": "induction.html"
  },
  {
    "id": "im-peak-torque",
    "topic": "Induction machine",
    "title": "Maximum-torque slip",
    "tex": "s_{\\max}=\\frac{r'_r}{\\sqrt{R_{\\mathrm{th}}^2+(X_{\\mathrm{th}}+X'_{\\ell r})^2}},\\qquad r'_{\\mathrm{ext}}=\\sqrt{R_{\\mathrm{th}}^2+(X_{\\mathrm{th}}+X'_{\\ell r})^2}-r'_r",
    "symbols": "resistances and reactances Ω",
    "meaning": "A nonnegative referred external resistance of this value moves maximum torque to standstill.",
    "source": "Maximum-torque condition from the Thevenin equivalent",
    "lesson": "induction.html"
  },
  {
    "id": "im-double-cage",
    "topic": "Induction machine",
    "title": "Double-cage effective branch",
    "tex": "Z'_{\\mathrm{eff}}=\\left[\\left(r'_o/s+jX'_o\\right)^{-1}+\\left(r'_i/s+jX'_i\\right)^{-1}\\right]^{-1}",
    "symbols": "o outer cage, i inner cage, r and X Ω",
    "meaning": "The cage current split and effective branch impedance vary with slip.",
    "source": "Double-cage equivalent circuit",
    "lesson": "induction.html"
  },
  {
    "id": "im-saturation",
    "topic": "Induction machine",
    "title": "Main-flux saturation projection",
    "tex": "\\rho=\\sqrt{\\lambda_{mq}^2+\\lambda_{md}^2},\\qquad\\Delta\\boldsymbol\\lambda_m=\\frac{\\Delta\\rho(\\rho)}{\\rho}\\begin{bmatrix}\\lambda_{mq}\\\\\\lambda_{md}\\end{bmatrix}",
    "symbols": "ρ main linkage magnitude, Δρ flux deficit",
    "meaning": "In the symmetric main-flux model, apply the correction in the direction of the resultant magnetizing flux. The correction is zero at zero flux.",
    "source": "Module 4 pp. 17–18",
    "lesson": "induction.html"
  },
  {
    "id": "sm-rotor-angle",
    "topic": "Synchronous machine",
    "title": "Angle relative to the synchronous reference",
    "tex": "\\delta_r=\\theta_r-\\theta_s,\\qquad \\dot\\delta_r=\\omega_r-\\omega_s",
    "symbols": "δᵣ electrical rad, ω electrical rad/s",
    "meaning": "The rotor field leads the synchronous reference for positive angle in the generator convention.",
    "source": "Module 5 pp. 10–11, 25",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-field-flux",
    "topic": "Synchronous machine",
    "title": "D-axis field and damper linkages",
    "tex": "\\lambda_d=L_{\\ell s}i_d+\\lambda_{md},\\ \\lambda'_{fd}=L'_{\\ell fd}i'_{fd}+\\lambda_{md},\\ \\lambda'_{kd}=L'_{\\ell kd}i'_{kd}+\\lambda_{md},\\ \\lambda_{md}=L_{md}(i_d+i'_{fd}+i'_{kd})",
    "symbols": "fd field, kd d-axis damper, λ Wb-turn",
    "meaning": "All three branches share one main linkage. Currents are inward for this winding convention.",
    "source": "Module 5 pp. 22–24, 27–29",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-q-dampers",
    "topic": "Synchronous machine",
    "title": "Q-axis shorted damper linkages",
    "tex": "\\lambda_q=L_{\\ell s}i_q+\\lambda_{mq},\\quad\\lambda'_{kq,j}=L'_{\\ell kq,j}i'_{kq,j}+\\lambda_{mq},\\quad\\lambda_{mq}=L_{mq}\\left(i_q+\\sum_j i'_{kq,j}\\right)",
    "symbols": "kq,j q-axis damper circuit, λ Wb-turn",
    "meaning": "Multiple shorted q-axis damper windings can share the same main linkage.",
    "source": "Module 5 pp. 16, 23–24, 27–29",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-winding-laws",
    "topic": "Synchronous machine",
    "title": "Wound-field rotor-frame voltage laws",
    "tex": "\\begin{aligned}\\dot\\lambda_q&=v_q-r_si_q-\\omega_r\\lambda_d\\\\\\dot\\lambda_d&=v_d-r_si_d+\\omega_r\\lambda_q\\\\\\dot\\lambda'_{fd}&=v'_{fd}-r'_{fd}i'_{fd}\\\\\\dot\\lambda'_{k,j}&=-r'_{k,j}i'_{k,j}\\end{aligned}",
    "symbols": "r Ω, λ Wb-turn, v V",
    "meaning": "There is no speed-voltage term in rotor windings expressed in rotor coordinates. A shorted damper has zero applied voltage.",
    "source": "Module 5 pp. 21, 24, 27–29",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-pu-bases",
    "topic": "Synchronous machine",
    "title": "Three-phase per-unit bases",
    "tex": "V_{b,\\phi,\\mathrm{pk}}=\\sqrt{2/3}\\,V_{LL,b,\\mathrm{rms}},\\quad I_{b,\\phi,\\mathrm{pk}}=\\frac{\\sqrt2 S_b}{\\sqrt3V_{LL,b,\\mathrm{rms}}},\\quad Z_b=V_b/I_b,\\quad T_b=S_b/\\omega_{m,b}",
    "symbols": "Sᵦ three-phase VA, Vᵦ volts, Iᵦ amps",
    "meaning": "Consistent phase-peak definitions satisfy Sᵦ = 3VᵦIᵦ/2.",
    "source": "Module 5 pp. 25–27",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-transient-emf",
    "topic": "Synchronous machine",
    "title": "Transient reactance and pre-fault EMF",
    "tex": "x'_d=x_d-\\frac{x_{md}^2}{x_{md}+x'_{\\ell fd}},\\quad I_{d0}=(E_{xfd}-V_s\\cos\\delta_0)/x_d,\\quad E'_q=E_{xfd}-(x_d-x'_d)I_{d0}",
    "symbols": "x, E, V, I in per unit, Iᵈ₀ outward generator current",
    "meaning": "Compute the initial transient EMF from the pre-fault solution and hold it in the ATTAC approximation.",
    "source": "Module 5 pp. 31–32",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-area-closed",
    "topic": "Synchronous machine",
    "title": "Analytically integrated ATTAC areas",
    "tex": "T_m(\\delta_u-\\delta_0)=a'(\\cos\\delta_c-\\cos\\delta_u)+\\tfrac12 b'(\\cos2\\delta_c-\\cos2\\delta_u)",
    "symbols": "a′ and b′ sine coefficients of ATTAC, δ electrical radians",
    "meaning": "Apply for zero torque during a terminal fault and restoration of the original post-fault bus.",
    "source": "Integration of the equal-area expression in Module 5, pp. 32–34",
    "lesson": "synchronous.html"
  },
  {
    "id": "cv-pole-volts",
    "topic": "Converters",
    "title": "Two-level pole and phase voltages",
    "tex": "v_{kg}=S_kV_{\\mathrm{dc}},\\quad v_{kn}=V_{\\mathrm{dc}}\\!\\left(S_k-\\frac{S_a+S_b+S_c}{3}\\right),\\quad v_{ab}=V_{\\mathrm{dc}}(S_a-S_b)",
    "symbols": "S upper switch boolean, g negative bus, n floating neutral",
    "meaning": "For an ideal three-wire load remove the mean pole voltage to obtain balanced phase-to-neutral voltages.",
    "source": "Module 6 pp. 3–6",
    "lesson": "drives.html"
  },
  {
    "id": "cv-six-step",
    "topic": "Converters",
    "title": "Six-step gated bridge",
    "tex": "S_k=\\mathbf{1}_{\\{\\cos(\\theta_c+\\alpha_k)\\ge0\\}},\\quad \\widehat V_{\\phi,1}=2V_{\\mathrm{dc}}/\\pi",
    "symbols": "θ converter electrical rad, V̂ phase fundamental peak",
    "meaning": "The pole square wave’s first Fourier coefficient gives the phase fundamental after removal of common-mode voltage.",
    "source": "Module 6 pp. 6–9, Module 8 pp. 6–8",
    "lesson": "drives.html"
  },
  {
    "id": "cv-bridge-power",
    "topic": "Converters",
    "title": "Instantaneous lossless bridge balance",
    "tex": "p_{\\mathrm{ac}}=\\sum_k v_{kn}i_k=V_{\\mathrm{dc}}\\sum_k S_ki_k,\\qquad i_{\\mathrm{dc}}=\\sum_k S_ki_k",
    "symbols": "p W, current A, voltage V",
    "meaning": "Common-mode voltage cancels from total phase power when phase currents sum to zero.",
    "source": "Module 6 p. 11",
    "lesson": "drives.html"
  },
  {
    "id": "cv-duty",
    "topic": "Converters",
    "title": "Carrier PWM duty and fast average",
    "tex": "D_k=\\frac{t_{\\mathrm{on},k}}{T_{\\mathrm{sw}}}=\\frac{1+m_k}{2},\\quad \\bar v_{kg}=D_kV_{\\mathrm{dc}},\\quad m_f=f_{\\mathrm{sw}}/f_1",
    "symbols": "D duty, m normalized modulation, frequencies in Hz",
    "meaning": "For a centered carrier over ±1, |m|≤1 is the linear range. Fast averaging omits individual switch transitions.",
    "source": "Module 6 pp. 12–15",
    "lesson": "drives.html"
  },
  {
    "id": "cv-thi",
    "topic": "Converters",
    "title": "Third-harmonic injection",
    "tex": "m_k=m_1[\\sin(\\theta_c+\\alpha_k)+\\tfrac16\\sin(3\\theta_c)],\\quad m_{1,\\max}=2/\\sqrt3",
    "symbols": "m₁ modulation index, θ electrical rad",
    "meaning": "The common third harmonic disappears in line-to-line voltages while permitting a larger fundamental command.",
    "source": "Module 6 pp. 17–19",
    "lesson": "drives.html"
  },
  {
    "id": "cv-space-vector",
    "topic": "Converters",
    "title": "Space-vector synthesis",
    "tex": "\\underline v=\\frac23V_{\\mathrm{dc}}(S_a+aS_b+a^2S_c),\\quad a=e^{j2\\pi/3},\\quad \\underline v^\\star T_{\\mathrm{sw}}=\\underline v_1T_1+\\underline v_2T_2",
    "symbols": "T1,T2 active-vector dwell seconds",
    "meaning": "Average adjacent active vectors over one switching period. Zero-vector residence contributes no average αβ voltage.",
    "source": "Module 6 pp. 19–23",
    "lesson": "drives.html"
  },
  {
    "id": "cv-dwell",
    "topic": "Converters",
    "title": "Adjacent-vector dwell times",
    "tex": "T_1=\\frac{\\sqrt3|\\underline v^\\star|}{V_{\\mathrm{dc}}}T_{\\mathrm{sw}}\\sin(\\pi/3-\\gamma),\\quad T_2=\\frac{\\sqrt3|\\underline v^\\star|}{V_{\\mathrm{dc}}}T_{\\mathrm{sw}}\\sin\\gamma,\\quad T_0=T_{\\mathrm{sw}}-T_1-T_2",
    "symbols": "γ angle within one 60° sector, T seconds",
    "meaning": "The dwell times must remain nonnegative inside the corresponding linear hexagon.",
    "source": "Module 6 pp. 20–26",
    "lesson": "drives.html"
  },
  {
    "id": "dr-vf-comp",
    "topic": "Drives",
    "title": "Resistive-drop and slip compensation",
    "tex": "\\underline v_s^\\star=r_s\\underline i_s+\\underline v_{\\mathrm{ag}}^\\star,\\quad T_e\\approx K_{\\mathrm{tw}}(\\omega_s-\\omega_r),\\quad \\omega_s^\\star\\approx p\\omega_m^\\star+T_e^\\star/K_{\\mathrm{tw}}",
    "symbols": "v volts, Ktw near-synchronous torque/slip-speed slope",
    "meaning": "Stator drop compensation matters at low speed. The linear slip formula assumes operation near synchronous speed at the intended flux.",
    "source": "Module 7 pp. 4–7",
    "lesson": "drives.html"
  },
  {
    "id": "dr-compressor",
    "topic": "Drives",
    "title": "Compressor mechanical load",
    "tex": "T_L=T_b[0.2+0.8(\\omega_m/\\omega_{m,b})^2]",
    "symbols": "Tᵦ base torque N·m, ωm mechanical rad/s, ωm,b synchronous mechanical base speed",
    "meaning": "For a four-pole machine, the mechanical base speed is half the electrical base speed.",
    "source": "Representative quadratic compressor load",
    "lesson": "drives.html"
  },
  {
    "id": "dr-flux-buildup",
    "topic": "Drives",
    "title": "Rotor flux buildup",
    "tex": "\\tau_r=L'_r/r'_r,\\qquad \\tau_r\\dot\\lambda'_{dr}+\\lambda'_{dr}=L_m i_{ds}",
    "symbols": "τᵣ s, λ Wb-turn",
    "meaning": "Rotor field orientation retains the first-order rotor-flux transient. This relation uses alignment with the d-axis.",
    "source": "Module 7 pp. 13–15, 18–21",
    "lesson": "drives.html"
  },
  {
    "id": "dr-rotor-angle",
    "topic": "Drives",
    "title": "Indirect orientation angle",
    "tex": "\\omega_{\\mathrm{sl}}^\\star=L_m i^\\star_{qs}/(\\tau_r\\lambda_{dr}^{\\prime\\star}),\\qquad\\dot\\theta_e^\\star=p\\omega_m+\\omega_{\\mathrm{sl}}^\\star",
    "symbols": "ωsl electrical rad/s, θe electrical rad",
    "meaning": "A rotor resistance error changes the estimated angle and weakens the torque/flux decoupling.",
    "source": "Module 7 pp. 18–22",
    "lesson": "drives.html"
  },
  {
    "id": "dr-pi-current",
    "topic": "Drives",
    "title": "Decoupled current control",
    "tex": "v_q^\\star=u_q+\\omega_e\\lambda_d,\\quad v_d^\\star=u_d-\\omega_e\\lambda_q,\\quad G_i(s)\\approx\\frac1{L_\\sigma s+R_{\\mathrm{eq}}}",
    "symbols": "u PI output V, Lσ effective leakage H, Rₑq Ω",
    "meaning": "Compensating speed-voltage terms yields a first-order approximation when model parameters match.",
    "source": "Module 7 pp. 23–26",
    "lesson": "drives.html"
  },
  {
    "id": "dr-hysteresis",
    "topic": "Drives",
    "title": "Phase-current hysteresis law",
    "tex": "e_k=i_k^\\star-i_k,\\qquad S_k^+=\\begin{cases}1&e_k>h\\\\0&e_k<-h\\\\S_k&|e_k|\\le h\\end{cases}",
    "symbols": "e phase current error A, h half-width A",
    "meaning": "The switch holds its last state in-band. Sampling and the voltage-dependent current slope determine actual switching frequency.",
    "source": "Module 6 pp. 31–34",
    "lesson": "drives.html"
  },
  {
    "id": "dr-dtc",
    "topic": "Drives",
    "title": "Direct torque and flux estimator",
    "tex": "\\boldsymbol\\lambda_s(t)=\\boldsymbol\\lambda_s(0)+\\int_0^t(\\mathbf v_s-r_s\\mathbf i_s)\\,d\\tau,\\quad T_e=\\tfrac32p(\\lambda_{ds}i_{qs}-\\lambda_{qs}i_{ds})",
    "symbols": "stationary frame, λ Wb-turn, v V, i A",
    "meaning": "The estimator feeds the torque and flux hysteresis decisions. Resistance and voltage bias are especially important at low speed.",
    "source": "Module 7 pp. 27–28",
    "lesson": "drives.html"
  },
  {
    "id": "dc-phase-emf",
    "topic": "Brushless DC",
    "title": "PM phase-domain voltage and back EMF",
    "tex": "\\mathbf v_s=r_s\\mathbf i_s+\\dot{\\boldsymbol\\lambda}_s,\\quad\\boldsymbol\\lambda_s=\\mathbf L_s(\\theta_r)\\mathbf i_s+\\boldsymbol\\lambda_{\\mathrm{PM}}(\\theta_r),\\quad\\mathbf e_{\\mathrm{PM}}=\\omega_r\\frac{\\partial\\boldsymbol\\lambda_{\\mathrm{PM}}}{\\partial\\theta_r}",
    "symbols": "θr electrical radians, λ Wb-turn, back EMF V",
    "meaning": "Phase back EMF follows the angular derivative of magnet flux. Angle-dependent inductance adds a reluctance contribution.",
    "source": "Module 8 pp. 12–14",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-hall-logic",
    "topic": "Brushless DC",
    "title": "Hall commutation and electrical sectors",
    "tex": "H_k=\\mathbf 1_{\\{\\cos(\\theta_r+\\varphi_v+\\alpha_k)\\ge0\\}},\\qquad \\Delta\\theta_{\\mathrm{sector}}=\\pi/3",
    "symbols": "H Hall command, φv advance in electrical rad",
    "meaning": "The 180° bridge uses complementary leg commands. The 120° decoder leaves one phase open in each ideal sector.",
    "source": "Module 8 pp. 5–11",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-avg-180",
    "topic": "Brushless DC",
    "title": "Average model for 180° commutation",
    "tex": "V=2D V_{\\mathrm{dc}}/\\pi,\\qquad v_q=V\\cos\\varphi_v,\\qquad v_d=-V\\sin\\varphi_v",
    "symbols": "V fundamental phase peak V, D ideal applied duty",
    "meaning": "Retains the rotor-frame fundamental, suppressing switch-frequency detail. The negative sign follows the positive-sine d-axis convention.",
    "source": "Module 8 pp. 7–9, 14–15",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-two-conducting",
    "topic": "Brushless DC",
    "title": "Ideal 120° conducting phase pair",
    "tex": "i_u=i,\\quad i_v=-i,\\quad i_w=0,\\qquad p_{\\mathrm{em}}=(e_u-e_v)i,\\quad T_e=p_{\\mathrm{em}}/\\omega_m",
    "symbols": "u,v conducting phases, w open phase",
    "meaning": "Assumes no current overlap. At zero speed compute torque from linkage derivatives rather than divide by zero.",
    "source": "Module 8 pp. 9–13",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-shaft-friction",
    "topic": "Brushless DC",
    "title": "Coulomb-friction smoothing",
    "tex": "J\\dot\\omega_m=T_e-T_L-T_f\\,\\operatorname{sat}(\\omega_m/\\omega_f,-1,1),\\qquad \\dot\\theta_r=p\\omega_m",
    "symbols": "J kg·m², Tₑ/TL/Tf N·m, ωf rad/s",
    "meaning": "A small linear band regularizes the sign change in Coulomb friction around standstill.",
    "source": "Regularized shaft friction model",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-ss-torque",
    "topic": "Brushless DC",
    "title": "Steady-state brushless DC torque–speed law",
    "tex": "T_e=K_T\\frac{r_s(v_q-\\omega_r\\lambda'_m)-\\omega_rL_sv_d}{r_s^2+(\\omega_rL_s)^2}",
    "symbols": "r Ω, ω electrical rad/s, voltage V",
    "meaning": "Round-rotor fundamental model with the qd current derivatives set to zero and fixed applied voltage.",
    "source": "Module 8 pp. 15–17",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-mtpv",
    "topic": "Brushless DC",
    "title": "Maximum torque per voltage angle",
    "tex": "\\varphi_{v,\\mathrm{MTPV}}=\\tan^{-1}\\!\\left(\\frac{\\omega_r L_s}{r_s}\\right)",
    "symbols": "φ voltage advance, ωr electrical rad/s",
    "meaning": "The result maximizes steady round-rotor torque over voltage angle at a fixed voltage magnitude and speed.",
    "source": "Module 8 p. 17",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-mtpa",
    "topic": "Brushless DC",
    "title": "Maximum torque per ampere for round rotor",
    "tex": "i_d=0,\\quad v_q=r_si_q+\\omega_r\\lambda'_m,\\quad v_d=-\\omega_rL_qi_q,\\quad \\varphi_v=\\operatorname{atan2}(-v_d,v_q)",
    "symbols": "i A, ω electrical rad/s, φ electrical radians",
    "meaning": "At fixed current magnitude an equal-axis machine maximizes torque by assigning current to q. The required voltage angle differs from the fixed-voltage optimum.",
    "source": "Module 8 p. 17",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-lin-tf",
    "topic": "Brushless DC",
    "title": "Small-signal voltage-to-torque transfer",
    "tex": "\\Delta\\dot x=A\\Delta x+B\\Delta V_{\\mathrm{dc}},\\quad H(s)=C(sI-A)^{-1}B+D",
    "symbols": "A Jacobian, H incremental N·m/V",
    "meaning": "Use the specified load and speed equilibrium. Changing the operating point moves the poles and zeros.",
    "source": "Small-signal linearization of the averaged motor equations",
    "lesson": "bldc.html"
  },
  {
    "id": "nm-rk4-region",
    "topic": "Numerical methods",
    "title": "Classical RK4 amplification factor",
    "tex": "R(z)=1+z+z^2/2+z^3/6+z^4/24,\\quad |R(h\\lambda)|<1",
    "symbols": "h step s, λ eigenvalue s⁻¹",
    "meaning": "An unstable numerical step can amplify modes of a physically stable model.",
    "source": "Classical RK4 stability polynomial",
    "lesson": "labs.html"
  },
  {
    "id": "nm-trapezoidal",
    "topic": "Numerical methods",
    "title": "Implicit trapezoidal amplification",
    "tex": "R(z)=\\frac{1+z/2}{1-z/2}",
    "symbols": "z = hλ",
    "meaning": "Left-half-plane test modes are stable, but the fastest modes can be weakly damped by the algorithm. This is the test amplification factor, not a complete description of ode23t.",
    "source": "Implicit trapezoidal stability derivation",
    "lesson": "labs.html"
  },
  {
    "id": "nm-least-squares",
    "topic": "Numerical methods",
    "title": "Least squares and local identifiability",
    "tex": "\\widehat p=\\arg\\min_p\\sum_k\\|W[y_k-y_{\\mathrm{model}}(t_k;p)]\\|^2,\\quad S_{kj}\\approx\\frac{y(t_k;p+\\epsilon_je_j)-y(t_k;p)}{\\epsilon_j}",
    "symbols": "p parameter vector, S sensitivity, W scale or weights",
    "meaning": "The normalized least-squares objective compares simulated and recorded waveforms.",
    "source": "Normalized waveform least-squares formulation",
    "lesson": "labs.html"
  },
  {
    "id": "im-shaft-fan",
    "topic": "Induction machine",
    "title": "Fan or pump shaft loading",
    "tex": "J=J_{\\mathrm{rotor}}+J_{\\mathrm{load}},\\qquad J\\dot\\omega_m=T_e-T_L(\\omega_m),\\qquad T_L\\approx K\\omega_m|\\omega_m|",
    "symbols": "J kg·m², ωₘ mechanical rad/s, K load coefficient",
    "meaning": "A single rigid shaft adds machine and load inertia. The quadratic signed approximation represents a common aerodynamic load.",
    "source": "Module 4 slide 9, p. 5",
    "lesson": "induction.html"
  },
  {
    "id": "im-referred-rotor",
    "topic": "Induction machine",
    "title": "Rotor variables referred to the stator",
    "tex": "a=N_s/N_r,\\quad \\mathbf v'_r=a\\mathbf v_r,\\quad \\boldsymbol\\lambda'_r=a\\boldsymbol\\lambda_r,\\quad \\mathbf i'_r=\\mathbf i_r/a,\\quad r'_r=a^2r_r",
    "symbols": "Nₛ,Nᵣ equivalent stator and rotor turns, r Ω",
    "meaning": "The turns-ratio map preserves power and scales rotor leakage inductance by a².",
    "source": "Module 4 p. 10",
    "lesson": "induction.html"
  },
  {
    "id": "im-x-axis",
    "topic": "Induction machine",
    "title": "Leakage reactance current equation",
    "tex": "\\psi_{ms}=X_a\\left(\\frac{\\psi_s}{X_{\\ell s}}+\\frac{\\psi'_r}{X'_{\\ell r}}\\right),\\quad i_s=\\frac{\\psi_s-\\psi_{ms}}{X_{\\ell s}},\\quad i'_r=\\frac{\\psi'_r-\\psi_{ms}}{X'_{\\ell r}}",
    "symbols": "ψ V, X Ω, i A, one q or d axis",
    "meaning": "The source block integrates ψ and solves the reactance network algebraically. It is the same operation as the H-based form, with all inductances and linkages scaled by ωb.",
    "source": "Module 4 p. 15",
    "lesson": "induction.html"
  },
  {
    "id": "im-zero-seq",
    "topic": "Induction machine",
    "title": "Zero-sequence leakage circuit",
    "tex": "\\lambda_{0s}=L_{\\ell s}i_{0s},\\quad v_{0s}=r_si_{0s}+\\dot\\lambda_{0s},\\quad \\lambda'_{0r}=L'_{\\ell r}i'_{0r}",
    "symbols": "λ Wb-turn, L H, voltage V, i A",
    "meaning": "Balanced three-phase fundamental windings do not couple through the zero-sequence channel in this model.",
    "source": "Module 4 pp. 12–15",
    "lesson": "induction.html"
  },
  {
    "id": "sm-field-normalize",
    "topic": "Synchronous machine",
    "title": "Normalized field excitation",
    "tex": "e'_{xfd}=x_{md}\\frac{v'_{fd}}{r'_{fd}},\\qquad\n\\dot\\psi'_{fd}=\\omega_b\\left[-r'_{fd}i'_{fd}+\\frac{r'_{fd}}{x_{md}}e'_{xfd}\\right]",
    "symbols": "e′xfd normalized excitation, xₘd magnetizing reactance, r′fd field resistance",
    "meaning": "The expression introduces the standardized excitation variable into the field state equation. At steady state i′fd=v′fd/r′fd.",
    "source": "Module 5 slide 57, p. 28",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-axis-xa",
    "topic": "Synchronous machine",
    "title": "Algebraic main flux in the pu rotor model",
    "tex": "\\begin{aligned}\nx_{aq}^{-1}&=x_{\\ell s}^{-1}+(x'_{\\ell kq1})^{-1}+(x'_{\\ell kq2})^{-1}+x_{mq}^{-1}\\\\\n\\psi_{mq}&=x_{aq}\\left(\\frac{\\psi_{qs}}{x_{\\ell s}}+\\frac{\\psi'_{kq1}}{x'_{\\ell kq1}}+\\frac{\\psi'_{kq2}}{x'_{\\ell kq2}}\\right)\\\\\nx_{ad}^{-1}&=x_{\\ell s}^{-1}+(x'_{\\ell fd})^{-1}+(x'_{\\ell kd})^{-1}+x_{md}^{-1}\\\\\n\\psi_{md}&=x_{ad}\\left(\\frac{\\psi_{ds}}{x_{\\ell s}}+\\frac{\\psi'_{fd}}{x'_{\\ell fd}}+\\frac{\\psi'_{kd}}{x'_{\\ell kd}}\\right)\n\\end{aligned}",
    "symbols": "x leakage and magnetizing reactances, ψ scaled linkages",
    "meaning": "Saliency and different rotor winding sets allow the direct and quadrature parallel reactances to differ.",
    "source": "Module 5 slide 59, p. 29",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-field-idle",
    "topic": "Synchronous machine",
    "title": "Idle rotor-frame initialization",
    "tex": "i_d=i_q=i'_{kd}=i'_{kq,j}=0,\\quad i'_{fd}=e'_{xfd}/x_{md},\\quad \\psi_{ds}=\\psi'_{kd}=e'_{xfd},\\qquad \\psi'_{fd}=(1+x'_{\\ell fd}/x_{md})e'_{xfd}",
    "symbols": "all quantities use the module’s pu convention",
    "meaning": "Assumes synchronous no-load steady state and no damper currents. Adjust the initial solve for a loaded operating point.",
    "source": "Module 5 slide 60, p. 29",
    "lesson": "synchronous.html"
  },
  {
    "id": "sm-salient-torque",
    "topic": "Synchronous machine",
    "title": "Field and reluctance torque terms",
    "tex": "T_e=\\tfrac32p(\\lambda_d i_q-\\lambda_q i_d)=\\tfrac32p[\\lambda_{\\mathrm{field}}i_q+(L_d-L_q)i_d i_q]",
    "symbols": "p pole pairs, λ Wb-turn, Tₑ N·m",
    "meaning": "The reduced expression neglects damper contributions. Its reluctance torque vanishes when Ld=Lq.",
    "source": "Module 5 p. 25",
    "lesson": "synchronous.html"
  },
  {
    "id": "cv-fast-average",
    "topic": "Converters",
    "title": "Converter-frame fast average",
    "tex": "\\bar f(t)=\\frac1{T_{\\mathrm{sw}}}\\int_{t-T_{\\mathrm{sw}}}^{t}f(\\tau)\\,d\\tau,\\quad \\bar v_q^c=2V_{\\mathrm{dc}}/\\pi,\\quad \\bar v_d^c=0",
    "symbols": "Tsw average window, superscript c converter frame, Vdc volts",
    "meaning": "The second and third expressions give the six-step fundamental equivalent when converter axes align with the commanded voltage.",
    "source": "Module 6 slide 20, p. 10",
    "lesson": "drives.html"
  },
  {
    "id": "cv-svm-time",
    "topic": "Converters",
    "title": "SVM symmetric switching instants",
    "tex": "t_A=\\frac{T_{\\mathrm{sw}}-t_\\beta-t_\\gamma}{2},\\qquad t_B=t_A+t_\\beta,\\qquad t_C=t_B+t_\\gamma",
    "symbols": "tβ,tγ active-vector dwell times, Tsw seconds",
    "meaning": "Distribute the unused dwell equally at each end of the selected switching interval.",
    "source": "Module 6 slide 47, p. 23",
    "lesson": "drives.html"
  },
  {
    "id": "cv-svm-sector-qd",
    "topic": "Converters",
    "title": "SVM sector selection in qd",
    "tex": "\\theta_c=\\operatorname{mod}\\Bigl(\\operatorname{atan2}(-m_d^{**},m_q^{**}),2\\pi\\Bigr),\\qquad k=1+\\left\\lfloor\\frac{3\\theta_c}{\\pi}\\right\\rfloor",
    "symbols": "mq, md commanded modulation, θc converter electrical angle",
    "meaning": "This half-open interval indexing selects sectors 1 through 6. At exact boundaries choose either adjacent sector consistently.",
    "source": "Module 6 slide 44, p. 22",
    "lesson": "drives.html"
  },
  {
    "id": "cv-svm-matrix",
    "topic": "Converters",
    "title": "Active-vector time calculation in qd",
    "tex": "\\begin{bmatrix}T_{\\mathrm{sw}}m_q^{**}\\\\T_{\\mathrm{sw}}m_d^{**}\\end{bmatrix}=\\begin{bmatrix}M_q(S_\\beta)&M_q(S_\\gamma)\\\\M_d(S_\\beta)&M_d(S_\\gamma)\\end{bmatrix}\\begin{bmatrix}t_\\beta\\\\t_\\gamma\\end{bmatrix}",
    "symbols": "M_q,M_d switching-state vector coordinates, Tsw seconds",
    "meaning": "Invert the two active-vector columns to determine dwell times. The zero states contribute no qd fundamental.",
    "source": "Module 6 slide 46, p. 23",
    "lesson": "drives.html"
  },
  {
    "id": "dr-constant-slip-torque",
    "topic": "Drives",
    "title": "Current-source constant-slip torque and current demand",
    "tex": "\\begin{aligned}\nT_e&=3p\\frac{\\omega_{\\mathrm{sl}}L_m^2r'_r I_s^2}{(r'_r)^2+\\omega_{\\mathrm{sl}}^2(L'_r)^2}\\\\\nI_s^\\star&=\\sqrt{\\frac{|T_e^\\star|\\left((r'_r)^2+(\\omega_{\\mathrm{sl}}^\\star L'_r)^2\\right)}{3p|\\omega_{\\mathrm{sl}}^\\star|L_m^2r'_r}}\n\\end{aligned}",
    "symbols": "Iₛ phase RMS A, slip rad/s, p pole pairs",
    "meaning": "These are the course’s steady-state current-source equations. Nonzero torque requires nonzero slip in the model.",
    "source": "Module 7 slide 15, p. 8",
    "lesson": "drives.html"
  },
  {
    "id": "dr-constant-slip-optimum",
    "topic": "Drives",
    "title": "Current-source slip optima",
    "tex": "\\omega_{\\mathrm{sl,MTPA}}=\\frac{r'_r}{L'_r},\\qquad\n\\omega_{\\mathrm{sl,ME}}=\\frac{r'_r/L'_r}{\\sqrt{1+L_m^2r'_r/((L'_r)^2r_s)}}",
    "symbols": "rₛ and r′ᵣ Ω, Lm and L′r H, speeds rad/s",
    "meaning": "MTPA maximizes torque at fixed stator current. The maximum-efficiency slip uses the lecture’s copper-loss model with iron and mechanical losses omitted.",
    "source": "Module 7 slides 16–19, pp. 8–9",
    "lesson": "drives.html"
  },
  {
    "id": "dr-constant-slip-flux",
    "topic": "Drives",
    "title": "Constant-slip flux limit and breakpoint",
    "tex": "\\underline\\lambda'_r=\\underline I_s\\frac{r'_r L_m}{r'_r+j\\omega_{\\mathrm{sl}}L'_r},\\quad\n|\\lambda'_r|=\\frac{I_s r'_r L_m}{\\sqrt{(r'_r)^2+(\\omega_{\\mathrm{sl}}L'_r)^2}},\\quad\nT_{e,bp}=3p\\frac{\\omega^\\star_{\\mathrm{sl,opt}}|\\lambda'_{r,\\max}|^2}{r'_r}",
    "symbols": "RMS phasor current and flux linkage, Tₑ N·m",
    "meaning": "When the chosen optimal slip would exceed the rotor-flux limit, increasing slip is required to raise torque while holding the flux limit.",
    "source": "Module 7 slides 20–22, pp. 9–10",
    "lesson": "drives.html"
  },
  {
    "id": "dr-direct-torque-integral",
    "topic": "Drives",
    "title": "Direct rotor-field torque regulator",
    "tex": "T_e^{\\star\\star}=T_e^\\star+\\frac{1}{\\tau s}(T_e^\\star-\\widehat T_e),\\qquad\n\\widehat T_e=\\tfrac32p(\\widehat\\lambda_{md}i_{qs}-\\widehat\\lambda_{mq}i_{ds})",
    "symbols": "τ integral time s, s Laplace operator, hats estimated values",
    "meaning": "An estimated torque feedback error integrates into the modified torque command. The flux estimate depends on the voltage model and current measurement.",
    "source": "Module 7 slide 36, p. 17",
    "lesson": "drives.html"
  },
  {
    "id": "dc-pm-harmonics",
    "topic": "Brushless DC",
    "title": "PM flux harmonics and back EMF",
    "tex": "\\lambda_{m,k}=\\lambda'_m\\sum_{n=1,3,5,\\ldots}M_n\\sin[n(\\theta_r+\\alpha_k)],\\quad e_{m,k}=\\omega_r\\lambda'_m\\sum_{n=1,3,5,\\ldots}nM_n\\cos[n(\\theta_r+\\alpha_k)]",
    "symbols": "k phase index, Mₙ normalized flux harmonics, α phase offsets",
    "meaning": "A single fundamental gives sinusoidal back EMF. Higher odd linkage harmonics are weighted by harmonic order in the EMF derivative.",
    "source": "Module 8 slides 23–24, pp. 12–13",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-saliency-L",
    "topic": "Brushless DC",
    "title": "Salient PM-machine inductance in phase form",
    "tex": "L_{s,kj}=L_{\\ell s}\\delta_{kj}+L_A\\cos(\\alpha_k-\\alpha_j)-L_B\\cos(2\\theta_r+\\alpha_k+\\alpha_j),\\qquad\nL_{mq}=\\tfrac32(L_A-L_B),\\quad L_{md}=\\tfrac32(L_A+L_B)",
    "symbols": "δkj is the Kronecker delta, Lᴀ average mutual magnitude basis, Lʙ saliency term",
    "meaning": "The second-harmonic term models the spatial inductance variation with rotor angle. The qd transformation gives constant dq inductances.",
    "source": "Module 8 slides 22, 25, pp. 12–13",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-pm-torque-power",
    "topic": "Brushless DC",
    "title": "Phase-domain PM torque from EMF",
    "tex": "T_{\\mathrm{PM}}=\\frac{\\mathbf i_{abc}^{\\mathsf T}\\mathbf e_{abc}}{\\omega_m}\n=\\frac{p}{\\omega_r}\\mathbf i_{abc}^{\\mathsf T}\\mathbf e_{abc}\n=p\\,\\mathbf i_{abc}^{\\mathsf T}\\frac{\\partial\\boldsymbol\\lambda_{\\mathrm{PM}}}{\\partial\\theta_r}",
    "symbols": "ωm mechanical and ωr electrical rad/s, p pole pairs",
    "meaning": "The final relation applies at standstill by flux differentiation. A salient rotor also has a separate reluctance torque.",
    "source": "Module 8 slide 24, p. 13",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-pmdc-equivalent",
    "topic": "Brushless DC",
    "title": "Brushed PMDC comparison law",
    "tex": "T_{e,\\mathrm{PMDC}}=\\frac{k_v}{r_a}(V_a-\\omega_m k_v)",
    "symbols": "rₐ armature resistance Ω, kᵥ V·s/rad and N·m/A in SI, Vₐ volts",
    "meaning": "The ideal linear PMDC law is a comparison model for brushless DC operation. Effective resistance and flux coupling in a brushless DC motor can vary with speed.",
    "source": "Module 8 slide 32, p. 17",
    "lesson": "bldc.html"
  },
  {
    "id": "dc-bldc-2phase-voltage",
    "topic": "Brushless DC",
    "title": "Conducting-pair current equation",
    "tex": "v_u-v_v=2r_s i+2L_s\\dot i+(e_u-e_v)",
    "symbols": "i phase-pair current A, rₛ Ω, Lₛ balanced machine axis inductance H",
    "meaning": "Round-rotor, ideal non-overlapping conduction with the third phase open. Symmetric equal leakage and induced response are reduced to the differential pair.",
    "source": "Module 8 pp. 9–13",
    "lesson": "bldc.html"
  },
  {
    "id": "nm-trace-power",
    "topic": "Numerical methods",
    "title": "Settling from passive and oscillatory modes",
    "tex": "\\tau_i=-\\frac1{\\operatorname{Re}\\lambda_i},\\qquad f_i=\\frac{|\\operatorname{Im}\\lambda_i|}{2\\pi},\\qquad t_{\\epsilon,i}=-\\tau_i\\ln\\epsilon",
    "symbols": "τ s, f Hz, ε fractional decay target",
    "meaning": "The settling estimate is for a single exponentially decaying mode. State outputs can include several modes with different projection coefficients.",
    "source": "Linearization of the winding voltage equations",
    "lesson": "labs.html"
  }
];
