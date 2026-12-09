/**
 * Visual presets of the Product Grid ("Choose Style"). Plain data, no imports,
 * so options.js can use it in the editor and block.json is generated from the
 * style-1 values (the block.json defaults ARE the Studio look).
 *
 * The five styles are different compositions, not recolours (the markup order
 * is branched per style in render.php and ProductsGrid.js, the look lives in
 * style.scss). One palette + one accent per style. Presets never touch
 * `content` or `query`; they may set `layout` columns / gap / ratio and the
 * `elements.isExcerpt` default, because some compositions need them
 * (the Spotlight list is a 2-column list that shows the short description).
 */
const box = ( t, r, b, l ) => ( { top: t, right: r, bottom: b, left: l } );
const sq = ( v, h ) => box( v, h, v, h );
const dev = ( d, t, m ) => ( { desktop: d, tablet: t, mobile: m } );
const typo = ( fontWeight, d, t, m, lineHeight, letterSpace ) => ( {
	fontCategory: 'sans-serif',
	fontFamily: 'Default',
	fontWeight,
	isUploadFont: true,
	fontSize: dev( d, t, m ),
	lineHeight,
	textTransform: 'none',
	letterSpace,
} );
const zeroPad = dev( sq( '0px', '0px' ), sq( '0px', '0px' ), sq( '0px', '0px' ) );
const even = ( d, t, m ) => dev( sq( d, d ), sq( t, t ), sq( m, m ) );
const bodyPad = ( d, t, m ) => dev( d, t, m );
const CLEAR = 'rgba(0,0,0,0)';

const button = ( bg, color, hoverBg, hoverColor, extra ) => ( {
	color,
	bg,
	hoverColor,
	hoverBg,
	borderWidth: 0,
	borderColor: bg,
	hoverBorderColor: hoverBg,
	radius: 8,
	fullWidth: true,
	padding: dev( sq( '12px', '18px' ), sq( '12px', '18px' ), sq( '11px', '16px' ) ),
	typo: typo( 600, 14, 14, 14, '1.2', '0.01em' ),
	...extra,
} );

const footButton = ( bg, color, hoverBg, hoverColor, extra ) => ( {
	...button( bg, color, hoverBg, hoverColor ),
	fullWidth: false,
	padding: dev( sq( '14px', '30px' ), sq( '13px', '28px' ), sq( '12px', '24px' ) ),
	typo: typo( 600, 15, 15, 14, '1.2', '0.01em' ),
	...extra,
} );

/** Header + shared element colours from one palette. */
const common = ( p ) => ( {
	accent: p.accent,
	background: { type: 'solid', color: p.section },
	eyebrowStyle: { color: p.eyebrow, typo: typo( 600, 13, 13, 12, '1.4', '0.04em' ) },
	headingStyle: { color: p.heading, typo: typo( 700, 40, 33, 28, '1.15', '-0.02em' ) },
	descStyle: { color: p.text, typo: typo( 400, 17, 16, 15, '1.6', '0' ) },
	excerptStyle: { color: p.text, typo: typo( 400, 14, 14, 14, '1.55', '0' ) },
	ratingStyle: { color: p.stars, emptyColor: p.starEmpty, countColor: p.meta },
	priceStyle: { color: p.price, saleColor: p.sale, typo: typo( 700, 17, 17, 16, '1.3', '0' ) },
	titleStyle: { color: p.title, hoverColor: p.titleHover, typo: typo( 600, 17, 16, 16, '1.35', '-0.005em' ) },
	categoryStyle: { color: p.category, typo: typo( 600, 12, 12, 12, '1.3', '0.04em' ) },
} );

