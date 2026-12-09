import { __ } from '@wordpress/i18n';

const PanelImage = ( { tab, attributes } ) => {
	const { panelImageFrame, elements } = attributes;
	const frame = panelImageFrame || 'none';
	const isDeviceFrame = elements?.isDeviceFrame || false;

	if ( ! tab?.panelImage ) {
		return (
			<div className="bpsc-tfs-img-placeholder">
				<div className="bpsc-tfs-img-placeholder-inner">
					<svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={ { width: '80px', height: '60px', opacity: 0.25 } }>
						<rect x="1" y="1" width="78" height="58" rx="4" stroke="currentColor" strokeWidth="2" />
						<circle cx="28" cy="22" r="7" stroke="currentColor" strokeWidth="2" />
						<path d="M1 40l18-14 14 11 12-9 34 22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
					</svg>
					<span className="bpsc-tfs-img-placeholder-label">{ tab?.panelTitle || __( 'Screenshot', 'section-collection' ) }</span>
				</div>
			</div>
		);
	}

	const imgEl = (
		<img
			src={ tab.panelImage }
			alt={ tab.panelImageAlt || '' }
			className="bpsc-tfs-panel-img"
			loading="lazy"
			decoding="async"
		/>
	);

	if ( frame === 'browser' || isDeviceFrame ) {
		return (
			<div className="bpsc-tfs-frame bpsc-tfs-frame--browser">
				<div className="bpsc-tfs-frame-bar">
					<span className="bpsc-tfs-frame-dot bpsc-tfs-frame-dot--red" />
					<span className="bpsc-tfs-frame-dot bpsc-tfs-frame-dot--yellow" />
					<span className="bpsc-tfs-frame-dot bpsc-tfs-frame-dot--green" />
					<div className="bpsc-tfs-frame-url" aria-hidden="true">
						<span className="bpsc-tfs-frame-url-text">{ __( 'app.example.com', 'section-collection' ) }</span>
					</div>
				</div>
				<div className="bpsc-tfs-frame-screen">{ imgEl }</div>
			</div>
		);
	}

	if ( frame === 'plain-shadow' ) {
		return (
			<div className="bpsc-tfs-frame bpsc-tfs-frame--plain-shadow">
				{ imgEl }
			</div>
		);
	}

	if ( frame === 'rounded-card' ) {
		return (
			<div className="bpsc-tfs-frame bpsc-tfs-frame--rounded-card">
				{ imgEl }
			</div>
		);
	}

	return <div className="bpsc-tfs-img-wrap">{ imgEl }</div>;
};

export default PanelImage;
