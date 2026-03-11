import React from 'react';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';

interface PEGuidePageProps {
  onBackClick: () => void;
}

const PEGuidePage: React.FC<PEGuidePageProps> = ({ onBackClick }) => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onBackClick}
          className="inline-flex items-center text-[#142240] hover:text-[#142240]/80 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Reports & News
        </button>

        {/* Article Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
            <span className="inline-flex items-center rounded-full bg-[#142240] px-3 py-1 text-sm font-medium text-white">
              For Owners
            </span>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              March 1, 2024
            </div>
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              Aavero Partners
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              12 min read
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Guide: Preparing Your Business for a Sale to an Investment Firm
          </h1>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            A comprehensive guide for business owners on how to prepare their company for a sale to an investment firm.
          </p>
        </div>

        {/* Featured Image */}
        <div className="mb-12">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80"
            alt="Preparing Your Business for a Sale to an Investment Firm"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-32">
          <div className="bg-blue-50 border-l-4 border-[#142240] p-6 mb-8">
            <h3 className="text-lg font-semibold text-[#142240] mb-2">Key Takeaway</h3>
            <p className="text-gray-700">
              Preparing your business for a sale to an investment firm requires careful planning, financial optimization, 
              and strategic positioning. The better prepared you are, the more attractive your business becomes to 
              potential partners and the better terms you can negotiate.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Consider an Investment Firm Partnership?</h2>
          <p className="text-gray-700 mb-6">
            For many business owners, selling to an investment firm is a once-in-a-lifetime decision. It reflects years—sometimes decades—of hard work, sacrifice, and determination. Yet too often, private equity firms approach the process with rigid checklists, fixed expectations, and little appreciation for the realities that make founder-led businesses so special. If your company doesn't fit their narrow model, they either walk away or wear you down through long, expensive diligence processes built on vague promises of partnership and value.
          </p>
          
          <p className="text-gray-700 mb-8">
            At Aavero Partners, we take a different view. We do not look for perfection—we look for substance. Our approach starts with understanding where the true value lives inside your business and building a structure around that. Whether you're looking to accelerate growth, create a thoughtful succession plan, or take some chips off the table while staying involved, we are open to it. We invest in alignment, not templates.
          </p>

          <p className="text-gray-700 mb-8">
            This guide is not a list of demands. It is a set of ideas that can help you position your business in the strongest light, whether you're planning to sell next quarter or five years from now. Some items carry more weight than others. What matters most is not that everything is polished and perfect, but that the story of your business is clear, honest, and compelling.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Financial Preparation</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Clean Financial Records</h3>
          <p className="text-gray-700 mb-6">
            Ensure your financial statements are accurate, up-to-date, and audited by a reputable accounting firm. 
            Investment firms will conduct thorough due diligence, and any discrepancies or irregularities can 
            derail negotiations.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Financial Documentation Checklist:</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Audited financial statements for the past 3-5 years</li>
              <li>Monthly financial reports for the current year</li>
              <li>Cash flow statements and projections</li>
              <li>Tax returns and compliance documentation</li>
              <li>Management reporting packages</li>
            </ul>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Optimize Working Capital</h3>
          <p className="text-gray-700 mb-6">
            Review your working capital management to ensure efficient cash flow. This includes optimizing inventory 
            levels, improving accounts receivable collection, and managing accounts payable strategically.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Normalize Earnings</h3>
          <p className="text-gray-700 mb-6">
            Identify and document any one-time expenses, owner benefits, or non-recurring items that should be added 
            back to show normalized EBITDA. This helps present the true earning potential of your business.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Operational Excellence</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Management Team Strength</h3>
          <p className="text-gray-700 mb-6">
            Investment firms invest in management teams as much as they invest in businesses. Ensure you have 
            a strong, experienced management team in place with clear roles and responsibilities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#142240]">
              <h4 className="font-semibold text-gray-900 mb-3">Key Management Roles</h4>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>• CEO/President</li>
                <li>• CFO or strong financial manager</li>
                <li>• VP of Sales/Marketing</li>
                <li>• VP of Operations</li>
                <li>• Key department heads</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#142240]">
              <h4 className="font-semibold text-gray-900 mb-3">Management Documentation</h4>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>• Organizational chart</li>
                <li>• Job descriptions</li>
                <li>• Compensation plans</li>
                <li>• Performance metrics</li>
                <li>• Succession planning</li>
              </ul>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">Systems and Processes</h3>
          <p className="text-gray-700 mb-6">
            Document and optimize your key business processes. Investment firms value businesses with scalable, 
            repeatable processes that don't rely solely on the owner's involvement.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Strategic Positioning</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Market Position Analysis</h3>
          <p className="text-gray-700 mb-6">
            Clearly articulate your competitive advantages, market position, and growth opportunities. Prepare a 
            comprehensive market analysis that demonstrates your understanding of industry trends and competitive dynamics.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">Growth Strategy</h3>
          <p className="text-gray-700 mb-6">
            Develop a clear, actionable growth strategy that outlines how additional capital and resources will be 
            used to accelerate growth. This should include specific initiatives, timelines, and expected returns.
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Growth Strategy Components</h3>
            <ul className="text-gray-700 space-y-2">
              <li><strong>Market Expansion:</strong> Geographic or demographic growth opportunities</li>
              <li><strong>Product Development:</strong> New products or service offerings</li>
              <li><strong>Acquisitions:</strong> Strategic acquisition targets and integration plans</li>
              <li><strong>Operational Improvements:</strong> Efficiency gains and cost optimization</li>
              <li><strong>Technology Investments:</strong> Systems and technology upgrades</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Legal and Compliance Preparation</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Corporate Structure</h3>
          <p className="text-gray-700 mb-6">
            Ensure your corporate structure is clean and appropriate for investment firm partnership. This may involve 
            reorganizing entities, cleaning up capitalization tables, or resolving any outstanding legal issues.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">Compliance and Risk Management</h3>
          <p className="text-gray-700 mb-6">
            Address any compliance issues and implement robust risk management practices. Investment firms 
            conduct extensive legal due diligence and will want to see strong governance and compliance frameworks.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">The Due Diligence Process</h2>
          <p className="text-gray-700 mb-6">
            Understanding what to expect during due diligence can help you prepare more effectively:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-semibold text-[#142240] mb-3">Financial Due Diligence</h4>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>• Quality of earnings analysis</li>
                <li>• Working capital review</li>
                <li>• Cash flow analysis</li>
                <li>• Financial projections review</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-semibold text-[#142240] mb-3">Commercial Due Diligence</h4>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>• Market analysis</li>
                <li>• Competitive positioning</li>
                <li>• Customer concentration</li>
                <li>• Growth opportunities</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-semibold text-[#142240] mb-3">Legal Due Diligence</h4>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>• Corporate structure</li>
                <li>• Material contracts</li>
                <li>• Compliance review</li>
                <li>• Litigation history</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Choosing the Right Partner</h2>
          <p className="text-gray-700 mb-6">
            Not all investment firms are the same. Research potential partners thoroughly to ensure alignment 
            with your goals, values, and growth strategy.
          </p>

          <div className="bg-[#142240] text-white p-8 rounded-lg mb-8">
            <h3 className="text-xl font-bold mb-4">Questions to Ask Potential Partners:</h3>
            <ul className="space-y-3">
              <li>• What is their investment thesis for your industry?</li>
              <li>• How do they typically add value to portfolio companies?</li>
              <li>• What is their expected holding period?</li>
              <li>• How involved will they be in day-to-day operations?</li>
              <li>• Can they provide references from other portfolio company CEOs?</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Timeline and Process</h2>
          <p className="text-gray-700 mb-6">
            The investment process typically takes 3-6 months from initial contact to closing. 
            Understanding the timeline can help you plan accordingly:
          </p>

          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h4 className="font-semibold text-gray-900 mb-4">Typical Process Timeline:</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-[#142240] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">1</div>
                <div>
                  <h5 className="font-medium text-gray-900">Initial Discussions (2-4 weeks)</h5>
                  <p className="text-gray-600 text-sm">Preliminary meetings, management presentations, initial term sheet</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-[#142240] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">2</div>
                <div>
                  <h5 className="font-medium text-gray-900">Due Diligence (6-8 weeks)</h5>
                  <p className="text-gray-600 text-sm">Financial, commercial, and legal due diligence processes</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-[#142240] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">3</div>
                <div>
                  <h5 className="font-medium text-gray-900">Documentation (4-6 weeks)</h5>
                  <p className="text-gray-600 text-sm">Legal documentation, final negotiations, closing preparations</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-[#142240] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">4</div>
                <div>
                  <h5 className="font-medium text-gray-900">Closing (1-2 weeks)</h5>
                  <p className="text-gray-600 text-sm">Final approvals, funding, and transaction completion</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-[#142240] p-6 mb-8">
            <h3 className="text-lg font-semibold text-[#142240] mb-2">Ready to Get Started?</h3>
            <p className="text-gray-700 mb-4">
              Preparing your business for a sale to an investment firm is a significant undertaking, but the right 
              preparation can lead to a successful partnership that accelerates your growth and creates lasting value.
            </p>
            <a 
              href="mailto:info@aaveropartners.com"
              className="inline-flex items-center bg-[#142240] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#142240]/90 transition-colors"
            >
              Contact Aavero Partners
            </a>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conclusion</h2>
          <p className="text-gray-700 mb-6">
            Selling your business is not about presenting a flawless image. It is about telling the truth in a way that builds confidence—in your company, your team, and your future. At Aavero Partners, we are not looking for perfection. We are looking for substance, character, and the potential to build something meaningful together.
          </p>
          
          <p className="text-gray-700 mb-6">
            Whether you're preparing to sell now or just thinking a few years ahead, the most important thing you can do is start. Take stock of what's working, what needs a closer look, and how your story can be told more clearly. When the time is right, the right partner will meet you there and help carry the vision forward.
          </p>
          
          <p className="text-gray-700">
            If you're in a situation where time is limited, or you're just starting to explore the idea of a capital partner, feel free to reach out to our team at info@aaveropartners.com. One of our partners will connect with you directly. Whether there's a fit for us to work together, or we can simply point you in the right direction, we're always happy to start a conversation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PEGuidePage;