function validateRun(body) {
  const fields = ["score", "ideas", "bugsDodged", "seconds"];
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new TypeError("Send a JSON object with the run totals.");
  }
  for (const field of fields) {
    if (!Number.isSafeInteger(body[field]) || body[field] < 0) {
      throw new TypeError(`${field} must be a non-negative whole number.`);
    }
  }
  if (body.score > 1000000 || body.ideas > 10000 || body.bugsDodged > 10000 || body.seconds > 7200) {
    throw new RangeError("Run totals are outside the supported range.");
  }
  return body;
}

function reviewRun(input) {
  const run = validateRun(input);
  const badge = run.score >= 2000 ? "City Shipper" : run.score >= 700 ? "Idea Builder" : run.score >= 100 ? "Idea Hunter" : "Rookie Pilot";
  const messages = {
    "City Shipper": "Big ideas, clean flying. Idea City knows your name.",
    "Idea Builder": "Nice run. You turned a few ideas into something real.",
    "Idea Hunter": "A bright start. Keep collecting those ideas.",
    "Rookie Pilot": "Every founder starts on the runway. Take another flight.",
  };
  return { score:run.score, badge, message:messages[badge], ideas:run.ideas, bugsDodged:run.bugsDodged, seconds:run.seconds };
}

async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") {
    return res.status(200).json({
      name:"SHIP IT! Score API",
      method:"POST",
      endpoint:"/api/score",
      sampleRequest:{ score:725, ideas:6, bugsDodged:5, seconds:24 },
    });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error:"Use GET for API information or POST with a JSON run summary." });
  }
  try {
    const body=typeof req.body==="string"?JSON.parse(req.body):req.body;
    return res.status(200).json(reviewRun(body));
  } catch(error) {
    const clientError=error instanceof SyntaxError||error instanceof TypeError||error instanceof RangeError;
    return res.status(clientError?400:500).json({error:clientError?error.message:"Unable to review the run."});
  }
}

module.exports=handler;
module.exports.reviewRun=reviewRun;
