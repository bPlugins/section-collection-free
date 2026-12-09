import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	__experimentalInputControl as InputControl,
	__experimentalUnitControl as UnitControl,
	TextareaControl,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, ItemsPanel, Label } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	contentAlignOptions,
} from '../../../../utils/options';
import QuestionSettings from './QuestionSettings';
import ResultSettings from './ResultSettings';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
	} = attributes;

	const {
		badgeText,
		title,
		subtitle,
		startButtonLabel,
		questions = [],
		results = [],
		emailCapturePlaceholder,
		emailCaptureButtonLabel,
		retakeLabel,
	} = content || {};

	const {
		isBadge,
		isTitle,
		isSubtitle,
		isProgressBar,
		isRetakeButton,
		isEmailCapture,
		isResultIcon,
	} = elements || {};

	const setQuestions = ( newQuestions ) =>
		setAttributes( { content: updateData( content, newQuestions, 'questions' ) } );

	const setResults = ( newResults ) =>
		setAttributes( { content: updateData( content, newResults, 'results' ) } );

	return (
		<>
			{ /* Theme Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Theme Style', 'section-collection' ) }
				initialOpen={ true }
			>
				<SelectControl
					label={ __( 'Select Style', 'section-collection' ) }
					value={ themeStyle?.theme }
					options={ themeStyleOptions }
					onChange={ ( val ) =>
						setAttributes( { themeStyle: updateData( themeStyle, val, 'theme' ) } )
					}
				/>
			</PanelBody>

			{ /* Section Header */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Header', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Badge', 'section-collection' ) }
					checked={ isBadge }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBadge' ) } )
					}
				/>
				{ isBadge && (
					<InputControl
						className="mt5"
						label={ __( 'Badge Text', 'section-collection' ) }
						placeholder={ __( 'Quick Quiz', 'section-collection' ) }
						value={ badgeText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'badgeText' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Title', 'section-collection' ) }
					checked={ isTitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isTitle' ) } )
					}
				/>
				{ isTitle && (
					<InputControl
						className="mt5"
						label={ __( 'Title', 'section-collection' ) }
						placeholder={ __( 'Find the Right Plan for You', 'section-collection' ) }
						value={ title }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'title' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Subtitle', 'section-collection' ) }
					checked={ isSubtitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isSubtitle' ) } )
					}
				/>
				{ isSubtitle && (
					<TextareaControl
						className="mt5"
						label={ __( 'Subtitle', 'section-collection' ) }
						placeholder={ __( 'Answer a few quick questions and we\'ll match you with the best option.', 'section-collection' ) }
						value={ subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }

				<InputControl
					className="mt10"
					label={ __( 'Start Button Label', 'section-collection' ) }
					placeholder={ __( 'Take the Quiz', 'section-collection' ) }
					value={ startButtonLabel }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'startButtonLabel' ) } )
					}
				/>
			</PanelBody>

			{ /* Quiz Settings */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Quiz Settings', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Progress Bar', 'section-collection' ) }
					checked={ isProgressBar }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isProgressBar' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Retake Button', 'section-collection' ) }
					checked={ isRetakeButton }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isRetakeButton' ) } )
					}
				/>
				{ isRetakeButton && (
					<InputControl
						className="mt5"
						label={ __( 'Retake Label', 'section-collection' ) }
						placeholder={ __( 'Retake Quiz', 'section-collection' ) }
						value={ retakeLabel }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'retakeLabel' ) } )
						}
					/>
				) }
				<ToggleControl
					className="mt10"
					label={ __( 'Email Capture Before Results', 'section-collection' ) }
					checked={ isEmailCapture }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isEmailCapture' ) } )
					}
				/>
				{ isEmailCapture && (
					<>
						<InputControl
							className="mt5"
							label={ __( 'Email Field Placeholder', 'section-collection' ) }
							placeholder={ __( 'Enter your email to see results', 'section-collection' ) }
							value={ emailCapturePlaceholder }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'emailCapturePlaceholder' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Email Submit Button Label', 'section-collection' ) }
							placeholder={ __( 'Show My Results', 'section-collection' ) }
							value={ emailCaptureButtonLabel }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'emailCaptureButtonLabel' ) } )
							}
						/>
						<p style={ { fontSize: '11px', color: '#6b7280', marginTop: '6px' } }>
							{ __( 'Email capture is UI-only in the editor preview. Wire up a backend endpoint or newsletter integration in your theme / plugin code to process submissions.', 'section-collection' ) }
						</p>
					</>
				) }
			</PanelBody>

			{ /* Questions Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Questions', 'section-collection' ) }
				initialOpen={ false }
			>
				<ItemsPanel
					design="sortable"
					value={ questions }
					onChange={ setQuestions }
					newItem={ {
						id: genId( 'q' ),
						question: __( 'New Question', 'section-collection' ),
						inputType: 'button',
						choices: [
							{ id: genId( 'c' ), label: __( 'Option A', 'section-collection' ), value: 'option-a' },
							{ id: genId( 'c' ), label: __( 'Option B', 'section-collection' ), value: 'option-b' },
						],
					} }
					itemLabel={ __( 'Question', 'section-collection' ) }
					ItemSettings={ QuestionSettings }
					title="question"
				/>
			</PanelBody>

			{ /* Results Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Results', 'section-collection' ) }
				initialOpen={ false }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '12px' } }>
					{ __( 'Results are matched in order. A result with no conditions is the fallback/default. Conditions use AND logic â€” all conditions in a result must match.', 'section-collection' ) }
				</p>
				<ToggleControl
					label={ __( 'Show Result Icon', 'section-collection' ) }
					checked={ isResultIcon }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isResultIcon' ) } )
					}
				/>
				<ItemsPanel
					design="sortable"
					value={ results }
					onChange={ setResults }
					newItem={ {
						id: genId( 'r' ),
						label: __( 'New Result', 'section-collection' ),
						heading: __( "You're a great match!", 'section-collection' ),
						description: __( 'Here is why this option is perfect for you.', 'section-collection' ),
						icon: 'check',
						ctaLabel: __( 'Get Started', 'section-collection' ),
						ctaUrl: '#',
						ctaNewTab: false,
						conditions: [],
					} }
					itemLabel={ __( 'Result', 'section-collection' ) }
					ItemSettings={ ResultSettings }
					title="label"
				/>
			</PanelBody>

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Header Alignment', 'section-collection' ) }
					value={ layout?.contentAlign }
					options={ contentAlignOptions }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'contentAlign' ) } )
					}
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Section Max Width', 'section-collection' ) }
					value={ layout?.maxWidth }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'maxWidth' ) } )
					}
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Quiz Panel Max Width', 'section-collection' ) }
					value={ layout?.quizPanelMaxWidth }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'quizPanelMaxWidth' ) } )
					}
				/>
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Section Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ wrapper?.padding?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { wrapper: updateData( wrapper, values, 'padding', device ) } )
					}
				/>
			</PanelBody>
		</>
	);
};

export default General;
