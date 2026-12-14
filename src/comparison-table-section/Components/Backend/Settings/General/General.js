import { __, sprintf } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, TextControl, TextareaControl, ToggleControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { BButtonGroup, Device, Label } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { syncColumns } from '../../../../utils/model';
import { ColumnItems, RowItems, CtContext } from './Items';
import { themeStyleOptions, layoutTypeOptions, mobileOptions, iconOptions, sectionTagOptions, headingTagOptions, headAlignOptions, styleItems, MAX_COLUMNS } from '../../../../utils/options';

/**
 * Apply a "Choose Style" preset, ONE LEVEL DEEP: an object attribute like
 * `layout` gets the preset's keys and keeps its other keys (max width, mobile
 * mode…). Columns, rows, text and toggles are never part of a preset, so
 * switching styles never discards them.
 */
function applyStyle( key, attributes, setAttributes ) {
	const preset = styleItems[ key ];
	if ( ! preset ) {
		setAttributes( { themeStyle: updateData( attributes.themeStyle, key, 'theme' ) } );
		return;
	}

	const isPlainObject = ( v ) => v && 'object' === typeof v && ! Array.isArray( v );
	const merged = {};
	Object.keys( preset ).forEach( ( attrKey ) => {
		const presetVal = preset[ attrKey ];
		const currentVal = attributes[ attrKey ];
		merged[ attrKey ] = isPlainObject( presetVal ) && isPlainObject( currentVal ) ? { ...currentVal, ...presetVal } : presetVal;
	} );

	setAttributes( { ...merged, themeStyle: { theme: key } } );
}

