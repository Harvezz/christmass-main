import {describe,expect,it} from "vitest";
import {boundedScene,boundedVolume,sceneNames} from "@/components/christmas/content";
describe("Christmas gift requirements",()=>{
 it("keeps exactly seven scenes",()=>{expect(sceneNames).toHaveLength(7);});
 it("never moves past the final scene",()=>{expect(boundedScene(7)).toBe(6);});
 it("never moves before welcome",()=>{expect(boundedScene(-1)).toBe(0);});
 it("clamps mute to zero",()=>{expect(boundedVolume(-10)).toBe(0);});
 it("never exceeds full volume",()=>{expect(boundedVolume(150)).toBe(100);});
 it("keeps a deliberate mid-range volume",()=>{expect(boundedVolume(40)).toBe(40);});
});
