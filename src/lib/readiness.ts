import type { LessonDraft } from "./types";
export type ReadinessCheck={key:string;label:string;score:number;max:number;recommendation:string;passed:boolean};
export function evaluateReadiness(draft:LessonDraft):ReadinessCheck[]{const text=draft.sections.map(s=>`${s.title} ${s.content}`).join(" ");const types=new Set(draft.sections.map(s=>s.type));return [
  {key:"objective",label:"Learning-objective clarity",score:draft.objective.length>=45?15:9,max:15,recommendation:"Make the objective observable: name what the learner will build or evaluate.",passed:draft.objective.length>=45},
  {key:"alignment",label:"Curriculum alignment",score:draft.topic.length>5&&draft.difficulty?15:8,max:15,recommendation:"Connect the lesson topic and difficulty to its curriculum opportunity.",passed:Boolean(draft.topic&&draft.difficulty)},
  {key:"structure",label:"Structure & completeness",score:draft.sections.length>=8&&types.has("summary")&&types.has("resources")?20:12,max:20,recommendation:"Add a summary and next-step resources to complete the learning arc.",passed:draft.sections.length>=8&&types.has("summary")&&types.has("resources")},
  {key:"practical",label:"Practical application",score:types.has("example")&&types.has("activity")?15:7,max:15,recommendation:"Add a worked example and a hands-on learner activity.",passed:types.has("example")&&types.has("activity")},
  {key:"checks",label:"Knowledge checks",score:types.has("quiz")&&text.includes("?")?15:6,max:15,recommendation:"Add at least one answerable knowledge-check question.",passed:types.has("quiz")&&text.includes("?")},
  {key:"accessibility",label:"Accessibility & readability",score:text.length>600&&draft.sections.every(s=>s.content.length<900)?15:9,max:15,recommendation:"Use short sections, plain language, and enough explanatory detail.",passed:text.length>600&&draft.sections.every(s=>s.content.length<900)},
  {key:"originality",label:"Originality reminder",score:5,max:5,recommendation:"Confirm ownership and cite sources before submission.",passed:true},
]}
export const readinessScore=(d:LessonDraft)=>evaluateReadiness(d).reduce((n,c)=>n+c.score,0);
