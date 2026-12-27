import { test, expect } from '@playwright/test';


test ('PUT api',async({ request })=>{

const response = await request.put('https://',

    {
       data:{
         name: 'Ravi',
         job: 'QA'

       },


       headers:{
        'xapi': 'req'
       }

    }
);
expect(response.status()).toBe(200)

const body = await response ()


expect(body.name).toBe('Rajesh');
expect(body.job).toBe('QA')


console.log(body)

})

