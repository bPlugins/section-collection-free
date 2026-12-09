import { __ } from '@wordpress/i18n';
import { formatPrice } from '../../utils/functions';

/**
 * Renders a price (and optionally an old/strikethrough price).
 * Uses aria-label on the wrapper to give screen readers the full price string
 * rather than fragmented nested spans.
 */
const PriceDisplay = ( { price, oldPrice, currency, showOldPrice = true } ) => {
	const symbol   = currency?.symbol   || '$';
	const position = currency?.position || 'prefix';

	if ( ! price ) return null;

	const formattedPrice    = formatPrice( price, symbol, position );
	const formattedOldPrice = oldPrice ? formatPrice( oldPrice, symbol, position ) : '';

	const ariaLabel = formattedOldPrice && showOldPrice
		? `${ formattedPrice } (${ __( 'was', 'section-collection' ) } ${ formattedOldPrice })`
		: formattedPrice;

	return (
		<div className="bpsc-fm-price-wrap" aria-label={ ariaLabel }>
			<span className="bpsc-fm-price" aria-hidden="true">
				{ formattedPrice }
			</span>
			{ showOldPrice && formattedOldPrice && (
				<span className="bpsc-fm-old-price" aria-hidden="true">
					{ formattedOldPrice }
				</span>
			) }
		</div>
	);
};

export default PriceDisplay;
