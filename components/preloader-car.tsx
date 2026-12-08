/**
 * Original, unbranded modern ground-effect Formula-style study facing right.
 * Group class names align with the GSAP preloader timeline targets.
 */
export function PreloaderCar() {
  return (
    <svg
      className="cinematic-car"
      viewBox="0 0 1120 340"
      role="img"
      aria-label="Modern ground-effect Formula racing car technical blueprint facing right"
    >
      <defs>
        <linearGradient id="carBodyFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d2be" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#00d2be" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#00d2be" stopOpacity="0.015" />
        </linearGradient>
        <linearGradient id="carGroundGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00d2be" stopOpacity="0" />
          <stop offset="22%" stopColor="#00d2be" stopOpacity="0.55" />
          <stop offset="78%" stopColor="#00d2be" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#00d2be" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="airflowGrad" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#b8fff6" stopOpacity="0" />
          <stop offset="35%" stopColor="#00d2be" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#00d2be" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Subtle dimensional CAD fill revealed after wireframe assembly */}
      <g className="body-fill" aria-hidden="true">
        <path
          d="M 68 92 L 64 114 L 66 172 C 74 184, 102 192, 146 194 L 152 156 C 156 130, 162 108, 152 94 C 138 84, 98 82, 68 92 Z"
          fill="url(#carBodyFill)"
          stroke="none"
        />
        <path
          d="M 190 158 C 210 165, 232 166, 246 162 L 250 138 C 326 116, 396 96, 468 92 L 518 92 L 518 118 L 478 122 L 514 128 L 538 142 C 562 132, 608 134, 646 158 L 676 164 C 734 158, 796 160, 858 176 C 916 192, 956 216, 996 244 L 994 254 L 882 222 L 764 268 L 288 265 L 274 220 C 244 196, 212 186, 186 198 Z"
          fill="url(#carBodyFill)"
          stroke="none"
        />
        <path
          d="M 896 226 C 908 214, 938 206, 964 210 C 992 214, 1022 232, 1054 258 C 1062 264, 1060 272, 1046 273 L 910 272 C 900 264, 894 246, 896 226 Z"
          fill="url(#carBodyFill)"
          stroke="none"
        />
      </g>

      {/* Construction datum, ground baseline, and wheel alignment ticks */}
      <g className="construction-lines">
        <path
          className="ground-datum"
          d="M 24 278 H 1096"
          stroke="url(#carGroundGlow)"
        />
        <path d="M 228 58 V 302 M 824 58 V 302 M 38 220 H 1072 M 410 92 H 552" />
        <path d="M 228 144 A 75 75 0 0 1 298 192 M 824 148 A 72 72 0 0 1 890 196" />
        <path d="M 222 284 H 234 M 818 284 H 830 M 64 278 V 286 M 1054 278 V 286" />
      </g>

      {/* Sculpted rear wing, DRS plane, curved endplate, swan-neck pylon, and beam wing */}
      <g className="rear-wing">
        <path d="M 68 92 L 64 114 L 66 172 C 74 184, 102 192, 146 194 L 152 156 C 156 130, 162 108, 152 94 C 138 84, 98 82, 68 92 Z" />
        <path d="M 70 100 C 96 92, 128 94, 148 104" />
        <path d="M 72 114 C 98 110, 126 114, 148 124" />
        <path d="M 70 162 C 102 162, 128 150, 149 130" />
        <path d="M 122 86 C 130 80, 144 80, 148 88" />
        <path d="M 190 164 C 194 128, 186 102, 158 100 L 146 102 M 176 168 C 178 134, 174 114, 152 112" />
        <path d="M 164 202 L 100 198 C 86 198, 76 204, 72 212" />
      </g>

      {/* Main monocoque, shark-fin engine cover, rear crash box, and venturi floor */}
      <g className="chassis">
        <path d="M 518 92 L 468 92 C 396 96, 326 116, 250 138 L 246 162 C 228 166, 206 164, 190 156" />
        <path d="M 454 166 C 392 168, 326 184, 276 218" />
        <path d="M 284 252 C 304 242, 324 226, 336 206" />
        <path d="M 762 268 L 638 268 L 620 262 L 424 262 L 398 267 L 288 265" />
        <path d="M 168 260 L 88 248 L 80 232" />
        <path d="M 102 216 L 62 218 L 62 232 L 106 232" />
      </g>

      {/* Rear FIA rain light for ignition pulse */}
      <g className="rain-light">
        <rect x="61" y="220" width="5" height="10" rx="1" />
      </g>

      {/* Downwash sidepods, deep undercut, cooling louver panel, and forward floor fence */}
      <g className="sidepods">
        <path d="M 656 172 C 642 170, 634 176, 634 196 C 634 212, 640 220, 650 224" />
        <path d="M 638 172 C 584 168, 524 182, 466 218 C 420 246, 370 258, 294 252" />
        <path d="M 642 222 C 604 228, 558 242, 496 254 C 442 264, 374 266, 290 258" />
        <path d="M 612 198 L 646 202 C 652 204, 648 210, 634 210 L 604 206" />
        <path d="M 762 268 L 764 234 C 764 226, 754 224, 742 232 L 682 262" />
      </g>

      {/* True circular 18-inch wheels, low-profile tires, aero covers, and rotatable spoke assemblies */}
      <g className="wheels">
        <circle cx="228" cy="219" r="59" />
        <circle cx="228" cy="219" r="52" />
        <circle cx="228" cy="219" r="39" />
        <circle cx="228" cy="219" r="33" />
        <circle cx="228" cy="219" r="15" />
        <circle cx="228" cy="219" r="6" />
        <g transform="translate(228 219)">
          <g className="wheel-spin wheel-spin-rear">
            <path d="M 0 -31 V -17 M 29 -10 L 16 -5 M 18 25 L 10 14 M -18 25 L -10 14 M -29 -10 L -16 -5" />
          </g>
        </g>

        <circle cx="824" cy="222" r="56" />
        <circle cx="824" cy="222" r="49" />
        <circle cx="824" cy="222" r="37" />
        <circle cx="824" cy="222" r="31" />
        <circle cx="824" cy="222" r="14" />
        <circle cx="824" cy="222" r="6" />
        <g transform="translate(824 222)">
          <g className="wheel-spin wheel-spin-front">
            <path d="M 0 -29 V -16 M 27 -9 L 15 -5 M 17 23 L 9 13 M -17 23 L -9 13 M -27 -9 L -15 -5" />
          </g>
        </g>
      </g>

      {/* Front and rear suspension wishbones */}
      <g className="suspension">
        <path d="M 760 198 L 824 222 M 762 232 L 824 222 M 792 184 L 824 222" />
        <path d="M 288 216 L 228 219 M 290 246 L 228 219" />
      </g>

      {/* Airbox roll-hoop intake, cockpit coaming, and driver headrest */}
      <g className="cockpit">
        <path d="M 518 92 L 518 118 L 478 118 C 470 118, 468 124, 476 125 L 514 126 L 456 136" />
        <path d="M 548 156 C 562 150, 586 150, 608 154" />
        <path d="M 508 134 C 522 132, 536 138, 542 150" />
      </g>

      {/* Titanium Halo safety structure and slender aero wing mirror */}
      <g className="halo">
        <path d="M 516 142 C 534 126, 566 122, 608 124 C 638 126, 662 142, 678 164" />
        <path d="M 536 148 C 546 136, 574 134, 608 136 C 626 138, 638 148, 646 158 L 542 156 C 534 155, 532 151, 536 148 Z" />
        <path d="M 596 146 L 616 146 C 620 146, 622 154, 616 156 L 598 156 C 594 156, 594 146, 596 146 Z" />
        <path d="M 606 156 L 572 184" />
      </g>

      {/* Low-drag sculpted nose cone passing cleanly past front tire crown */}
      <g className="nose">
        <path d="M 676 164 C 734 160, 790 166, 848 182 C 908 198, 954 220, 996 244" />
        <path d="M 880 218 C 918 226, 958 238, 994 252" />
        <path d="M 658 172 L 770 184" />
      </g>

      {/* Multi-element front wing, curved endplate, and ground-hugging footplate */}
      <g className="front-wing">
        <path d="M 896 226 C 908 214, 938 206, 964 210 C 992 214, 1022 232, 1054 258 C 1062 264, 1060 272, 1046 273 L 910 272 C 900 264, 894 246, 896 226 Z" />
        <path d="M 906 232 C 942 222, 986 230, 1032 254" />
        <path d="M 910 246 C 950 240, 996 248, 1042 264" />
        <path d="M 914 262 C 958 260, 1004 264, 1050 270" />
        <path d="M 906 216 L 916 272" />
      </g>

      {/* Panel seams, cooling vents, floor edge strake, and bargeboard details */}
      <g className="aerodynamic-details">
        <path d="M 454 96 L 454 148 M 364 150 L 454 148 L 454 176 L 352 178" />
        <path d="M 594 172 L 594 218 M 756 263 L 642 263 L 622 257 L 422 257" />
        <path d="M 1034 256 C 1046 256, 1056 262, 1056 268" />
        <path d="M 180 202 C 194 188, 212 182, 232 182" />
      </g>

      {/* Bright specular edge highlights */}
      <g className="highlights">
        <path d="M 262 138 C 336 116, 404 99, 468 95 L 516 95" />
        <path d="M 520 138 C 540 125, 570 122, 608 124 C 636 126, 658 140, 672 158" />
        <path d="M 682 166 C 736 163, 790 168, 846 184" />
        <path d="M 636 175 C 584 172, 526 185, 470 218" />
        <path d="M 904 220 C 930 210, 962 210, 996 226" />
      </g>

      {/* Wind-tunnel aerodynamic streamlines animated right before ignition */}
      <g className="airflow-lines" aria-hidden="true">
        <path
          d="M 1074 240 C 1002 224, 926 176, 836 154 C 744 132, 654 114, 558 106 C 452 96, 336 106, 216 90 C 142 80, 82 76, 28 74"
          stroke="url(#airflowGrad)"
        />
        <path
          d="M 1078 258 C 992 246, 898 202, 796 178 C 696 156, 616 158, 526 184 C 428 212, 338 238, 224 232 C 148 228, 84 214, 24 204"
          stroke="url(#airflowGrad)"
        />
      </g>
    </svg>
  );
}
