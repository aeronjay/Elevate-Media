import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  Plus,
  X
} from 'lucide-react';

type PipelineStage =
  | 'Prospecting'
  | 'Initial Contact'
  | 'Meeting Booked'
  | 'Proposal Sent'
  | 'Closed Won'
  | 'Closed Lost';

type FollowUpStatus = 'overdue' | 'needs-follow-up' | 'on-track';

interface LeadInteraction {
  id: string;
  note: string;
  createdAt: string;
}

interface Lead {
  id: string;
  name: string;
  company: string;
  dealValue: number;
  source: string;
  stage: PipelineStage;
  owner: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  notes: string;
  nextActionDate: string;
  interactions: LeadInteraction[];
}

interface OutreachEntry {
  id: string;
  member: string;
  activity: string;
  count: number;
  meetingsBooked: number;
  dealsClosed: number;
  loggedAt: string;
}

interface OutreachFormState {
  member: string;
  activity: string;
  count: string;
  meetingsBooked: string;
  dealsClosed: string;
}

interface NotificationItem {
  id: string;
  type: 'warning' | 'critical' | 'info';
  title: string;
  subtitle: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  'Prospecting',
  'Initial Contact',
  'Meeting Booked',
  'Proposal Sent',
  'Closed Won',
  'Closed Lost'
];

const TEAM_MEMBERS = ['Alex Morgan', 'Jordan Reyes', 'Marco Liu', 'Priya Shah'] as const;

const AGENCY_DAILY_TARGET = 45;
const INDIVIDUAL_DAILY_TARGET = 12;

function toDateInputValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

function dateOffset(daysFromToday: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return toDateInputValue(date);
}

function startOfDay(date: Date) {
  const clone = new Date(date);
  clone.setHours(0, 0, 0, 0);
  return clone;
}

