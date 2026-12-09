import { useCallback, useEffect, useState } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import { __, _n, sprintf } from '@wordpress/i18n';
import {
	Button,
	Modal,
	Notice,
	SearchControl,
	Spinner,
	ToggleControl,
} from '@wordpress/components';
import {
	Icon,
	check,
	chevronLeft,
	chevronRight,
	download,
	envelope,
	inbox,
	postComments,
	seen,
	shield,
	trash,
} from '@wordpress/icons';

const BASE = '/bpsc/v1/submissions';
const PER_PAGE = 20;

// One icon per data module; unknown (future) modules fall back to the inbox.
const MODULE_ICONS = { newsletter: envelope, contact: postComments };
const moduleIcon = (key) => MODULE_ICONS[key] || inbox;

const mailHref = (email) => `mailto:${encodeURIComponent(email).replace(/%40/g, '@')}`;

/* ---------- Formatting helpers ---------- */

// Entries are stored in GMT ("Y-m-d H:i:s"); show them in the viewer's local time.
const parseDate = (value) => {
	if (!value || typeof value !== 'string') return null;
	const d = new Date(value.replace(' ', 'T') + 'Z');
	return isNaN(d.getTime()) ? null : d;
};

const relativeTime = (d) => {
	const diff = (d.getTime() - Date.now()) / 1000;
	const abs = Math.abs(diff);
	if (abs > 7 * 86400 || typeof Intl === 'undefined' || !Intl.RelativeTimeFormat) return '';
	const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });
	if (abs < 60) return rtf.format(0, 'second');
	if (abs < 3600) return rtf.format(Math.round(diff / 60), 'minute');
	if (abs < 86400) return rtf.format(Math.round(diff / 3600), 'hour');
	return rtf.format(Math.round(diff / 86400), 'day');
};

const DateCell = ({ value }) => {
	const d = parseDate(value);
	if (!d) return <span>{value}</span>;
	const date = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
	const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
	const rel = relativeTime(d);
	return (
		<span className="bpscSubmissions__date" title={d.toLocaleString()}>
			<span className="bpscSubmissions__dateMain">{rel || date}</span>
			<span className="bpscSubmissions__muted">{rel ? `${date} · ${time}` : time}</span>
		</span>
	);
};

const SourceCell = ({ value }) => {
	if (!value || !/^https?:\/\//i.test(value)) {
		return <span className="bpscSubmissions__muted">—</span>;
	}
	let label = value;
	try {
		const u = new URL(value);
		label = u.pathname.replace(/\/$/, '') || '/';
	} catch (e) {
		// Not a parseable URL: show it as-is.
	}
	return (
		<a
			className="bpscSubmissions__chip"
			href={value}
			target="_blank"
			rel="noopener noreferrer"
			title={value}
			onClick={(e) => e.stopPropagation()}
		>
			{label}
		</a>
	);
};

const initials = (text) => {
	const clean = String(text || '').replace(/@.*/, '').trim();
	if (!clean) return '?';
	const parts = clean.split(/[\s._-]+/).filter(Boolean);
	const letters = parts.length > 1 ? parts[0][0] + parts[1][0] : clean.slice(0, 2);
	return letters.toUpperCase();
};

const Avatar = ({ text }) => (
	<span className="bpscSubmissions__avatar" aria-hidden="true">
		{initials(text)}
	</span>
);

const YES = __('Yes', 'section-collection');
const NO = __('No', 'section-collection');

// Smart rendering by column key; everything else is a plain (React-escaped) text node.
const Cell = ({ col, row }) => {
	const value = row.cells[col.key];
	switch (col.key) {
		case 'date':
			return <DateCell value={value} />;
		case 'source':
			return <SourceCell value={value} />;
		case 'consent':
			if (value === YES || value === NO) {
				return (
					<span className={`bpscSubmissions__pill ${value === YES ? 'is-yes' : 'is-no'}`}>
						{value}
					</span>
				);
			}
			return value;
		case 'message':
			return <span className="bpscSubmissions__preview">{value}</span>;
		default:
			return value ? value : <span className="bpscSubmissions__muted">—</span>;
	}
};

/* ---------- Settings ---------- */

