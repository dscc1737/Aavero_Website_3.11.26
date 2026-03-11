import React from 'react';

const DilutiveEquityPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-4">
            Understanding Dilutive Equity Instruments
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">A Quick Reference Guide to Ownership Changes</p>
        </header>

        <section className="bg-white rounded-xl shadow-lg p-8 mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">What is Dilution?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <span className="font-semibold text-indigo-600">Dilution</span> occurs when the percentage of ownership of existing shareholders in a company decreases due to the issuance of new shares. This often happens when new equity instruments, such as those listed below, are converted into common stock, effectively spreading the company's equity pie across more slices.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Understanding dilution is crucial for investors, founders, and employees, as it impacts ownership percentages, voting rights, and the per-share value of a company.
          </p>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8 mb-32">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
            Key Equity Instruments & Their Dilutive Nature
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="rounded-tl-xl bg-[#142240] text-white p-4 text-left">Instrument Type</th>
                  <th className="bg-[#142240] text-white p-4 text-left">Dilutive?</th>
                  <th className="rounded-tr-xl bg-[#142240] text-white p-4 text-left">Key Characteristics & Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="p-4">Warrants</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Often used in financing or lender packages. Give holders the right to purchase shares at a set price.</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="p-4">Option Pools / ESOPs</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Standard for management and employee equity compensation. Allows personnel to buy company stock.</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4">Convertible Notes / SAFEs</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Common in early-stage or bridge funding rounds. Convert into equity at a later financing event.</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="p-4">Convertible Preferred Equity</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Standard in Venture Capital (VC) and growth equity investments. Typically converts into common stock upon an IPO or acquisition.</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4">RSUs (Restricted Stock Units)</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Primarily used by public/private tech companies as employee compensation, vesting over time.</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="p-4">Earnouts / Performance Shares</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Become dilutive once specific performance conditions (e.g., financial targets) are met.</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4">Phantom Equity</td>
                  <td className="p-4"><span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">No</span></td>
                  <td className="p-4">A synthetic instrument that mimics stock ownership but doesn't involve actual share issuance. Affects exit economics through cash payouts.</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="p-4">ESPPs (Employee Stock Purchase Plans)</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Specific to public companies, allowing employees to purchase company stock, often at a discount.</td>
                </tr>
                <tr>
                  <td className="p-4">Equity Lines / PIPEs</td>
                  <td className="p-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Yes</span></td>
                  <td className="p-4">Often highly dilutive. Involve the issuance of new shares to investors, typically for public companies.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-400 text-blue-700 rounded-lg">
            <h3 className="font-bold text-lg mb-2">Understanding "Dilutive":</h3>
            <ul className="list-disc list-inside space-y-1">
              <li><span className="font-semibold text-green-700">Yes:</span> Means the instrument can increase the total number of outstanding shares, reducing the ownership percentage of existing shareholders.</li>
              <li><span className="font-semibold text-red-700">No:</span> Means it doesn't directly increase share count, though it can still impact the company's financial economics through cash payouts.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DilutiveEquityPage;