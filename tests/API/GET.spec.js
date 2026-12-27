import { test, expect } from '@playwright/test';

test ('GET Api test',async({ request })=>{
    
const response = await request.get('https://testautomationpractice.blogspot.com/');

expect(response.status()).toBe(200);

const body = await response.json();


console.log(body)


})