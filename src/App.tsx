import React, { useCallback, useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  Download,
  Printer,
  Save,
  Copy,
  Trash2,
  FilePlus2,
  ZoomIn,
  ZoomOut,
  Check,
  FolderOpen,
  Eye,
  EyeOff,
  RotateCcw,
  X,
  Edit3,
  Undo2,
  Redo2,
  Maximize2,
  Upload,
  Sparkles,
  LogOut,
  Search,
} from 'lucide-react';
import {
  clearLocalAuthentication,
  isLocallyAuthenticated,
  LoginGate,
} from './components/LoginGate';
import {
  BanglaFontId,
  CircularCategory,
  CircularData,
  CircularTemplateId,
  SavedCircularRecord,
  SelectableFieldId,
} from './types/circular';
import {
  BUILTIN_PRESETS,
  normalizeCircularData,
  PRESET_ASSET_MULTI,
  PRESET_DRIVING_BMET,
  toBanglaDigits,
} from './data/presets';
import {
  BANGLA_FONTS,
  CATEGORY_CATALOG,
  FIELD_METADATA,
  getCategoryInfo,
  getTemplateById,
  getTemplatesByCategory,
  TEMPLATE_CATALOG,
} from './data/templates';
import { TemplateBmet } from './components/templates/TemplateBmet';
import { TemplateAsset } from './components/templates/TemplateAsset';
import { TemplateUniversal } from './components/templates/TemplateUniversal';
import { TemplateJob } from './components/templates/TemplateJob';
import { TemplateResult } from './components/templates/TemplateResult';
import { TemplateGeneralNotice } from './components/templates/TemplateGeneralNotice';
import { CircularEditor, EditorTab } from './components/CircularEditor';
import { HomeView } from './components/HomeView';
import { AboutDeveloperView } from './components/AboutDeveloperView';

type AppView = 'home' | 'editor' | 'templates' | 'saved' | 'guide' | 'developer';

const VIEW_PATHS: Record<AppView, string> = {
  home: '/',
  editor: '/editor',
  templates: '/templates',
  saved: '/saved',
  guide: '/guide',
  developer: '/developer',
};

function viewFromPathname(pathname: string): AppView {
  if (pathname === '/editor') return 'editor';
  if (pathname === '/templates') return 'templates';
  if (pathname === '/saved') return 'saved';
  if (pathname === '/guide') return 'guide';
  if (pathname === '/developer') return 'developer';
  return 'home';
}

