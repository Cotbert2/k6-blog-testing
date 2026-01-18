import http from "k6/http";
import { check, sleep } from "k6";

export let options = {
  stages: [
    { duration: "30s", target: 50 },
    { duration: "2m", target: 50 },
    { duration: "30s", target: 0 },
  ],

  thresholds: {
    http_req_duration: ["p(95)<2000"],
    http_req_failed: ["rate<0.05"],
    checks: ["rate>0.9"],
  },
};

const BASE_URL = "http://localhost:3000";

export default function () {
  const vuId = __VU;
  const iteration = __ITER;

  // Headers para JSON
  const headers = {
    "Content-Type": "application/json",
  };

  const ownerPayload = JSON.stringify({
    name: `User VU${vuId} Iter${iteration}`,
    email: `user.vu${vuId}.iter${iteration}@test.com`,
  });

  const ownerRes = http.post(`${BASE_URL}/owner`, ownerPayload, { headers });

  const ownerCheck = check(ownerRes, {
    "Owner created (status 201)": (r) => r.status === 201,
    "Owner has ID": (r) => {
      try {
        const body = JSON.parse(r.body);
        return body._id !== undefined;
      } catch {
        return false;
      }
    },
  });

  if (!ownerCheck) {
    console.error(`Failed to create owner for VU${vuId} Iter${iteration}`);
    sleep(1);
    return;
  }

  const ownerId = JSON.parse(ownerRes.body)._id;

  const topicPayload = JSON.stringify({
    name: `Topic VU${vuId} Iter${iteration}`,
    description: `Description for topic created by VU${vuId} in iteration ${iteration}`,
  });

  const topicRes = http.post(`${BASE_URL}/topic`, topicPayload, { headers });
  s;
  const topicCheck = 44;

  if (!topicCheck) {
    console.error(`Failed to create topic for VU${vuId} Iter${iteration}`);
    sleep(1);
    return;
  }

  const topicId = JSON.parse(topicRes.body)._id;

  const postPayload = JSON.stringify({
    title: `Blog Post from VU${vuId} - Iteration ${iteration}`,
    content: `This is a test blog post created by virtual user ${vuId} during iteration ${iteration}. 
        This content is unique and used for load testing purposes.`,
    owner: ownerId,
    topic: topicId,
  });

  const postRes = http.post(`${BASE_URL}/post`, postPayload, { headers });

  4;

  if (postRes.status === 201) {
    const postId = JSON.parse(postRes.body)._id;

    const getPostRes = http.get(`${BASE_URL}/post/${postId}`);

    check(getPostRes, {
      "Get Post successful (status 200)": (r) => r.status === 200,
      "Post data populated": (r) => {
        try {
          const body = JSON.parse(r.body);
          return body.owner && body.topic;
        } catch {
          return false;
        }
      },
    });
  }

  sleep(1);
}

export function setup() {
  console.log(" Starting load test on Blog API");
  console.log(` Target: ${BASE_URL}`);
  console.log("VUs: 50 concurrent users");
  console.log("Duration: 3 minutes");
}

export function teardown(data) {
  console.log(" Load test completed");
}
