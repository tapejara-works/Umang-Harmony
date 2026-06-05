import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";
import "./Stories.css";

const narratives = {
  "sitas-journey": [
    "Growing up in a remote village in Satna, Sita had spent her entire adult life managing her home. While she took pride in caring for her family, the lack of financial autonomy always weighed on her. When she first heard about the Umang Harmony Welfare Society, she was hesitant. She had never earned a single rupee, and the idea of producing cotton wicks at a commercial scale seemed completely out of reach.",
    "However, the supportive community environment at the local livelihood cluster changed her perspective. Sita underwent structured training, learning not only the technical aspects of high-quality wick making, but also safety and packaging standards. Within a few weeks, she was producing wicks consistently and received her first payment of ₹3,000.",
    "The impact of this first earning was immediate and profound. Sita was able to purchase school supplies and new uniforms for her children without having to ask for household funds. 'For the first time, I felt like a contributing partner in my home,' Sita says with a proud smile. 'My voice is now heard, and I can actively participate in making decisions for our family's future.'"
  ],
  "rekha-bank-account": [
    "Rekha, a resilient woman from the Maihar region, was no stranger to hard work. She had managed to earn small amounts of money through ad-hoc chores and local sales. However, she faced a hidden barrier: she had no safe place to store her earnings. Like many rural women, she did not have a bank account of her own, and her cash was often spent on immediate household pressures or managed by other family members.",
    "Through Umang Harmony’s financial literacy sessions, Rekha learned about formal savings, safety in banking, and digital banking applications. With direct guidance and hand-holding from the field coordinators, Rekha visited a local bank branch and successfully opened her very first independent savings bank account.",
    "Holding her passbook was a moment of pure empowerment. Today, she deposits her earnings from cotton wick production directly into her account, building a secure net for future emergencies. 'My money is now safe, and it is entirely under my control,' Rekha says. 'I am learning to save for my children's education, and for the first time, I feel secure about tomorrow.'"
  ],
  "sunita-government-support": [
    "Sunita, a resident of Satna, lived in a household where every rupee mattered. While she worked hard, she was completely unaware of the social welfare and security schemes launched by the government that were designed to support families like hers. Information barriers and complex administrative procedures had kept her and her neighbors locked out of valuable support systems.",
    "Umang Harmony Welfare Society acted as the crucial bridge she needed. During a village community camp, the team educated Sunita about the Ladli Behna Yojana—a state initiative providing financial assistance to women. The team helped her compile her documentation, complete her e-KYC, and navigate the bank linking process.",
    "Today, Sunita successfully receives ₹1,500 monthly directly into her linked bank account. This consistent support has relieved her family of immediate cash-flow stresses, enabling them to afford nutritious food and set aside small savings. 'Government schemes always seemed like something meant for others,' Sunita reflects. 'Umang showed me that I have rights and that these benefits belong to me. It has given my family a solid foundation.'"
  ],
  "meera-cluster-lead": [
    "Meera joined the Umang Harmony Welfare Society livelihood cluster two years ago as a quiet homemaker who had never worked outside her home. The prospect of stitching garments for commercial orders seemed daunting. Through patient mentorship and hands-on skill training, she mastered the craft.",
    "Today, she is not only earning a stable income, but she has also risen to the role of Cluster Lead in her village in the Satna district. In her leadership role, Meera coordinates orders, ensures quality control, and runs training sessions for twelve new cluster members.",
    "Her transformation from a hesitant homemaker to an influential community leader has inspired her whole village. 'I used to be afraid of speaking to strangers,' Meera says. 'Now, I manage logistics, discuss orders with corporate clients, and guide other women on their paths to self-reliance.'"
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

  useEffect(() => {
    const fetchCall =
      type === "highlight"
        ? api.getHighlight(slug)
        : api.getImpactStory(slug);

    fetchCall
      .then(setItem)
      .catch(() => setItem(null))
      .finally(() => {
        setLoading(false);
        // Force instant scroll to top after the state updates and DOM resolves
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "instant" });
        }, 0);
      });
  }, [type, slug]);

  useEffect(() => {
    if (item) {
      document.title = `${item.title} | Umang Harmony`;
    }
  }, [item]);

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

