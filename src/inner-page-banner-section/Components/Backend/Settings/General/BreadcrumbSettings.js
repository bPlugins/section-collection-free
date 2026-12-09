import { __ } from '@wordpress/i18n';
import { RangeControl, TextControl, ToggleControl } from '@wordpress/components';
import { BButtonGroup, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';

const BreadcrumbSettings = ( { attributes, setAttributes, toggle, positionOptions, separatorOptions } ) => {
	const { breadcrumb } = attributes;
	const update = ( field, value ) => setAttributes( { breadcrumb: updateData( breadcrumb, value, field ) } );
	const check = ( label, field, fallback = true ) => (
		<ToggleControl
			className="mt10"
			label={ label }
			checked={ undefined === breadcrumb?.[ field ] ? fallback : !! breadcrumb[ field ] }
			onChange={ ( v ) => update( field, v ) }
			__nextHasNoMarginBottom
		/>
	);

	return (
		<>
			{ toggle( __( 'Show breadcrumb', 'section-collection' ), 'isBreadcrumb' ) }
			<BButtonGroup
				label={ __( 'Position', 'section-collection' ) }
				value={ breadcrumb?.position || 'below' }
				options={ positionOptions }
				onChange={ ( v ) => update( 'position', v ) }
			/>
			<BButtonGroup
				label={ __( 'Separator', 'section-collection' ) }
				value={ breadcrumb?.separator || 'chevron' }
				options={ separatorOptions }
				onChange={ ( v ) => update( 'separator', v ) }
			/>
			{ 'custom' === breadcrumb?.separator && (
				<TextControl
					className="mt10"
					label={ __( 'Custom separator (up to 3 characters)', 'section-collection' ) }
					value={ breadcrumb?.customSeparator || '' }
					maxLength={ 3 }
					onChange={ ( v ) => update( 'customSeparator', v.slice( 0, 3 ) ) }
				/>
			) }
			<TextControl
				className="mt10"
				label={ __( 'Home label', 'section-collection' ) }
				value={ breadcrumb?.homeLabel || '' }
				onChange={ ( v ) => update( 'homeLabel', v ) }
			/>
			{ check( __( 'Show Home', 'section-collection' ), 'showHome' ) }
			{ check( __( 'Show current page', 'section-collection' ), 'showCurrent' ) }
			{ check( __( 'Hide on home page', 'section-collection' ), 'hideOnFrontPage' ) }
			{ check( __( 'Show the Blog page in post trails', 'section-collection' ), 'showBlogPage' ) }
			<RangeControl
				className="mt10"
				label={ __( 'Max items (0 = all)', 'section-collection' ) }
				help={ __( 'Long trails collapse the middle into an ellipsis.', 'section-collection' ) }
				value={ breadcrumb?.maxItems || 0 }
				onChange={ ( v ) => update( 'maxItems', v ) }
				min={ 0 }
				max={ 8 }
			/>
			<TextControl
				className="mt10"
				label={ __( 'Navigation label (aria-label)', 'section-collection' ) }
				value={ breadcrumb?.ariaLabel || '' }
				onChange={ ( v ) => update( 'ariaLabel', v ) }
			/>
			{ check( __( 'Breadcrumb data for Google (SEO)', 'section-collection' ), 'schema', false ) }
			<Notice className="mt10" status="info">
				{ __( 'Invisible: nothing changes on the page. It adds BreadcrumbList data to the page source of the published page so Google can show this trail in search results. Check it with Google\'s Rich Results Test. Leave it off if an SEO plugin (Yoast, Rank Math, AIOSEO, SEOPress) already adds breadcrumb data.', 'section-collection' ) }
			</Notice>
		</>
	);
};

export default BreadcrumbSettings;
