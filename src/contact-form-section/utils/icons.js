// Block icon for the editor inserter + dashboard.
export const blockIcon = (
	<svg
		stroke="currentColor"
		fill="currentColor"
		strokeWidth="0"
		viewBox="0 0 24 24"
		height="1em"
		width="1em"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path fill="none" d="M0 0h24v24H0z" />
		<path d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 2v14h6V5H4zm8 0v3h8V5h-8zm0 5v2h8v-2h-8zm0 4v2h5v-2h-5z" />
	</svg>
);

const stroke = {
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: '2',
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	'aria-hidden': 'true',
	xmlns: 'http://www.w3.org/2000/svg',
};

const solid = {
	viewBox: '0 0 24 24',
	fill: 'currentColor',
	'aria-hidden': 'true',
	xmlns: 'http://www.w3.org/2000/svg',
};

export const phoneIcon = (
	<svg { ...stroke }>
		<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
	</svg>
);

export const mailIcon = (
	<svg { ...stroke }>
		<rect x="3" y="5" width="18" height="14" rx="2" />
		<path d="M3 7l9 6 9-6" />
	</svg>
);

export const pinIcon = (
	<svg { ...stroke }>
		<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
		<circle cx="12" cy="10" r="3" />
	</svg>
);

export const clockIcon = (
	<svg { ...stroke }>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3 2" />
	</svg>
);

export const checkIcon = (
	<svg { ...stroke } strokeWidth="2.5">
		<path d="M5 12.5l4.5 4.5L19 7.5" />
	</svg>
);

export const errorIcon = (
	<svg { ...stroke }>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 8v5" />
		<path d="M12 16.5v.01" />
	</svg>
);

export const spinnerIcon = (
	<svg { ...stroke } className="bpsc-cf-spinner">
		<path d="M12 3a9 9 0 1 0 9 9" />
	</svg>
);

export const chevronIcon = (
	<svg { ...stroke }>
		<path d="M6 9l6 6 6-6" />
	</svg>
);

// Submit button icon variants, selectable in General > Form & Submission.
export const buttonIcons = {
	arrow: (
		<svg { ...stroke }>
			<path d="M5 12h14" />
			<path d="M13 6l6 6-6 6" />
		</svg>
	),
	send: (
		<svg { ...stroke }>
			<path d="M22 2L11 13" />
			<path d="M22 2l-7 20-4-9-9-4 20-7z" />
		</svg>
	),
	mail: mailIcon,
	check: checkIcon,
};

// Social network icons (inline, no external assets).
export const socialIcons = {
	facebook: (
		<svg { ...solid }>
			<path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.6H7.6v3.3h2.8V22h3.1z" />
		</svg>
	),
	instagram: (
		<svg { ...stroke }>
			<rect x="3" y="3" width="18" height="18" rx="5" />
			<circle cx="12" cy="12" r="4" />
			<path d="M17.5 6.5v.01" />
		</svg>
	),
	linkedin: (
		<svg { ...solid }>
			<path d="M4.5 9h3.9v11.5H4.5V9zm1.9-5.5a2.2 2.2 0 1 1 0 4.5 2.2 2.2 0 0 1 0-4.5zM10.8 9h3.7v1.6c.5-1 1.8-1.9 3.7-1.9 3.9 0 4.6 2.5 4.6 5.8v6h-3.9v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8v5.4h-3.9V9z" />
		</svg>
	),
	x: (
		<svg { ...solid }>
			<path d="M17.8 3h3l-6.6 7.5L22 21h-6.1l-4.8-6.2L5.6 21h-3l7.1-8L2.2 3h6.2l4.3 5.7L17.8 3zm-1 16.2h1.7L7.4 4.7H5.6l11.2 14.5z" />
		</svg>
	),
	youtube: (
		<svg { ...solid }>
			<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
		</svg>
	),
	github: (
		<svg { ...solid }>
			<path d="M12 2a10 10 0 0 0-3.200 19.500c.5.1.7-.2.7-.5v-1.800c-2.800.6-3.400-1.200-3.400-1.200-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.1-.6.1-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.400 1.100 3 .8.1-.7.4-1.100.6-1.400-2.200-.3-4.600-1.100-4.600-5 0-1.100.4-2 1-2.700-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.800 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .5 1.400.2 2.400.1 2.700.6.700 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.300.7.900.7 1.800V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
		</svg>
	),
	whatsapp: (
		<svg { ...stroke }>
			<path d="M3 21l1.6-4.800A8.500 8.500 0 1 1 8 19.400L3 21z" />
			<path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1.300-1.300-2-1-1 .8a3.500 3.500 0 0 1-1.800-1.800l.8-1-1-2L9 9.500z" />
		</svg>
	),
	tiktok: (
		<svg { ...solid }>
			<path d="M16.600 3a4.800 4.800 0 0 0 3.800 4.200v3.200a8 8 0 0 1-3.800-1.100v6.100a5.800 5.800 0 1 1-5-5.800v3.300a2.600 2.600 0 1 0 1.800 2.500V3h3.200z" />
		</svg>
	),
};

export const socialLabels = {
	facebook: 'Facebook',
	instagram: 'Instagram',
	linkedin: 'LinkedIn',
	x: 'X',
	youtube: 'YouTube',
	github: 'GitHub',
	whatsapp: 'WhatsApp',
	tiktok: 'TikTok',
};
