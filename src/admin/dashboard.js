import { createRoot } from 'react-dom/client';

// import './dashboard.scss';
import Dashboard from './Dashboard/Dashboard';
import { dashboardInfo } from './Dashboard/utils/data';

import './style.scss';

// Reads the JSON printed on the container, renders into it, then removes the attribute
const mount = (id, render) => {
	const el = document.getElementById(id);

	// Freemius opt-in/licence screens render on these pages in place of the container
	if (!el) {
		return;
	}

	let info = {};
	try {
		const raw = el.dataset.info;
		if (raw && raw !== 'undefined' && raw !== '') {
			info = JSON.parse(raw);
		}
	} catch (e) {
		// eslint-disable-next-line no-console
		console.error('Section Collection: Invalid data JSON', e);
	}

	createRoot(el).render(render(info));

	el.removeAttribute('data-info');
};

document.addEventListener('DOMContentLoaded', () => {
	mount('sectionCollectionDashboard', (info) => <Dashboard {...dashboardInfo(info)} />);});
