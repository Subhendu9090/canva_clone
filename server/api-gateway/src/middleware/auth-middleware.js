const { OAuth2Client } = require('google-auth-library');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ error: "No Token Provided" })
  }
  try {

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    })

    const payload = ticket.getPayload();

    req.user = {
      userId: payload['sub'],
      email: payload['email'],
      name: payload['name']
    }

    req.headers['x-user-id']=payload['sub']
    req.headers['x-user-email']=payload['email']
    req.headers['x-user-name']=payload['name']
    console.log("Middle ware works")
    next()
  } catch (error) {
    console.error('Token Verification Failed', error);
    res.status(401).json({
      error: "Invalid Token"
    })
  }
}

module.exports=authMiddleware
