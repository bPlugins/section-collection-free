import { produce } from 'immer';

export const updateData = ( attr, value, ...props ) => {
	if ( props.length === 0 ) {
		return value;
	}
	const [ currentProp, ...remainingProps ] = props;
	if ( remainingProps.length === 0 ) {
		return produce( attr || {}, ( draft ) => {
			draft[ currentProp ] = value;
		} );
	}
	return produce( attr || {}, ( draft ) => {
		if ( ! Object.prototype.hasOwnProperty.call( draft, currentProp ) ) {
			draft[ currentProp ] = {};
		}
		draft[ currentProp ] = updateData(
			draft[ currentProp ],
			value,
			...remainingProps
		);
	} );
};

// Format event datetime to readable parts
export const formatEventDate = ( datetimeStr ) => {
	if ( ! datetimeStr ) {
		return { day: '--', month: '---', full: '', time: '', isoDate: null };
	}

	const date = new Date( datetimeStr );
	if ( isNaN( date.getTime() ) ) {
		return {
			day: '--',
			month: '---',
			full: datetimeStr,
			time: '',
			isoDate: null,
		};
	}

	const months = [
		'Jan',
		'Feb',
		'Mar',
		'Apr',
		'May',
		'Jun',
		'Jul',
		'Aug',
		'Sep',
		'Oct',
		'Nov',
		'Dec',
	];
	const monthsFull = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December',
	];

	const day = String( date.getDate() ).padStart( 2, '0' );
	const month = months[ date.getMonth() ];
	const monthFull = monthsFull[ date.getMonth() ];
	const year = date.getFullYear();

	const hours = date.getHours();
	const minutes = String( date.getMinutes() ).padStart( 2, '0' );
	const ampm = hours >= 12 ? 'PM' : 'AM';
	const hours12 = hours % 12 === 0 ? 12 : hours % 12;
	const time = `${ hours12 }:${ minutes } ${ ampm }`;

	return {
		day,
		month,
		monthFull,
		year,
		full: `${ monthFull } ${ parseInt( day, 10 ) }, ${ year }`,
		time,
		isoDate: date,
	};
};

// Sort events by date
export const sortEventsByDate = ( events, order = 'asc' ) => {
	const arr = [ ...( events || [] ) ];
	arr.sort( ( a, b ) => {
		const da = new Date( a?.datetime || 0 ).getTime();
		const db = new Date( b?.datetime || 0 ).getTime();
		if ( isNaN( da ) && isNaN( db ) ) {
			return 0;
		}
		if ( isNaN( da ) ) {
			return 1;
		}
		if ( isNaN( db ) ) {
			return -1;
		}
		return order === 'desc' ? db - da : da - db;
	} );
	return arr;
};

// Split into upcoming / past based on current time
export const splitEvents = ( events ) => {
	const now = Date.now();
	const upcoming = [];
	const past = [];
	( events || [] ).forEach( ( e ) => {
		const t = new Date( e?.datetime || 0 ).getTime();
		if ( isNaN( t ) || t >= now ) {
			upcoming.push( e );
		} else {
			past.push( e );
		}
	} );
	return { upcoming, past };
};

// "17:00" → "5:00 PM", so the end time reads like the start time (it showed raw 24-hour time)
export const formatClock = ( hhmm ) => {
	const m = /^(\d{1,2}):(\d{2})$/.exec( String( hhmm || '' ).trim() );
	if ( ! m ) return hhmm;
	const h = parseInt( m[ 1 ], 10 );
	return `${ h % 12 === 0 ? 12 : h % 12 }:${ m[ 2 ] } ${ h >= 12 ? 'PM' : 'AM' }`;
};
