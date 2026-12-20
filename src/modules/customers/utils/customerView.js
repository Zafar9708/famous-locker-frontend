export function customerStatus(customer, mode) {
  if (mode !== 'live') return customer.status || 'Unknown';
  if (customer.deviceCount === 0) return 'Not registered';
  if (customer.status === 'Pending' && customer.statusSource === 'local-workflow') return 'Pending';
  if (customer.providerVerified === true && ['Active','Locked','Removed'].includes(customer.status)) return customer.status;
  return 'Unknown';
}
export function indianMobile(value) {
  const raw = String(value ?? '').trim();
  if (!/^(?:\+?91[ -]?)?[6-9](?:[ -]?\d){9}$/.test(raw)) return '';
  const digits = raw.replace(/\D/g, '');
  return digits.length === 10 ? '91' + digits : digits;
}
export function demoCustomer(customer, business) {
  return /(^|\s)demo(\s|$)/i.test(String(business ?? '')) ||
    /@example\.invalid$/i.test(String(customer.email ?? ''));
}
export function whatsappContact(customer, business, mode) {
  const phone = indianMobile(customer.mobile);
  const demo = mode !== 'live' || demoCustomer(customer, business);
  const message = 'Hello, this is Famous Communication. Please let us know if you need assistance.';
  return { phone, demo, message, url: phone && !demo && customer.mobileVerified === true
    ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message) : '' };
}
let reviewCustomer = null;
export function requestDeviceReview(ctx, customerId) {
  reviewCustomer = customerId;
  ctx.go('details', customerId);
}
export function takeDeviceReview(customerId) {
  const matches = reviewCustomer === customerId;
  reviewCustomer = null;
  return matches;
}