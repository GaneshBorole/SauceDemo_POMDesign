const { test, expect, request } = require('@playwright/test');

test("POST API", async () => {

    const apiContext = await request.newContext();

    const payload = {

        title: "Playwright",

        body: "Automation",

        userId: 1

    };

    const response = await apiContext.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
            data: payload
        }
    );

    expect([200,201]).toContain(response.status());


    console.log(await response.json());

    await apiContext.dispose();

});