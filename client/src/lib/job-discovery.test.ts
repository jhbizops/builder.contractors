import { describe, expect, it } from "vitest";
import { prioritiseVisibleJobs } from "./jobs";
import type { Job } from "@shared/schema";
const job = (overrides: Partial<Job>) => ({id:"1",title:"Flooring",description:"Install planks",trade:"flooring",region:"Sydney",status:"open",assigneeId:null,...overrides}) as Job;
describe("visible job discovery",()=>{
 it("matches multiple terms and never searches private details",()=>{const jobs=[job({id:"a"}),job({id:"b",title:"Roof",trade:"roofing",privateDetails:"flooring Sydney"})];expect(prioritiseVisibleJobs(jobs,"flooring sydney",false).map(j=>j.id)).toEqual(["a"]);});
 it("prioritises complete unassigned open jobs without changing the original list",()=>{const jobs=[job({id:"a",assigneeId:"assigned"}),job({id:"b"})];expect(prioritiseVisibleJobs(jobs,"",true).map(j=>j.id)).toEqual(["b","a"]);expect(jobs.map(j=>j.id)).toEqual(["a","b"]);});
});
