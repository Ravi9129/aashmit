import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { fakeApi } from '@shared/testing/fake-api';
import { environment } from '../../../../../environments/environment';
import { SignInResult } from '../models/sign-in-result.model';
import { ApiClient } from '../services/api-client.service';
import { TokenService } from '../services/token.service';

const API = environment.apiUrl;
const result = (accessToken: string, minutes = 15): SignInResult => ({
  accessToken,
  accessTokenExpiresAt: new Date(Date.now() + minutes * 60_000).toISOString(),
  refreshToken: `${accessToken}-refresh`,
  account: {
    accountId: 7,
    role: 'customer',
    fullName: 'Test Shopper',
    email: 'shopper@aasmit.test',
    isOwner: false,
    sections: [],
  },
});
/** Lets the promises of the token service finish. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

describe('accessTokenInterceptor', () => {
  let api: ApiClient;
  let tokens: TokenService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    fakeApi().isOff = true;
    api = TestBed.inject(ApiClient);
    tokens = TestBed.inject(TokenService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  const header = (path: string) => {
    const request = http.expectOne(API + path);
    return { request, token: request.request.headers.get('Authorization') };
  };

  it('sends the token of the role whose address it is, and none to the shop', async () => {
    tokens.save(result('one'));
    api.get('/customer/bag').subscribe();
    api.get('/seller/orders').subscribe({ error: () => undefined });
    api.get('/store/products').subscribe();
    await settle();
    expect(header('/customer/bag').token).toBe('Bearer one');
    expect(header('/seller/orders').token).toBeNull();
    expect(header('/store/products').token).toBeNull();
  });

  it('renews an old token once for several requests', async () => {
    tokens.save(result('old', 0));
    api.get('/customer/bag').subscribe();
    api.get('/customer/orders').subscribe();
    await settle();
    const renewal = http.expectOne(`${API}/auth/refresh`);
    expect(renewal.request.body).toEqual({ refreshToken: 'old-refresh' });
    renewal.flush(result('new'));
    await settle();
    expect(header('/customer/bag').token).toBe('Bearer new');
    expect(header('/customer/orders').token).toBe('Bearer new');
    expect(tokens.read('customer')?.refreshToken).toBe('new-refresh');
  });

  it('tries again with a new token when the API ended the old one', async () => {
    tokens.save(result('ended'));
    let answer: unknown;
    api.get('/customer/bag').subscribe((bag) => (answer = bag));
    await settle();
    header('/customer/bag').request.flush(null, { status: 401, statusText: 'Unauthorized' });
    await settle();
    http.expectOne(`${API}/auth/refresh`).flush(result('new'));
    await settle();
    const again = header('/customer/bag');
    expect(again.token).toBe('Bearer new');
    again.request.flush({ items: [] });
    expect(answer).toEqual({ items: [] });
  });

  it('forgets the sign-in when the API refuses to renew it, but not without internet', async () => {
    tokens.save(result('old', 0));
    api.get('/customer/bag').subscribe({ error: () => undefined });
    await settle();
    http.expectOne(`${API}/auth/refresh`).error(new ProgressEvent('error'));
    await settle();
    expect(tokens.read('customer')).not.toBeNull();

    api.get('/customer/bag').subscribe({ error: () => undefined });
    await settle();
    http
      .expectOne(`${API}/auth/refresh`)
      .flush({ detail: 'Please sign in again.' }, { status: 401, statusText: 'Unauthorized' });
    await settle();
    expect(tokens.read('customer')).toBeNull();
    http.expectOne(`${API}/customer/bag`);
  });
});
