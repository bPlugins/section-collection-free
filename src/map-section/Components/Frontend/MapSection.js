import LeafletMap from '../Common/LeafletMap';
import { safeHref, safeIcon, safeTag } from '../../../utils/security';

const MapSection = ( { attributes, blockId } ) => {
	const { header, contacts, button, map, marker, layout, alignment } =
		attributes;
	const TitleTag = safeTag( header?.titleTag, 'h2' );

	return (
		<div className="bpscMsSection" data-alignment={ alignment || 'left' }>
			<div className="bpscMsWrapper">
				<div
					className="bpscMsInner"
					data-layout={ layout?.mode || 'side-by-side-right' }
				>
					<div className="bpscMsContent">
						{ header?.show && (
							<div className="bpscMsHeader">
								{ header?.showBadge && header?.badge && (
									<div className="bpscMsBadge">
										{ header.badge }
									</div>
								) }
								{ header?.title && (
									<TitleTag className="bpscMsTitle">
										{ header.title }
									</TitleTag>
								) }
								{ header?.description && (
									<div className="bpscMsDescription">
										{ header.description }
									</div>
								) }
							</div>
						) }

						{ ( contacts || [] ).length > 0 && (
							<div className="bpscMsContacts">
								{ ( contacts || [] ).map( ( c, i ) => (
									<div
										className="bpscMsContactItem"
										key={ i }
									>
										{ c?.icon && (
											<div
												className="bpscMsContactIcon"
												dangerouslySetInnerHTML={ {
													__html: safeIcon( c.icon ),
												} }
											/>
										) }
										<div className="bpscMsContactBody">
											{ c?.label && (
												<div className="bpscMsContactLabel">
													{ c.label }
												</div>
											) }
											{ c?.value && (
												<div className="bpscMsContactValue">
													{ c.value }
												</div>
											) }
										</div>
									</div>
								) ) }
							</div>
						) }

						{ button?.show && button?.text && (
							<a
								className="bpscMsButton"
								href={ safeHref( button.link || '#' ) }
								target={ button.target || '_self' }
								rel={
									button.rel ||
									( button.target === '_blank'
										? 'noopener noreferrer'
										: '' )
								}
							>
								{ button.icon &&
									button.iconPosition === 'before' && (
										<span
											className="bpscMsButtonIcon"
											dangerouslySetInnerHTML={ {
												__html: safeIcon( button.icon ),
											} }
										/>
									) }
								<span className="bpscMsButtonText">
									{ button.text }
								</span>
								{ button.icon &&
									button.iconPosition === 'after' && (
										<span
											className="bpscMsButtonIcon"
											dangerouslySetInnerHTML={ {
												__html: safeIcon( button.icon ),
											} }
										/>
									) }
							</a>
						) }
					</div>

					<div className="bpscMsMap">
						<LeafletMap
							map={ map }
							marker={ marker }
							blockId={ blockId }
							isEditor={ false }
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MapSection;
