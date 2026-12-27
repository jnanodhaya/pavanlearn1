import {test, expect} from '@playwright/test';
import { newpavanlogin } from '../../pages/newpavanlogin';

test ('Validate pr', async({page})=>{

//Login
const login=new newpavanlogin(page);
await login.gotoLoginpage();
await login.login('jnanodhaya R','admin123')
await page.waitForEvent(3000)


})