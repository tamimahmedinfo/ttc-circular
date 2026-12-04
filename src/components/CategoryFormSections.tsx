import React, { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, ListPlus } from 'lucide-react';
import {
  CircularData,
  JobPostRow,
  ResultDisplayStyle,
  ResultEntryRow,
} from '../types/circular';
import { toBanglaDigits } from '../data/presets';

interface SectionProps {
  data: CircularData;
  updateField: <K extends keyof CircularData>(key: K, value: CircularData[K]) => void;
}

export function JobPostsEditorSection({ data, updateField }: SectionProps) {
  const addJobPost = () => {
    const nextNum = toBanglaDigits(String(data.jobPosts.length + 1));
    const newPost: JobPostRow = {
      id: `job-${Date.now()}`,
      sl: nextNum,
      postTitle: 'নতুন পদের নাম',
      vacancies: '০১ জন',
      salaryGrade: 'সরকারি / প্রকল্প বিধি মোতাবেক',
      qualification: 'নূন্যতম স্নাতক / ডিপ্লোমা ও সংশ্লিষ্ট অভিজ্ঞতা।',
      ageLimit: '১৮-৩৫ বছর',
    };
    updateField('jobPosts', [...data.jobPosts, newPost]);
  };

  const updateJobPost = (id: string, patch: Partial<JobPostRow>) => {
    updateField(
      'jobPosts',
      data.jobPosts.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const removeJobPost = (id: string) => {
    if (data.jobPosts.length <= 1) return;
    updateField(
      'jobPosts',
      data.jobPosts.filter((p) => p.id !== id)
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 className="text-xs font-bold text-slate-900">নিয়োগ পদের তালিকা ({toBanglaDigits(String(data.jobPosts.length))}টি পদ)</h3>
          <p className="text-[11px] text-slate-500">প্রতিটি পদের নাম, সংখ্যা, বেতন ও যোগ্যতা লিখুন।</p>
        </div>
        <button
          type="button"
          onClick={addJobPost}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>পদ যোগ করুন</span>
        </button>
      </div>

      <div className="space-y-3.5">
        {data.jobPosts.map((post, idx) => (
          <div key={post.id} className="p-3 border border-slate-200 rounded-lg space-y-2.5 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">পদ #{toBanglaDigits(String(idx + 1))}</span>
              {data.jobPosts.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeJobPost(post.id)}
                  className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>মুছুন</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-6 gap-2">
              <div className="col-span-1">
                <label className="block text-[11px] font-medium text-slate-600 mb-0.5">ক্র/নং</label>
                <input
                  type="text"
                  value={post.sl}
                  onChange={(e) => updateJobPost(post.id, { sl: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white"
                />
              </div>
              <div className="col-span-3">
                <label className="block text-[11px] font-medium text-slate-600 mb-0.5">পদের নাম</label>
                <input
                  type="text"
                  value={post.postTitle}
                  onChange={(e) => updateJobPost(post.id, { postTitle: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-medium text-slate-600 mb-0.5">পদ সংখ্যা</label>
                <input
                  type="text"
                  value={post.vacancies}
                  onChange={(e) => updateJobPost(post.id, { vacancies: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white"
                />
              </div>
              <div className="col-span-4">
                <label className="block text-[11px] font-medium text-slate-600 mb-0.5">বেতন স্কেল / সম্মানী</label>
                <input
                  type="text"
                  value={post.salaryGrade}
                  onChange={(e) => updateJobPost(post.id, { salaryGrade: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-medium text-slate-600 mb-0.5">বয়সসীমা</label>
                <input
                  type="text"
                  value={post.ageLimit}
                  onChange={(e) => updateJobPost(post.id, { ageLimit: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white"
                />
              </div>
              <div className="col-span-6">
                <label className="block text-[11px] font-medium text-slate-600 mb-0.5">শিক্ষাগত যোগ্যতা ও অভিজ্ঞতা</label>
                <textarea
                  rows={2}
                  value={post.qualification}
                  onChange={(e) => updateJobPost(post.id, { qualification: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JobScheduleEditorSection({ data, updateField }: SectionProps) {
  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-900">আবেদনের শর্তাবলী ও কাগজপত্র (বাম কলাম)</h3>
          <button
            type="button"
            onClick={() =>
              updateField('jobConditionsLines', [
                ...data.jobConditionsLines,
                `${toBanglaDigits(String(data.jobConditionsLines.length + 1))}. নতুন শর্ত লিখুন।`,
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>শর্ত যোগ</span>
          </button>
        </div>

        <input
          type="text"
          value={data.jobConditionsTitle}
          onChange={(e) => updateField('jobConditionsTitle', e.target.value)}
          className="w-full px-2.5 py-1.5 text-xs font-semibold border border-slate-200 rounded-md mb-2"
          placeholder="সেকশন শিরোনাম"
        />

        <div className="space-y-2">
          {data.jobConditionsLines.map((line, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={2}
                value={line}
                onChange={(e) =>
                  updateField(
                    'jobConditionsLines',
                    data.jobConditionsLines.map((l, i) => (i === idx ? e.target.value : l))
                  )
                }
                className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md leading-relaxed"
              />
              <button
                type="button"
                onClick={() =>
                  updateField(
                    'jobConditionsLines',
                    data.jobConditionsLines.filter((_, i) => i !== idx)
                  )
                }
                className="p-1.5 text-red-500 hover:text-red-700 mt-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900">আবেদন দাখিলের পদ্ধতি (ডান কলাম)</h3>
          <button
            type="button"
            onClick={() =>
              updateField('jobApplyMethodLines', [
                ...data.jobApplyMethodLines,
                `${toBanglaDigits(String(data.jobApplyMethodLines.length + 1))}. নতুন নির্দেশনা লিখুন।`,
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>যোগ</span>
          </button>
        </div>

        <input
          type="text"
          value={data.jobApplyMethodTitle}
          onChange={(e) => updateField('jobApplyMethodTitle', e.target.value)}
          className="w-full px-2.5 py-1.5 text-xs font-semibold border border-slate-200 rounded-md"
        />

        <div className="space-y-2">
          {data.jobApplyMethodLines.map((line, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={2}
                value={line}
                onChange={(e) =>
                  updateField(
                    'jobApplyMethodLines',
                    data.jobApplyMethodLines.map((l, i) => (i === idx ? e.target.value : l))
                  )
                }
                className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md"
              />
              <button
                type="button"
                onClick={() =>
                  updateField(
                    'jobApplyMethodLines',
                    data.jobApplyMethodLines.filter((_, i) => i !== idx)
                  )
                }
                className="p-1.5 text-red-500 hover:text-red-700 mt-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showQrCode}
              onChange={(e) => updateField('showQrCode', e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>আবেদন/ওয়েবসাইট QR Code দেখান</span>
          </label>
          {data.showQrCode && (
            <div className="space-y-2">
              <input
                type="url"
                value={data.applicationUrl}
                onChange={(e) => updateField('applicationUrl', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white"
                placeholder="https://..."
              />
              <input
                type="text"
                value={data.qrCaption}
                onChange={(e) => updateField('qrCaption', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ResultListEditorSection({ data, updateField }: SectionProps) {
  const [bulkText, setBulkText] = useState('');
  const [showBulkBox, setShowBulkBox] = useState(false);

  const addResultEntry = () => {
    const nextNum = toBanglaDigits(String(data.resultEntries.length + 1));
    const entry: ResultEntryRow = {
      id: `res-${Date.now()}`,
      sl: nextNum,
      rollNo: '10310',
      candidateName: 'নতুন প্রার্থীর নাম',
      tradeOrGroup: 'কম্পিউটার অপারেশন',
      meritPosition: `${nextNum}ম`,
      status: 'মেধা তালিকা',
    };
    updateField('resultEntries', [...data.resultEntries, entry]);
  };

  const updateResultEntry = (id: string, patch: Partial<ResultEntryRow>) => {
    updateField(
      'resultEntries',
      data.resultEntries.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  };

  const removeResultEntry = (id: string) => {
    updateField(
      'resultEntries',
      data.resultEntries.filter((r) => r.id !== id)
    );
  };

  const handleApplyBulkImport = () => {
    const lines = bulkText
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const newEntries: ResultEntryRow[] = lines.map((line, idx) => {
      const parts = line.split(/[,\t|]+/).map((p) => p.trim());
      return {
        id: `res-bulk-${Date.now()}-${idx}`,
        sl: toBanglaDigits(String(idx + 1)),
        rollNo: parts[0] || String(10001 + idx),
        candidateName: parts[1] || 'নির্বাচিত প্রার্থী',
        tradeOrGroup: parts[2] || 'কম্পিউটার অপারেশন',
        meritPosition: parts[3] || `${toBanglaDigits(String(idx + 1))}ম`,
        status: parts[4] || 'মেধা তালিকা',
      };
    });
    updateField('resultEntries', newEntries);
    setBulkText('');
    setShowBulkBox(false);
  };

  const showTable = data.resultDisplayStyle === 'table' || data.resultDisplayStyle === 'both';
  const showRollGrid = data.resultDisplayStyle === 'roll-grid' || data.resultDisplayStyle === 'both';

  return (
    <div className="space-y-4">
      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-md space-y-2">
        <span className="block text-xs font-bold text-slate-800">ফলাফল প্রদর্শনের ধরন:</span>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { id: 'both', label: 'টেবিল + রোল গ্রিড' },
              { id: 'table', label: 'শুধু পূর্ণাঙ্গ তালিকা' },
              { id: 'roll-grid', label: 'শুধু রোল নম্বর গ্রিড' },
            ] as { id: ResultDisplayStyle; label: string }[]
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => updateField('resultDisplayStyle', mode.id)}
              className={`px-2 py-1.5 text-[11px] font-semibold rounded border ${
                data.resultDisplayStyle === mode.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {showRollGrid && (
        <div className="p-3 border border-emerald-200 bg-emerald-50/40 rounded-lg space-y-2.5">
          <h4 className="text-xs font-bold text-emerald-950">দ্রুত রোল নম্বর গ্রিড (কমা বা স্পেস দিয়ে লিখুন)</h4>
          <div>
            <label className="block text-[11px] font-medium text-slate-700 mb-1">গ্রিড শিরোনাম</label>
            <input
              type="text"
              value={data.resultRollSummaryTitle}
              onChange={(e) => updateField('resultRollSummaryTitle', e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-emerald-900 mb-1">
              মেধা তালিকায় নির্বাচিত রোল নম্বরসমূহ
            </label>
            <textarea
              rows={2}
              value={data.resultSelectedRollsText}
              onChange={(e) => updateField('resultSelectedRollsText', e.target.value)}
              placeholder="10045, 10052, 10064..."
              className="w-full px-2.5 py-1.5 text-xs border border-emerald-200 rounded bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-amber-900 mb-1">
              অপেক্ষমাণ তালিকার রোল নম্বরসমূহ (ঐচ্ছিক)
            </label>
            <textarea
              rows={2}
              value={data.resultWaitingRollsText}
              onChange={(e) => updateField('resultWaitingRollsText', e.target.value)}
              placeholder="10248, 10261..."
              className="w-full px-2.5 py-1.5 text-xs border border-amber-200 rounded bg-white"
            />
          </div>
        </div>
      )}

      {showTable && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900">
              প্রার্থী ফলাফল তালিকা ({toBanglaDigits(String(data.resultEntries.length))} জন)
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowBulkBox((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-md hover:bg-slate-200"
              >
                <ListPlus className="w-3.5 h-3.5" />
                <span>বাল্ক পেস্ট</span>
              </button>
              <button
                type="button"
                onClick={addResultEntry}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>প্রার্থী যোগ</span>
              </button>
            </div>
          </div>

          {showBulkBox && (
            <div className="p-3 bg-sky-50 border border-sky-200 rounded-lg space-y-2">
              <p className="text-[11px] text-sky-900 font-medium">
                প্রতি লাইনে কমা (,) দিয়ে লিখুন: <strong>রোল, নাম, ট্রেড, মেধাক্রম, অবস্থা</strong>
              </p>
              <textarea
                rows={4}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={'10045, মোঃ তানভীর আহমেদ, কম্পিউটার অপারেশন, ১ম, মেধা তালিকা\n10089, সাদিয়া আফরিন, গ্রাফিক্স ডিজাইন, ১ম, মেধা তালিকা'}
                className="w-full px-2.5 py-1.5 text-xs border border-sky-300 rounded bg-white"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBulkBox(false)}
                  className="px-2.5 py-1 text-xs text-slate-600 bg-white border border-slate-200 rounded"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  onClick={handleApplyBulkImport}
                  className="px-3 py-1 text-xs font-semibold text-white bg-sky-700 rounded hover:bg-sky-800"
                >
                  তালিকায় বসান
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            {data.resultEntries.map((row, idx) => (
              <div key={row.id} className="p-2.5 border border-slate-200 rounded-lg space-y-2 bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">প্রার্থী #{toBanglaDigits(String(idx + 1))}</span>
                  <button
                    type="button"
                    onClick={() => removeResultEntry(row.id)}
                    className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>মুছুন</span>
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  <div className="col-span-1">
                    <label className="block text-[10.5px] font-medium text-slate-600 mb-0.5">ক্র/নং</label>
                    <input
                      type="text"
                      value={row.sl}
                      onChange={(e) => updateResultEntry(row.id, { sl: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10.5px] font-medium text-slate-600 mb-0.5">রোল নং</label>
                    <input
                      type="text"
                      value={row.rollNo}
                      onChange={(e) => updateResultEntry(row.id, { rollNo: e.target.value })}
                      className="w-full px-2 py-1 text-xs font-semibold border border-slate-200 rounded bg-white"
                    />
                  </div>
                  <div className="col-span-3">
                    <label className="block text-[10.5px] font-medium text-slate-600 mb-0.5">প্রার্থীর নাম</label>
                    <input
                      type="text"
                      value={row.candidateName}
                      onChange={(e) => updateResultEntry(row.id, { candidateName: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10.5px] font-medium text-slate-600 mb-0.5">ট্রেড / বিভাগ</label>
                    <input
                      type="text"
                      value={row.tradeOrGroup}
                      onChange={(e) => updateResultEntry(row.id, { tradeOrGroup: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10.5px] font-medium text-slate-600 mb-0.5">মেধাক্রম</label>
                    <input
                      type="text"
                      value={row.meritPosition}
                      onChange={(e) => updateResultEntry(row.id, { meritPosition: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10.5px] font-medium text-slate-600 mb-0.5">অবস্থা</label>
                    <select
                      value={row.status}
                      onChange={(e) => updateResultEntry(row.id, { status: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white"
                    >
                      <option value="মেধা তালিকা">মেধা তালিকা</option>
                      <option value="নির্বাচিত">নির্বাচিত</option>
                      <option value="অপেক্ষমাণ">অপেক্ষমাণ</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ResultInstructionsEditorSection({ data, updateField }: SectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-900">ভর্তি নির্দেশনা ও সময়সূচি</h3>
        <button
          type="button"
          onClick={() =>
            updateField('resultInstructionsLines', [
              ...data.resultInstructionsLines,
              `${toBanglaDigits(String(data.resultInstructionsLines.length + 1))}. নতুন নির্দেশনা লিখুন।`,
            ])
          }
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>নির্দেশনা যোগ</span>
        </button>
      </div>

      <input
        type="text"
        value={data.resultInstructionsTitle}
        onChange={(e) => updateField('resultInstructionsTitle', e.target.value)}
        className="w-full px-2.5 py-1.5 text-xs font-semibold border border-slate-200 rounded-md"
      />

      <div className="space-y-2">
        {data.resultInstructionsLines.map((line, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <textarea
              rows={2}
              value={line}
              onChange={(e) =>
                updateField(
                  'resultInstructionsLines',
                  data.resultInstructionsLines.map((l, i) => (i === idx ? e.target.value : l))
                )
              }
              className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md"
            />
            <button
              type="button"
              onClick={() =>
                updateField(
                  'resultInstructionsLines',
                  data.resultInstructionsLines.filter((_, i) => i !== idx)
                )
              }
              className="p-1.5 text-red-500 hover:text-red-700 mt-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
          <input
            type="checkbox"
            checked={data.showQrCode}
            onChange={(e) => updateField('showQrCode', e.target.checked)}
            className="rounded border-slate-300"
          />
          <span>ফলাফল / ওয়েবসাইট QR Code দেখান</span>
        </label>
        {data.showQrCode && (
          <div className="space-y-2">
            <input
              type="url"
              value={data.applicationUrl}
              onChange={(e) => updateField('applicationUrl', e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white"
            />
            <input
              type="text"
              value={data.qrCaption}
              onChange={(e) => updateField('qrCaption', e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function GeneralNoticeBodyEditorSection({ data, updateField }: SectionProps) {
  const moveSchedule = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.noticeScheduleRows.length) return;
    const next = [...data.noticeScheduleRows];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateField('noticeScheduleRows', next);
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-900">অতিরিক্ত অনুচ্ছেদ (নোটিশ বডি)</h3>
          <button
            type="button"
            onClick={() =>
              updateField('noticeBodyParagraphs', [
                ...data.noticeBodyParagraphs,
                'নতুন অনুচ্ছেদ লিখুন।',
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>অনুচ্ছেদ যোগ</span>
          </button>
        </div>

        <div className="space-y-2">
          {data.noticeBodyParagraphs.map((para, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={3}
                value={para}
                onChange={(e) =>
                  updateField(
                    'noticeBodyParagraphs',
                    data.noticeBodyParagraphs.map((p, i) => (i === idx ? e.target.value : p))
                  )
                }
                className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md leading-relaxed"
              />
              <button
                type="button"
                onClick={() =>
                  updateField(
                    'noticeBodyParagraphs',
                    data.noticeBodyParagraphs.filter((_, i) => i !== idx)
                  )
                }
                className="p-1.5 text-red-500 hover:text-red-700 mt-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-900">সময়সূচি / রুটিন পয়েন্টসমূহ</h3>
          <button
            type="button"
            onClick={() =>
              updateField('noticeScheduleRows', [
                ...data.noticeScheduleRows,
                { id: `nt-${Date.now()}`, label: 'বিষয়বস্তু', value: 'তারিখ ও সময় লিখুন।' },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>সারি যোগ</span>
          </button>
        </div>

        <div className="space-y-2">
          {data.noticeScheduleRows.map((item, idx) => (
            <div key={item.id} className="grid grid-cols-12 gap-1.5 items-center">
              <input
                type="text"
                value={item.label}
                onChange={(e) =>
                  updateField(
                    'noticeScheduleRows',
                    data.noticeScheduleRows.map((r) =>
                      r.id === item.id ? { ...r, label: e.target.value } : r
                    )
                  )
                }
                className="col-span-5 px-2 py-1.5 text-xs font-medium border border-slate-200 rounded"
              />
              <input
                type="text"
                value={item.value}
                onChange={(e) =>
                  updateField(
                    'noticeScheduleRows',
                    data.noticeScheduleRows.map((r) =>
                      r.id === item.id ? { ...r, value: e.target.value } : r
                    )
                  )
                }
                className="col-span-5 px-2 py-1.5 text-xs border border-slate-200 rounded"
              />
              <div className="col-span-2 flex items-center justify-end gap-0.5">
                <button
                  type="button"
                  onClick={() => moveSchedule(idx, -1)}
                  disabled={idx === 0}
                  className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSchedule(idx, 1)}
                  disabled={idx === data.noticeScheduleRows.length - 1}
                  className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateField(
                      'noticeScheduleRows',
                      data.noticeScheduleRows.filter((r) => r.id !== item.id)
                    )
                  }
                  className="p-1 text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GeneralNoticeCopyToEditorSection({ data, updateField }: SectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-900">অনুলিপি তালিকা (জ্ঞাতার্থে ও কার্যার্থে)</h3>
        <button
          type="button"
          onClick={() =>
            updateField('noticeCopyToList', [
              ...data.noticeCopyToList,
              `${toBanglaDigits(String(data.noticeCopyToList.length + 1))}. নতুন প্রাপকের পদবি/দপ্তর।`,
            ])
          }
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>প্রাপক যোগ</span>
        </button>
      </div>

      <div>
        <label className="block text-[11px] font-medium text-slate-600 mb-1">অনুলিপি শিরোনাম</label>
        <input
          type="text"
          value={data.noticeCopyToTitle}
          onChange={(e) => updateField('noticeCopyToTitle', e.target.value)}
          className="w-full px-2.5 py-1.5 text-xs font-semibold border border-slate-200 rounded-md"
        />
      </div>

      <div className="space-y-2">
        {data.noticeCopyToList.map((line, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={line}
              onChange={(e) =>
                updateField(
                  'noticeCopyToList',
                  data.noticeCopyToList.map((l, i) => (i === idx ? e.target.value : l))
                )
              }
              className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md"
            />
            <button
              type="button"
              onClick={() =>
                updateField(
                  'noticeCopyToList',
                  data.noticeCopyToList.filter((_, i) => i !== idx)
                )
              }
              className="p-1.5 text-red-500 hover:text-red-700"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
