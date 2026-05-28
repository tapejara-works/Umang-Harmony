import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./Stories.css";

const narratives = {
  "meera-cluster-lead": [
    "Meera joined the Umang Harmony Welfare Society livelihood cluster two years ago as a quiet homemaker who had never worked outside her home. The prospect of stitching garments for commercial orders seemed daunting. Through patient mentorship and hands-on skill training, she mastered the craft.",
    "Today, she is not only earning a stable income, but she has also risen to the role of Cluster Lead in her village in the Satna district. In her leadership role, Meera coordinates orders, ensures quality control, and runs training sessions for twelve new cluster members.",
    "Her transformation from a hesitant homemaker to an influential community leader has inspired her whole village. 'I used to be afraid of speaking to strangers,' Meera says. 'Now, I manage logistics, discuss orders with corporate clients, and guide other women on their paths to self-reliance.'"
  ],
  "sunita-first-paycheck": [
    "At age 42, Sunita received her very first paycheck of ₹3,200. Growing up in a rural household where women were traditionally confined to domestic chores, financial independence had always felt like an impossible dream.",
    "After completing the intensive stitching program at our livelihood cluster, she started crafting home decor items. Receiving that first envelope of money was a deeply emotional moment. 'For the first time in my life, I felt like my skills had value, and that my labor belonged to me,' she shares with teary eyes.",
    "Today, Sunita contributes regularly to her children's high school fees and has purchased a sewing machine of her own. She represents a new generation of rural women who are proving that it is never too late to learn, earn, and lead."
  ],
  "asha-savings": [
    "Asha’s turning point came when she attended her first financial literacy session organized by Umang Harmony. While she had begun earning a modest livelihood, she initially had no control or visibility over where her earnings went.",
    "The financial literacy sessions taught her household budgeting, the power of saving, and how to safely navigate digital banking apps. Equipped with this new confidence, Asha opened her very first independent savings bank account, ensuring her money was safe and directly under her custody.",
    "Empowered by the change in her own household, she convinced and assisted three of her neighbors to open their own accounts. Today, they manage a collective neighborhood savings group, fostering a culture of financial security and joint independence throughout their block."
  ],
  "the-price-of-autonomy": [
    "In our livelihood work with rural women, we often celebrate when someone starts earning ₹2,500–₹3,000 a month. On paper, it looks like a small, incremental amount. In reality, it changes absolutely everything.",
    "It is the cost of absolute autonomy. When a woman earns her own income, she no longer needs to ask permission to buy medicine for her child, purchase books for school, or buy simple personal items. It shifts the power dynamic inside the household and elevates her standing in the community.",
    "Autonomy cannot be measured merely in rupee values; it is measured in dignity, self-determination, and the absolute freedom to make choices. It creates a ripples effect, showing young girls in the village that women are capable of standing on their own two feet."
  ],
  "collaboration-living-my-promise": [
    "We are incredibly grateful to the team at LivingMyPromise for backing our work with unrestricted support. Unrestricted funding is a rare and precious resource for grassroots organizations, allowing us to respond dynamically to real, pressing needs in Satna district.",
    "We used this support to purchase training kits, upgrade our cluster machinery, and reach women in remote villages that were previously underserved. By believing in our vision and giving us the flexibility to deploy resources where they matter most, LivingMyPromise has partnered with us in creating lasting, structural changes.",
    "This collaboration highlights the power of trust-based philanthropy. Because of their backing, we are able to plan for the future with confidence, expanding our outreach to new villages and supporting more women on their journeys to financial independence."
  ],
  "international-womens-day": [
    "International Women's Day at Umang Harmony Welfare Society is more than a one-day annual celebration; it is a year-round catalyst for social security and structural change. We act as a vital bridge between remote rural communities and essential state and central social security services, helping women understand, access, and claim their legitimate rights.",
    "Through our regular grassroots information camps and direct advocacy, we have successfully guided hundreds of women in Satna through the complex application processes for key government schemes, including the Ladli Behna Yojana and national savings bank initiatives.",
    "By coupling economic livelihood training with comprehensive civic awareness, we are dismantling the information barriers that traditionally keep rural women marginalized. 'Knowledge is our ultimate tool for change,' says Tanya Agarwal. 'When a woman understands her government benefits and rights, she gains a voice that transforms not just her own home, but her entire community.'"
  ]
};

export default function StoryDetail({ type }) {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const basePath = type === "highlight" ? "/highlights" : "/impact-stories";
  const apiPath =
    type === "highlight"
      ? `/api/highlights/${slug}`
      : `/api/impact-stories/${slug}`;

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(apiPath)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then(setItem)
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [apiPath, slug]);

  if (loading) return <p className="page-loading">Loading…</p>;
  if (!item)
    return (
      <div className="container story-detail-notfound">
        <p>Story not found.</p>
        <Link to={basePath} className="btn-back">← Back</Link>
      </div>
    );

  const paragraphs = narratives[slug] || [
    item.excerpt,
    "Full story content can be added here. This placeholder extends the excerpt with additional narrative about Umang Harmony's work with women in rural Madhya Pradesh. Through structural training, skill building, and active community outreach, we seek to bring equity and empowerment to every household."
  ];

  return (
    <article className="story-detail-page">
      <div className="container story-detail-container">
        <Link to={basePath} className="btn-back">
          ← Back to {type === "highlight" ? "Highlights" : "Impact Stories"}
        </Link>
        
        <header className="story-detail-header">
          <h1 className="story-detail-title">{item.title}</h1>
          <p className="story-detail-lead">{item.excerpt}</p>
        </header>

        <div className="story-detail-image-wrap">
          <img src={item.image} alt={item.title} />
        </div>

        <div className="story-detail-content">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

