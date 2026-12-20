import { __ } from '@wordpress/i18n';
import { Outlet, Link, useLocation } from 'react-router-dom';

// import Header from '../../../bpl-tools/Admin/Header/Header';
import Header from '../../../../../bpl-tools/Admin/Header';

const navigation = [
	{ name: __( 'Welcome', 'section-collection' ), href: '/welcome' },
	{ name: __( 'Sections', 'section-collection' ), href: '/blocks' },
	{ name: __( 'Pro Sections', 'section-collection' ), href: '/pro-blocks' },
	{ name: __( 'Demos', 'section-collection' ), href: '/demos' },
	{ name: __( 'Pricing', 'section-collection' ), href: '/pricing' },
	{ name: __( 'Feature Comparison', 'section-collection' ), href: "/feature-comparison" }
];

const Layout = (props) => {
	const location = useLocation();

	return (
		<div className="bPlDashboard bPlDashboardV4">
			<Header {...props}>
				<nav className="bPlDashboardNav">
					{navigation
						?.map((item, index) => (
							<Link
								key={index}
								to={item.href}
								className={`navLink ${location.pathname === item.href ? "active" : ""
									}`}
							>
								{item.name}
							</Link>
						))}
				</nav>
			</Header>

			<main className="bPlDashboardMain">
				<Outlet />
			</main>
		</div>
	);
};
export default Layout;