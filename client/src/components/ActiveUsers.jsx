import { useSelector } from "react-redux";
import moment from 'moment';
import Avatar from "./Avatar";

// Right sidebar: people who posted recently (built from the posts already loaded)
const ActiveUsers = () => {
  const posts = useSelector((state) => state.post.posts);
  const myEmail = useSelector((state) => state.user.user.email);

  const seen = new Set();
  const people = [];
  for (const post of posts) {
    // posts are newest first, so the first one per user is their latest
    if (post.email === myEmail || seen.has(post.email)) continue;
    seen.add(post.email);
    people.push({ ...(post.user?.[0] || {}), lastPost: post.createdAt });
    if (people.length === 6) break;
  }

  return (
    <div className="card-box side-card">
      <div className="side-title">Recently active</div>
      {people.length === 0 && <div className="text-muted small">No one else has posted yet.</div>}
      {people.map((p, i) => {
        const recent = Date.now() - new Date(p.lastPost) < 24 * 3600 * 1000;
        return (
          <div className="side-person" key={i}>
            <Avatar src={p.profile} name={p.uname} size={36} />
            <div>
              <div className="fw-semibold small">{p.uname || "Unknown user"}</div>
              <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                Posted {moment(p.lastPost).fromNow()}
              </div>
            </div>
            {recent && <span className="online-dot" title="Posted today" />}
          </div>
        );
      })}
    </div>
  );
};

export default ActiveUsers;
