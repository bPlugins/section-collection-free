/**
 * QuizEngine — shared React hooks and helpers for quiz state management.
 *
 * Imported by each Style component so the logic isn't duplicated.
 */
import { useState, useCallback } from '@wordpress/element';
import { resolveResult } from '../../utils/functions';

/**
 * useQuizState — manages the full quiz lifecycle.
 *
 * Stages:
 *   'intro'   — landing/start screen
 *   'question' — answering step N of M
 *   'email'   — optional email capture gate
 *   'result'  — final result card
 *
 * @param {Array}   questions        - Array of question objects.
 * @param {Array}   results          - Array of result objects.
 * @param {boolean} showEmailCapture - Whether to show email gate.
 * @return {Object} Quiz state and action callbacks.
 */
export const useQuizState = ( questions = [], results = [], showEmailCapture = false ) => {
	const [ stage, setStage ]         = useState( 'intro' );
	const [ currentStep, setCurrentStep ] = useState( 0 );
	const [ answers, setAnswers ]     = useState( {} );
	const [ matchedResult, setMatchedResult ] = useState( null );
	const [ email, setEmail ]         = useState( '' );

	const totalSteps = questions.length;

	const startQuiz = useCallback( () => {
		setStage( 'question' );
		setCurrentStep( 0 );
		setAnswers( {} );
		setMatchedResult( null );
		setEmail( '' );
	}, [] );

	const selectAnswer = useCallback( ( questionId, value ) => {
		setAnswers( prev => ( { ...prev, [ questionId ]: value } ) );
	}, [] );

	const goNext = useCallback( ( currentAnswers ) => {
		const newStep = currentStep + 1;
		if ( newStep >= totalSteps ) {
			// All questions answered — resolve result.
			const resolved = resolveResult( results, currentAnswers );
			setMatchedResult( resolved );
			if ( showEmailCapture ) {
				setStage( 'email' );
			} else {
				setStage( 'result' );
			}
		} else {
			setCurrentStep( newStep );
		}
	}, [ currentStep, totalSteps, results, showEmailCapture ] );

	const goBack = useCallback( () => {
		if ( currentStep > 0 ) {
			setCurrentStep( currentStep - 1 );
		} else {
			setStage( 'intro' );
		}
	}, [ currentStep ] );

	const submitEmail = useCallback( () => {
		// UI only — no server call. The theme/plugin handles actual submission.
		setStage( 'result' );
	}, [] );

	const retake = useCallback( () => {
		setStage( 'intro' );
		setCurrentStep( 0 );
		setAnswers( {} );
		setMatchedResult( null );
		setEmail( '' );
	}, [] );

	const progress = totalSteps > 0
		? Math.round( ( currentStep / totalSteps ) * 100 )
		: 0;

	return {
		stage,
		currentStep,
		answers,
		matchedResult,
		email,
		setEmail,
		totalSteps,
		progress,
		startQuiz,
		selectAnswer,
		goNext,
		goBack,
		submitEmail,
		retake,
	};
};