const STORAGE_KEY_SAVED = 'ttc_circular_studio_saved_v1';
const STORAGE_KEY_ACTIVE = 'ttc_circular_studio_active_v1';
const MAX_HISTORY = 30;

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => isLocallyAuthenticated());
  const [activeView, setActiveViewState] = useState<AppView>(() =>
    viewFromPathname(window.location.pathname)
  );

  const setActiveView = useCallback((view: AppView) => {
    setActiveViewState(view);
    const targetPath = VIEW_PATHS[view];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setActiveViewState(viewFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  const [editorTab, setEditorTab] = useState<EditorTab>('design');
  const [galleryCategory, setGalleryCategory] = useState<CircularCategory | 'all'>('all');
  const [templateSearch, setTemplateSearch] = useState<string>('');
  const [savedSearch, setSavedSearch] = useState<string>('');
  const [selectedFieldId, setSelectedFieldId] = useState<SelectableFieldId | null>(null);
  const [mobilePane, setMobilePane] = useState<'form' | 'preview'>('form');

  const [circular, setCircularState] = useState<CircularData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ACTIVE);
      if (raw) return normalizeCircularData(JSON.parse(raw) as Partial<CircularData>);
    } catch {
      // ignore storage read errors
    }
    return PRESET_DRIVING_BMET;
  });

  const [undoStack, setUndoStack] = useState<CircularData[]>([]);
  const [redoStack, setRedoStack] = useState<CircularData[]>([]);

  const setCircular = useCallback(
    (updater: CircularData | ((prev: CircularData) => CircularData)) => {
      setCircularState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        if (next === prev) return prev;
        setUndoStack((hist) => [...hist.slice(-(MAX_HISTORY - 1)), prev]);
        setRedoStack([]);
        return next;
      });
    },
    []
  );

  const handleUndo = useCallback(() => {
    setUndoStack((hist) => {
      if (hist.length === 0) return hist;
      const previous = hist[hist.length - 1];
      setCircularState((current) => {
        setRedoStack((r) => [...r, current]);
        return previous;
      });
      return hist.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setRedoStack((r) => {
      if (r.length === 0) return r;
      const next = r[r.length - 1];
      setCircularState((current) => {
        setUndoStack((hist) => [...hist.slice(-(MAX_HISTORY - 1)), current]);
        return next;
      });
      return r.slice(0, -1);
    });
  }, []);

  // Keyboard shortcuts for Undo / Redo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (isInput) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const [savedList, setSavedList] = useState<SavedCircularRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SAVED);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedCircularRecord[];
        return parsed.map((item) => ({
          ...item,
          data: normalizeCircularData(item.data),
        }));
      }
    } catch {
      // ignore
    }
    return [
      {
        id: PRESET_DRIVING_BMET.id,
        savedTitle: PRESET_DRIVING_BMET.savedTitle,
        templateId: PRESET_DRIVING_BMET.templateId,
        updatedAt: PRESET_DRIVING_BMET.updatedAt,
        data: PRESET_DRIVING_BMET,
      },
      {
        id: PRESET_ASSET_MULTI.id,
        savedTitle: PRESET_ASSET_MULTI.savedTitle,
        templateId: PRESET_ASSET_MULTI.templateId,
        updatedAt: PRESET_ASSET_MULTI.updatedAt,
        data: PRESET_ASSET_MULTI,
      },
    ];
  });

  const [zoom, setZoom] = useState<number>(0.68);
  const [autoZoomFitted, setAutoZoomFitted] = useState<boolean>(false);
  const [exportingPng, setExportingPng] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string>('');
  const [sheetHeight, setSheetHeight] = useState<number>(1123);
  const [hasOverflow, setHasOverflow] = useState<boolean>(false);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  // Debounced active circular persistence
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY_ACTIVE, JSON.stringify(circular));
      } catch {
        // ignore quota errors
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [circular]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(savedList));
    } catch {
      // ignore
    }
  }, [savedList]);

  // Fit-to-screen zoom calculation on initial mount & button click
  const fitPreviewToScreen = useCallback(() => {
    const container = stageContainerRef.current;
    if (!container) return;
    const availW = Math.max(300, container.clientWidth - 48);
    const availH = Math.max(360, container.clientHeight - 48);
    const scaleW = availW / 794;
    const scaleH = availH / 1123;
    const best = Math.max(0.42, Math.min(1.0, Number(Math.min(scaleW, scaleH).toFixed(2))));
    setZoom(best);
  }, []);

  useEffect(() => {
    if (!autoZoomFitted && activeView === 'editor') {
      const id = window.setTimeout(() => {
        fitPreviewToScreen();
        setAutoZoomFitted(true);
      }, 60);
      return () => window.clearTimeout(id);
    }
  }, [autoZoomFitted, activeView, fitPreviewToScreen]);

  // Measure A4 sheet height & auto-extend when content exceeds 1123px
  useEffect(() => {
    if (activeView !== 'editor') return;
    const measure = () => {
      const sheet = previewRef.current?.firstElementChild as HTMLElement | null;
      if (sheet) {
        const measured = Math.max(1123, Math.ceil(Math.max(sheet.scrollHeight, sheet.offsetHeight)));
        setSheetHeight(measured);
        setHasOverflow(measured > 1127);
      } else {
        setSheetHeight(1123);
        setHasOverflow(false);
      }
    };
    const id = window.setTimeout(measure, 60);
    const sheet = previewRef.current?.firstElementChild as HTMLElement | null;
    let ro: ResizeObserver | undefined;
    if (sheet && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(sheet);
    }
    return () => {
      window.clearTimeout(id);
      ro?.disconnect();
    };
  }, [circular, activeView, mobilePane]);

  const showToastMessage = (msg: string) => {
    setSaveNotice(msg);
    setTimeout(() => setSaveNotice(''), 2500);
  };

  const handleAutoFitContent = () => {
    setCircular((prev) => ({
      ...prev,
      fieldScales: {
        ...prev.fieldScales,
        description: Math.min(prev.fieldScales?.description ?? 1, 0.9),
        courses: Math.min(prev.fieldScales?.courses ?? 1, 0.9),
        schedule: Math.min(prev.fieldScales?.schedule ?? 1, 0.9),
        documents: Math.min(prev.fieldScales?.documents ?? 1, 0.9),
        rules: Math.min(prev.fieldScales?.rules ?? 1, 0.9),
      },
      updatedAt: new Date().toISOString(),
    }));
    showToastMessage('A4 পৃষ্ঠার মাপে লেখা ফিট করা হয়েছে');
  };

  const handleSelectTemplate = (templateId: CircularTemplateId) => {
    const tpl = getTemplateById(templateId);
    setCircular((prev) => ({
      ...prev,
      category: tpl.category,
      templateId,
      borderConfig: prev.borderConfig.useThemeColor
        ? { ...prev.borderConfig, outerColor: tpl.palette.borderDefault }
        : prev.borderConfig,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSwitchCategory = (category: CircularCategory) => {
    const catTemplates = getTemplatesByCategory(category);
    const nextTpl = catTemplates[0] ?? TEMPLATE_CATALOG[0];
    setCircular((prev) => ({
      ...prev,
      category,
      templateId: nextTpl.id,
      borderConfig: prev.borderConfig.useThemeColor
        ? { ...prev.borderConfig, outerColor: nextTpl.palette.borderDefault }
        : prev.borderConfig,
      updatedAt: new Date().toISOString(),
    }));
    showToastMessage(`${getCategoryInfo(category).shortLabelBn} মোড চালু হয়েছে`);
  };

  const handleLoadPreset = (preset: CircularData) => {
    const cloned = normalizeCircularData({
      ...JSON.parse(JSON.stringify(preset)),
      id: `circ-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    });
    setCircular(cloned);
    setActiveView('editor');
    showToastMessage('প্রিসেট লোড করা হয়েছে');
  };

  const handleSaveCircular = () => {
    const now = new Date().toISOString();
    const recordId = circular.id.startsWith('preset-') ? `circ-${Date.now()}` : circular.id;
    const updatedCircular: CircularData = {
      ...circular,
      id: recordId,
      updatedAt: now,
    };
    setCircularState(updatedCircular);

    setSavedList((prev) => {
      const exists = prev.some((item) => item.id === recordId);
      const record: SavedCircularRecord = {
        id: recordId,
        savedTitle: updatedCircular.savedTitle || 'শিরোনামহীন সার্কুলার',
        templateId: updatedCircular.templateId,
        updatedAt: now,
        data: updatedCircular,
      };
      if (exists) {
        return prev.map((item) => (item.id === recordId ? record : item));
      }
      return [record, ...prev];
    });
    showToastMessage('সংরক্ষিত তালিকায় সেভ হয়েছে');
  };

  const handleDuplicateAsNew = () => {
    const now = new Date().toISOString();
    const newId = `circ-${Date.now()}`;
    const copy: CircularData = {
      ...JSON.parse(JSON.stringify(circular)),
      id: newId,
      savedTitle: `${circular.savedTitle} (নতুন কপি)`,
      updatedAt: now,
    };
    setCircular(copy);
    setSavedList((prev) => [
      {
        id: newId,
        savedTitle: copy.savedTitle,
        templateId: copy.templateId,
        updatedAt: now,
        data: copy,
      },
      ...prev,
    ]);
    showToastMessage('নতুন কপি তৈরি হয়েছে');
  };

  const handleDeleteSaved = (id: string) => {
    setSavedList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExportBackupJson = () => {
    const payload = JSON.stringify(savedList, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ttc-circulars-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToastMessage('ব্যাকআপ JSON ডাউনলোড হয়েছে');
  };

  const handleImportBackupJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          const normalized = parsed
            .filter((item) => item && item.data)
            .map((item) => ({
              id: String(item.id || `circ-${Date.now()}`),
              savedTitle: String(item.savedTitle || 'আমদানিকৃত সার্কুলার'),
              templateId: item.templateId || 'bmet-single',
              updatedAt: String(item.updatedAt || new Date().toISOString()),
              data: normalizeCircularData(item.data),
            })) as SavedCircularRecord[];
          if (normalized.length > 0) {
            setSavedList((prev) => {
              const existingIds = new Set(prev.map((p) => p.id));
              const merged = [...normalized.filter((n) => !existingIds.has(n.id)), ...prev];
              return merged;
            });
            showToastMessage(`${normalized.length}টি সার্কুলার রিস্টোর হয়েছে`);
          }
        }
      } catch {
        showToastMessage('সঠিক ব্যাকআপ JSON ফাইল নির্বাচন করুন');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadPng = async () => {
    if (!previewRef.current) return;
    const prevSelected = selectedFieldId;
    setSelectedFieldId(null);
    try {
      setExportingPng(true);
      if ('fonts' in document) {
        await document.fonts.ready;
      }
      await new Promise((r) => setTimeout(r, 80));
      const sheet = previewRef.current.firstElementChild as HTMLElement | null;
      const exportHeight = Math.max(
        1123,
        Math.ceil(Math.max(sheet?.scrollHeight || 0, sheet?.offsetHeight || 0, sheetHeight))
      );
      const dataUrl = await toPng(previewRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
        width: 794,
        height: exportHeight,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
        },
      });
      const link = document.createElement('a');
      const safeName = (circular.savedTitle || 'ttc-circular')
        .replace(/[^\u0980-\u09FFa-zA-Z0-9\-_ ]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      link.download = `${safeName || 'ttc-circular'}.png`;
      link.href = dataUrl;
      link.click();
      showToastMessage('PNG ইমেজ ডাউনলোড শুরু হয়েছে');
    } catch {
      showToastMessage('PNG তৈরি করতে সমস্যা হয়েছে—প্রিন্ট/PDF ব্যবহার করুন');
    } finally {
      setExportingPng(false);
      setSelectedFieldId(prevSelected);
    }
  };

  const handlePrintPdf = () => {
    setSelectedFieldId(null);
    setTimeout(() => window.print(), 40);
  };

  const handleSelectFieldFromCanvas = useCallback((id: SelectableFieldId) => {
    setSelectedFieldId(id);
    const meta = FIELD_METADATA.find((f) => f.id === id);
    if (meta) {
      setEditorTab(meta.editorTab);
    }
  }, []);

  const adjustSelectedScale = (delta: number) => {
    if (!selectedFieldId) return;
    setCircular((prev) => {
      const cur = prev.fieldScales?.[selectedFieldId] ?? 1;
      const next = Math.max(0.75, Math.min(1.3, Number((cur + delta).toFixed(2))));
      return {
        ...prev,
        fieldScales: { ...prev.fieldScales, [selectedFieldId]: next },
      };
    });
  };

  const hideSelectedField = () => {
    if (!selectedFieldId) return;
    setCircular((prev) => ({
      ...prev,
      fieldVisibility: { ...prev.fieldVisibility, [selectedFieldId]: false },
    }));
    setSelectedFieldId(null);
    showToastMessage('ফিল্ড লুকানো হয়েছে—উপরে বা "ফিল্ড সিলেকশন" ট্যাব থেকে আবার দেখাতে পারবেন');
  };

  const showHiddenField = (fieldId: SelectableFieldId) => {
    setCircular((prev) => {
      const shouldAutoShowBmetFooter =
        prev.templateId === 'bmet-single' &&
        (fieldId === 'contact' || fieldId === 'principal');
      return {
        ...prev,
        fieldVisibility: { ...prev.fieldVisibility, [fieldId]: true },
        ...(shouldAutoShowBmetFooter ? { showBmetFooter: true } : {}),
      };
    });
  };

  const showAllHiddenFields = () => {
    setCircular((prev) => {
      const resetMap = { ...prev.fieldVisibility };
      for (const f of FIELD_METADATA) {
        resetMap[f.id] = true;
      }
      return {
        ...prev,
        fieldVisibility: resetMap,
      };
    });
    showToastMessage('লুকানো সব ফিল্ড আবার দেখানো হয়েছে');
  };

  const hiddenFields = FIELD_METADATA.filter(
    (f) =>
      (!f.categories || f.categories.includes(circular.category)) &&
      circular.fieldVisibility?.[f.id] === false
  );

  const selectedMeta = selectedFieldId
    ? FIELD_METADATA.find((f) => f.id === selectedFieldId)
    : null;

  const renderInlineQuickEdit = () => {
    if (!selectedFieldId) return null;
    if (selectedFieldId === 'header') {
      return (
        <input
          type="text"
          value={circular.instituteName}
          onChange={(e) => setCircular((p) => ({ ...p, instituteName: e.target.value }))}
          className="flex-1 min-w-[200px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
          placeholder="প্রতিষ্ঠানের নাম..."
        />
      );
    }
    if (selectedFieldId === 'memoBar') {
      return (
        <input
          type="text"
          value={circular.memoNumber}
          onChange={(e) => setCircular((p) => ({ ...p, memoNumber: e.target.value }))}
          className="flex-1 min-w-[200px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
          placeholder="স্মারক নম্বর..."
        />
      );
    }
    if (selectedFieldId === 'pillBadge') {
      if (circular.category === 'job') {
        return (
          <input
            type="text"
            value={circular.jobHeadline}
            onChange={(e) => setCircular((p) => ({ ...p, jobHeadline: e.target.value }))}
            className="flex-1 min-w-[180px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
          />
        );
      }
      if (circular.category === 'result') {
        return (
          <input
            type="text"
            value={circular.resultHeadline}
            onChange={(e) => setCircular((p) => ({ ...p, resultHeadline: e.target.value }))}
            className="flex-1 min-w-[180px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
          />
        );
      }
      if (circular.category === 'notice') {
        return (
          <input
            type="text"
            value={circular.noticeHeadline}
            onChange={(e) => setCircular((p) => ({ ...p, noticeHeadline: e.target.value }))}
            className="flex-1 min-w-[180px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
          />
        );
      }
      return (
        <input
          type="text"
          value={circular.pillBannerText}
          onChange={(e) => setCircular((p) => ({ ...p, pillBannerText: e.target.value }))}
          className="flex-1 min-w-[180px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
        />
      );
    }
    if (selectedFieldId === 'stamps') {
      return (
        <input
          type="text"
          value={circular.stampText}
          onChange={(e) => setCircular((p) => ({ ...p, stampText: e.target.value }))}
          className="w-40 px-2 py-1 text-xs border border-sky-300 rounded bg-white"
        />
      );
    }
    if (selectedFieldId === 'description') {
      return (
        <input
          type="text"
          value={circular.descriptionText}
          onChange={(e) => setCircular((p) => ({ ...p, descriptionText: e.target.value }))}
          className="flex-1 min-w-[220px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
        />
      );
    }
    if (selectedFieldId === 'specialNote') {
      return (
        <input
          type="text"
          value={circular.specialNote}
          onChange={(e) => setCircular((p) => ({ ...p, specialNote: e.target.value }))}
          className="flex-1 min-w-[200px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
        />
      );
    }
    if (selectedFieldId === 'pdoBanner') {
      return (
        <input
          type="text"
          value={circular.pdoBannerText}
          onChange={(e) => setCircular((p) => ({ ...p, pdoBannerText: e.target.value }))}
          className="flex-1 min-w-[200px] px-2 py-1 text-xs border border-sky-300 rounded bg-white"
        />
      );
    }
    if (selectedFieldId === 'qr') {
      return (
        <input
          type="url"
          value={circular.applicationUrl}
          onChange={(e) => setCircular((p) => ({ ...p, applicationUrl: e.target.value }))}
          className="flex-1 min-w-[200px] px-2 py-1 text-xs font-times-en border border-sky-300 rounded bg-white"
          placeholder="https://..."
        />
      );
    }
    return null;
  };

  const renderTemplateSheet = () => {
    const props = {
      data: circular,
      selectedFieldId,
      onSelectField: handleSelectFieldFromCanvas,
      isExporting: exportingPng,
    };
    const tpl = getTemplateById(circular.templateId);
    if (tpl.category === 'job') return <TemplateJob {...props} />;
    if (tpl.category === 'result') return <TemplateResult {...props} />;
    if (tpl.category === 'notice') return <TemplateGeneralNotice {...props} />;
    if (circular.templateId === 'bmet-single') return <TemplateBmet {...props} />;
    if (circular.templateId === 'asset-multi') return <TemplateAsset {...props} />;
    return <TemplateUniversal {...props} />;
  };

  if (!isAuthenticated) {
    return <LoginGate onSuccess={() => setIsAuthenticated(true)} />;
  }

  const handleLogout = () => {
    clearLocalAuthentication();
    setIsAuthenticated(false);
  };

  const filteredTemplates = TEMPLATE_CATALOG.filter((t) => {
    const catMatch = galleryCategory === 'all' || t.category === galleryCategory;
    if (!catMatch) return false;
    const q = templateSearch.trim().toLowerCase();
    if (!q) return true;
    const catInfo = getCategoryInfo(t.category);
    return (
      t.nameBn.toLowerCase().includes(q) ||
      t.conceptTag.toLowerCase().includes(q) ||
      catInfo.labelBn.toLowerCase().includes(q)
    );
  });

  const filteredPresets = BUILTIN_PRESETS.filter((p) => {
    const catMatch = galleryCategory === 'all' || p.category === galleryCategory;
    if (!catMatch) return false;
    const q = templateSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.savedTitle.toLowerCase().includes(q) ||
      p.descriptionText.toLowerCase().includes(q)
    );
  });

  const filteredSavedList = savedList.filter((item) => {
    const q = savedSearch.trim().toLowerCase();
    if (!q) return true;
    const tplName = getTemplateById(item.templateId).nameBn.toLowerCase();
    return item.savedTitle.toLowerCase().includes(q) || tplName.includes(q);
  });

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 font-bengali">
      {/* Top Color Accent Strip */}
      <div className="no-print h-1 w-full bg-gradient-to-r from-emerald-500 via-sky-500 via-indigo-500 to-amber-500 shrink-0" />

      {/* Top Bar: Strictly 3 Zones */}
      <header className="no-print bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-1.5 flex items-center justify-between gap-8 shrink-0">
        <button
          type="button"
          onClick={() => setActiveView('home')}
          className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded cursor-pointer"
          aria-label="TTC Circular Studio হোম"
        >
          <img
            src="/assets/aistudio/New_Project_900f6116.jpg"
            alt="TTC Circular Studio"
            referrerPolicy="no-referrer"
            className="h-[52px] w-[138px] object-cover object-center"
          />
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setActiveView('home')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'home'
                ? 'text-emerald-700 font-bold underline decoration-emerald-500 decoration-2 underline-offset-4'
                : 'hover:text-emerald-700'
            }`}
          >
            হোম
          </button>
          <button
            type="button"
            onClick={() => setActiveView('editor')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'editor'
                ? 'text-sky-700 font-bold underline decoration-sky-500 decoration-2 underline-offset-4'
                : 'hover:text-sky-700'
            }`}
          >
            এডিটর
          </button>
          <button
            type="button"
            onClick={() => setActiveView('templates')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'templates'
                ? 'text-indigo-700 font-bold underline decoration-indigo-500 decoration-2 underline-offset-4'
                : 'hover:text-indigo-700'
            }`}
          >
            টেমপ্লেট ({toBanglaDigits(String(TEMPLATE_CATALOG.length))}টি)
          </button>
          <button
            type="button"
            onClick={() => setActiveView('saved')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'saved'
                ? 'text-amber-700 font-bold underline decoration-amber-500 decoration-2 underline-offset-4'
                : 'hover:text-amber-700'
            }`}
          >
            সংরক্ষিত ({savedList.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveView('guide')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'guide'
                ? 'text-rose-700 font-bold underline decoration-rose-500 decoration-2 underline-offset-4'
                : 'hover:text-rose-700'
            }`}
          >
            ব্যবহারবিধি
          </button>
          <button
            type="button"
            onClick={() => setActiveView('developer')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'developer'
                ? 'text-blue-700 font-bold underline decoration-blue-600 decoration-2 underline-offset-4'
                : 'hover:text-blue-700'
            }`}
          >
            About Developer
          </button>
        </nav>

        <div className="shrink-0">
          {activeView === 'editor' ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 rounded-lg shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>প্রিন্ট / PDF</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => setActiveView('editor')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 hover:from-emerald-700 hover:via-teal-700 hover:to-sky-700 rounded-lg shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              <span>সার্কুলার তৈরি করুন</span>
            </motion.button>
          )}
        </div>
      </header>

      {/* Mobile Nav Row */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-slate-600">
        <button type="button" onClick={() => setActiveView('home')} className={activeView === 'home' ? 'text-emerald-700 font-bold whitespace-nowrap' : 'whitespace-nowrap'}>
          হোম
        </button>
        <button type="button" onClick={() => setActiveView('editor')} className={activeView === 'editor' ? 'text-sky-700 font-bold whitespace-nowrap' : 'whitespace-nowrap'}>
          এডিটর
        </button>
        <button type="button" onClick={() => setActiveView('templates')} className={activeView === 'templates' ? 'text-indigo-700 font-bold whitespace-nowrap' : 'whitespace-nowrap'}>
          টেমপ্লেট ({toBanglaDigits(String(TEMPLATE_CATALOG.length))})
        </button>
        <button type="button" onClick={() => setActiveView('saved')} className={activeView === 'saved' ? 'text-amber-700 font-bold whitespace-nowrap' : 'whitespace-nowrap'}>
          সংরক্ষিত ({savedList.length})
        </button>
        <button type="button" onClick={() => setActiveView('guide')} className={activeView === 'guide' ? 'text-rose-700 font-bold whitespace-nowrap' : 'whitespace-nowrap'}>
          ব্যবহারবিধি
        </button>
        <button type="button" onClick={() => setActiveView('developer')} className={activeView === 'developer' ? 'text-blue-700 font-bold whitespace-nowrap' : 'whitespace-nowrap'}>
          About Developer
        </button>
      </div>

      {/* Global Toast Notification */}
      <AnimatePresence>
        {saveNotice && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2 text-xs font-semibold"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{saveNotice}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Home Portal View */}
      {activeView === 'home' && (
        <HomeView
          currentCircular={circular}
          savedList={savedList}
          onNavigate={setActiveView}
          onStartCategory={(category) => {
            handleSwitchCategory(category);
            setActiveView('editor');
          }}
          onLoadPreset={handleLoadPreset}
          onOpenSaved={(record) => {
            setCircular(normalizeCircularData(record.data));
            setActiveView('editor');
          }}
          onOpenTemplatesByCategory={(category) => {
            setGalleryCategory(category);
            setActiveView('templates');
          }}
          onExportBackup={handleExportBackupJson}
          onImportBackup={handleImportBackupJson}
          onLockSystem={handleLogout}
        />
      )}

      {/* Editor Workspace View */}
      {activeView === 'editor' && (
        <motion.div
          key="editor-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.16 }}
          className="flex-1 flex flex-col min-h-0"
        >
          {/* Workspace Toolbar */}
          <div className="no-print bg-white border-b border-slate-200 px-5 py-2 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-slate-500 whitespace-nowrap">ক্যাটাগরি:</span>
                <select
                  value={circular.category}
                  onChange={(e) => handleSwitchCategory(e.target.value as CircularCategory)}
                  className="text-xs font-bold border border-slate-300 rounded-md px-2 py-1.5 bg-slate-900 text-white focus:outline-none max-w-[180px]"
                >
                  {CATEGORY_CATALOG.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.labelBn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-slate-500 whitespace-nowrap">ডিজাইন:</span>
                <select
                  value={circular.templateId}
                  onChange={(e) => handleSelectTemplate(e.target.value as CircularTemplateId)}
                  className="text-xs font-semibold border border-slate-200 rounded-md px-2 py-1.5 bg-slate-50 text-slate-900 focus:outline-none focus:border-slate-900 max-w-[220px]"
                >
                  {getTemplatesByCategory(circular.category).map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.nameBn} — {tpl.conceptTag}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-slate-500 whitespace-nowrap">ফন্ট:</span>
                <select
                  value={circular.fontFamily}
                  onChange={(e) =>
                    setCircular((prev) => ({
                      ...prev,
                      fontFamily: e.target.value as BanglaFontId,
                    }))
                  }
                  className="text-xs font-semibold border border-slate-200 rounded-md px-2 py-1.5 bg-slate-50 text-slate-900 focus:outline-none focus:border-slate-900 max-w-[210px]"
                >
                  {BANGLA_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center border border-slate-200 rounded-md bg-white">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={undoStack.length === 0}
                  className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30"
                  title="পিছনে যান (Undo)"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={redoStack.length === 0}
                  className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30 border-l border-slate-200"
                  title="সামনে যান (Redo)"
                >
                  <Redo2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Utility Actions & Zoom */}
            <div className="flex flex-wrap items-center gap-2">
              {saveNotice && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 mr-1">
                  <Check className="w-3.5 h-3.5" />
                  {saveNotice}
                </span>
              )}

              <div className="flex items-center border border-slate-200 rounded-md bg-white">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.08).toFixed(2))))}
                  className="p-1.5 text-slate-600 hover:text-slate-900"
                  title="জুম কমান"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-xs font-mono-tabular font-medium text-slate-700 min-w-[44px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.1, Number((z + 0.08).toFixed(2))))}
                  className="p-1.5 text-slate-600 hover:text-slate-900"
                  title="জুম বাড়ান"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={fitPreviewToScreen}
                  className="p-1.5 text-slate-600 hover:text-slate-900 border-l border-slate-200"
                  title="স্ক্রিন ফিট করুন"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleDuplicateAsNew}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>কপি</span>
              </button>

              <button
                type="button"
                onClick={handleSaveCircular}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" />
                <span>সেভ</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={exportingPng}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 rounded-md hover:bg-emerald-800 disabled:opacity-60 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{exportingPng ? 'তৈরি হচ্ছে...' : 'PNG ডাউনলোড'}</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-md hover:text-red-700 hover:border-red-200 hover:bg-red-50 whitespace-nowrap"
                title="সিস্টেম লক / লগআউট করুন"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>লক</span>
              </button>
            </div>
          </div>

          {/* Mobile Form / Preview Toggle */}
          <div className="no-print lg:hidden bg-slate-100 border-b border-slate-200 px-4 py-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobilePane('form')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md ${
                mobilePane === 'form' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              তথ্য ও ফরম এডিট
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('preview')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md ${
                mobilePane === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              লাইভ A4 প্রিভিউ
            </button>
          </div>

          {/* Main Split Workspace */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
            {/* Left Form Panel */}
            <div
              className={`no-print lg:col-span-5 p-4 lg:h-[calc(100vh-112px)] flex flex-col min-h-[540px] ${
                mobilePane === 'preview' ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <CircularEditor
                data={circular}
                activeTab={editorTab}
                onTabChange={setEditorTab}
                selectedFieldId={selectedFieldId}
                onSelectField={setSelectedFieldId}
                onChange={setCircular}
              />
            </div>

            {/* Right Live A4 Preview Canvas + Field Selection Inspector */}
            <div
              onClick={() => setSelectedFieldId(null)}
              className={`print-container lg:col-span-7 bg-[#e2e8f0] border-t lg:border-t-0 lg:border-l border-slate-200 lg:h-[calc(100vh-112px)] flex flex-col min-h-0 ${
                mobilePane === 'form' ? 'hidden lg:flex' : 'flex'
              }`}
            >
              {/* Hidden Fields Quick-Restore Bar */}
              {hiddenFields.length > 0 && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="no-print bg-indigo-50 border-b border-indigo-200 px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-900 mr-1">
                      <EyeOff className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      <span>লুকানো ({toBanglaDigits(String(hiddenFields.length))}):</span>
                    </span>
                    {hiddenFields.map((field) => (
                      <button
                        key={field.id}
                        type="button"
                        onClick={() => showHiddenField(field.id)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-indigo-800 bg-white border border-indigo-200 rounded hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                        title={`${field.label} আবার দেখান`}
                      >
                        <Eye className="w-3 h-3" />
                        <span>{field.label}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={showAllHiddenFields}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-white bg-indigo-600 rounded hover:bg-indigo-700 whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>সব দেখান</span>
                  </button>
                </div>
              )}

              {/* Auto-Extended Page Height Info Banner */}
              {hasOverflow && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="no-print bg-sky-50 border-b border-sky-200 px-4 py-1.5 flex items-center justify-between gap-2 shrink-0"
                >
                  <div className="flex items-center gap-1.5 text-xs font-medium text-sky-900">
                    <Maximize2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>
                      লেখা বেশি হওয়ায় পৃষ্ঠার সাইজ অটোমেটিক বর্ধিত হয়েছে (৭৯৪ × {toBanglaDigits(String(sheetHeight))} px)।
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAutoFitContent}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-sky-900 bg-sky-200/80 rounded hover:bg-sky-300 whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>১-পৃষ্ঠায় A4 ফিট করুন</span>
                  </button>
                </div>
              )}

              {/* Interactive Field Selection & Quick-Edit Bar */}
              {selectedMeta && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="no-print bg-sky-50 border-b border-sky-200 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-xs font-bold text-sky-900 whitespace-nowrap">
                      সিলেক্টেড: {selectedMeta.label}
                    </span>
                    {renderInlineQuickEdit()}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {selectedMeta.scalable && (
                      <div className="flex items-center border border-sky-300 rounded bg-white text-xs">
                        <button
                          type="button"
                          onClick={() => adjustSelectedScale(-0.05)}
                          className="px-2 py-1 text-sky-900 hover:bg-sky-100 font-semibold"
                          title="লেখা ছোট করুন"
                        >
                          A-
                        </button>
                        <span className="px-1.5 font-mono-tabular text-[11px] text-sky-900">
                          {Math.round((circular.fieldScales?.[selectedMeta.id] ?? 1) * 100)}%
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustSelectedScale(0.05)}
                          className="px-2 py-1 text-sky-900 hover:bg-sky-100 font-semibold"
                          title="লেখা বড় করুন"
                        >
                          A+
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setEditorTab(selectedMeta.editorTab)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-sky-700 rounded hover:bg-sky-800 whitespace-nowrap"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>বিস্তারিত এডিট</span>
                    </button>

                    <button
                      type="button"
                      onClick={hideSelectedField}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-100 whitespace-nowrap"
                      title="ফিল্ডটি লুকান"
                    >
                      <EyeOff className="w-3 h-3" />
                      <span>লুকান</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedFieldId(null)}
                      className="p-1 text-slate-500 hover:text-slate-900"
                      title="সিলেকশন বাতিল"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Scrollable A4 Sheet Stage */}
              <div
                ref={stageContainerRef}
                className="print-stage flex-1 overflow-auto workspace-scroll p-6 flex justify-center items-start"
              >
                <div
                  className="print-sheet-wrapper transition-transform duration-150 origin-top"
                  style={{
                    width: `${794 * zoom}px`,
                    height: `${sheetHeight * zoom}px`,
                  }}
                >
                  <div
                    ref={previewRef}
                    style={{
                      width: '794px',
                      minHeight: '1123px',
                      height: 'auto',
                      transform: `scale(${zoom})`,
                      transformOrigin: 'top left',
                    }}
                    className="print-preview-root shadow-xl bg-white"
                  >
                    {renderTemplateSheet()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Multi-Category Templates & Presets Gallery View */}
      {activeView === 'templates' && (
        <motion.div
          key="templates-view"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="no-print max-w-6xl w-full mx-auto px-6 py-8 space-y-8"
        >
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-indigo-50 via-sky-50/70 to-emerald-50/70 border border-indigo-200/70 rounded-2xl p-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900">
                  সকল ক্যাটাগরি ও{' '}
                  <span className="bg-gradient-to-r from-indigo-700 via-blue-700 to-emerald-700 bg-clip-text text-transparent">
                    টেমপ্লেট গ্যালারি ({toBanglaDigits(String(TEMPLATE_CATALOG.length))}টি ডিজাইন)
                  </span>
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  ভর্তি বিজ্ঞপ্তি, চাকরি/নিয়োগ বিজ্ঞপ্তি, ভর্তি পরীক্ষার ফলাফল ও সাধারণ নোটিশ—যেকোনো ক্যাটাগরি ও ডিজাইন এক ক্লিকে বেছে নিন।
                </p>
              </div>

              {/* Template Search Input */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-indigo-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={templateSearch}
                  onChange={(e) => setTemplateSearch(e.target.value)}
                  placeholder="ডিজাইন বা ধরন লিখে খুঁজুন..."
                  className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20"
                />
                {templateSearch && (
                  <button
                    type="button"
                    onClick={() => setTemplateSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="অনুসন্ধান মুছুন"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setGalleryCategory('all')}
                className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  galleryCategory === 'all'
                    ? 'bg-gradient-to-r from-indigo-600 to-emerald-600 text-white border-transparent shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                }`}
              >
                সবগুলো ({toBanglaDigits(String(TEMPLATE_CATALOG.length))})
              </button>
              {CATEGORY_CATALOG.map((cat) => {
                const count = getTemplatesByCategory(cat.id).length;
                const active = galleryCategory === cat.id;
                const activeStyles: Record<CircularCategory, string> = {
                  admission: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
                  job: 'bg-blue-600 text-white border-blue-600 shadow-xs',
                  result: 'bg-amber-600 text-white border-amber-600 shadow-xs',
                  notice: 'bg-rose-600 text-white border-rose-600 shadow-xs',
                };
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setGalleryCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                      active
                        ? activeStyles[cat.id]
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {cat.labelBn} ({toBanglaDigits(String(count))})
                  </button>
                );
              })}
            </div>

            {filteredTemplates.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
                অনুসন্ধানের সাথে মিল থাকা কোনো ডিজাইন পাওয়া যায়নি।
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((tpl, idx) => {
                  const isCurrent = circular.templateId === tpl.id;
                  const catInfo = getCategoryInfo(tpl.category);
                  return (
                    <motion.div
                      key={tpl.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.2) }}
                      className={`bg-white border rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all ${
                        isCurrent
                          ? 'border-emerald-600 ring-2 ring-emerald-500/30'
                          : 'border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <div
                        className="h-1.5 w-full"
                        style={{
                          background: `linear-gradient(to right, ${tpl.palette.primary}, ${tpl.palette.secondary}, ${tpl.palette.accent})`,
                        }}
                      />
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div className="flex items-start gap-3.5">
                          <div
                            className="w-16 h-22 rounded-md border border-slate-300 shrink-0 overflow-hidden flex flex-col shadow-xs"
                            style={{ backgroundColor: tpl.palette.canvas }}
                          >
                            <div className="h-6 w-full flex items-center justify-center" style={{ backgroundColor: tpl.palette.primary }}>
                              <div className="w-8 h-1 rounded-full" style={{ backgroundColor: tpl.palette.headerText }} />
                            </div>
                            <div className="h-1.5 w-full" style={{ backgroundColor: tpl.palette.secondary }} />
                            <div className="p-1.5 space-y-1 flex-1">
                              <div className="h-2 w-full rounded-xs" style={{ backgroundColor: tpl.palette.bannerBg }} />
                              <div className="h-5 w-full border border-slate-300 bg-white" />
                              <div className="h-2 w-2/3 mx-auto rounded-xs" style={{ backgroundColor: tpl.palette.pillBg }} />
                            </div>
                            <div className="h-2.5 w-full" style={{ backgroundColor: tpl.palette.footerBg }} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div
                              className="text-[11px] font-bold mb-0.5"
                              style={{ color: tpl.palette.primary }}
                            >
                              {catInfo.shortLabelBn}
                            </div>
                            <h2 className="text-sm font-bold text-slate-900">{tpl.nameBn}</h2>
                            <p className="text-xs text-slate-600 mt-0.5">{tpl.conceptTag}</p>
                            <div className="flex items-center gap-1.5 mt-2">
                              <span className="w-4 h-4 rounded-sm border border-slate-200 transition-transform hover:scale-125" style={{ backgroundColor: tpl.palette.primary }} />
                              <span className="w-4 h-4 rounded-sm border border-slate-200 transition-transform hover:scale-125" style={{ backgroundColor: tpl.palette.secondary }} />
                              <span className="w-4 h-4 rounded-sm border border-slate-200 transition-transform hover:scale-125" style={{ backgroundColor: tpl.palette.accent }} />
                              <span className="w-4 h-4 rounded-sm border border-slate-200 transition-transform hover:scale-125" style={{ backgroundColor: tpl.palette.canvas }} />
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] text-slate-500">
                            {isCurrent ? 'বর্তমানে নির্বাচিত' : 'এক ক্লিকে প্রয়োগ করুন'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectTemplate(tpl.id);
                              setActiveView('editor');
                            }}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap cursor-pointer transition-all ${
                              isCurrent
                                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs'
                                : 'bg-slate-900 text-white hover:bg-indigo-700'
                            }`}
                          >
                            {isCurrent ? 'এডিটরে দেখুন' : 'ডিজাইন ব্যবহার করুন'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">ক্যাটাগরি অনুযায়ী প্রস্তুত ডেটা প্রিসেট</h2>
            <p className="text-xs text-slate-600 mt-1">
              ভর্তি, চাকরি, ফলাফল বা সাধারণ নোটিশের নমুনা ডেটাসহ শুরু করতে নিচের যেকোনো প্রিসেট লোড করুন:
            </p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredPresets.map((preset) => {
                const tpl = getTemplateById(preset.templateId);
                return (
                  <motion.div
                    whileHover={{ y: -3 }}
                    key={preset.id}
                    className="bg-white border border-slate-200 hover:border-indigo-300 rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
                  >
                    <div
                      className="h-1 w-full"
                      style={{ backgroundColor: tpl.palette.primary }}
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div
                          className="text-[11px] font-bold truncate"
                          style={{ color: tpl.palette.primary }}
                        >
                          {getCategoryInfo(preset.category).shortLabelBn} · {tpl.nameBn}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 mt-1.5">{preset.savedTitle}</h3>
                        <p className="text-xs text-slate-600 mt-1.5 line-clamp-3">{preset.descriptionText}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLoadPreset(preset)}
                        className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white rounded-lg cursor-pointer transition-opacity hover:opacity-90"
                        style={{ backgroundColor: tpl.palette.primary }}
                      >
                        <FilePlus2 className="w-3.5 h-3.5" />
                        <span>লোড করুন</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* Saved Circulars View */}
      {activeView === 'saved' && (
        <motion.div
          key="saved-view"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="no-print max-w-5xl w-full mx-auto px-6 py-8"
        >
          <div className="bg-gradient-to-r from-amber-50 via-orange-50/60 to-emerald-50/70 border border-amber-200/80 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">সংরক্ষিত সার্কুলারসমূহ</h1>
              <p className="text-sm text-slate-600 mt-1">
                আগের তৈরি করা সার্কুলারগুলো এখান থেকে খুলুন বা ব্যাকআপ ফাইল হিসেবে সংরক্ষণ করুন।
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportBackupJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-indigo-700 bg-white border border-indigo-200 rounded-lg hover:bg-indigo-50 whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>ব্যাকআপ ডাউনলোড</span>
              </button>
              <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-emerald-700 bg-white border border-emerald-200 rounded-lg hover:bg-emerald-50 cursor-pointer whitespace-nowrap">
                <Upload className="w-3.5 h-3.5" />
                <span>রিস্টোর (JSON)</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={handleImportBackupJson}
                />
              </label>
              <button
                type="button"
                onClick={() => setActiveView('templates')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 rounded-lg whitespace-nowrap cursor-pointer shadow-xs"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                <span>নতুন সার্কুলার</span>
              </button>
            </div>
          </div>

          {savedList.length > 0 && (
            <div className="mb-4 relative max-w-sm">
              <Search className="w-4 h-4 text-amber-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={savedSearch}
                onChange={(e) => setSavedSearch(e.target.value)}
                placeholder="সংরক্ষিত ফাইলের নাম বা ডিজাইন খুঁজুন..."
                className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
              />
              {savedSearch && (
                <button
                  type="button"
                  onClick={() => setSavedSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="অনুসন্ধান মুছুন"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {savedList.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-sm text-slate-600">এখনো কোনো সার্কুলার সংরক্ষণ করা হয়নি।</p>
              <button
                type="button"
                onClick={() => setActiveView('editor')}
                className="mt-4 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg cursor-pointer"
              >
                এডিটরে ফিরে যান
              </button>
            </div>
          ) : filteredSavedList.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
              অনুসন্ধানের সাথে মিল থাকা কোনো সংরক্ষিত ফাইল পাওয়া যায়নি।
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 via-indigo-50/40 to-emerald-50/40 border-b border-slate-200 text-xs font-bold text-slate-700">
                    <th className="py-3 px-4">সার্কুলারের নাম</th>
                    <th className="py-3 px-4">ডিজাইন টেমপ্লেট</th>
                    <th className="py-3 px-4">সর্বশেষ আপডেট</th>
                    <th className="py-3 px-4 text-right">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSavedList.map((item, idx) => {
                    const tpl = getTemplateById(item.templateId);
                    return (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16, delay: Math.min(idx * 0.03, 0.2) }}
                        className="hover:bg-indigo-50/30 transition-colors"
                      >
                        <td className="py-3 px-4 font-semibold text-slate-900">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: tpl.palette.primary }}
                            />
                            <span>{item.savedTitle}</span>
                          </div>
                        </td>
                        <td
                          className="py-3 px-4 text-xs font-semibold"
                          style={{ color: tpl.palette.primary }}
                        >
                          {tpl.nameBn}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-500 font-mono-tabular">
                          {new Date(item.updatedAt).toLocaleDateString('bn-BD')}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setCircular(normalizeCircularData(item.data));
                                setActiveView('editor');
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-indigo-800 bg-indigo-50 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                            >
                              <FolderOpen className="w-3.5 h-3.5" />
                              <span>খুলুন</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSaved(item.id)}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="মুছে ফেলুন"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {/* User Guide View */}
      {activeView === 'guide' && (
        <motion.div
          key="guide-view"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="no-print max-w-4xl w-full mx-auto px-6 py-8 space-y-5"
        >
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 rounded-2xl p-6 text-white shadow-md">
            <h1 className="text-xl font-extrabold">ব্যবহারবিধি ও ফিচারসমূহ</h1>
            <p className="text-sm text-emerald-50 mt-1">
              ৪টি ক্যাটাগরি (ভর্তি বিজ্ঞপ্তি, চাকরি বিজ্ঞপ্তি, ভর্তি ফলাফল, সাধারণ নোটিশ), ২৮টি ডিজাইন, নিকষ ও Times New Roman ফন্ট ব্যবহারের সম্পূর্ণ গাইড:
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                num: '১',
                title: 'বাংলা নিকষ ও স্বয়ংক্রিয় Times New Roman ফন্ট',
                desc: 'সার্কুলারের বাংলা লেখা নিকষ (Nikosh) বা নির্বাচিত বাংলা ফন্টে এবং ভেতরের সব ইংরেজি লেখা, নম্বর, লিংক ও কোড (যেমন BNQF Level-3, ASSET, NID, PDO) স্বয়ংক্রিয়ভাবে Times New Roman ফন্টে প্রদর্শিত হয়। এছাড়া ১-ক্লিকে পুরো সার্কুলারের সংখ্যা বাংলা করার সুবিধাও রয়েছে।',
                badgeBg: 'bg-gradient-to-br from-emerald-500 to-teal-600',
                borderHover: 'hover:border-emerald-300',
              },
              {
                num: '২',
                title: 'ওয়াটারমার্ক / জলছাপ ও ডিজিটাল স্বাক্ষর',
                desc: 'ডিজাইন ট্যাব থেকে পৃষ্ঠার ব্যাকগ্রাউন্ডে টেক্সট বা প্রতিষ্ঠানের লোগো জলছাপ (Opacity নিয়ন্ত্রণসহ) চালু করতে পারবেন এবং যোগাযোগ ও স্বাক্ষর ট্যাব থেকে অধ্যক্ষের PNG ডিজিটাল স্বাক্ষর যুক্ত করতে পারবেন।',
                badgeBg: 'bg-gradient-to-br from-blue-600 to-indigo-600',
                borderHover: 'hover:border-blue-300',
              },
              {
                num: '৩',
                title: 'প্রতিষ্ঠান ডিফল্ট প্রোফাইল ও বাল্ক রোল পেস্ট',
                desc: 'প্রতিষ্ঠান ও প্রকল্প ট্যাব থেকে প্রতিষ্ঠানের নাম, লোগো, যোগাযোগ ও অধ্যক্ষের তথ্য একবার ডিফল্ট প্রোফাইল সেভ করে পরবর্তী যেকোনো সার্কুলারে ১ ক্লিকে লোড করতে পারবেন। ফলাফল ক্যাটাগরিতে কমা বা স্পেস দিয়ে রোল নম্বর পেস্ট করে গ্রিড তৈরি করা যায়।',
                badgeBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
                borderHover: 'hover:border-amber-300',
              },
              {
                num: '৪',
                title: 'ফিল্ড সিলেকশন, অটো-ফিট A4 ও আনডু/রিডু',
                desc: 'ডান পাশের A4 প্রিভিউতে যেকোনো অংশে ক্লিক করে সরাসরি লেখা পরিবর্তন, ফন্ট ছোট-বড় (A- / A+) বা ফিল্ড লুকাতে পারবেন। ভুল হলে উপরের Undo / Redo বাটন (Ctrl+Z / Ctrl+Y) ব্যবহার করুন।',
                badgeBg: 'bg-gradient-to-br from-violet-600 to-purple-600',
                borderHover: 'hover:border-violet-300',
              },
              {
                num: '৫',
                title: 'JSON ব্যাকআপ, PNG ও A4 প্রিন্ট / PDF',
                desc: 'ফেসবুক ও ওয়েবসাইটে প্রকাশের জন্য PNG ডাউনলোড, নোটিশ বোর্ডের জন্য প্রিন্ট / PDF এবং সকল সার্কুলার নিরাপদ রাখতে ব্যাকআপ ডাউনলোড (JSON) ব্যবহার করুন।',
                badgeBg: 'bg-gradient-to-br from-rose-500 to-pink-600',
                borderHover: 'hover:border-rose-300',
              },
            ].map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.22, delay: idx * 0.05 }}
                className={`bg-white border border-slate-200 ${step.borderHover} rounded-2xl p-5 flex items-start gap-4 shadow-xs hover:shadow-md transition-all`}
              >
                <div
                  className={`w-9 h-9 rounded-xl ${step.badgeBg} text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs`}
                >
                  {step.num}
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-slate-900">{step.title}</h2>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
      {/* About Developer View */}
      {activeView === 'developer' && (
        <AboutDeveloperView onNavigate={setActiveView} />
      )}
    </div>
    </MotionConfig>
  );
}
