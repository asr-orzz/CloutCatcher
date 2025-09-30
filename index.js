const snoowrap = require("snoowrap");
require("dotenv").config(); // Load .env variables

// Setup Reddit client with env vars
const reddit = new snoowrap({
  userAgent: process.env.USER_AGENT,
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  username: process.env.USERNAME,
  password: process.env.PASSWORD
});

// Fetch hot posts from a subreddit
async function fetchHot(subredditName) {
  try {
    const posts = await reddit.getSubreddit(subredditName).getHot({ limit: 10 });
    posts.forEach((post, i) => {
      console.log(
        `${i + 1}. [${post.subreddit_name_prefixed}] ${post.title} | 🔺 ${post.ups} | 💬 ${post.num_comments}`
      );
    });
  } catch (err) {
    console.error("Error fetching posts:", err);
  }
}

fetchHot("memes"); // try "memes" or "softwareengineering"
