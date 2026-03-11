import React from 'react';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';

interface ArticlePageProps {
  onBackClick: () => void;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ onBackClick }) => {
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
              February 29, 2024
            </div>
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              Aavero Partners
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              8 min read
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Understanding Dilutive Equity Instruments
          </h1>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            An in-depth exploration of dilutive equity instruments and their impact on business ownership structure.
          </p>
        </div>

        {/* Featured Image */}
        <div className="mb-12">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80"
            alt="Understanding Dilutive Equity Instruments"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-32">
          <div className="bg-blue-50 border-l-4 border-[#142240] p-6 mb-8">
            <h3 className="text-lg font-semibold text-[#142240] mb-2">Key Takeaway</h3>
            <p className="text-gray-700">
              Understanding dilutive equity instruments is crucial for business owners considering private equity partnerships. 
              These instruments can significantly impact ownership percentages and voting rights, making it essential to 
              understand their implications before entering into any agreements.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">What is Dilution?</h2>
          <p className="text-gray-700 mb-6">
            <span className="font-semibold text-[#142240]">Dilution</span> occurs when the percentage of ownership of existing 
            shareholders in a company decreases due to the issuance of new shares. This often happens when new equity instruments, 
            such as those listed below, are converted into common stock, effectively spreading the company's equity pie across more slices.
          </p>
          
          <p className="text-gray-700 mb-8">
            Understanding dilution is crucial for investors, founders, and employees, as it impacts ownership percentages, 
            voting rights, and the per-share value of a company.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Dilutive Instruments</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Warrants</h3>
          <p className="text-gray-700 mb-6">
            Warrants give holders the right to purchase shares at a predetermined price within a specific timeframe. 
            They're often used in financing packages or as part of lender agreements. When exercised, warrants create 
            new shares, diluting existing ownership.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Employee Stock Option Plans (ESOPs)</h3>
          <p className="text-gray-700 mb-6">
            Option pools are standard for management and employee equity compensation. These plans allow personnel to 
            purchase company stock at a predetermined price, typically below market value. While essential for talent 
            retention, they do dilute existing shareholders when exercised.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Convertible Notes and SAFEs</h3>
          <p className="text-gray-700 mb-6">
            Common in early-stage or bridge funding rounds, these instruments convert into equity at a later financing event. 
            They provide flexibility for both investors and companies but can result in significant dilution when conversion occurs.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">4. Convertible Preferred Equity</h3>
          <p className="text-gray-700 mb-6">
            Standard in Venture Capital (VC) and growth equity investments, convertible preferred shares typically convert 
            into common stock upon an IPO or acquisition. These instruments often come with liquidation preferences and 
            anti-dilution provisions that can significantly impact common shareholders.
          </p>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Consideration</h3>
            <p className="text-yellow-700">
              Not all equity instruments are dilutive. <strong>Phantom equity</strong>, for example, is a synthetic instrument 
              that mimics stock ownership but doesn't involve actual share issuance. While it affects exit economics through 
              cash payouts, it doesn't dilute existing shareholders.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Impact on Business Owners</h2>
          <p className="text-gray-700 mb-6">
            For business owners considering private equity partnerships, understanding these instruments is critical:
          </p>
          
          <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8">
            <li><strong>Ownership Percentage:</strong> Each dilutive event reduces your percentage ownership</li>
            <li><strong>Voting Rights:</strong> Dilution can impact your ability to control key decisions</li>
            <li><strong>Economic Returns:</strong> Your share of future proceeds decreases with dilution</li>
            <li><strong>Exit Value:</strong> While your percentage decreases, the company's total value may increase</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Best Practices for Business Owners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#142240]">
              <h4 className="font-semibold text-gray-900 mb-3">Due Diligence</h4>
              <p className="text-gray-700 text-sm">
                Thoroughly review all proposed equity instruments and their potential dilutive effects before signing any agreements.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#142240]">
              <h4 className="font-semibold text-gray-900 mb-3">Legal Counsel</h4>
              <p className="text-gray-700 text-sm">
                Work with experienced legal counsel who understands private equity transactions and can explain the implications.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#142240]">
              <h4 className="font-semibold text-gray-900 mb-3">Scenario Planning</h4>
              <p className="text-gray-700 text-sm">
                Model different scenarios to understand how various dilutive events might impact your ownership and returns.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#142240]">
              <h4 className="font-semibold text-gray-900 mb-3">Anti-Dilution Protection</h4>
              <p className="text-gray-700 text-sm">
                Negotiate for anti-dilution provisions where appropriate to protect your interests in future financing rounds.
              </p>
            </div>
          </div>

          <div className="bg-[#142240] text-white p-8 rounded-lg mb-8">
            <h3 className="text-xl font-bold mb-4">Ready to Learn More?</h3>
            <p className="mb-4">
              Understanding dilutive equity instruments is just one aspect of preparing for a private equity partnership. 
              Our team at Aavero Partners is committed to transparent communication and helping business owners make 
              informed decisions.
            </p>
            <a 
              href="mailto:info@aaveropartners.com"
              className="inline-flex items-center bg-white text-[#142240] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Contact Our Team
            </a>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conclusion</h2>
          <p className="text-gray-700 mb-6">
            Dilutive equity instruments are a fundamental aspect of private equity transactions. While they can reduce 
            your ownership percentage, they often enable the growth and value creation that makes the reduced percentage 
            more valuable in absolute terms.
          </p>
          
          <p className="text-gray-700">
            The key is understanding these instruments upfront and structuring deals that align with your goals and 
            risk tolerance. At Aavero Partners, we believe in transparent partnerships where all stakeholders understand 
            the implications of every decision.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;