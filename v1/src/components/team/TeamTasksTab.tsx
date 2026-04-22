import React, { useMemo, useState } from 'react';
import { ClipboardList, FileText, Plus, Send } from 'lucide-react';

type TaskPriority = 'High' | 'Medium' | 'Low';
type TaskStatus = 'To Do' | 'In Progress' | 'Done';

interface StandupEntry {
  id: string;
  member: string;
  yesterday: string;
  today: string;
  blockers: string;
  postedAt: string;
}

interface TeamTask {
  id: string;
  title: string;
  clientBoard: string;
  assignee: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
}

interface TaskFormState {
  title: string;
  clientBoard: string;
  assignee: string;
  dueDate: string;
  priority: TaskPriority;
}

interface WeeklyReport {
  generatedAt: string;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  blockedStandups: number;
  completionRate: number;
}

function createStandups(): StandupEntry[] {
  return [
    {
      id: 'standup-1',
      member: 'Jordan Reyes',
      yesterday: 'Sent follow-ups to 12 pipeline leads.',
      today: 'Book 2 additional discovery calls.',
      blockers: 'Waiting on one case study update.',
      postedAt: '8:42 AM'
    },
    {
      id: 'standup-2',
      member: 'Priya Shah',
      yesterday: 'Delivered launch deck for Pulse Fitness.',
      today: 'Finalize Q2 content plan with client.',
      blockers: 'No blockers.',
      postedAt: '8:47 AM'
    },
    {
      id: 'standup-3',
      member: 'Marco Liu',
      yesterday: 'Reviewed ad account pacing and spend anomalies.',
      today: 'Prepare Northwind strategy update.',
      blockers: 'Need final CAC numbers from analytics.',
      postedAt: '8:53 AM'
    }
  ];
}

function createTasks(): TeamTask[] {
  return [
    {
      id: 'task-1',
      title: 'Refresh Q2 ad creative concepts',
      clientBoard: 'Nova Athletics',
      assignee: 'Priya Shah',
      dueDate: '2026-04-24',
      priority: 'High',
      status: 'In Progress'
    },
    {
      id: 'task-2',
      title: 'Send renewal proposal draft',
      clientBoard: 'Halcyon Travel',
      assignee: 'Alex Morgan',
      dueDate: '2026-04-25',
      priority: 'High',
      status: 'To Do'
    },
    {
      id: 'task-3',
      title: 'Audit lead handoff notes',
      clientBoard: 'Internal Sales',
      assignee: 'Jordan Reyes',
      dueDate: '2026-04-23',
      priority: 'Medium',
      status: 'Done'
    }
  ];
}

const priorityStyles: Record<TaskPriority, string> = {
  High: 'bg-rose-100 text-rose-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-emerald-100 text-emerald-700'
};

