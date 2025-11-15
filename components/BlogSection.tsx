
import React from 'react';

interface BlogSectionProps {
  onReadMore: (postId: string) => void;
}

const BlogSection: React.FC<BlogSectionProps> = ({ onReadMore }) => {
  const posts = [
    {
      id: "mcs-90",
      image: "https://i.pinimg.com/736x/02/fd/ac/02fdaca0d114f4e376609aecb1bcec8f.jpg",
      headline: "MCS-90 Endorsement Explained: What Texas Victims Need to Know",
      snippet: "The MCS-90 endorsement can be a crucial tool for collecting compensation, especially when a trucking company's insurance is complex. Learn what it is..."
    },
    {
      id: "causes",
      image: "https://i.pinimg.com/1200x/4f/d3/84/4fd384ec8728ee578724fe1b1562b616.jpg",
      headline: "What Are the Most Common Causes of Truck Accidents in Texas?",
      snippet: "From driver fatigue and 'Hours of Service' violations to improper loading and poor maintenance, we break down the leading causes of truck wrecks..."
    },
    {
      id: "fmcsa",
      image: "https://i.pinimg.com/736x/f8/d6/16/f8d616d309cf7540f43b4d47fcffbe2e.jpg",
      headline: "A Complete Guide to Federal Trucking Laws (FMCSA)",
      snippet: "Federal regulations are at the heart of every truck accident case. Understanding these laws is key to proving negligence and winning your claim..."
    },
    {
      id: "black-box",
      image: "https://www.introtechcrashreconstruction.com/images/event-data-recorder/IMG_3287.JPG",
      headline: "Black Box Data: The Critical Evidence in Your Truck Wreck Case",
      snippet: "That 'black box' (ECM) in the truck holds the key data: speed, braking, hours of service. Learn why securing it immediately is vital for your case..."
    }
  ];

  return (
    <section className="bg-white text-slate-800 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Latest Blog Updates</h2>
          <p className="mt-4 text-lg text-slate-600">
            Stay informed with the latest news and insights from our experienced Houston truck wreck lawyers.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200 flex flex-col">
              <img src={post.image} alt={post.headline} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-bold text-lg text-blue-800">{post.headline}</h3>
                <p className="mt-2 text-slate-600 flex-grow">{post.snippet}</p>
                <button onClick={() => onReadMore(post.id)} className="mt-4 text-red-600 font-bold hover:underline self-start">Read More &rarr;</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
