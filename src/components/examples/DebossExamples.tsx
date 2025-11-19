import React from 'react';
import { Card } from '../data/Card';
import { Button } from '../forms/Button';
import { Save, Download, Trash2 } from 'lucide-react';

/**
 * Debossing Effect Examples
 *
 * This component demonstrates various debossing effects that create
 * the illusion of elements sinking into the surface on hover.
 */
export const DebossExamples: React.FC = () => {
  return (
    <div className="p-8 space-y-12 bg-gray-50 min-h-screen">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Debossing Effects
        </h1>
        <p className="text-gray-600">
          Hover over elements to see them sink into the surface
        </p>
      </div>

      {/* Card Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Card Debossing
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Standard Card */}
          <Card>
            <h3 className="font-semibold text-gray-900 mb-2">Standard Card</h3>
            <p className="text-sm text-gray-600">
              No hover effect - static appearance
            </p>
          </Card>

          {/* Debossed Card */}
          <Card deboss>
            <h3 className="font-semibold text-gray-900 mb-2">Debossed Card</h3>
            <p className="text-sm text-gray-600">
              Hover to see it sink into the surface
            </p>
          </Card>

          {/* Interactive Card with Content */}
          <Card deboss>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                <Save className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Saved Items</p>
                <p className="text-sm text-gray-500">24 items</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Button Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Button Debossing
        </h2>
        <div className="flex flex-wrap gap-4">
          {/* Standard Buttons */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Standard</p>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
          </div>

          {/* Debossed Buttons */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Debossed</p>
            <Button variant="primary" deboss>Primary</Button>
            <Button variant="secondary" deboss>Secondary</Button>
            <Button variant="danger" deboss>Danger</Button>
          </div>

          {/* Debossed with Icons */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">With Icons</p>
            <Button variant="primary" deboss icon={Save}>
              Save
            </Button>
            <Button variant="secondary" deboss icon={Download}>
              Download
            </Button>
            <Button variant="danger" deboss icon={Trash2}>
              Delete
            </Button>
          </div>
        </div>
      </section>

      {/* Custom Deboss Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Custom Deboss Elements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Using utility class directly */}
          <div className="deboss-hover bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-2">
              Custom Element
            </h3>
            <p className="text-sm text-gray-600">
              Using <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">deboss-hover</code> class directly
            </p>
          </div>

          {/* Stat card with deboss */}
          <div className="card-deboss bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">$45,231</p>
                <p className="text-sm text-success-600 mt-1">↑ 12.5%</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-success-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="bg-white rounded-lg p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Best Practices
        </h2>
        <ul className="space-y-3 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-success-600 mt-1">✓</span>
            <span>Use debossing for <strong>interactive elements</strong> like cards, buttons, and clickable items</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-success-600 mt-1">✓</span>
            <span>Keep the effect <strong>subtle</strong> - small scale changes (0.95-0.98) work best</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-success-600 mt-1">✓</span>
            <span>Use <strong>inset shadows</strong> to create depth perception</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-success-600 mt-1">✓</span>
            <span>Combine with <strong>slight vertical movement</strong> for enhanced realism</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-danger-600 mt-1">✗</span>
            <span>Avoid on <strong>non-interactive</strong> elements (confuses users)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-danger-600 mt-1">✗</span>
            <span>Don't overuse - <strong>too many debossed elements</strong> can be overwhelming</span>
          </li>
        </ul>
      </section>

      {/* Customization Guide */}
      <section className="bg-white rounded-lg p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Customization Guide
        </h2>
        <div className="space-y-4 text-sm text-gray-700">
          <div>
            <h3 className="font-semibold mb-2">Adjusting Depth</h3>
            <p className="mb-2">Modify the inset shadow values in <code className="bg-gray-100 px-1 py-0.5 rounded">index.css</code>:</p>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs">
{`/* Subtle deboss */
inset 0 1px 2px rgba(0, 0, 0, 0.08)

/* Medium deboss */
inset 0 2px 4px rgba(0, 0, 0, 0.12)

/* Deep deboss */
inset 0 4px 8px rgba(0, 0, 0, 0.18)`}
            </pre>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Adjusting Scale</h3>
            <p className="mb-2">Change the transform scale value:</p>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs">
{`transform: scale(0.98);  /* Subtle */
transform: scale(0.96);  /* Medium */
transform: scale(0.94);  /* Pronounced */`}
            </pre>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Adjusting Speed</h3>
            <p className="mb-2">Modify the transition duration:</p>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs">
{`transition: all 150ms ease-out;  /* Fast */
transition: all 200ms ease-out;  /* Medium (default) */
transition: all 300ms ease-out;  /* Slow */`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

// Import TrendingUp for the stat card example
import { TrendingUp } from 'lucide-react';
