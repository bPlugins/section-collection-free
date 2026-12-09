import { createRoot } from 'react-dom/client';

import Submissions from './Submissions';
import './style.scss';

document.addEventListener('DOMContentLoaded', () => {
	const el = document.querySelector('#bpscSubmissions');
	if (!el) return;
	createRoot(el).render(<Submissions title={el.dataset.title} logo={el.dataset.logo} />);
});