export const PRESETS = {
	// 1. Studio: rounded soft cards, image on a pale tile, a round cart button overlapping the image corner.
	'style-1': {
		...common( { section: '#F4F7FC', accent: '#1E3A8A', heading: '#0F1B3D', text: '#52607A', meta: '#64748B', eyebrow: '#1E3A8A', category: '#1E3A8A', title: '#0F1B3D', titleHover: '#1E3A8A', price: '#0F1B3D', sale: '#1E3A8A', stars: '#1E3A8A', starEmpty: '#D5DCE8' } ),
		titleStyle: { color: '#0F1B3D', hoverColor: '#1E3A8A', typo: typo( 600, 17, 16, 15, '1.3', '-0.005em' ) },
		priceStyle: { color: '#0F1B3D', saleColor: '#1E3A8A', typo: typo( 700, 18, 17, 15, '1.3', '0' ) },
		elements: { isExcerpt: false },
		layout: { columns: dev( 4, 3, 2 ), gap: dev( '24px', '18px', '12px' ), imageRatio: '1/1', imageFit: 'cover', cardAlign: 'left' },
		card: {
			bg: '#FFFFFF',
			border: { width: 0, style: 'solid', color: CLEAR },
			hoverBorderColor: '',
			radius: 18,
			padding: even( '10px', '10px', '6px' ),
			bodyPadding: bodyPad( box( '32px', '8px', '10px', '8px' ), box( '32px', '8px', '10px', '8px' ), box( '26px', '4px', '6px', '4px' ) ),
			shadow: 'sm',
			hoverShadow: 'md',
			hoverLift: false,
			imageZoom: true,
		},
		mediaStyle: { radius: 14, bg: '#E6ECF6' },
		badgeStyle: { saleColor: '#FFFFFF', saleBg: '#1E3A8A', oosColor: '#FFFFFF', oosBg: '#475569', radius: 999, position: 'left', typo: typo( 600, 12, 12, 12, '1.2', '0.02em' ) },
		buttonStyle: button( '#1E3A8A', '#FFFFFF', '#172554', '#FFFFFF', { radius: 999, fullWidth: false } ),
		footButtonStyle: footButton( '#1E3A8A', '#FFFFFF', '#172554', '#FFFFFF', { radius: 999 } ),
	},
	// 2. Editorial: no card, tall image, title and price on one line, a dark bar slides up over the image.
	'style-2': {
		...common( { section: '#F6F2EC', accent: '#B23A2A', heading: '#241C19', text: '#5B4E45', meta: '#6B5D52', eyebrow: '#B23A2A', category: '#B23A2A', title: '#241C19', titleHover: '#B23A2A', price: '#241C19', sale: '#B23A2A', stars: '#B23A2A', starEmpty: '#DDD3C6' } ),
		titleStyle: { color: '#241C19', hoverColor: '#B23A2A', typo: typo( 500, 20, 18, 15, '1.3', '-0.015em' ) },
		priceStyle: { color: '#241C19', saleColor: '#B23A2A', typo: typo( 600, 17, 16, 14, '1.3', '0' ) },
		categoryStyle: { color: '#B23A2A', typo: typo( 600, 11, 11, 11, '1.3', '0.14em' ) },
		elements: { isExcerpt: false },
		layout: { columns: dev( 4, 3, 2 ), gap: dev( '32px', '24px', '14px' ), imageRatio: '4/5', imageFit: 'cover', cardAlign: 'left' },
		card: {
			bg: CLEAR,
			border: { width: 0, style: 'solid', color: CLEAR },
			hoverBorderColor: '',
			radius: 0,
			padding: zeroPad,
			bodyPadding: bodyPad( box( '18px', '0px', '0px', '0px' ), box( '16px', '0px', '0px', '0px' ), box( '14px', '0px', '0px', '0px' ) ),
			shadow: 'none',
			hoverShadow: 'none',
			hoverLift: false,
			imageZoom: true,
		},
		mediaStyle: { radius: 0, bg: '#E8E0D4' },
		badgeStyle: { saleColor: '#FFFFFF', saleBg: '#B23A2A', oosColor: '#FFFFFF', oosBg: '#241C19', radius: 0, position: 'left', typo: typo( 600, 11, 11, 11, '1.2', '0.1em' ) },
		buttonStyle: button( '#241C19', '#FFFFFF', '#B23A2A', '#FFFFFF', { radius: 0, typo: typo( 600, 14, 14, 14, '1.2', '0.06em' ), padding: dev( sq( '15px', '18px' ), sq( '15px', '18px' ), sq( '14px', '16px' ) ) } ),
		footButtonStyle: footButton( '#241C19', '#FFFFFF', '#B23A2A', '#FFFFFF', { radius: 0 } ),
	},
	// 3. Boutique: the image fills the card, a frosted panel with the details sits on it and grows on hover.
	'style-3': {
		...common( { section: '#EEF5F3', accent: '#0F766E', heading: '#10302C', text: '#4A5F5C', meta: '#33504C', eyebrow: '#0B5C56', category: '#0B5C56', title: '#10302C', titleHover: '#0F766E', price: '#0B5C56', sale: '#0B5C56', stars: '#0F766E', starEmpty: '#C9D8D5' } ),
		titleStyle: { color: '#10302C', hoverColor: '#0F766E', typo: typo( 600, 16, 16, 15, '1.3', '-0.005em' ) },
		elements: { isExcerpt: false },
		layout: { columns: dev( 4, 2, 1 ), gap: dev( '20px', '20px', '16px' ), imageRatio: '3/4', imageFit: 'cover', cardAlign: 'left' },
		card: {
			// The card background colours the frosted panel (the image fills the card).
			bg: 'rgba(255,255,255,0.92)',
			border: { width: 0, style: 'solid', color: CLEAR },
			hoverBorderColor: '',
			radius: 22,
			padding: zeroPad,
			bodyPadding: even( '14px', '14px', '12px' ),
			shadow: 'md',
			hoverShadow: 'lg',
			hoverLift: false,
			imageZoom: true,
		},
		mediaStyle: { radius: 0, bg: '#D5E3E0' },
		badgeStyle: { saleColor: '#FFFFFF', saleBg: '#0F766E', oosColor: '#FFFFFF', oosBg: '#33504C', radius: 999, position: 'right', typo: typo( 700, 12, 12, 12, '1.1', '0.01em' ) },
		buttonStyle: button( '#0F766E', '#FFFFFF', '#0B5C56', '#FFFFFF', { radius: 999 } ),
		footButtonStyle: footButton( '#0F766E', '#FFFFFF', '#0B5C56', '#FFFFFF', { radius: 999 } ),
	},
	// 4. Spotlight list: dark horizontal cards (image left, details right), amber price and outlined button.
	'style-4': {
		...common( { section: '#0B1324', accent: '#F2A93B', heading: '#F1F5FB', text: '#A9B6CC', meta: '#A9B6CC', eyebrow: '#F2A93B', category: '#F2A93B', title: '#F1F5FB', titleHover: '#F2A93B', price: '#F2A93B', sale: '#F2A93B', stars: '#F2A93B', starEmpty: '#3A4863' } ),
		priceStyle: { color: '#F2A93B', saleColor: '#F2A93B', typo: typo( 700, 22, 22, 20, '1.2', '0' ) },
		titleStyle: { color: '#F1F5FB', hoverColor: '#F2A93B', typo: typo( 600, 19, 18, 17, '1.3', '-0.01em' ) },
		elements: { isExcerpt: true },
		layout: { columns: dev( 2, 1, 1 ), gap: dev( '24px', '20px', '16px' ), imageRatio: '1/1', imageFit: 'cover', cardAlign: 'left' },
		card: {
			bg: '#121C33',
			border: { width: 1, style: 'solid', color: 'rgba(255,255,255,0.08)' },
			hoverBorderColor: 'rgba(242,169,59,0.5)',
			radius: 16,
			padding: zeroPad,
			bodyPadding: even( '24px', '20px', '16px' ),
			shadow: 'lg',
			hoverShadow: 'lg',
			hoverLift: false,
			imageZoom: true,
		},
		mediaStyle: { radius: 0, bg: '#1B2744' },
		badgeStyle: { saleColor: '#0B1324', saleBg: '#F2A93B', oosColor: '#E2E8F0', oosBg: '#334155', radius: 6, position: 'left', typo: typo( 700, 12, 12, 12, '1.2', '0.02em' ) },
		buttonStyle: button( CLEAR, '#F2A93B', '#F2A93B', '#0B1324', { borderWidth: 2, borderColor: '#F2A93B', hoverBorderColor: '#F2A93B', radius: 10, fullWidth: false } ),
		footButtonStyle: footButton( CLEAR, '#F2A93B', '#F2A93B', '#0B1324', { borderWidth: 2, borderColor: '#F2A93B', hoverBorderColor: '#F2A93B', radius: 10 } ),
	},
	// 5. Market: boxed ink-outlined cards, hard offset shadow, price tag on the image, running index number.
	'style-5': {
		...common( { section: '#FBF3E4', accent: '#B5531F', heading: '#2B2118', text: '#5A4A3A', meta: '#6A5846', eyebrow: '#8A3E14', category: '#8A3E14', title: '#2B2118', titleHover: '#8A3E14', price: '#2B2118', sale: '#8A3E14', stars: '#B5531F', starEmpty: '#E2D3B4' } ),
		titleStyle: { color: '#2B2118', hoverColor: '#8A3E14', typo: typo( 700, 18, 18, 17, '1.3', '-0.005em' ) },
		elements: { isExcerpt: false },
		layout: { columns: dev( 4, 2, 1 ), gap: dev( '24px', '24px', '24px' ), imageRatio: '4/3', imageFit: 'cover', cardAlign: 'left' },
		card: {
			bg: '#FFFAF0',
			border: { width: 2, style: 'solid', color: '#2B2118' },
			hoverBorderColor: '',
			radius: 0,
			padding: zeroPad,
			bodyPadding: even( '16px', '16px', '14px' ),
			shadow: 'hard',
			hoverShadow: 'hardLg',
			hoverLift: true,
			imageZoom: false,
		},
		mediaStyle: { radius: 0, bg: '#F1E6CF' },
		badgeStyle: { saleColor: '#8A3E14', saleBg: '#FBF3E4', oosColor: '#FBF3E4', oosBg: '#2B2118', radius: 0, position: 'left', typo: typo( 700, 12, 12, 12, '1.2', '0.04em' ) },
		buttonStyle: button( CLEAR, '#2B2118', '#2B2118', '#FBF3E4', { borderWidth: 2, borderColor: '#2B2118', hoverBorderColor: '#2B2118', radius: 0, typo: typo( 700, 14, 14, 14, '1.2', '0.02em' ) } ),
		footButtonStyle: footButton( '#2B2118', '#FBF3E4', '#B5531F', '#FFFFFF', { borderWidth: 2, borderColor: '#2B2118', hoverBorderColor: '#B5531F', radius: 0 } ),
	},
};