const General = ( { attributes, setAttributes, device } ) => {
	const { themeStyle, sectionTag, ariaLabel, layout, elements, content, columns, rows } = attributes;
	const isTable = 'cards' !== layout?.type;

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateLayout = ( field, value ) => setAttributes( { layout: updateData( layout, value, field ) } );

	const toggle = ( label, key, help ) => (
		<ToggleControl className="mt10" label={ label } help={ help } checked={ !! elements?.[ key ] } onChange={ ( v ) => updateElements( key, v ) } __nextHasNoMarginBottom />
	);
	const text = ( label, field, help ) => <TextControl label={ label } help={ help } value={ content?.[ field ] || '' } onChange={ ( v ) => updateContent( field, v ) } />;

	return (
		<CtContext.Provider value={ { columns: columns || [], elements: elements || {} } }>
			<PanelBody className="bPlPanelBody" title={ __( 'Comparison Styles', 'section-collection' ) } initialOpen={ true }>
				<SelectControl label={ __( 'Choose Style', 'section-collection' ) } value={ themeStyle?.theme } options={ themeStyleOptions } onChange={ ( v ) => applyStyle( v, attributes, setAttributes ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Layout', 'section-collection' ) } initialOpen={ false }>
				<BButtonGroup label={ __( 'Layout', 'section-collection' ) } value={ isTable ? 'table' : 'cards' } options={ layoutTypeOptions } onChange={ ( v ) => updateLayout( 'type', v ) } />
				{ isTable && (
					<>
						<BButtonGroup
							label={ __( 'On phones', 'section-collection' ) }
							value={ 'scroll' === layout?.mobile ? 'scroll' : 'stack' }
							options={ mobileOptions }
							onChange={ ( v ) => updateLayout( 'mobile', v ) }
						/>
						<ToggleControl
							label={ __( 'Keep column names visible while scrolling', 'section-collection' ) }
							checked={ !! layout?.sticky }
							onChange={ ( v ) => updateLayout( 'sticky', v ) }
							__nextHasNoMarginBottom
						/>
						<ToggleControl label={ __( 'Striped rows', 'section-collection' ) } checked={ !! layout?.zebra } onChange={ ( v ) => updateLayout( 'zebra', v ) } __nextHasNoMarginBottom />
						<RangeControl label={ __( 'Feature column width (%)', 'section-collection' ) } value={ layout?.firstColWidth ?? 34 } onChange={ ( v ) => updateLayout( 'firstColWidth', v ) } min={ 15 } max={ 60 } />
					</>
				) }
				{ ! isTable && (
					<>
						<PanelRow className="mt10 mb5">
							<Label className="mt0">{ __( 'Gap between cards', 'section-collection' ) }</Label>
							<Device />
						</PanelRow>
						<UnitControl value={ layout?.gap?.[ device ] || '' } onChange={ ( v ) => updateLayout( 'gap', updateData( layout?.gap || {}, v, device ) ) } />
					</>
				) }
				<BButtonGroup label={ __( 'Tick and cross icons', 'section-collection' ) } value={ 'plain' === layout?.icons ? 'plain' : 'circle' } options={ iconOptions } onChange={ ( v ) => updateLayout( 'icons', v ) } />
				<BButtonGroup label={ __( 'Header alignment', 'section-collection' ) } value={ layout?.headAlign || 'center' } options={ headAlignOptions } onChange={ ( v ) => updateLayout( 'headAlign', v ) } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Content max width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ layout?.contentMaxWidth?.[ device ] || '' } onChange={ ( v ) => updateLayout( 'contentMaxWidth', updateData( layout?.contentMaxWidth || {}, v, device ) ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Header', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				{ elements?.isEyebrow && text( __( 'Eyebrow text', 'section-collection' ), 'eyebrow' ) }
				{ toggle( __( 'Show heading', 'section-collection' ), 'isHeading' ) }
				{ elements?.isHeading && (
					<>
						{ text( __( 'Heading', 'section-collection' ), 'heading' ) }
						<BButtonGroup label={ __( 'Heading tag', 'section-collection' ) } value={ content?.headingTag || 'h2' } options={ headingTagOptions } onChange={ ( v ) => updateContent( 'headingTag', v ) } />
					</>
				) }
				{ toggle( __( 'Show description', 'section-collection' ), 'isDesc' ) }
				{ elements?.isDesc && <TextareaControl label={ __( 'Description', 'section-collection' ) } value={ content?.desc || '' } onChange={ ( v ) => updateContent( 'desc', v ) } rows={ 3 } /> }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Columns', 'section-collection' ) } initialOpen={ false }>
				<p className="bpsc-ct-help">
					{ sprintf(
						// translators: %d: the most columns shown.
						__( 'What you compare: your product, other products, or "Before" and "After". Up to %d columns are shown.', 'section-collection' ),
						MAX_COLUMNS
					) }
				</p>
				{ toggle( __( 'Show logos', 'section-collection' ), 'isLogo' ) }
				{ toggle( __( 'Show badges', 'section-collection' ), 'isBadge' ) }
				{ toggle( __( 'Show buttons', 'section-collection' ), 'isButtons' ) }
				<ColumnItems items={ columns } onChange={ ( v ) => setAttributes( syncColumns( v, rows ) ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Rows', 'section-collection' ) } initialOpen={ false }>
				<p className="bpsc-ct-help">{ __( 'Each row is one feature. Add a "Group heading" row to start a new group.', 'section-collection' ) }</p>
				{ isTable && toggle( __( 'Show row explanations', 'section-collection' ), 'isRowDesc' ) }
				<RowItems items={ rows } onChange={ ( v ) => setAttributes( { rows: v } ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Labels & Note', 'section-collection' ) } initialOpen={ false }>
				{ isTable && text( __( 'Feature column title', 'section-collection' ), 'featureLabel', __( 'Shown above the feature names. Leave empty to hide.', 'section-collection' ) ) }
				<p className="bpsc-ct-help">{ __( 'Screen readers say these words instead of the tick, cross and dash icons.', 'section-collection' ) }</p>
				{ text( __( 'Tick means', 'section-collection' ), 'yesText' ) }
				{ text( __( 'Cross means', 'section-collection' ), 'noText' ) }
				{ text( __( 'Dash means', 'section-collection' ), 'partialText' ) }
				{ toggle( __( 'Show note under the table', 'section-collection' ), 'isNote' ) }
				{ elements?.isNote && text( __( 'Note', 'section-collection' ), 'note' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'More Options', 'section-collection' ) } initialOpen={ false }>
				<SelectControl label={ __( 'Section HTML tag', 'section-collection' ) } value={ sectionTag } options={ sectionTagOptions } onChange={ ( v ) => setAttributes( { sectionTag: v } ) } />
				<TextControl label={ __( 'Accessible label (aria-label)', 'section-collection' ) } value={ ariaLabel || '' } onChange={ ( v ) => setAttributes( { ariaLabel: v } ) } />
			</PanelBody>
		</CtContext.Provider>
	);
};

export default General;
