import test from 'node:test';
import assert from 'node:assert/strict';
import { initialData } from '../src/data/fixtures.js';
import { applyLocalCommand } from '../src/services/localCommands.js';
import { parentDistributor, publicContactPayload, scope, supportDesk } from '../src/services/workspace.js';

test('retailer support follows the parent distributor and falls back without one', () => {
  const data = initialData();
  const retailer = data.accounts.find(a => a.id === 'r');
  const distributor = data.accounts.find(a => a.id === 'd');
  const desk = supportDesk(data, retailer);
  assert.equal(parentDistributor(data, retailer).id, 'd');
  assert.equal(desk.dealerName, distributor.name);
  assert.equal(desk.shopName, distributor.business);
  assert.equal(desk.servicePhone, distributor.mobile);
  const direct = supportDesk(data, data.accounts.find(a => a.id === 'r2'));
  assert.equal(direct.servicePhone, '7561964484');
  assert.equal(direct.showSecondarySlot, true);
});

test('customer sees the dealer contact and the distributor service number', () => {
  const data = initialData();
  const customer = data.accounts.find(a => a.role === 'Customer' && a.parent === 'r');
  const desk = supportDesk(data, customer);
  const retailer = data.accounts.find(a => a.id === 'r');
  const distributor = data.accounts.find(a => a.id === 'd');
  assert.equal(desk.contactPhone, retailer.mobile);
  assert.equal(desk.shopName, retailer.business);
  assert.equal(desk.servicePhone, distributor.mobile);
});

test('company roles use the helpline and admin can store a secondary number', () => {
  let data = initialData();
  const admin = data.accounts.find(a => a.id === 'a');
  assert.equal(supportDesk(data, admin).servicePhone, '7561964484');
  assert.equal(supportDesk(data, data.accounts.find(a => a.id === 't')).contactPhone, '7561964484');
  assert.equal(supportDesk(data, admin).secondaryPhone, '');
  data = applyLocalCommand(data, admin, 'support.secondary', { secondarySupportPhone: '9000000000' });
  assert.equal(supportDesk(data, admin).secondaryPhone, '9000000000');
  assert.throws(() => applyLocalCommand(data, data.accounts.find(a => a.id === 'r'), 'support.secondary', { secondarySupportPhone: '9000000001' }));
});

test('public auto-reply follows the selected purpose and feedback stays with the sender', () => {
  const partnership = publicContactPayload({ name: 'Asha Singh', email: 'asha@example.test', phone: '', purpose: 'partnership', message: 'We want to open a retailer counter in Gaya.' });
  assert.match(partnership.autoReply.body, /onboarding|partnership enquiry/i);
  assert.match(partnership.autoReply.body, /9:00 AM to 7:00 PM/);
  const service = publicContactPayload({ name: 'Asha Singh', email: 'asha@example.test', purpose: 'customer-service', message: 'Need help with this month EMI receipt.' });
  assert.match(service.autoReply.body, /Ticket reference/);
  assert.match(service.autoReply.body, /7561964484/);
  let data = initialData();
  const retailer = data.accounts.find(a => a.id === 'r');
  data = applyLocalCommand(data, retailer, 'feedback.create', { message: 'The collection screen is slow.', rating: 'Average', suggestion: 'Add a search box' });
  assert.equal(scope(data, retailer).feedback.length, 1);
  assert.equal(scope(data, data.accounts.find(a => a.id === 'a')).feedback.length, 0);
  assert.equal(scope(data, retailer).feedback[0].inbox, 'famousemisafe26@gmail.com');
});
