/**
 * CountdownInline — compact HH:MM:SS inline countdown for the announcement bar.
 *
 * Reads targetTs (UTC Unix timestamp, seconds) from props._runtime.targetTs.
 * When expired the digits freeze at 00:00:00.
 */
import { useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { padUnit, breakSeconds } from '../../utils/functions';

const CountdownInline = ( { attributes } ) => {
	const targetTs = attributes?._runtime?.targetTs ?? 0;

	const computeRemaining = () => {
		if ( ! targetTs ) return 0;
		return Math.max( 0, targetTs - Date.now() / 1000 );
	};

	const [ remaining, setRemaining ] = useState( computeRemaining );

	useEffect( () => {
		if ( ! targetTs ) return;

		setRemaining( computeRemaining() );

		const interval = setInterval( () => {
			const rem = computeRemaining();
			setRemaining( rem );
			if ( rem <= 0 ) {
				clearInterval( interval );
			}
		}, 1000 );

		return () => clearInterval( interval );
	}, [ targetTs ] ); // eslint-disable-line

	const { hours: totalHours, minutes, seconds } = breakSeconds( remaining );
	// Show days once the target is more than a day away ("107d 06:24:31")
	// instead of a run-on hour count like "2574:24:31".
	const days  = Math.floor( totalHours / 24 );
	const hours = totalHours % 24;

	return (
		<span
			className="bpsc-ab-countdown"
			role="timer"
			aria-live="off"
			aria-label={ __( 'Countdown timer', 'section-collection' ) }
		>
			<span className="bpsc-ab-cd-digits">
				{ days > 0 && (
					<>
						{ days }
						<span className="bpsc-ab-cd-sep" aria-hidden="true">{ __( 'd', 'section-collection' ) }</span>{ ' ' }
					</>
				) }
				{ padUnit( hours ) }
				<span className="bpsc-ab-cd-sep" aria-hidden="true">:</span>
				{ padUnit( minutes ) }
				<span className="bpsc-ab-cd-sep" aria-hidden="true">:</span>
				{ padUnit( seconds ) }
			</span>
		</span>
	);
};

export default CountdownInline;