function parseInputDate(value: string) {
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getFollowUpStatus(nextActionDate: string, referenceDate: Date): FollowUpStatus {
  const nextAction = parseInputDate(nextActionDate);
  if (!nextAction) return 'on-track';

  if (nextAction < referenceDate) return 'overdue';
  if (nextAction.getTime() === referenceDate.getTime()) return 'needs-follow-up';
  return 'on-track';
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function createInitialLeads(): Lead[] {
  return [
    {
      id: 'lead-1',
      name: 'Maya Patel',
      company: 'Glowly Beauty',
      dealValue: 18000,
      source: 'Instagram DM',
      stage: 'Prospecting',
      owner: 'Jordan Reyes',
      contactName: 'Maya Patel',
      contactEmail: 'maya@glowlybeauty.com',
      contactPhone: '+1 415-555-0142',
      notes: 'Looking to scale UGC-driven paid social.',
      nextActionDate: dateOffset(0),
      interactions: [
        {
          id: 'int-1',
          note: 'Sent intro deck and case studies.',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString()
        }
      ]
    },
    {
      id: 'lead-2',
      name: 'Noah Lee',
      company: 'Summit Hydration',
      dealValue: 24000,
      source: 'Referral',
      stage: 'Initial Contact',
      owner: 'Marco Liu',
      contactName: 'Noah Lee',
      contactEmail: 'noah@summithydration.com',
      contactPhone: '+1 212-555-0198',
      notes: 'Founder requested a short intro call this week.',
      nextActionDate: dateOffset(1),
      interactions: []
    },
    {
      id: 'lead-3',
      name: 'Avery Brooks',
      company: 'Elm Street Home',
      dealValue: 12500,
      source: 'Cold Email',
      stage: 'Meeting Booked',
      owner: 'Priya Shah',
      contactName: 'Avery Brooks',
      contactEmail: 'avery@elmstreethome.com',
      contactPhone: '+1 617-555-0105',
      notes: 'Discovery call scheduled for Friday.',
      nextActionDate: dateOffset(2),
      interactions: []
    },
    {
      id: 'lead-4',
      name: 'Liam Carter',
      company: 'Core Activewear',
      dealValue: 30000,
      source: 'LinkedIn',
      stage: 'Proposal Sent',
      owner: 'Alex Morgan',
      contactName: 'Liam Carter',
      contactEmail: 'liam@coreactivewear.com',
      contactPhone: '+1 310-555-0127',
      notes: 'Proposal sent; waiting for procurement feedback.',
      nextActionDate: dateOffset(-1),
      interactions: [
        {
          id: 'int-2',
          note: 'Proposal v2 sent with creative testing roadmap.',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString()
        }
      ]
    },
    {
      id: 'lead-5',
      name: 'Olivia Nguyen',
      company: 'River & Oak',
      dealValue: 15000,
      source: 'Inbound Form',
      stage: 'Closed Won',
      owner: 'Jordan Reyes',
      contactName: 'Olivia Nguyen',
      contactEmail: 'olivia@riverandoak.com',
      contactPhone: '+1 646-555-0188',
      notes: 'Contract signed. Handoff to onboarding complete.',
      nextActionDate: dateOffset(4),
      interactions: []
    },
    {
      id: 'lead-6',
      name: 'Ethan Scott',
      company: 'Peak Trail Goods',
      dealValue: 9500,
      source: 'Meta Lead Ad',
      stage: 'Closed Lost',
      owner: 'Marco Liu',
      contactName: 'Ethan Scott',
      contactEmail: 'ethan@peaktrailgoods.com',
      contactPhone: '+1 702-555-0177',
      notes: 'Paused due to budget constraints.',
      nextActionDate: dateOffset(7),
      interactions: []
    }
  ];
}

function createInitialOutreachEntries(): OutreachEntry[] {
  const now = Date.now();
  return [
    {
      id: 'out-1',
      member: 'Jordan Reyes',
      activity: 'Sent DMs to warm leads',
      count: 10,
      meetingsBooked: 1,
      dealsClosed: 0,
      loggedAt: new Date(now - 1000 * 60 * 60 * 2).toISOString()
    },
    {
      id: 'out-2',
      member: 'Priya Shah',
      activity: 'Emailed prospects with case studies',
      count: 8,
      meetingsBooked: 2,
      dealsClosed: 0,
      loggedAt: new Date(now - 1000 * 60 * 60 * 4).toISOString()
    },
    {
      id: 'out-3',
      member: 'Marco Liu',
      activity: 'Completed discovery calls',
      count: 2,
      meetingsBooked: 2,
      dealsClosed: 0,
      loggedAt: new Date(now - 1000 * 60 * 60 * 27).toISOString()
    },
    {
      id: 'out-4',
      member: 'Alex Morgan',
      activity: 'Followed up on sent proposals',
      count: 5,
      meetingsBooked: 0,
      dealsClosed: 1,
      loggedAt: new Date(now - 1000 * 60 * 60 * 8).toISOString()
    }
  ];
}

export function SalesTrackerTab() {
  const [leads, setLeads] = useState<Lead[]>(createInitialLeads);
  const [outreachEntries, setOutreachEntries] = useState<OutreachEntry[]>(createInitialOutreachEntries);
  const [draggingLeadId, setDraggingLeadId] = useState<string | null>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [newInteraction, setNewInteraction] = useState('');
  const [outreachForm, setOutreachForm] = useState<OutreachFormState>({
    member: TEAM_MEMBERS[0],
    activity: '',
    count: '1',
    meetingsBooked: '0',
    dealsClosed: '0'
  });

  const today = useMemo(() => startOfDay(new Date()), []);

  const selectedLead = leads.find((lead) => lead.id === selectedLeadId) ?? null;

  const leadsByStage = useMemo(() => {
    return PIPELINE_STAGES.reduce<Record<PipelineStage, Lead[]>>((acc, stage) => {
      acc[stage] = leads.filter((lead) => lead.stage === stage);
      return acc;
    }, {
      Prospecting: [],
      'Initial Contact': [],
      'Meeting Booked': [],
      'Proposal Sent': [],
      'Closed Won': [],
      'Closed Lost': []
    });
  }, [leads]);

  const followUpList = useMemo(() => {
    return leads
      .filter((lead) => {
        const status = getFollowUpStatus(lead.nextActionDate, today);
        return status === 'overdue' || status === 'needs-follow-up';
      })
      .sort((a, b) => a.nextActionDate.localeCompare(b.nextActionDate));
  }, [leads, today]);

  const outreachToday = useMemo(() => {
    return outreachEntries
      .filter((entry) => startOfDay(new Date(entry.loggedAt)).getTime() === today.getTime())
      .reduce((sum, entry) => sum + entry.count, 0);
  }, [outreachEntries, today]);

  const teamOutreachToday = useMemo(() => {
    return TEAM_MEMBERS.map((member) => ({
      member,
      total: outreachEntries
        .filter(
          (entry) =>
            entry.member === member &&
            startOfDay(new Date(entry.loggedAt)).getTime() === today.getTime()
        )
        .reduce((sum, entry) => sum + entry.count, 0)
    }));
  }, [outreachEntries, today]);

  const repPerformance = useMemo(() => {
    return TEAM_MEMBERS.map((member) => {
      const repEntries = outreachEntries.filter((entry) => entry.member === member);
      const outreach = repEntries.reduce((sum, entry) => sum + entry.count, 0);
      const meetings = repEntries.reduce((sum, entry) => sum + entry.meetingsBooked, 0);
      const deals = repEntries.reduce((sum, entry) => sum + entry.dealsClosed, 0);
      const ownedLeads = leads.filter((lead) => lead.owner === member).length;
      return {
        member,
        outreach,
        meetings,
        deals,
        ownedLeads
      };
    });
  }, [leads, outreachEntries]);

  const outreachLedger = useMemo(() => {
    return [...outreachEntries].sort((a, b) => b.loggedAt.localeCompare(a.loggedAt));
  }, [outreachEntries]);

  const outreachVsResults = useMemo(() => {
    const grouped = new Map<
      string,
      { dayKey: string; label: string; outreach: number; meetings: number; deals: number }
    >();

    outreachEntries.forEach((entry) => {
      const dayKey = entry.loggedAt.slice(0, 10);
      const existing = grouped.get(dayKey);
      if (existing) {
        existing.outreach += entry.count;
        existing.meetings += entry.meetingsBooked;
        existing.deals += entry.dealsClosed;
        return;
      }

      grouped.set(dayKey, {
        dayKey,
        label: new Date(entry.loggedAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        }),
        outreach: entry.count,
        meetings: entry.meetingsBooked,
        deals: entry.dealsClosed
      });
    });

    return Array.from(grouped.values())
      .sort((a, b) => a.dayKey.localeCompare(b.dayKey))
      .slice(-7);
  }, [outreachEntries]);

  const closedWon = leads.filter((lead) => lead.stage === 'Closed Won').length;
  const closedLost = leads.filter((lead) => lead.stage === 'Closed Lost').length;
  const winRate = leads.length ? (closedWon / leads.length) * 100 : 0;
  const monthlyPipelineValue = leads
    .filter((lead) => lead.stage !== 'Closed Won' && lead.stage !== 'Closed Lost')
    .reduce((sum, lead) => sum + lead.dealValue, 0);

  const notifications = useMemo<NotificationItem[]>(() => {
    const outreachAlerts = teamOutreachToday
      .filter((memberProgress) => memberProgress.total < INDIVIDUAL_DAILY_TARGET)
      .map((memberProgress) => ({
        id: `outreach-${memberProgress.member}`,
        type: 'warning' as const,
        title: `${memberProgress.member} is below daily outreach target`,
        subtitle: `${memberProgress.total}/${INDIVIDUAL_DAILY_TARGET} outreach logged today`
      }));

    const followUpAlerts = followUpList.map((lead) => {
      const status = getFollowUpStatus(lead.nextActionDate, today);
      return {
        id: `followup-${lead.id}`,
        type: status === 'overdue' ? ('critical' as const) : ('info' as const),
        title:
          status === 'overdue'
            ? `${lead.company} follow-up is overdue`
            : `${lead.company} follow-up scheduled`,
        subtitle: `${lead.owner} · Next action ${new Date(
          `${lead.nextActionDate}T00:00:00`
        ).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        })}`
      };
    });

    return [...outreachAlerts, ...followUpAlerts].slice(0, 8);
  }, [followUpList, teamOutreachToday, today]);

  const targetProgress = Math.min((outreachToday / AGENCY_DAILY_TARGET) * 100, 100);

  const moveLeadToStage = (leadId: string, nextStage: PipelineStage) => {
    setLeads((previous) =>
      previous.map((lead) => (lead.id === leadId ? { ...lead, stage: nextStage } : lead))
    );
  };

  const updateLead = (leadId: string, updates: Partial<Lead>) => {
    setLeads((previous) => previous.map((lead) => (lead.id === leadId ? { ...lead, ...updates } : lead)));
  };

  const handleOutreachSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const count = Number(outreachForm.count);
    const meetingsBooked = Number(outreachForm.meetingsBooked);
    const dealsClosed = Number(outreachForm.dealsClosed);

    setOutreachEntries((previous) => [
      {
        id: `out-${Date.now()}`,
        member: outreachForm.member,
        activity: outreachForm.activity.trim(),
        count: Number.isNaN(count) ? 0 : count,
        meetingsBooked: Number.isNaN(meetingsBooked) ? 0 : meetingsBooked,
        dealsClosed: Number.isNaN(dealsClosed) ? 0 : dealsClosed,
        loggedAt: new Date().toISOString()
      },
      ...previous
    ]);

    setOutreachForm((current) => ({
      ...current,
      activity: '',
      count: '1',
      meetingsBooked: '0',
      dealsClosed: '0'
    }));
  };

  const handleAddInteraction = () => {
    if (!selectedLead || !newInteraction.trim()) return;

    const nextInteractions = [
      {
        id: `int-${Date.now()}`,
        note: newInteraction.trim(),
        createdAt: new Date().toISOString()
      },
      ...selectedLead.interactions
    ];

    updateLead(selectedLead.id, { interactions: nextInteractions });
    setNewInteraction('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Sales Tracker
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage pipeline movement, outreach execution, follow-up accountability, and sales
          performance from one view.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Open Pipeline</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">{formatCurrency(monthlyPipelineValue)}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Win Rate</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">{winRate.toFixed(1)}%</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Closed Won</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-700">{closedWon}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Closed Lost</p>
          <p className="mt-2 text-2xl font-semibold text-rose-700">{closedLost}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Kanban Lead Pipeline</h2>
            <p className="text-xs text-gray-500">
              Drag and drop leads across stages as deals progress.
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  if (!draggingLeadId) return;
                  moveLeadToStage(draggingLeadId, stage);
                  setDraggingLeadId(null);
                }}
                className="min-h-[360px] min-w-[260px] flex-1 rounded-xl bg-slate-50 p-3"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-800">{stage}</h3>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-gray-200">
                    {leadsByStage[stage].length}
                  </span>
                </div>

                <div className="space-y-3">
                  {leadsByStage[stage].map((lead) => {
                    const followUpStatus = getFollowUpStatus(lead.nextActionDate, today);
                    return (
                      <div
                        key={lead.id}
                        draggable
                        onDragStart={() => setDraggingLeadId(lead.id)}
                        onDragEnd={() => setDraggingLeadId(null)}
                        onClick={() => setSelectedLeadId(lead.id)}
                        className="cursor-pointer rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{lead.name}</p>
                            <p className="text-xs text-gray-500">{lead.company}</p>
                          </div>
                          {followUpStatus === 'overdue' && (
                            <span className="inline-flex items-center rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-medium text-rose-700">
                              Overdue
                            </span>
                          )}
                          {followUpStatus === 'needs-follow-up' && (
                            <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                              Needs Follow-Up
                            </span>
                          )}
                        </div>

                        <div className="mt-3 space-y-1.5 text-xs text-gray-600">
                          <p>
                            <span className="font-medium text-gray-700">Deal:</span>{' '}
                            {formatCurrency(lead.dealValue)}
                          </p>
                          <p>
                            <span className="font-medium text-gray-700">Source:</span> {lead.source}
                          </p>
                          <p>
                            <span className="font-medium text-gray-700">Owner:</span> {lead.owner}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-indigo-600" />
              <h2 className="text-base font-semibold text-gray-900">Follow-Up To-Do</h2>
            </div>
            <div className="space-y-2">
              {followUpList.length === 0 && (
                <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                  No follow-ups due today.
                </p>
              )}
              {followUpList.map((lead) => {
                const status = getFollowUpStatus(lead.nextActionDate, today);
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => setSelectedLeadId(lead.id)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-left transition hover:border-indigo-300 hover:bg-indigo-50/50"
                  >
                    <p className="text-sm font-medium text-gray-900">{lead.company}</p>
                    <p className="text-xs text-gray-500">
                      {lead.owner} · {new Date(`${lead.nextActionDate}T00:00:00`).toLocaleDateString()}
                    </p>
                    <p
                      className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        status === 'overdue'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {status === 'overdue' ? 'Overdue' : 'Needs Follow-Up'}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <BellRing className="h-4 w-4 text-indigo-600" />
              <h2 className="text-base font-semibold text-gray-900">Built-In Notifications</h2>
            </div>
            <div className="space-y-2">
              {notifications.length === 0 && (
                <div className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                  All clear. No sales alerts right now.
                </div>
              )}
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`rounded-lg border p-3 text-sm ${
                    notification.type === 'critical'
                      ? 'border-rose-200 bg-rose-50'
                      : notification.type === 'warning'
                        ? 'border-amber-200 bg-amber-50'
                        : 'border-indigo-200 bg-indigo-50'
                  }`}
                >
                  <p className="font-medium text-gray-900">{notification.title}</p>
                  <p className="mt-0.5 text-xs text-gray-600">{notification.subtitle}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Daily Outreach Log</h2>
        <div className="mt-4 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <form
            onSubmit={handleOutreachSubmit}
            className="space-y-3 rounded-xl border border-gray-200 bg-slate-50 p-4 xl:col-span-1"
          >
            <h3 className="text-sm font-semibold text-gray-800">Activity Entry Form</h3>
            <div>
              <label htmlFor="outreach-member" className="text-xs font-medium text-gray-600">
                Team member
              </label>
              <select
                id="outreach-member"
                value={outreachForm.member}
                onChange={(event) =>
                  setOutreachForm((current) => ({ ...current, member: event.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                {TEAM_MEMBERS.map((member) => (
                  <option key={member} value={member}>
                    {member}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="outreach-activity" className="text-xs font-medium text-gray-600">
                Activity
              </label>
              <input
                id="outreach-activity"
                value={outreachForm.activity}
                onChange={(event) =>
                  setOutreachForm((current) => ({ ...current, activity: event.target.value }))
                }
                required
                placeholder="Sent 10 DMs"
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label htmlFor="outreach-count" className="text-xs font-medium text-gray-600">
                  Outreach
                </label>
                <input
                  id="outreach-count"
                  type="number"
                  min={1}
                  value={outreachForm.count}
                  onChange={(event) =>
                    setOutreachForm((current) => ({ ...current, count: event.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="outreach-meetings" className="text-xs font-medium text-gray-600">
                  Meetings
                </label>
                <input
                  id="outreach-meetings"
                  type="number"
                  min={0}
                  value={outreachForm.meetingsBooked}
                  onChange={(event) =>
                    setOutreachForm((current) => ({
                      ...current,
                      meetingsBooked: event.target.value
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="outreach-deals" className="text-xs font-medium text-gray-600">
                  Deals
                </label>
                <input
                  id="outreach-deals"
                  type="number"
                  min={0}
                  value={outreachForm.dealsClosed}
                  onChange={(event) =>
                    setOutreachForm((current) => ({ ...current, dealsClosed: event.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              <Plus className="h-4 w-4" />
              Log Activity
            </button>

            <div className="rounded-lg border border-gray-200 bg-white p-3">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>Daily Target Progress</span>
                <span className="font-medium text-gray-800">
                  {outreachToday}/{AGENCY_DAILY_TARGET}
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-gray-200">
                <div
                  className="h-2 rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${targetProgress}%` }}
                />
              </div>
            </div>
          </form>

          <div className="xl:col-span-2">
            <h3 className="mb-3 text-sm font-semibold text-gray-800">Team Visibility Ledger</h3>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">Team member</th>
                    <th className="px-3 py-2 text-left font-medium">Activity</th>
                    <th className="px-3 py-2 text-left font-medium">Outreach</th>
                    <th className="px-3 py-2 text-left font-medium">Meetings</th>
                    <th className="px-3 py-2 text-left font-medium">Deals</th>
                    <th className="px-3 py-2 text-left font-medium">Logged at</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {outreachLedger.map((entry) => (
                    <tr key={entry.id}>
                      <td className="px-3 py-2 text-gray-900">{entry.member}</td>
                      <td className="px-3 py-2 text-gray-700">{entry.activity}</td>
                      <td className="px-3 py-2 text-gray-700">{entry.count}</td>
                      <td className="px-3 py-2 text-gray-700">{entry.meetingsBooked}</td>
                      <td className="px-3 py-2 text-gray-700">{entry.dealsClosed}</td>
                      <td className="px-3 py-2 text-gray-500">
                        {new Date(entry.loggedAt).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Sales Rep Performance</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-3 py-2 text-left font-medium">Rep</th>
                <th className="px-3 py-2 text-left font-medium">Outreach Logged</th>
                <th className="px-3 py-2 text-left font-medium">Meetings Booked</th>
                <th className="px-3 py-2 text-left font-medium">Deals Closed</th>
                <th className="px-3 py-2 text-left font-medium">Owned Leads</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {repPerformance.map((rep) => (
                <tr key={rep.member}>
                  <td className="px-3 py-2 text-gray-900">{rep.member}</td>
                  <td className="px-3 py-2 text-gray-700">{rep.outreach}</td>
                  <td className="px-3 py-2 text-gray-700">{rep.meetings}</td>
                  <td className="px-3 py-2 text-gray-700">{rep.deals}</td>
                  <td className="px-3 py-2 text-gray-700">{rep.ownedLeads}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Sales Analytics &amp; Performance</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Conversion Metrics
            </div>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{winRate.toFixed(1)}%</p>
            <p className="mt-1 text-xs text-gray-500">
              {closedWon} won out of {leads.length} total prospects.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <CircleDollarSign className="h-4 w-4 text-indigo-600" />
              Monthly Revenue Pipeline
            </div>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              {formatCurrency(monthlyPipelineValue)}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Sum of estimated deal values in active pipeline stages.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Follow-Up Risk
            </div>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{followUpList.length}</p>
            <p className="mt-1 text-xs text-gray-500">
              Leads currently flagged as Needs Follow-Up or Overdue.
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-3 py-2 text-left font-medium">Date</th>
                <th className="px-3 py-2 text-left font-medium">Outreach Volume</th>
                <th className="px-3 py-2 text-left font-medium">Meetings Booked</th>
                <th className="px-3 py-2 text-left font-medium">Deals Closed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {outreachVsResults.map((row) => (
                <tr key={row.dayKey}>
                  <td className="px-3 py-2 text-gray-900">{row.label}</td>
                  <td className="px-3 py-2 text-gray-700">{row.outreach}</td>
                  <td className="px-3 py-2 text-gray-700">{row.meetings}</td>
                  <td className="px-3 py-2 text-gray-700">{row.deals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selectedLead && (
        <div className="fixed inset-0 z-40 bg-gray-900/35">
          <aside className="absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto border-l border-gray-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{selectedLead.company}</h3>
                <p className="text-sm text-gray-500">{selectedLead.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLeadId(null)}
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close lead profile"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-owner" className="text-xs font-medium text-gray-600">
                    Assigned owner
                  </label>
                  <select
                    id="lead-owner"
                    value={selectedLead.owner}
                    onChange={(event) => updateLead(selectedLead.id, { owner: event.target.value })}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  >
                    {TEAM_MEMBERS.map((member) => (
                      <option key={member} value={member}>
                        {member}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-stage" className="text-xs font-medium text-gray-600">
                    Pipeline stage
                  </label>
                  <select
                    id="lead-stage"
                    value={selectedLead.stage}
                    onChange={(event) =>
                      updateLead(selectedLead.id, { stage: event.target.value as PipelineStage })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  >
                    {PIPELINE_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-contact-name" className="text-xs font-medium text-gray-600">
                    Contact name
                  </label>
                  <input
                    id="lead-contact-name"
                    value={selectedLead.contactName}
                    onChange={(event) =>
                      updateLead(selectedLead.id, { contactName: event.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="lead-contact-email" className="text-xs font-medium text-gray-600">
                    Contact email
                  </label>
                  <input
                    id="lead-contact-email"
                    value={selectedLead.contactEmail}
                    onChange={(event) =>
                      updateLead(selectedLead.id, { contactEmail: event.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-contact-phone" className="text-xs font-medium text-gray-600">
                    Contact phone
                  </label>
                  <input
                    id="lead-contact-phone"
                    value={selectedLead.contactPhone}
                    onChange={(event) =>
                      updateLead(selectedLead.id, { contactPhone: event.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="lead-next-action" className="text-xs font-medium text-gray-600">
                    Next action date
                  </label>
                  <input
                    id="lead-next-action"
                    type="date"
                    value={selectedLead.nextActionDate}
                    onChange={(event) =>
                      updateLead(selectedLead.id, { nextActionDate: event.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-notes" className="text-xs font-medium text-gray-600">
                  Notes
                </label>
                <textarea
                  id="lead-notes"
                  rows={4}
                  value={selectedLead.notes}
                  onChange={(event) => updateLead(selectedLead.id, { notes: event.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="rounded-xl border border-gray-200 bg-slate-50 p-4">
                <h4 className="text-sm font-semibold text-gray-900">Recent Interactions</h4>
                <div className="mt-3 flex gap-2">
                  <input
                    value={newInteraction}
                    onChange={(event) => setNewInteraction(event.target.value)}
                    placeholder="Log a follow-up update or call outcome"
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleAddInteraction}
                    className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
                  >
                    Add
                  </button>
                </div>

                <div className="mt-3 space-y-2">
                  {selectedLead.interactions.length === 0 && (
                    <p className="rounded-lg bg-white px-3 py-2 text-sm text-gray-500">
                      No interactions logged yet.
                    </p>
                  )}
                  {selectedLead.interactions.map((interaction) => (
                    <div key={interaction.id} className="rounded-lg bg-white px-3 py-2">
                      <p className="text-sm text-gray-800">{interaction.note}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {new Date(interaction.createdAt).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
