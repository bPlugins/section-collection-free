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
		<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 6.2L4.6 7H4v.3l8 4.7 8-4.7V7h-.6L12 11.2zM4 9.6V17h16V9.6l-8 4.7-8-4.7z" />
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

export const mailIcon = (
	<svg { ...stroke }>
		<rect x="3" y="5" width="18" height="14" rx="2" />
		<path d="M3 7l9 6 9-6" />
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
	<svg { ...stroke } className="bpsc-nl-spinner">
		<path d="M12 3a9 9 0 1 0 9 9" />
	</svg>
);

// Submit button icon variants, selectable in General > Form.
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
