const assert=require("node:assert/strict");
const handler=require("./api/score.js");

function mockResponse(){return{code:200,headers:{},status(code){this.code=code;return this;},setHeader(name,value){this.headers[name]=value;},json(body){this.body=body;return this;}};}

async function main(){
  const top=mockResponse();
  await handler({method:"POST",body:{score:2200,ideas:18,bugsDodged:12,seconds:61}},top);
  assert.equal(top.code,200);
  assert.equal(top.body.badge,"City Shipper");
  assert.equal(top.body.score,2200);

  const info=mockResponse();
  await handler({method:"GET"},info);
  assert.equal(info.code,200);
  assert.equal(info.body.endpoint,"/api/score");

  const invalid=mockResponse();
  await handler({method:"POST",body:{score:-1,ideas:1,bugsDodged:0,seconds:2}},invalid);
  assert.equal(invalid.code,400);

  console.log("SHIP IT score API checks passed.");
}

main().catch(error=>{console.error(error);process.exitCode=1;});
