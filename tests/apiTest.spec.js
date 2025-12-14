import { test, expect } from '@playwright/test';

test ("GET Request Example", async ({request}) => {
    const response = await request.get ('/todos/1');
    expect (response.ok()).toBeDefined();
    expect (response.status()).toEqual(200);
    console.log(response.headers());
});
test ("POST Request Example", async ({request}) => {
 const newPost = await request.post ("/posts",{
    data:{
     userId: 1,
     id: 1,
	title: "Hola",
	body: "Hola Mundo",
},
});
   expect (newPost.ok()).toBeDefined();
   expect (newPost.status()).toEqual(201);
   console.log(newPost.headers());
});

test ("PUT Request Example", async ({request}) =>{
  const modified= await request.put("/posts/1",{
	data:{
	  userId: 1,
	  id: 1,
	  title: "modified item",
	  body:"Hola Mundo modificado",
},
});	
    expect (modified.ok()).toBeTruthy();
    expect (modified.status()).toEqual(200);
    console.log(modified.headers());
});

test ("DELETE Request Example", async ({request}) =>{
  const response = await request.delete("/posts/1");
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toEqual(200);
  console.log(response.headers());
});