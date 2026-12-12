export type Score={correct:number;total:number};
export type Entry={lesson:string;phase:'diagnostic'|'practice';correct:number;total:number;at:number};
export function mastery(score:Score){if(!Number.isInteger(score.correct)||!Number.isInteger(score.total)||score.total<1||score.correct<0||score.correct>score.total)throw Error('Invalid score');return score.correct/score.total>=.8?'mastered':score.correct/score.total>=.6?'practice':'remedial';}
export function latest(history:Entry[],lesson:string,phase:Entry['phase']){return history.filter(e=>e.lesson===lesson&&e.phase===phase).at(-1);}
export function append(history:Entry[],entry:Entry){mastery(entry);return [...history,entry].slice(-500);}
