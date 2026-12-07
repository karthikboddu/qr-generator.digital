import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { templates, templateCategories } from '../data/templates';
import { Search, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';

function TemplatesMarketplace() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = activeCategory === 'all' || template.category === activeCategory;
    const matchesSearch =
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Seo
        title="QR Code Templates | QR Gen"
        description="Browse professional QR code templates for restaurants, weddings, social hubs, business cards, and more."
        path="/templates"
      />

      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto animate-fadeInUp">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Templates
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Ready-to-use QR templates
            </h1>
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA]">
              Start from industry-specific presets for menus, reviews, events, and payments.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-4 mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {templateCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="dark-input pl-9 h-10 text-xs"
              />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <Link
                key={template.slug}
                to={template.path || `/generator/${template.slug}`}
                className="group bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.16] rounded-[20px] p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA] mb-5">
                    <template.icon size={20} />
                  </div>
                  <h2 className="font-display font-semibold text-lg text-[#09090B] dark:text-[#FAFAFA] mb-2">
                    {template.shortTitle}
                  </h2>
                  <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed mb-5">
                    {template.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {template.features.map((f) => (
                      <span
                        key={f}
                        className="px-2.5 py-0.5 rounded-full bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] text-[11px] text-[#52525B] dark:text-[#A1A1AA]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] dark:text-[#FAFAFA] group-hover:text-[#2563EB] dark:group-hover:text-[#A1A1AA] transition-colors">
                  Use template
                  <ArrowRight size={15} />
                </div>
              </Link>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-20">
              <Search size={36} className="mx-auto text-[#71717A] mb-3" />
              <h3 className="text-lg font-semibold text-[#09090B] dark:text-[#FAFAFA]">No templates found</h3>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">Try adjusting your search or filter category.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default TemplatesMarketplace;
