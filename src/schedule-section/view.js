import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import ScheduleSection from './Components/Frontend/ScheduleSection';

document.addEventListener( 'DOMContentLoaded', () => {
	const els = document.querySelectorAll( '.wp-block-bpsc-schedule-section' );
	els.forEach( ( el ) => {
		const attributes = JSON.parse( el.dataset.attributes );

		createRoot( el ).render(
			<>
				<Style attributes={ attributes } id={ el.id } />
				<ScheduleSection attributes={ attributes } />
			</>
		);

		el?.removeAttribute( 'data-attributes' );
	} );
} );
