/**
 * Layered SVG landscape used as the Style 4 background when no photo is chosen
 * (never a flat gradient). Purely decorative.
 */
const Scene = () => (
	<svg className="bpsc-cf-scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
		<defs>
			<linearGradient id="bpsc-cf-sky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#1B3556" />
				<stop offset="0.55" stopColor="#4B5F7E" />
				<stop offset="0.8" stopColor="#C9825F" />
				<stop offset="1" stopColor="#E8B07A" />
			</linearGradient>
			<radialGradient id="bpsc-cf-sun" cx="0.5" cy="0.5" r="0.5">
				<stop offset="0" stopColor="#FFE2B0" stopOpacity="0.95" />
				<stop offset="1" stopColor="#FFE2B0" stopOpacity="0" />
			</radialGradient>
			<linearGradient id="bpsc-cf-lake" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#A9674F" />
				<stop offset="1" stopColor="#2A3F5C" />
			</linearGradient>
		</defs>
		<rect width="1600" height="900" fill="url(#bpsc-cf-sky)" />
		<circle cx="1060" cy="560" r="260" fill="url(#bpsc-cf-sun)" />
		<circle cx="1060" cy="570" r="62" fill="#FFE6BC" />
		<path d="M0 620 L180 470 L330 580 L520 400 L720 600 L900 480 L1100 610 L1300 450 L1480 590 L1600 520 V720 H0 Z" fill="#6B6F8C" opacity="0.75" />
		<path d="M0 700 L140 590 L300 680 L470 540 L650 690 L860 570 L1050 700 L1250 580 L1420 690 L1600 610 V760 H0 Z" fill="#3E4B6B" />
		<path d="M0 770 L120 700 L260 760 L420 670 L600 770 L800 700 L980 780 L1180 700 L1380 780 L1600 720 V800 H0 Z" fill="#26344F" />
		<rect y="780" width="1600" height="120" fill="url(#bpsc-cf-lake)" />
		<ellipse cx="1060" cy="830" rx="150" ry="9" fill="#FFE6BC" opacity="0.5" />
		<ellipse cx="1060" cy="858" rx="90" ry="6" fill="#FFE6BC" opacity="0.35" />
	</svg>
);

export default Scene;
