import {test, expect} from '@playwright/test';

var userid;

test ('GET api',async ({ request})=>{

const response = await  request.get('https://reqres.in/api/users?page=2')
console.log(await response.json())
expect (response.status()).toBe(200)

});

test ('POST api', async({request})=>{

const response = await request.post('https://reqres.in/api/users',{

data:{
"name":"jnani","job":"qa"},
heades:{
"Accept":"applications/json"}
});

console.log(await response.json())
expect (response.status()).toBe(201)

var res=await response.json()
userid=res.id

 //created id: '917',


})



test ('PUT api', async({request})=>{

const response = await request.put('https://reqres.in/api/users/'+userid,
    {

data:{
"name":"nani","job":"qa"},
heades:{
"Accept":"applications/json"}
});

console.log(await response.json())
expect (response.status()).toBe(200)


})


test ('Delete api', async({request})=>{

const response = await request.delete('https://reqres.in/api/users/'+userid)
   expect (response.status()).toBe(204)


});