export function TeamTasksTab() {
  const [standups] = useState<StandupEntry[]>(createStandups);
  const [tasks, setTasks] = useState<TeamTask[]>(createTasks);
  const [taskForm, setTaskForm] = useState<TaskFormState>({
    title: '',
    clientBoard: '',
    assignee: 'Alex Morgan',
    dueDate: new Date().toISOString().slice(0, 10),
    priority: 'Medium'
  });
  const [weeklyReport, setWeeklyReport] = useState<WeeklyReport | null>(null);

  const handleAssignTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!taskForm.title.trim() || !taskForm.clientBoard.trim()) return;

    setTasks((previous) => [
      {
        id: `task-${Date.now()}`,
        title: taskForm.title.trim(),
        clientBoard: taskForm.clientBoard.trim(),
        assignee: taskForm.assignee,
        dueDate: taskForm.dueDate,
        priority: taskForm.priority,
        status: 'To Do'
      },
      ...previous
    ]);

    setTaskForm((previous) => ({
      ...previous,
      title: '',
      clientBoard: '',
      dueDate: new Date().toISOString().slice(0, 10),
      priority: 'Medium'
    }));
  };

  const taskMetrics = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'Done').length;
    const inProgress = tasks.filter((task) => task.status === 'In Progress').length;
    const completionRate = tasks.length ? (completed / tasks.length) * 100 : 0;
    return {
      total: tasks.length,
      completed,
      inProgress,
      completionRate
    };
  }, [tasks]);

  const generateWeeklyReport = () => {
    const blockedStandups = standups.filter(
      (entry) => entry.blockers.trim().toLowerCase() !== 'no blockers.'
    ).length;

    setWeeklyReport({
      generatedAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      }),
      totalTasks: taskMetrics.total,
      completedTasks: taskMetrics.completed,
      inProgressTasks: taskMetrics.inProgress,
      blockedStandups,
      completionRate: taskMetrics.completionRate
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Team &amp; Tasks
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Agency-wide standup visibility, cross-client task assignment, and weekly reporting for
          leadership.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <MetricCard title="Total Tasks" value={String(taskMetrics.total)} />
        <MetricCard title="Completed Tasks" value={String(taskMetrics.completed)} />
        <MetricCard title="In Progress" value={String(taskMetrics.inProgress)} />
        <MetricCard title="Completion Rate" value={`${taskMetrics.completionRate.toFixed(1)}%`} />
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-indigo-600" />
          <h2 className="text-lg font-semibold text-gray-900">Daily Standups</h2>
        </div>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-3 py-2 text-left font-medium">Team Member</th>
                <th className="px-3 py-2 text-left font-medium">Yesterday</th>
                <th className="px-3 py-2 text-left font-medium">Today</th>
                <th className="px-3 py-2 text-left font-medium">Blockers</th>
                <th className="px-3 py-2 text-left font-medium">Posted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {standups.map((entry) => (
                <tr key={entry.id}>
                  <td className="px-3 py-2 text-gray-900">{entry.member}</td>
                  <td className="px-3 py-2 text-gray-700">{entry.yesterday}</td>
                  <td className="px-3 py-2 text-gray-700">{entry.today}</td>
                  <td className="px-3 py-2 text-gray-700">{entry.blockers}</td>
                  <td className="px-3 py-2 text-gray-500">{entry.postedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xl:col-span-1">
          <div className="mb-3 flex items-center gap-2">
            <Send className="h-4 w-4 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Assign Task</h2>
          </div>
          <form onSubmit={handleAssignTask} className="space-y-3">
            <div>
              <label htmlFor="task-title" className="text-xs font-medium text-gray-600">
                Task
              </label>
              <input
                id="task-title"
                value={taskForm.title}
                onChange={(event) =>
                  setTaskForm((previous) => ({ ...previous, title: event.target.value }))
                }
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="task-client" className="text-xs font-medium text-gray-600">
                Client board
              </label>
              <input
                id="task-client"
                value={taskForm.clientBoard}
                onChange={(event) =>
                  setTaskForm((previous) => ({ ...previous, clientBoard: event.target.value }))
                }
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="task-assignee" className="text-xs font-medium text-gray-600">
                Assignee
              </label>
              <select
                id="task-assignee"
                value={taskForm.assignee}
                onChange={(event) =>
                  setTaskForm((previous) => ({ ...previous, assignee: event.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="Alex Morgan">Alex Morgan</option>
                <option value="Jordan Reyes">Jordan Reyes</option>
                <option value="Marco Liu">Marco Liu</option>
                <option value="Priya Shah">Priya Shah</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="task-due-date" className="text-xs font-medium text-gray-600">
                  Due Date
                </label>
                <input
                  id="task-due-date"
                  type="date"
                  value={taskForm.dueDate}
                  onChange={(event) =>
                    setTaskForm((previous) => ({ ...previous, dueDate: event.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="task-priority" className="text-xs font-medium text-gray-600">
                  Priority
                </label>
                <select
                  id="task-priority"
                  value={taskForm.priority}
                  onChange={(event) =>
                    setTaskForm((previous) => ({
                      ...previous,
                      priority: event.target.value as TaskPriority
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              <Plus className="h-4 w-4" />
              Assign Task
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm xl:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900">Cross-Client Task Board</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Task</th>
                  <th className="px-3 py-2 text-left font-medium">Client Board</th>
                  <th className="px-3 py-2 text-left font-medium">Assignee</th>
                  <th className="px-3 py-2 text-left font-medium">Due Date</th>
                  <th className="px-3 py-2 text-left font-medium">Priority</th>
                  <th className="px-3 py-2 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td className="px-3 py-2 text-gray-900">{task.title}</td>
                    <td className="px-3 py-2 text-gray-700">{task.clientBoard}</td>
                    <td className="px-3 py-2 text-gray-700">{task.assignee}</td>
                    <td className="px-3 py-2 text-gray-700">{task.dueDate}</td>
                    <td className="px-3 py-2">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${priorityStyles[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={task.status}
                        onChange={(event) =>
                          setTasks((previous) =>
                            previous.map((entry) =>
                              entry.id === task.id
                                ? { ...entry, status: event.target.value as TaskStatus }
                                : entry
                            )
                          )
                        }
                        className="rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs"
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Weekly Agency Report</h2>
          </div>
          <button
            onClick={generateWeeklyReport}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
          >
            Generate Report
          </button>
        </div>

        {weeklyReport && (
          <div className="mt-4 rounded-xl border border-gray-200 bg-slate-50 p-4">
            <p className="text-xs text-gray-500">Generated: {weeklyReport.generatedAt}</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <ReportStat label="Total Tasks" value={String(weeklyReport.totalTasks)} />
              <ReportStat label="Completed" value={String(weeklyReport.completedTasks)} />
              <ReportStat label="In Progress" value={String(weeklyReport.inProgressTasks)} />
              <ReportStat label="Standup Blockers" value={String(weeklyReport.blockedStandups)} />
              <ReportStat label="Completion Rate" value={`${weeklyReport.completionRate.toFixed(1)}%`} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{title}</p>
      <p className="mt-2 text-2xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}

function ReportStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-1 text-lg font-semibold text-gray-900">{value}</p>
    </div>
  );
}
