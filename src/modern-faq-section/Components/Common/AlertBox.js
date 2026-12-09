import { sanitizeHTML } from '../../../../../bpl-tools/utils/common';

import { prefix } from '../../utils/data';
import { safeIcon } from '../../../utils/security';

const AlertBox = ({ attributes, alertEl }) => {
	const { message, icon, isDismiss } = attributes;

	return <div className={prefix}>
		<div className='alert'>
			{icon?.svg ?
				<span className='alertIcon' dangerouslySetInnerHTML={{ __html: safeIcon( icon?.svg )}} /> : (
					icon?.class ?
						<i className={`alertIcon ${icon?.class}`} /> :
						null
				)
			}

			{message && <span className='alertMessage' dangerouslySetInnerHTML={{ __html: sanitizeHTML(message) }} />}

			{isDismiss && <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 640' className='alertClose' onClick={(e) => {
				e.preventDefault();

				alertEl.classList.add('transformHidden');

				setTimeout(() => {
					alertEl.style.display = 'none';
				}, 400);
			}}>
				<path d='m320 640c176.8 0 320-143.3 320-320 0-176.8-143.3-320-320-320-176.8 0-320 143.3-320 320 0 176.8 143.3 320 320 320zm-111.3-431.3c11.8-11.7 30.8-11.7 42.4 0.1l68.8 68.7 68.7-68.7c11.8-11.8 30.8-11.8 42.4 0 11.6 11.7 11.8 30.7 0 42.3l-68.8 68.8 68.8 68.7c11.8 11.8 11.8 30.8 0 42.4-11.8 11.6-30.8 11.8-42.4 0l-68.7-68.7-68.8 68.7c-11.7 11.8-30.7 11.8-42.4 0-11.6-11.7-11.7-30.7 0-42.4l68.8-68.7-68.8-68.8c-11.7-11.7-11.7-30.7 0-42.3z' />
			</svg>}
		</div>
	</div>
}
export default AlertBox;