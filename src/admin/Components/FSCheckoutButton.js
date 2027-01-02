// Copy of bpl-tools 2.3.1 Admin/FSCheckoutButton (the newer free library has no such button).
import Button from '../../../../bpl-tools/Components/Button/Button';
import { checkoutLinkProps } from '../../../../bpl-tools/Admin/utils/checkout';

/**
 * FSCheckoutButton Component
 * A button that opens the Freemius hosted checkout for a plan in a new tab.
 *
 * @param {object} props - Component props
 * @param {object} props.freemius - Freemius configuration {product_id (or plugin_id), plan_id}. public_key is no longer needed
 * @param {object} [props.options] - Checkout options added to the URL: { licenses, billing_cycle, coupon, … }. Callbacks and objects are ignored
 * @param {object} [props.buttonProps] - Props to pass to the underlying Button component
 * @returns {JSX.Element}
 */
const FSCheckoutButton = ({ freemius, options, buttonProps, children }) => {
	const { product_id, plugin_id, plan_id } = freemius || {};

	return <Button {...buttonProps} {...checkoutLinkProps(product_id || plugin_id, plan_id, options)}>
		{children}
	</Button>
}
export default FSCheckoutButton;
