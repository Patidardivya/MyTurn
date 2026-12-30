const assert = require("node:assert/strict");
const express = require("express");
const jwt = require("jsonwebtoken");
const prisma = require("../src/config/db").default;
const routes = require("../src/routes/ticket.routes").default;
const app = express();
app.use(express.json());
app.use((req,res,next) => {
  req.io = {to: () => ({emit: () => {}})};
  next();
});
app.use("/tickets", routes);
const server = app.listen(0,"127.0.0.1");
async function run(){
  const org = await prisma.organization.create({data:{name:"Test"}});
  const branch = await prisma.branch.create({data:{name:"Test",organizationId:org.id}});
  const service = await prisma.service.create({data:{name:"Test",branchId:branch.id}});
  const queue = await prisma.queue.create({data:{branchId:branch.id,serviceId:service.id}});
  const runId = require("node:crypto").randomUUID();
  const users = await Promise.all(Array.from({length:23},(_,i)=>prisma.user.create({data:{email:runId+"-"+i+"@example.test",name:"Test",passwordHash:"fixture"}})));
  async function batch(group, expected=201){
    const results=await Promise.all(group.map(async user=>{
      const token=jwt.sign({userId:user.id,role:"USER"},process.env.JWT_SECRET);
      const response=await fetch("http://127.0.0.1:"+server.address().port+"/tickets",{
        method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},
        body:JSON.stringify({serviceId:service.id})
      });
      return response.status;
    }));
    const tickets=await prisma.ticket.findMany({where:{queueId:queue.id,userId:{in:group.map(u=>u.id)}}});
    assert.deepEqual(results,group.map(()=>expected));
    assert.equal(tickets.length,expected===201 ? group.length : 0);
    assert.equal(new Set(tickets.map(t=>t.ticketNumber)).size,tickets.length);
    console.log({requests:group.length,created:results.filter(s=>s===201).length,stored:tickets.length,distinct:new Set(tickets.map(t=>t.ticketNumber)).size});
  }
  await batch(users.slice(0,20));
  const random=Math.random;
  try {
    let calls=0;
    Math.random=()=>++calls <= 2 ? 0.123456 : 0.654321;
    await batch(users.slice(20,22));
    assert.equal(calls,3);
    calls=0;
    Math.random=()=>{calls++;return 0.123456};
    await batch(users.slice(22),503);
    assert.equal(calls,5);
  } finally {Math.random=random}
}
run().catch(e=>{console.error(e.message);process.exitCode=1}).finally(async()=>{server.close();await prisma.$disconnect()});