const Settings = () => {
	const [value, setValue] = useState(null);
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		apiFetch({ path: BASE + '-settings' })
			.then((r) => setValue(!!r.deleteOnUninstall))
			.catch(() => setValue(false));
	}, []);

	const onChange = (next) => {
		setValue(next);
		setSaving(true);
		apiFetch({
			path: BASE + '-settings',
			method: 'POST',
			data: { deleteOnUninstall: next },
		})
			.catch(() => setValue(!next))
			.finally(() => setSaving(false));
	};

	return (
		<div className="bpscSubmissions__settings">
			<span className="bpscSubmissions__settingsIcon">
				<Icon icon={shield} size={22} />
			</span>
			<div className="bpscSubmissions__settingsBody">
				<h3>{__('Data & privacy', 'section-collection')}</h3>
				<p className="bpscSubmissions__muted">
					{__(
						'Submissions are stored only in your own WordPress database. Personal data tools (Tools → Export / Erase Personal Data) include them.',
						'section-collection'
					)}
				</p>
				<ToggleControl
					label={__('Delete all submissions when the plugin is deleted', 'section-collection')}
					help={__(
						'Off by default. When on, deleting Section Collection from the Plugins screen also drops the submissions table.',
						'section-collection'
					)}
					checked={!!value}
					disabled={value === null || saving}
					onChange={onChange}
					__nextHasNoMarginBottom
				/>
			</div>
		</div>
	);
};

/* ---------- Detail modal ---------- */

const DetailValue = ({ line }) => {
	const [, value, type] = line;
	if (type === 'email') {
		return <a href={mailHref(value)}>{value}</a>;
	}
	if (type === 'tel') {
		return <a href={`tel:${value.replace(/[^0-9+]/g, '')}`}>{value}</a>;
	}
	if (type === 'url' && /^https?:\/\//i.test(value)) {
		return (
			<a href={value} target="_blank" rel="noopener noreferrer">
				{value}
			</a>
		);
	}
	// A plain React text node, never HTML. Line breaks are kept by CSS (pre-wrap).
	return <span className="bpscSubmissions__detailText">{value}</span>;
};

const DetailModal = ({ row, index, count, busy, onClose, onStep, onMarkRead, onDelete }) => {
	const lines = row.details || [];
	const emailLine = lines.find((l) => l[2] === 'email');
	const nameLine = lines.find((l) => l[0] === __('Name', 'section-collection'));
	const who = (nameLine && nameLine[1]) || (emailLine && emailLine[1]) || '';
	const isLong = (line) => line[2] !== 'email' && line[2] !== 'tel' && line[2] !== 'url' && String(line[1]).length > 80;
	const DATE_LABEL = __('Date', 'section-collection');
	// Name and email are already in the header card above the fields.
	const shown = lines.filter((l) => l !== nameLine && l !== emailLine);

	/* translators: %s: sender name or email */
	const title = who ? sprintf(__('Message from %s', 'section-collection'), who) : __('Message', 'section-collection');

	return (
		<Modal title={title} onRequestClose={onClose} className="bpscSubmissions__detail">
			<div className="bpscSubmissions__detailHead">
				<Avatar text={who} />
				<div>
					<strong>{who || __('Unknown sender', 'section-collection')}</strong>
					{emailLine && nameLine && (
						<a className="bpscSubmissions__detailEmail" href={mailHref(emailLine[1])}>
							{emailLine[1]}
						</a>
					)}
				</div>
				<span className="bpscSubmissions__muted bpscSubmissions__detailCount">
					{sprintf(
						/* translators: 1: current entry, 2: entries on this page */
						__('%1$d of %2$d', 'section-collection'),
						index + 1,
						count
					)}
				</span>
			</div>

			<dl className="bpscSubmissions__detailList">
				{shown.map((line, i) => (
					<div className={`bpscSubmissions__detailRow${isLong(line) ? ' is-long' : ''}`} key={i}>
						<dt>{line[0]}</dt>
						<dd>
							{line[0] === DATE_LABEL && parseDate(line[1]) ? (
								<DateCell value={line[1]} />
							) : (
								<DetailValue line={line} />
							)}
						</dd>
					</div>
				))}
			</dl>

			<div className="bpscSubmissions__detailFooter">
				<div className="bpscSubmissions__detailNav">
					<Button
						icon={chevronLeft}
						label={__('Previous', 'section-collection')}
						disabled={index <= 0}
						onClick={() => onStep(-1)}
					/>
					<Button
						icon={chevronRight}
						label={__('Next', 'section-collection')}
						disabled={index >= count - 1}
						onClick={() => onStep(1)}
					/>
				</div>
				<div className="bpscSubmissions__detailActions">
					{row.status === 'new' && (
						<Button variant="tertiary" icon={check} disabled={busy} onClick={() => onMarkRead(row.id)}>
							{__('Mark as read', 'section-collection')}
						</Button>
					)}
					<Button variant="tertiary" isDestructive icon={trash} disabled={busy} onClick={() => onDelete(row.id)}>
						{__('Delete', 'section-collection')}
					</Button>
					{emailLine && (
						<Button variant="primary" icon={envelope} href={mailHref(emailLine[1])}>
							{__('Reply by email', 'section-collection')}
						</Button>
					)}
				</div>
			</div>
		</Modal>
	);
};

