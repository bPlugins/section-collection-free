import { HashRouter, Navigate, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { __, sprintf } from '@wordpress/i18n';

// import Welcome from './Pages/Welcome';
// import Blocks from './Pages/Blocks';
// import InDev from './Pages/InDev';
// import CursorEffect from './Pages/CursorEffect/CursorEffect';
// import PopularPlugin from './Pages/PopularPlugin';
// import Pricing from '../../../../bpl-tools/LagacyAdmin/Pricing/Pricing';
// import Layout from './Layout/Layout';
// import { freemius, pricingInfo } from './utils/data2';
// import Settings from './Pages/Settings/Settings';
import Layout from './Layout/Layout';
// The Base components take the plan data as a prop: the WordPress.org build ships it
// (utils/product.json, refreshed by bin/product-data.js) instead of fetching it from api.bplugins.com.
import Pricing from '../../../../bpl-tools/Admin/Pricing/Base';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare/Base';
import product from './utils/product.json';
// Own copy of the bpl-tools page: full wp-admin links and only plugins that are live on WordPress.org.
import OurPlugins from '../../utils/bpl/OurPlugins';
import Blocks from '../../../../bpl-tools/Admin/Blocks';
// Own copy of the bpl-tools Demos page: demos open in a new tab, nothing is framed.
import Demos from './Pages/Demos/Demos';

import Welcome from '../Components/Welcome';
import { pricingInfo, demoInfo } from './utils/data';
import { useEffect, useRef, useState } from 'react';
import { useWPAjax, useWPOptionQuery } from '../../../../bpl-tools/hooks';
import blocks from './utils/blocks';
import ProBlocks from './Pages/ProBlocks/ProBlocks';

// Plugins shown on the Our Plugins page (all live on WordPress.org; checked 2026-12-20).
const OUR_PLUGIN_SLUGS = [ '3d-viewer', 'html5-video-player', 'pdf-poster', 'advance-custom-html', 'document-emberdder', 'b-carousel-block', 'embed-lottie-player' ];

const dataFetched = new CustomEvent('dataFetched');

/** Same set of block names, order-insensitive. */
const sameList = (a, b) => {
	if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
	const x = [...a].sort();
	const y = [...b].sort();
	return x.every((v, i) => v === y[i]);
};

const Dashboard = (props) => {
	const { freemius } = props
	const [disableBlockName, setDisableBlockName] = useState([]);
	const [status, setStatus] = useState('');
	// The toggle list we last wrote optimistically, held until the server
	// confirms it. `useWPAjax` shares ONE `data` state between reads and
	// writes (saveData and refetch are literally the same function), so a
	// refetch that resolves mid-save returns the PRE-save list and would push
	// it back down as props — which is what made a just-switched-off toggle
	// flick back on until the save finally landed.
	const pendingSave = useRef( null );
	// Nonce we have already fetched with, so a new bpscUtils object identity
	// does not fire a redundant refetch that could race an in-flight save.
	const fetchedNonce = useRef( null );
	const { data: bpscUtils } = useWPOptionQuery('bpscUtils');
	const { data = null, refetch, saveData, isLoading, error } = useWPAjax('bpscDisabledBlocks', { _wpnonce: bpscUtils?.nonce }, false);

	useEffect(() => {
		const nonce = bpscUtils?.nonce;
		if (!nonce || fetchedNonce.current === nonce) return;
		fetchedNonce.current = nonce;
		refetch();
	}, [bpscUtils?.nonce]);

	useEffect(() => {
		if (isLoading) return;

		// A failed save never reached the DB, so drop the optimistic value and
		// fall back to whatever the server last told us.
		if (error) {
			pendingSave.current = null;
			setStatus('error');
			if (data) setDisableBlockName(data);
			return;
		}

		if (!data) return;

		const pending = pendingSave.current;
		if (pending) {
			// Ignore anything that is not the echo of the save we are waiting on;
			// accepting it would overwrite the toggle the user just flipped.
			if (sameList(pending, data)) {
				pendingSave.current = null;
				setStatus('success');
			} else {
				return;
			}
		}

		setDisableBlockName(data || []);
		window.dispatchEvent(dataFetched);
	}, [data, isLoading, error]);

	const allBlocks = blocks;

	// Total number of published blocks shown on the Blocks page (counts children of grouped categories)
	const totalBlocksCount = allBlocks.reduce((acc, b) => acc + (
		Array.isArray(b.children)
			? b.children.filter(child => 'published' === child.status || !child.status).length
			: ('published' === b.status || !b.status ? 1 : 0)
	), 0);

	const handleCheckboxChange = (blockName) => {
		const next = Array.isArray(blockName) ? blockName : [];

		// Show the change straight away, and remember it so the sync effect
		// above can tell the server's echo apart from a stale read.
		pendingSave.current = next;
		setStatus('loading');
		setDisableBlockName(next);

		try {
			// Fire-and-forget: status moves to success/error in the effect above
			// when the request actually resolves, not synchronously here.
			saveData({ data: JSON.stringify(next) });
		} catch (err) {
			pendingSave.current = null;
			setStatus('error');
		}
	};

	return <HashRouter>
		<Toaster position='bottom-center' />

		<Routes>
			<Route path='/' element={<Layout {...props} />}>
				<Route index element={<Navigate to='welcome' replace />} />
				<Route path='welcome' element={<Welcome {...props} allBlocks={allBlocks} disabledBlocks={disableBlockName} status={status} onChange={handleCheckboxChange} />} />
				<Route path='blocks' element={<>
					<Blocks {...props} pageTitle={sprintf( /* translators: %d: number of sections */ __( 'All Sections (%d)', 'section-collection' ), totalBlocksCount )} allBlocks={allBlocks} disabledBlocks={disableBlockName} status={status} onChange={handleCheckboxChange} />
				</>} />
				<Route path='demos' element={<Demos {...props} demoInfo={demoInfo} />} />
				<Route path='pro-blocks' element={<ProBlocks {...props} />} />
				<Route
					path="feature-comparison"
					element={<FeatureCompare plans={["free", "pro"]} {...props} product={product} />}
				/>
				<Route path='pricing' element={<Pricing {...props} pricingInfo={pricingInfo} freemius={freemius} options={{}} product={product} />} />

				{/* 2.1.3: only plugins that are live on WordPress.org (advanced-post-block, html5-audio-player, b-slider and b-blocks are closed there). */}
				<Route path='our-plugins' element={<OurPlugins {...props} slugs={OUR_PLUGIN_SLUGS} adminUrl={props.info?.adminUrl} />} />
				{/* <Route path='*' element={<Navigate to='welcome' replace />} /> */}
			</Route>
			{/* <Route path='/welcome' element={<Overview {...props} />} /> */}
			{/* <Route path='/inDev' element={<InDev info={info} />} /> */}
			{/* <Route path='/popularPlugin' element={<PopularPlugin info={info} />} /> */}

			{/* When no routes match, it will redirect to this route path. Note that it should be registered above. */}
			{/* <Route path='*' element={<Navigate to='/welcome' replace />} /> */}
			<Route path='*' element={<Navigate to='/welcome' replace />} />
		</Routes>
	</HashRouter>
};
export default Dashboard;