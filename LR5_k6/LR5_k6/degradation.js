
import http from 'k6/http';
import { check, sleep } from 'k6';

const VUS = Number(__ENV.VUS || 10);

export const options = {
    stages: [
        { duration: '15s', target: VUS },
        { duration: '1m', target: VUS },
        { duration: '15s', target: 0 },
    ],

    thresholds: {
        http_req_duration: ['p(95)<2000'],
        http_req_failed: ['rate<0.01'],
    },
};

const BASE_URL = 'https://httpbin.org';

export default function () {
    const response = http.get(`${BASE_URL}/delay/1`);

    check(response, {
        'GET delay status is 200': (r) => r.status === 200,
    });

    sleep(1);
}
