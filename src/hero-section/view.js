import { createRoot } from 'react-dom/client';

import './style.scss';
import Style from './Components/Common/Style';
import Layout from './Components/Common/Wrapper';
import { safeHref } from '../utils/security';
import { clean } from '../utils/RichTextLite';
import { cssId } from '../utils/cssSafe';

// 2.0.15: title and sub title were printed without cleaning; the sub title (a sentence) was an <h4> — now a <p>;
// buttons without a link were links to "#" — they now show as plain labels; links can open in a new tab;
// the image has its alt text.
const btn = ( link, text ) => {
	const url = String( link?.url || '' ).trim();
	return url && url !== '#'
		? <a href={ safeHref( url ) } className='btn' target={ link?.opensInNewTab ? '_blank' : undefined } rel={ link?.opensInNewTab ? 'noopener noreferrer' : undefined } dangerouslySetInnerHTML={{ __html: clean( text ) }} />
		: <span className='btn' dangerouslySetInnerHTML={{ __html: clean( text ) }} />;
};

document.addEventListener('DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll('.wp-block-bpsc-section-collection');
	blockEls.forEach(blockEl => {
		const attributes = JSON.parse(blockEl.dataset.attributes);
		const { content } = attributes;
		const { title, subTitle, btnOneText, btnTwoText, img, btnOneUrl, btnTwoUrl } = content;

		const titleArea = <h2 className='title' dangerouslySetInnerHTML={{ __html: clean( title ) }} />
		const subTitleArea = <p className='subTitle' dangerouslySetInnerHTML={{ __html: clean( subTitle ) }} />
		const btnOneTextArea = btn( btnOneUrl, btnOneText )
		const btnTwoTextArea = btn( btnTwoUrl, btnTwoText )
		const imgArea = img?.url ? <div className="imgArea"><div className="img"><img src={img.url} alt={img.alt || ''} loading="lazy" decoding="async" /></div></div> : null

		const itemsProps = {
			titleArea,
			subTitleArea,
			btnOneTextArea,
			btnTwoTextArea,
			imgArea
		}

		createRoot(blockEl).render(<>
			<Style attributes={attributes} id={cssId(blockEl.id)} />
			<div className={`bpscSectionCollection`}>
				<Layout attributes={attributes} {...itemsProps} />
			</div>
		</>);

		blockEl?.removeAttribute('data-attributes');
	});
});



