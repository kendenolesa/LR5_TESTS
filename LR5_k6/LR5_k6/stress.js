
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '15s', target: 20 },
        { duration: '1m', target: 20 },
        { duration: '15s', target: 0 },
    ],

    thresholds: {
        http_req_duration: ['p(95)<3000'],
        http_req_failed: ['rate<0.10'],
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
