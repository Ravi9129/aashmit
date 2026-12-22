import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { UserRole } from '../models/session.model';
import { TestUser } from '../models/test-user.model';
import { testUserId } from '../utils/test-user-id';

/** Password of every test user. It protects nothing: this file is sent to every browser. */
export const TEST_PASSWORD = 'Test@123';

const testUser = (
  name: string,
  role: UserRole,
  accountId: string,
  email: string,
  description: string,
): TestUser => ({
  id: testUserId(role, email),
  name,
  role,
  accountId,
  email,
  password: TEST_PASSWORD,
  description,
});

/** Remove this file when the real sign-in is connected. */
export const TEST_USERS: TestUser[] = [
  testUser(
    'Sample shopper',
    'customer',
    'sample-shopper',
    'shopper@aasmit.test',
    'Shopping, orders, returns, payments and refunds',
  ),
  testUser(
    'Master team (owner)',
    'master',
    'master',
    'master@aasmit.test',
    'Controls sellers, brands, products, orders, payments and rules',
  ),
  testUser(
    'Aasmit store team',
    'seller',
    OWN_SELLER_ID,
    'store@aasmit.test',
    'Our own products, stock and orders',
  ),
  testUser(
    'Meera Crafts (sample)',
    'seller',
    'meera-crafts',
    'seller@aasmit.test',
    'Another seller with its own brand and payouts',
  ),
  testUser(
    'Shree Textiles (sample)',
    'vendor',
    'sample-vendor',
    'vendor@aasmit.test',
    'Supplies stock to the Aasmit store and sends bills',
  ),
  testUser(
    'Delivery team',
    'logistic',
    'logistic',
    'delivery@aasmit.test',
    'Shipments, return pickups and cash on delivery',
  ),
  testUser(
    'Order staff (sample)',
    'master',
    'sample-staff',
    'staff@aasmit.test',
    'Master area with only orders, returns and support',
  ),
  testUser(
    'North Loom (sample)',
    'seller',
    'north-loom',
    'new-seller@aasmit.test',
    'A seller who waits for approval',
  ),
  testUser(
    'Second shopper',
    'customer',
    'second-shopper',
    'shopper2@aasmit.test',
    'A new shopper without orders',
  ),
];
