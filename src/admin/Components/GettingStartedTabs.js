import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { cleanHtml, safeHref } from '../../utils/security';


const ShortcodeIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={16} height={16} fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <polyline points='16 18 22 12 16 6' />
    <polyline points='8 6 2 12 8 18' />
</svg>;
const GutenbergIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={16} height={16} fill='currentColor'>
    <path d='M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1 14H7v-2h4v2zm0-4H7v-2h4v2zm0-4H7V6h4v2zm6 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V6h4v2z' />
</svg>;
const ElementorIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={16} height={16} fill='currentColor'>
    <path d='M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM8 17H6V7h2v10zm5 0h-2V7h2v10zm5 0h-2V7h2v10z' />
</svg>;
const ThemeIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={16} height={16} fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <polyline points='4 17 10 11 4 5' />
    <line x1='12' y1='19' x2='20' y2='19' />
</svg>;

// 2.1.3: the generic sample tabs (ShortCode / Gutenberg) were removed; Welcome.js passes its own tabs.

/**
 * Admin2 GettingStartedTabs
 *
 * Tabbed "how to use the plugin" panel. Each tab renders a 3-step walkthrough
 * with optional inline action links. The tab set is fully data-driven so each
 * plugin ships its own (ShortCode / Gutenberg / Elementor / WooCommerce / etc.).
 *
 * @param {object} props
 * @param {object}   [props.pages]   - { docs } URL used for the "Read the Full Documentation" CTA.
 * @param {string}   [props.docsUrl] - Fallback docs URL if pages.docs is absent.
 * @param {string}   [props.title='Getting Started']
 * @param {string}   [props.subtitle="Pick how you'd like to embed your output — the steps below adapt to your editor."]
 * @param {Array}    [props.tabs]    - Array of { key, label, icon, steps:[{ num, title, body, link?:{ url, label } }] }.
 *                                     Step `body` may include inline <code> and <strong>; it is cleaned first (translations are not trusted).
 * @returns {JSX.Element}
 */
const GettingStartedTabs = ({
    pages,
    docsUrl,
    title = __( 'Getting Started', 'section-collection' ),
    subtitle = __( 'Pick how you would like to add a section — the steps below show the block editor way.', 'section-collection' ),
    tabs = []
}) => {
    const [active, setActive] = useState(0);
    const resolvedDocs = pages?.docs || docsUrl || 'https://bplugins.com/';

    if (!tabs?.length) return null;

    return <div className='bpscDashGettingStarted bpscDashGsTabbed bPlDashboardCard'>
        <div className='bpscDashGsHeader'>
            <h2>{title}</h2>
            <p>{subtitle}</p>
        </div>

        <div className='bpscDashGsTabsNav' role='tablist'>
            {tabs.map((tab, index) => (
                <button
                    key={tab.key || index}
                    type='button'
                    role='tab'
                    aria-selected={active === index}
                    className={`bpscDashGsTab ${active === index ? 'isActive' : ''}`}
                    onClick={() => setActive(index)}
                >
                    <span className='bpscDashGsTabIcon'>{tab.icon}</span>
                    <span>{tab.label}</span>
                </button>
            ))}
        </div>

        <div className='bpscDashGsTabsViewport'>
            <div className='bpscDashGsTabsTrack' style={{ transform: `translateX(-${active * 100}%)` }}>
                {tabs.map((tab, tIdx) => (
                    <div key={tab.key || tIdx} className='bpscDashGsTabPanel' role='tabpanel' aria-hidden={active !== tIdx}>
                        <div className='bpscDashGsSteps'>
                            {tab.steps?.map((step, sIdx) => (
                                <div key={step.num || sIdx} className='bpscDashGsStep'>
                                    <span className='bpscDashGsStepNum'>{step.num || sIdx + 1}</span>

                                    <div className='bpscDashGsStepBody'>
                                        <h3>{step.title}</h3>
                                        <p dangerouslySetInnerHTML={{ __html: cleanHtml( step.body ) }} />
                                        {step.link && <a className='bpscDashGsLink' href={ safeHref( step.link.url ) }>{step.link.label} →</a>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className='bpscDashGsDocs'>
            <div>
                <h3>{ __( 'Read the Full Documentation', 'section-collection' ) }</h3>
                <p>{ __( 'Browse guides, settings reference, and examples for every feature.', 'section-collection' ) }</p>
            </div>

            <a className='bpscDashGsDocsBtn' href={ safeHref( resolvedDocs ) } target='_blank' rel='noopener noreferrer'>{ __( 'Open Documentation', 'section-collection' ) } →</a>
        </div>
    </div>;
};

// Expose the pre-built tab icons so consumers can build their own tabs array
// without re-implementing inline SVGs.
export const gsIcons = {
    shortcode: ShortcodeIcon,
    gutenberg: GutenbergIcon,
    elementor: ElementorIcon,
    theme: ThemeIcon
};

export default GettingStartedTabs;
