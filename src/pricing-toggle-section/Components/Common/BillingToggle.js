/**
 * BillingToggle — a pill switch that manages monthly/annual billing state.
 *
 * Props:
 *  billing         — 'monthly' | 'annual'  (controlled)
 *  onToggle        — function( newBilling ) callback
 *  labelMonthly    — string
 *  labelAnnual     — string
 *  savingsBadge    — string (e.g. "Save 20%")
 *  showSavingsBadge — boolean
 *  extraClass      — optional extra class string on the wrapper
 */
const BillingToggle = ( {
	billing,
	onToggle,
	labelMonthly,
	labelAnnual,
	savingsBadge,
	showSavingsBadge,
	extraClass = '',
} ) => {
	const isAnnual = billing === 'annual';

	const handleToggle = () => {
		onToggle( isAnnual ? 'monthly' : 'annual' );
	};

	return (
		<div className={ `bpsc-pts-toggle-wrap ${ extraClass }` }>
			<span
				className={ `bpsc-pts-toggle-label ${ ! isAnnual ? 'is-active' : '' }` }
				onClick={ () => onToggle( 'monthly' ) }
				role="button"
				tabIndex="0"
				onKeyDown={ ( e ) => { if ( e.key === 'Enter' || e.key === ' ' ) onToggle( 'monthly' ); } }
			>
				{ labelMonthly }
			</span>

			<label className="bpsc-pts-toggle" aria-label={ labelAnnual }>
				<input
					type="checkbox"
					className="bpsc-pts-toggle-input"
					checked={ isAnnual }
					onChange={ handleToggle }
				/>
				<span className="bpsc-pts-toggle-track" aria-hidden="true">
					<span className="bpsc-pts-toggle-thumb" />
				</span>
			</label>

			<span
				className={ `bpsc-pts-toggle-label ${ isAnnual ? 'is-active' : '' }` }
				onClick={ () => onToggle( 'annual' ) }
				role="button"
				tabIndex="0"
				onKeyDown={ ( e ) => { if ( e.key === 'Enter' || e.key === ' ' ) onToggle( 'annual' ); } }
			>
				{ labelAnnual }
			</span>

			{ showSavingsBadge && savingsBadge && isAnnual && (
				<span className="bpsc-pts-savings-badge">
					{ savingsBadge }
				</span>
			) }
		</div>
	);
};

export default BillingToggle;
