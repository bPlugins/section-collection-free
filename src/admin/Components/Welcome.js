import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { withSelect } from '@wordpress/data';

import Button from '../../../../bpl-tools/Components/Button/Button';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import ProAds from './ProAds';
import BlocksCard from '../../../../bpl-tools/Admin/Blocks/Card';
import GettingStartedTabs from './GettingStartedTabs';
// Own drawing (the bpl-tools picture is a stock-style illustration).
import supportThumbnail from '../images/support.png';
import { closeIcon, playIcon } from '../../../../bpl-tools/utils/icons';
import { overviewBlocks } from '../Dashboard/utils/blocks';
import { safeHref } from '../../utils/security';


const PlusIcon = () => <svg viewBox='0 0 24 24' width={15} height={15} fill='none' stroke='currentColor' strokeWidth={2.4} strokeLinecap='round' strokeLinejoin='round'>
    <line x1='12' y1='5' x2='12' y2='19' />
    <line x1='5' y1='12' x2='19' y2='12' />
</svg>;
const CrownIcon = () => <svg viewBox='0 0 24 24' width={14} height={15} fill='none' stroke='currentColor' strokeWidth={1.8} strokeLinecap='round' strokeLinejoin='round'>
    <path d='M3 17l3-9 4 5 2-7 2 7 4-5 3 9' />
    <line x1='3' y1='21' x2='21' y2='21' />
</svg>;
const ArrowRightIcon = () => <svg viewBox='0 0 24 24' width={13} height={13} fill='none' stroke='currentColor' strokeWidth={2.5} strokeLinecap='round' strokeLinejoin='round'>
    <line x1='5' y1='12' x2='19' y2='12' />
    <polyline points='12 5 19 12 12 19' />
</svg>;
const GridIcon = () => <svg viewBox='0 0 24 24' width={14} height={14} fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <rect x='3' y='3' width='7' height='7' rx='1' />
    <rect x='14' y='3' width='7' height='7' rx='1' />
    <rect x='3' y='14' width='7' height='7' rx='1' />
    <rect x='14' y='14' width='7' height='7' rx='1' />
</svg>;

const FACEBOOK_ICON = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 292 512' fill='#1877F2' width={18} height={18}>
    <path d='m66 299.3v212.7h116v-212.7h86.5l18-97.8h-104.5v-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 0.4 37 1.2v-88.7c-14.3-3.9-49.3-7.9-69.5-7.9-106.9 0-156.2 50.5-156.2 159.4v42.1h-66v97.8z' />
</svg>;

/**
 * Default `helpItems` factory — used when the consumer doesn't pass its own.
 * Mirrors the four CTAs every bPlugins V4 dashboard ships with.
 */
const defaultHelpItems = ({ slug, name = __( 'this plugin', 'section-collection' ) }) => [
    {
        title: __( 'Need any Assistance?', 'section-collection' ),
        description: __( 'Our Expert Support Team is always ready to help you out promptly.', 'section-collection' ),
        link: 'https://bplugins.com/support',
        linkText: __( 'Contact Support', 'section-collection' ),
        image: supportThumbnail
    },
    {
        titleIcon: FACEBOOK_ICON,
        title: __( 'Join Our Community', 'section-collection' ),
        description: __( 'Get tutorials, plugin updates, feature announcements, and support from other WordPress users.', 'section-collection' ),
        link: 'https://facebook.com/groups/1828495198556137',
        linkText: __( 'Join Now →', 'section-collection' )
    },
    {
        title: __( 'Request A Feature', 'section-collection' ),
        /* translators: %s: plugin name */
        description: sprintf( __( 'Have an idea that would make %s even better? Let us know — we love hearing from you.', 'section-collection' ), name ),
        link: 'https://bplugins.com/support/',
        linkText: __( 'Submit Request →', 'section-collection' )
    },
    {
        /* translators: %s: plugin name */
        title: sprintf( __( 'Loving %s? ⭐', 'section-collection' ), name ),
        description: __( "We're a small team pouring our heart into this plugin — your honest review keeps us going and helps other WordPress creators discover it. It only takes 30 seconds, and it means the world to us. 🙏", 'section-collection' ),
        link: slug ? `https://wordpress.org/support/plugin/${slug}/reviews/#new-post` : '',
        linkText: __( 'Leave a Review', 'section-collection' )
    }
];

/**
 * Welcome (V4 sharp-edge dashboard hero)
 *
 * Layout: Getting Started tabs + Welcome card hero row, Changelog + ProAds row,
 * a block-section row (the plugin's blocks), and four help cards along the
 * bottom. Ported to match the Advanced Post Block V4 dashboard.
 */