/* ---------- One module tab ---------- */

const ModuleTab = ({ module, onChanged }) => {
	const [search, setSearch] = useState('');
	const [page, setPage] = useState(1);
	const [data, setData] = useState(null);
	const [selected, setSelected] = useState([]);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState('');
	const [openId, setOpenId] = useState(null);

	const load = useCallback(() => {
		const q = new URLSearchParams({ page, per_page: PER_PAGE, search });
		return apiFetch({ path: `${BASE}/${module.key}?${q.toString()}` })
			.then((r) => {
				setData(r);
				setError('');
			})
			.catch((e) => setError(e.message || __('Could not load submissions.', 'section-collection')));
	}, [module.key, page, search]);

	useEffect(() => {
		const t = setTimeout(load, 250);
		return () => clearTimeout(t);
	}, [load]);

	const items = data?.items || [];
	const allSelected = items.length > 0 && selected.length === items.length;

	const run = (fn) => {
		setBusy(true);
		return fn()
			.then(() => {
				setSelected([]);
				return Promise.all([load(), onChanged()]);
			})
			.catch((e) => setError(e.message || __('Request failed.', 'section-collection')))
			.finally(() => setBusy(false));
	};

	const remove = (ids) => {
		let msg = __('Delete this entry? This cannot be undone.', 'section-collection');
		if (ids.length > 1) {
			msg = sprintf(
				/* translators: %d: number of entries */
				__('Delete %d entries? This cannot be undone.', 'section-collection'),
				ids.length
			);
		}
		// eslint-disable-next-line no-alert
		if (!window.confirm(msg)) return;
		setOpenId(null);
		run(() => apiFetch({ path: `${BASE}/${module.key}`, method: 'DELETE', data: { ids } }));
	};

	const markRead = (ids) =>
		run(() =>
			apiFetch({
				path: `${BASE}/${module.key}/status`,
				method: 'POST',
				data: { ids, status: 'read' },
			})
		);

	const exportCsv = async () => {
		setBusy(true);
		try {
			const q = new URLSearchParams({ search });
			const res = await apiFetch({
				path: `${BASE}/${module.key}/export?${q.toString()}`,
				parse: false,
			});
			const blob = await res.blob();
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = `bpsc-${module.key}-${new Date().toISOString().slice(0, 10)}.csv`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			window.URL.revokeObjectURL(url);
		} catch (e) {
			setError(__('Export failed.', 'section-collection'));
		}
		setBusy(false);
	};

	// Opening an unread entry marks it read once.
	const openEntry = (row) => {
		if (!row) return;
		setOpenId(row.id);
		if (row.status === 'new') {
			apiFetch({
				path: `${BASE}/${module.key}/status`,
				method: 'POST',
				data: { ids: [row.id], status: 'read' },
			})
				.then(() => Promise.all([load(), onChanged()]))
				.catch(() => {});
		}
	};

	const toggle = (id) =>
		setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

	const openIndex = items.findIndex((r) => r.id === openId);
	const openRow = openIndex >= 0 ? items[openIndex] : null;
	const total = data?.total ?? 0;
	const totalPages = data?.total_pages ?? 1;
	const from = total ? (page - 1) * PER_PAGE + 1 : 0;
	const to = Math.min(page * PER_PAGE, total);

	// The person column: the first of name/email that the module has.
	const personText = (row) => row.cells.name || row.cells.email || '';
	const firstKey = module.columns[0]?.key;
	const hasDetails = (row) => row.details && row.details.length > 0;

	return (
		<div className="bpscSubmissions__panel" role="tabpanel">
			{error && (
				<Notice status="error" onRemove={() => setError('')}>
					{error}
				</Notice>
			)}

			<div className="bpscSubmissions__toolbar">
				<SearchControl
					value={search}
					onChange={(v) => {
						setSearch(v);
						setPage(1);
					}}
					label={__('Search', 'section-collection')}
					placeholder={__('Search entries…', 'section-collection')}
					__nextHasNoMarginBottom
				/>
				<Button
					variant="secondary"
					icon={download}
					className="bpscSubmissions__export"
					disabled={busy || !total}
					onClick={exportCsv}
				>
					{__('Export CSV', 'section-collection')}
				</Button>
			</div>

			{selected.length > 0 && (
				<div className="bpscSubmissions__bulk" role="status">
					<strong>
						{sprintf(
							/* translators: %d: number of selected entries */
							_n('%d selected', '%d selected', selected.length, 'section-collection'),
							selected.length
						)}
					</strong>
					<Button variant="tertiary" icon={check} disabled={busy} onClick={() => markRead(selected)}>
						{__('Mark as read', 'section-collection')}
					</Button>
					<Button variant="tertiary" isDestructive icon={trash} disabled={busy} onClick={() => remove(selected)}>
						{__('Delete', 'section-collection')}
					</Button>
					<Button variant="link" onClick={() => setSelected([])}>
						{__('Clear', 'section-collection')}
					</Button>
				</div>
			)}

			{!data && !error && (
				<div className="bpscSubmissions__loading">
					<Spinner />
				</div>
			)}

			{data && items.length === 0 && (
				<div className="bpscSubmissions__empty">
					<span className="bpscSubmissions__emptyIcon">
						<Icon icon={search ? inbox : moduleIcon(module.key)} size={36} />
					</span>
					<h3>
						{search
							? __('No matches', 'section-collection')
							: __('Nothing here yet', 'section-collection')}
					</h3>
					<p className="bpscSubmissions__muted">
						{search
							? __('No entries match your search. Try a different word.', 'section-collection')
							: module.emptyMessage}
					</p>
				</div>
			)}

			{items.length > 0 && (
				<div className="bpscSubmissions__tableWrap">
					<table className="bpscSubmissions__table">
						<thead>
							<tr>
								<th className="bpscSubmissions__check">
									<input
										type="checkbox"
										checked={allSelected}
										onChange={(e) => setSelected(e.target.checked ? items.map((i) => i.id) : [])}
										aria-label={__('Select all', 'section-collection')}
									/>
								</th>
								{module.columns.map((c) => (
									<th key={c.key} className={`bpscSubmissions__col-${c.key}`}>
										{c.label}
									</th>
								))}
								<th className="bpscSubmissions__col-actions">
									<span className="screen-reader-text">{__('Actions', 'section-collection')}</span>
								</th>
							</tr>
						</thead>
						<tbody>
							{items.map((row) => {
								const unread = row.status === 'new';
								const clickable = hasDetails(row);
								return (
									<tr
										key={row.id}
										className={[
											unread ? 'is-unread' : '',
											clickable ? 'is-clickable' : '',
											selected.includes(row.id) ? 'is-selected' : '',
										].join(' ')}
										onClick={clickable ? () => openEntry(row) : undefined}
									>
										<td className="bpscSubmissions__check" onClick={(e) => e.stopPropagation()}>
											<input
												type="checkbox"
												checked={selected.includes(row.id)}
												onChange={() => toggle(row.id)}
												aria-label={__('Select entry', 'section-collection')}
											/>
										</td>
										{module.columns.map((c) => (
											<td
												key={c.key}
												className={`bpscSubmissions__col-${c.key}`}
												data-label={c.label}
											>
												{c.key === firstKey ? (
													<span className="bpscSubmissions__person">
														<Avatar text={personText(row)} />
														<span className="bpscSubmissions__personText">
															{unread && (
																<span
																	className="bpscSubmissions__dot"
																	title={__('Unread', 'section-collection')}
																/>
															)}
															{clickable ? (
																<button
																	type="button"
																	className="bpscSubmissions__open"
																	onClick={(e) => {
																		e.stopPropagation();
																		openEntry(row);
																	}}
																>
																	{row.cells[c.key] || __('View', 'section-collection')}
																</button>
															) : (
																<Cell col={c} row={row} />
															)}
														</span>
													</span>
												) : (
													<Cell col={c} row={row} />
												)}
											</td>
										))}
										<td className="bpscSubmissions__col-actions" onClick={(e) => e.stopPropagation()}>
											<div className="bpscSubmissions__rowActions">
												{clickable && (
													<Button
														icon={seen}
														size="small"
														label={__('View', 'section-collection')}
														onClick={() => openEntry(row)}
													/>
												)}
												{unread && (
													<Button
														icon={check}
														size="small"
														label={__('Mark read', 'section-collection')}
														disabled={busy}
														onClick={() => markRead([row.id])}
													/>
												)}
												<Button
													icon={trash}
													size="small"
													isDestructive
													label={__('Delete', 'section-collection')}
													disabled={busy}
													onClick={() => remove([row.id])}
												/>
											</div>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			)}

			{total > 0 && (
				<div className="bpscSubmissions__pager">
					<span className="bpscSubmissions__muted">
						{sprintf(
							/* translators: 1: first entry shown, 2: last entry shown, 3: total entries */
							__('Showing %1$d–%2$d of %3$d', 'section-collection'),
							from,
							to,
							total
						)}
					</span>
					{totalPages > 1 && (
						<div className="bpscSubmissions__pagerNav">
							<Button
								icon={chevronLeft}
								label={__('Previous', 'section-collection')}
								disabled={page <= 1}
								onClick={() => setPage(page - 1)}
							/>
							<span>
								{sprintf(
									/* translators: 1: current page, 2: total pages */
									__('Page %1$d of %2$d', 'section-collection'),
									page,
									totalPages
								)}
							</span>
							<Button
								icon={chevronRight}
								label={__('Next', 'section-collection')}
								disabled={page >= totalPages}
								onClick={() => setPage(page + 1)}
							/>
						</div>
					)}
				</div>
			)}

			{openRow && (
				<DetailModal
					row={openRow}
					index={openIndex}
					count={items.length}
					busy={busy}
					onClose={() => setOpenId(null)}
					onStep={(d) => openEntry(items[openIndex + d])}
					onMarkRead={(id) => markRead([id])}
					onDelete={(id) => remove([id])}
				/>
			)}
		</div>
	);
};

/* ---------- Page ---------- */

const Stat = ({ icon, label, value, accent }) => (
	<div className={`bpscSubmissions__stat${accent ? ' is-accent' : ''}`}>
		<span className="bpscSubmissions__statIcon">
			<Icon icon={icon} size={20} />
		</span>
		<span className="bpscSubmissions__statText">
			<strong>{value}</strong>
			<span>{label}</span>
		</span>
	</div>
);

const Submissions = ({ title, logo }) => {
	const [modules, setModules] = useState(null);
	const [active, setActive] = useState('');
	const [error, setError] = useState('');

	const loadModules = useCallback(
		() =>
			apiFetch({ path: BASE + '/modules' })
				.then(setModules)
				.catch((e) => setError(e.message || __('Could not load modules.', 'section-collection'))),
		[]
	);

	useEffect(() => {
		loadModules();
	}, [loadModules]);

	const list = modules || [];
	const current = list.find((m) => m.key === active) || list[0];
	const totalAll = list.reduce((n, m) => n + (m.count || 0), 0);
	const unreadAll = list.reduce((n, m) => n + (m.unread || 0), 0);

	return (
		<div className="bpscSubmissions">
			<header className="bpscSubmissions__hero">
				<div className="bpscSubmissions__brand">
					{logo && <img src={logo} alt="" width="44" height="44" />}
					<div>
						<h1>{title || __('Submissions', 'section-collection')}</h1>
						<p>
							{__(
								'Everything visitors send through your Section Collection forms, in one place.',
								'section-collection'
							)}
						</p>
					</div>
				</div>
				{modules && (
					<div className="bpscSubmissions__stats">
						<Stat icon={inbox} label={__('Total entries', 'section-collection')} value={totalAll} />
						<Stat icon={postComments} label={__('Unread', 'section-collection')} value={unreadAll} accent={unreadAll > 0} />
					</div>
				)}
			</header>

			{error && <Notice status="error" isDismissible={false}>{error}</Notice>}
			{!modules && !error && (
				<div className="bpscSubmissions__loading">
					<Spinner />
				</div>
			)}

			{current && (
				<div className="bpscSubmissions__card">
					<div className="bpscSubmissions__tabs" role="tablist">
						{list.map((m) => {
							const isActive = m.key === current.key;
							return (
								<button
									key={m.key}
									type="button"
									role="tab"
									aria-selected={isActive}
									className={`bpscSubmissions__tab${isActive ? ' is-active' : ''}`}
									onClick={() => setActive(m.key)}
								>
									<Icon icon={moduleIcon(m.key)} size={20} />
									<span>{m.label}</span>
									<span className="bpscSubmissions__count">{m.count || 0}</span>
									{m.unread > 0 && (
										<span className="bpscSubmissions__badge">
											{sprintf(
												/* translators: %d: number of unread entries */
												__('%d new', 'section-collection'),
												m.unread
											)}
										</span>
									)}
								</button>
							);
						})}
					</div>
					<ModuleTab key={current.key} module={current} onChanged={loadModules} />
				</div>
			)}

			<Settings />
		</div>
	);
};

export default Submissions;
