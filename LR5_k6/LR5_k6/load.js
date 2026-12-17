
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '30s', target: 10 },
        { duration: '3m', target: 10 },
        { duration: '30s', target: 0 },
    ],

    thresholds: {
        http_req_duration: ['p(95)<2000'],
        http_req_failed: ['rate<0.01'],
    },
};

const BASE_URL = 'https://httpbin.org';

export default function () {
    // Сценарий 1: GET-запрос
    const getResponse = http.get(`${BASE_URL}/get`);

    check(getResponse, {
        'GET status is 200': (r) => r.status === 200,
    });

    sleep(1);

    // Сценарий 2: POST-запрос
    const postResponse = http.post(
        `${BASE_URL}/post`,
        JSON.stringify({
            username: 'student',
            action: 'load_test',
        }),
        {
            headers: {
                'Content-Type': 'application/json',
            },
        }
    );

    check(postResponse, {
        'POST status is 200': (r) => r.status === 200,
    });

    sleep(1);
}