const Welcome = (props) => {
    const {
        name,
        version,
        slug,
        media,
        pages,
        startButton,
        primaryCtaLabel = __( 'Get Started', 'section-collection' ),
        tagline,
        layouts,
        layoutsLabel = __( 'Layouts', 'section-collection' ),
        gettingStartedTabs,
        helpItems,
        children,
        currentUser
    } = props;

    const { thumbnail, video, isYoutube, videoCaption = __( 'Watch quick start', 'section-collection' ) } = media || {};

    const [showVideo, setShowVideo] = useState(false);

    const firstName = currentUser?.name ? currentUser.name.split(/\s+/)[0] : '';

    const resolvedTagline = (() => {
        /* translators: %s: plugin name */
        const fallback = sprintf( __( 'Build faster in WordPress with %s — no code required.', 'section-collection' ), name || __( 'this plugin', 'section-collection' ) );
        const template = tagline || fallback;
        return template.replace('{firstName}', firstName);
    })();

    const resolvedHelpItems = helpItems || defaultHelpItems({ slug, name });

    return <div className='bpscDashWelcomeLayout bpscDashWelcomeLayoutV3'>
        <div className='bpscDashHeroRow'>
            <GettingStartedTabs pages={pages} tabs={gettingStartedTabs} />

            <div className='bpscDashWelcomeCard bPlDashboardCard'>
                <div className='bpscDashWelcomeCardBody'>
                    <div className='bpscDashWelcomeStatusRow'>
                        <span className='bpscDashWelcomeStatus'>
                            <span className='bpscDashWelcomeStatusDot' aria-hidden='true' />
                            {__( 'Plugin active', 'section-collection' )}
                        </span>

                        {version && <span className='bpscDashWelcomeVer'>v{version}</span>}
                    </div>

                    {/* translators: %s: plugin name */}
                    {name && <h2>{sprintf( __( 'Welcome to %s', 'section-collection' ), name )}</h2>}

                    <p className='bpscDashWelcomeTagline'>
                        {firstName ? <>{__( 'Hi', 'section-collection' )} <strong>{firstName}</strong>, {resolvedTagline}</> : resolvedTagline}
                    </p>

                    {thumbnail && <div className='bpscDashWelcomeBanner'>
                        <img src={thumbnail} alt={name} />

                        {/* wordpress.org: no remote page is framed in wp-admin, so a
                            YouTube video opens on YouTube in a new tab. A bundled
                            video file still plays in the modal below. */}
                        {video && isYoutube && <a className='playButton' href={ safeHref( video ) } target='_blank' rel='noopener noreferrer' aria-label={sprintf( /* translators: %s: plugin name */ __( 'Play the %s intro video on YouTube (opens in a new tab)', 'section-collection' ), name || __( 'plugin', 'section-collection' ) )}>
                            {playIcon}
                        </a>}
                        {video && !isYoutube && <button className='playButton' onClick={() => setShowVideo(true)} aria-label={sprintf( /* translators: %s: plugin name */ __( 'Play the %s intro video', 'section-collection' ), name || __( 'plugin', 'section-collection' ) )}>
                            {playIcon}
                        </button>}

                        {video && <span className='bpscDashWelcomeBannerCaption'>{videoCaption}</span>}
                    </div>}

                    {layouts?.length > 0 && <div className='bpscDashWelcomeFormats'>
                        <span className='bpscDashWelcomeFormatsLabel'>{layoutsLabel}</span>
                        {layouts.map((f) => <span key={f} className='bpscDashWelcomeFormat'>{f}</span>)}
                    </div>}

                    <div className='bpscDashWelcomeButtons'>
                        {startButton?.url && startButton?.label && <Button
                            className='bpscDashWelcomeBtn bpscDashWelcomeBtnPrimary'
                            href={ safeHref( startButton.url ) }
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <PlusIcon />
                            {primaryCtaLabel}
                        </Button>}

                        <Button className='bpscDashWelcomeBtn bpscDashWelcomeBtnSecondary' href='#/demos'>
                            <GridIcon />
                            {__( 'View Demos', 'section-collection' )}
                        </Button>

                        <a className='bpscDashWelcomeBtnGhost' href='#pricing'>
                            <CrownIcon />
                            {__( 'Upgrade to Pro', 'section-collection' )}
                            <ArrowRightIcon />
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div className='bpscDashExtraRow'>
            <BlocksCard {...props} allBlocks={overviewBlocks} seeAllLink='#/blocks' visibleCount={9} cardTitle={__( 'Sections', 'section-collection' )} />
            {children}
        </div>

        <div className='bpscDashContentRow'>
            <Changelog {...props} />
            <ProAds {...props} />
        </div>

        <div className='bpscDashHelpRow'>
            {resolvedHelpItems.map((item, index) => item.link && <div key={index} className='bpscDashHelpCard bPlDashboardCard'>
                {item.image && <figure>
                    <img src={item.image} alt={item.title} />
                </figure>}

                <h4>{item.title} {item.titleIcon}</h4>

                <p>{item.description}</p>

                <Button href={ safeHref( item.link ) } target='_blank' rel='noopener noreferrer'>{item.linkText}</Button>
            </div>)}
        </div>

        {showVideo && video && !isYoutube && <div className='bPlVideoModal'>
            <div className='bPlVideoModalContent'>
                <button className='closeModal' onClick={() => setShowVideo(false)} aria-label={__( 'Close video', 'section-collection' )}>
                    {closeIcon}
                </button>

                <video key={video} src={video} autoPlay controls playsInline />
            </div>

            <div className='bPlVideoModalOverlay' onClick={() => setShowVideo(false)} />
        </div>}
    </div>;
};

export default withSelect((select) => {
    const core = select('core');
    return {
        currentUser: core.getCurrentUser?.()
    };
})(Welcome);
