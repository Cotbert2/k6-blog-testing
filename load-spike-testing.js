import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    stages: [
        { duration: '2m', target: 10 },    
        { duration: '1m', target: 100 },   
        { duration: '2m', target: 100 },     
        { duration: '1m', target: 10 },      
        { duration: '1m', target: 0 },       
    ],

    thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<0.01'],
    },
};


export default function () {
    // GET request
    const getRes = http.get('http://localhost:3000/api/helloworld');
    check(getRes, {
        'GET status is 200': (r) => r.status === 200,
        'GET response time is less than 500ms': (r) => r.timings.duration < 500,
    });

    // POST request
    const payload = JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        message: 'This is a test message'
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const postRes = http.post('http://localhost:3000/api/data', payload, params);
    check(postRes, {
        'POST status is 201': (r) => r.status === 201,
        'POST response time is less than 800ms': (r) => r.timings.duration < 800,
    });

    sleep(1);
}
