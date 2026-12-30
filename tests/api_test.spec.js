import { test, expect } from '@playwright/test'


// GET API Request - Retrieves or fetches data from the server
test('API GET Request', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    //Validate Status code - 200 - OK
    expect(response.status()).toBe(200);

    //Get response body as plain text
    // const text1 = await response.text();
    // console.log(text1);

    //Get response body as JSON Format
    const responseBody = await response.json()
    console.log('Here is the JSON Text', responseBody);

    //Validate data in response
    expect(responseBody.title).toContain('sunt aut facere');
})

// POST API Request - Creates a new resource on the server
test('API POST Request', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            "id": "192",
            "name": "Dane",
            "job": "Architect"
        }
    });

    //Validate Status code - 201- Created
    expect(response.status()).toBe(201);

    //Get response body as plain text
    const text1 = await response.text();
    console.log(text1);

    //Get response body as JSON Format
    const responseBody = await response.json()
    console.log('Here is the JSON Text', responseBody);


    //Validate data in response
    expect(responseBody.name).toBe('Dane')
    expect(responseBody.job).toBe('Architect')

    //Can fetch response headers using
    const respHeader = await response.headers()
    console.log('Here is the Response Headers', respHeader);

});

// PUT API Request - Replaces an existing resource completely
test('API PUT Request', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            "id": "193",
            "name": "Jane",
            "job": "Engineer"
        }
    });

    //Validate Status code - 200 - OK
    expect(response.status()).toBe(200);

    //Get response body as plain text
    // const text1 = await response.text();
    // console.log(text1);

    //Get response body as JSON Format
    const responseBody = await response.json()
    console.log('Here is the JSON Text', responseBody);


    //Validate data in response
    expect(responseBody.name).toBe('Jane')
    expect(responseBody.job).toBe('Engineer')

    //Can fetch response headers using
    const respHeader = await response.headers()
    console.log('Here is the Response Headers', respHeader);

});

// PATCH API Request - Updates specific fields of an existing resource
test('API PATCH Request', async ({ request }) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            "id": "193",
            "name": "Jane",
            "job": "Doctor"
        }
    });

    //Validate Status code - 200 - OK
    expect(response.status()).toBe(200);

    //Get response body as plain text
    // const text1 = await response.text();
    // console.log(text1);

    //Get response body as JSON Format
    const responseBody = await response.json()
    console.log('Here is the JSON Text', responseBody);


    //Validate data in response
    expect(responseBody.name).toBe('Jane')
    expect(responseBody.job).toBe('Doctor')

    //Can fetch response headers using
    const respHeader = await response.headers()
    console.log('Here is the Response Headers', respHeader);

});

// DELETE  API Request - Deletes an existing resource from the server
test('API DELETE Request', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            "id": "193",
            "name": "Jane",
            "job": "Doctor"
        }
    });

    //Validate Status code - 200 - OK
    expect(response.status()).toBe(200);

});
