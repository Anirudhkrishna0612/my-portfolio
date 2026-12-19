// Vercel serverless function: asks LeetCode directly, cached for 1 hour
export default async function handler(req,res){
 const query=`query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}} tagProblemCounts{advanced{tagName problemsSolved} intermediate{tagName problemsSolved} fundamental{tagName problemsSolved}} languageProblemCount{languageName problemsSolved} userCalendar{streak totalActiveDays submissionCalendar}}}`;
 try{
  const r=await fetch('https://leetcode.com/graphql',{method:'POST',headers:{'Content-Type':'application/json',Referer:'https://leetcode.com'},body:JSON.stringify({query,variables:{u:'anirudhkrishna0'}})});
  const u=(await r.json()).data.matchedUser,n=d=>u.submitStatsGlobal.acSubmissionNum.find(x=>x.difficulty===d).count;
  res.setHeader('Cache-Control','s-maxage=3600');
  res.status(200).json({total:n('All'),easy:n('Easy'),medium:n('Medium'),hard:n('Hard'),tags:u.tagProblemCounts,calendar:u.userCalendar,langs:u.languageProblemCount});
 }catch{res.status(502).json({error:'LeetCode unavailable'})}
}
