import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  Bookmark,
  PlusCircle,
  ExternalLink,
  Download,
  Trash2,
  Verified,
  Warehouse,
  Languages,
  Cpu,
  Code2,
  Terminal,
  BookOpen,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ResourceCategory } from '../data/curriculumData';

const CATEGORY_TABS: { key: 'all' | ResourceCategory; label: string }[] = [
  { key: 'all', label: 'All Resources' },
  { key: 'sap-ewm', label: 'SAP EWM' },
  { key: 'arabic', label: 'Arabic Track' },
  { key: 'german', label: 'German A1/A2' },
  { key: 'ai-ml', label: 'AI / ML' },
  { key: 'web-dev', label: 'Web Dev' },
  { key: 'coding-practice', label: 'Coding Practice' },
];

export function ResourcesPage() {
  const {
    resources,
    toggleResourceBookmark,
    addCustomResource,
    deleteCustomResource,
    exportResourcesJson,
    showToast,
  } = useLearning();

  const [selectedCat, setSelectedCat] = useState<'all' | ResourceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add link modal state
  const [newTitle, setNewTitle] = useState('');
  const [newProvider, setNewProvider] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState<ResourceCategory>('sap-ewm');
  const [newDifficulty, setNewDifficulty] = useState('Intermediate');
  const [newDesc, setNewDesc] = useState('');

  const bookmarkedCount = useMemo(
    () => resources.filter((r) => r.bookmarked).length,
    [resources]
  );
  const officialDocsCount = useMemo(
    () => resources.filter((r) => r.isOfficialDoc).length,
    [resources]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: resources.length };
    CATEGORY_TABS.forEach((tab) => {
      if (tab.key !== 'all') {
        counts[tab.key] = resources.filter((r) => r.category === tab.key).length;
      }
    });
    return counts;
  }, [resources]);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resources.filter((item) => {
      if (selectedCat !== 'all' && item.category !== selectedCat) return false;
      if (savedOnly && !item.bookmarked) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.provider.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.formatLabel.toLowerCase().includes(q)
      );
    });
  }, [resources, selectedCat, savedOnly, searchQuery]);

  const renderCategoryIcon = (cat: ResourceCategory) => {
    switch (cat) {
      case 'sap-ewm':
        return <Warehouse className="w-5 h-5" />;
      case 'arabic':
      case 'german':
        return <Languages className="w-5 h-5" />;
      case 'ai-ml':
        return <Cpu className="w-5 h-5" />;
      case 'web-dev':
        return <Code2 className="w-5 h-5" />;
      case 'coding-practice':
        return <Terminal className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  const handleDownloadMarkdownGuide = () => {
    const lines = [
      '# Learning Hub for Syed — Curated Resources Index',
      '',
      ...resources.map(
        (r) =>
          `- **${r.title}** (${r.provider} · ${r.difficulty} · ${r.accessLabel})${r.bookmarked ? ' [Bookmarked]' : ''}\n  ${r.url}\n  ${r.description}`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'syed-curated-resources-guide.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded offline Markdown study guide', 'success');
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) {
      showToast('Enter a resource title and valid URL.', 'warning');
      return;
    }
    let cleanUrl = newUrl.trim();
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = `https://${cleanUrl}`;
    }
    let domain = cleanUrl.replace(/^https?:\/\//, '').split('/')[0];
    try {
      domain = new URL(cleanUrl).hostname.replace(/^www\./, '');
    } catch {
      // keep stripped hostname
    }
    addCustomResource({
      title: newTitle.trim(),
      provider: newProvider.trim() || domain,
      domain,
      url: cleanUrl,
      category: newCategory,
      difficulty: newDifficulty,
      accessLabel: 'Saved Link',
      formatLabel: 'Reference',
      footerTag: 'Added by Syed',
      ctaLabel: 'Open Resource',
      description:
        newDesc.trim() ||
        'Custom reference saved by Syed for quick curriculum and project lookup.',
    });
    setNewTitle('');
    setNewProvider('');
    setNewUrl('');
    setNewDesc('');
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col w-full pb-14">
      {/* Header Banner */}
      <section className="w-full bg-surface-container-low py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-on-surface-variant mb-3 flex-wrap">
            <span className="inline-flex items-center gap-1 text-primary">
              <Verified className="w-4 h-4" /> SAP &amp; EWM Level 1 Verified Track
            </span>
            <span aria-hidden="true">·</span>
            <span>Syed&apos;s 90-Day Trajectory</span>
            <span aria-hidden="true">·</span>
            <span className="text-on-surface">Master Reference Index</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-[28px] sm:text-[34px] font-bold text-on-surface tracking-tight mb-1.5">
                Curated Learning Resources &amp; References
              </h1>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                Official documentation, cheatsheets, interactive sandboxes, and language portals
                hand-picked for Syed&apos;s 90-day mastery path.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="px-3.5 py-2 rounded-lg bg-surface-container-lowest shadow-xs text-[13px] font-semibold">
                <span className="text-on-surface-variant">Total: </span>
                <span className="text-on-surface font-bold tabular-nums">{resources.length}</span>
              </div>
              <div className="px-3.5 py-2 rounded-lg bg-surface-container-lowest shadow-xs text-[13px] font-semibold">
                <span className="text-on-surface-variant">Bookmarked: </span>
                <span className="text-tertiary font-bold tabular-nums">{bookmarkedCount}</span>
              </div>
              <div className="px-3.5 py-2 rounded-lg bg-surface-container-lowest shadow-xs text-[13px] font-semibold">
                <span className="text-on-surface-variant">Official Docs: </span>
                <span className="text-primary font-bold tabular-nums">{officialDocsCount}</span>
              </div>
            </div>
          </div>

          {/* Search & Actions Row */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter resources by title, domain, or key topic (/SCWM/MON, RAG, A1 German)..."
                className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface-container-lowest text-[14px] text-on-surface placeholder:text-on-surface-variant/70 shadow-xs focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSavedOnly((s) => !s)}
                className={`h-11 px-4 rounded-lg text-[13px] font-semibold shadow-xs inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                  savedOnly
                    ? 'bg-tertiary text-on-tertiary'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{savedOnly ? 'Showing Saved' : 'Saved Only'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="h-11 px-4 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-[13px] font-semibold shadow-xs inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Link</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Tabs */}
      <div className="w-full bg-surface-container-lowest border-b border-surface-container sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 overflow-x-auto py-3">
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCat === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedCat(tab.key)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    active
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] font-bold ${
                      active ? 'text-tertiary-fixed' : 'text-on-surface-variant'
                    }`}
                  >
                    {categoryCounts[tab.key] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[18px] font-bold text-on-surface">
              {selectedCat === 'all'
                ? 'All Curated Links'
                : CATEGORY_TABS.find((t) => t.key === selectedCat)?.label}
            </h2>
            <span className="text-[12px] font-semibold text-primary tabular-nums">
              {filteredResources.length} shown
            </span>
          </div>
          <div className="flex items-center gap-4 text-[12px] font-semibold text-on-surface-variant">
            <span>Free / Open Access Verified</span>
            <span aria-hidden="true">·</span>
            <span className="text-primary">S/4HANA Aligned</span>
          </div>
        </div>

        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredResources.map((res) => (
              <article
                key={res.id}
                className="flex flex-col justify-between rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="p-5 flex flex-col gap-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0">
                        {renderCategoryIcon(res.category)}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[12px] font-medium text-on-surface-variant block truncate">
                          {res.domain}
                        </span>
                        <span className="text-[15px] font-bold text-on-surface block truncate">
                          {res.provider}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {res.isCustom && (
                        <button
                          type="button"
                          onClick={() => deleteCustomResource(res.id)}
                          title="Delete custom resource"
                          className="p-1.5 rounded hover:bg-error-container/60 text-on-surface-variant hover:text-error transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleResourceBookmark(res.id)}
                        aria-label={res.bookmarked ? 'Remove bookmark' : 'Bookmark resource'}
                        className={`p-1.5 rounded transition-colors ${
                          res.bookmarked
                            ? 'text-primary bg-primary-fixed/50'
                            : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                        }`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${res.bookmarked ? 'fill-current' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-[16px] font-bold text-on-surface leading-snug">
                    {res.title}
                  </h3>

                  <p className="text-[13px] text-on-surface-variant line-clamp-3 leading-relaxed">
                    {res.description}
                  </p>

                  {/* Clean typographic metadata strip */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold text-on-surface-variant pt-1">
                    <span className="text-tertiary">{res.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span>{res.accessLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{res.formatLabel}</span>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-surface-container-low flex items-center justify-between gap-3">
                  <span className="text-[12px] font-semibold text-primary truncate">
                    {res.footerTag}
                  </span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      res.bookmarked
                        ? 'bg-primary-container hover:bg-primary text-on-primary-container shadow-xs'
                        : 'bg-surface-container-highest hover:bg-surface-variant text-on-surface'
                    }`}
                  >
                    <span>{res.ctaLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-14 text-center bg-surface-container-lowest rounded-xl shadow-xs">
            <Search className="w-8 h-8 text-on-surface-variant mb-3" />
            <h3 className="text-[17px] font-bold text-on-surface mb-1">
              No matching resources found
            </h3>
            <p className="text-[13px] text-on-surface-variant max-w-md mb-5">
              Try clearing your search term or switching back to all curriculum tracks.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCat('all');
                setSavedOnly(false);
              }}
              className="px-4 py-2 rounded-lg bg-primary text-on-primary text-[13px] font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Offline Study Pack Banner */}
        <div className="mt-8 p-6 rounded-xl bg-surface-container flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[16px] font-bold text-on-surface">Offline Study Pack Available</h4>
              <p className="text-[13px] text-on-surface-variant">
                Export all {resources.length} curated links as JSON or a clean Markdown study
                reference sheet.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={exportResourcesJson}
              className="px-4 py-2 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-[13px] font-semibold shadow-xs transition-colors"
            >
              Export JSON
            </button>
            <button
              type="button"
              onClick={handleDownloadMarkdownGuide}
              className="px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-[13px] font-semibold shadow-xs transition-colors"
            >
              Download .MD Guide
            </button>
          </div>
        </div>
      </div>

      {/* Add Link Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Add Curated Resource Link"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddModal(false);
          }}
        >
          <form
            onSubmit={handleAddSubmit}
            className="w-full max-w-lg rounded-2xl bg-surface-container-lowest shadow-2xl p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-on-surface">Add Study Resource Link</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                Resource Title
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. SAP EWM RFUI Cookbook"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[14px] font-semibold text-on-surface focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  Provider Name
                </label>
                <input
                  type="text"
                  value={newProvider}
                  onChange={(e) => setNewProvider(e.target.value)}
                  placeholder="SAP Community / YouTube"
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] text-on-surface focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  Target URL
                </label>
                <input
                  type="text"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://help.sap.com/..."
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] text-on-surface focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  Category Track
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ResourceCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] font-semibold text-on-surface focus:outline-none"
                >
                  {CATEGORY_TABS.filter((t) => t.key !== 'all').map((t) => (
                    <option key={t.key} value={t.key}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  Difficulty Level
                </label>
                <select
                  value={newDifficulty}
                  onChange={(e) => setNewDifficulty(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] font-semibold text-on-surface focus:outline-none"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                Notes / Summary
              </label>
              <textarea
                rows={3}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Key topics or T-Codes covered..."
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] text-on-surface focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-lg bg-surface-container text-[13px] font-semibold text-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-[13px] font-semibold"
              >
                Save Resource
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
