import {test, expect} from '@playwright/test';

// POST Method
test('API POST Request Test', async ({request}) => {
    const response = await request.post("https://reqres.in/api/users", {
        data: {
            name: "Shital",
            job: "QA"
        }
    })
    expect(response.status()).toBe(201);
    const text = await response.text();
    expect(text).toContain("Shital");
    const respBody = await response.json();
    console.log(respBody);
})

// PUT Method
test('API PUT Request Test', async ({request}) => {
    const response = await request.put("https://reqres.in/api/users/2", {
        data: {
            name: "morpheus",
            job: "leader"
        }
    })
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain("morpheus");
    const respBody = await response.json();
    console.log(respBody);
})

//Delete Method
test('API Delete Request Test', async ({request}) => {
    const response = await request.delete("https://reqres.in/api/users?delay=2");
    expect(response.status()).toBe(204);
})

// GET Method
test('API GET Test', async ({request}) => {
    const resp = await request.get("https://reqres.in/api/users?page=2");
    expect(resp.status()).toBe(200);
    const text = await resp.text();
    expect(text).toContain("Michael");
    console.log(await resp.json());
})