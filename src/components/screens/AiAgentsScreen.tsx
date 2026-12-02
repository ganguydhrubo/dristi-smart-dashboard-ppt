import { useState, type FormEvent } from 'react';
import { Check, Clock3, Loader2, Play, Plus, Send } from 'lucide-react';
import type { AgentStatus, AgentTask } from '../../types/dristi';

interface AiAgentsScreenProps {
  agents: AgentTask[];
  selectedAgentId: string;
  onSelectAgent: (agentId: string) => void;
  onRunAgent: (agentId: string) => void;
  onDispatchCustomAgent: (name: string, prompt: string) => void;
}

const STATUS_LABEL: Record<AgentStatus, string> = {
  idle: 'Idle',
  queued: 'Queued',
  running: 'Running',
  completed: 'Completed',
};

export function AiAgentsScreen({
  agents,
  selectedAgentId,
  onSelectAgent,
  onRunAgent,
  onDispatchCustomAgent,
}: AiAgentsScreenProps) {
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [formError, setFormError] = useState('');

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) ?? agents[0];

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customPrompt.trim()) {
      setFormError('Provide both an agent title and objective.');
      return;
    }
    setFormError('');
    onDispatchCustomAgent(customName, customPrompt);
    setCustomName('');
    setCustomPrompt('');
    setShowCustomForm(false);
  };

  const renderStatusGlyph = (status: AgentStatus) => {
    if (status === 'queued') {
      return <Clock3 className="w-3 h-3 shrink-0" aria-hidden="true" />;
    }
    if (status === 'running') {
      return <Loader2 className="w-3 h-3 shrink-0 animate-spin" aria-hidden="true" />;
    }
    if (status === 'completed') {
      return <Check className="w-3 h-3 shrink-0 stroke-[2.5]" aria-hidden="true" />;
    }
    return null;
  };

  const getStepState = (agent: AgentTask, stepIndex: number): 'done' | 'active' | 'pending' => {
    if (agent.status === 'completed') return 'done';
    if (agent.status === 'idle') return 'pending';
    if (agent.status === 'queued') return 'pending';
    const thresholds = [25, 55, 82];
    if (agent.progress >= (thresholds[stepIndex + 1] ?? 100)) return 'done';
    if (agent.progress >= thresholds[stepIndex]) return 'active';
    return 'pending';
  };

  return (
    <div data-testid="screen-agents" className="flex-1 grid grid-cols-[1.18fr_1fr] overflow-hidden">
      {/* Left: Agent Roster & Custom Dispatch */}
      <div className="flex flex-col p-3.5 border-r-[1.5px] border-[#141412] overflow-hidden">
        <div className="flex items-center justify-between pb-2 border-b border-[#141412]/25">
          <div>
            <h1 className="font-display text-[14px] font-bold text-[#111110] leading-tight">
              AI Agents
            </h1>
            <p className="font-mono text-[10px] text-[#52524C]">
              Queued → Running → Completed autonomous briefs
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowCustomForm((prev) => !prev);
              setFormError('');
            }}
            className="inline-flex items-center gap-1 px-2 py-1 text-[10.5px] font-semibold border border-[#141412] text-[#141412] rounded-[3px] hover:bg-[#DCDCD3] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3 h-3" aria-hidden="true" />
            <span>{showCustomForm ? 'Close' : 'New Task'}</span>
          </button>
        </div>

        {/* Optional Custom Agent Dispatch Form */}
        {showCustomForm && (
          <form
            onSubmit={handleCustomSubmit}
            className="mt-2 p-2 border border-[#141412] rounded-[4px] bg-[#F3F3ED] space-y-1.5"
            noValidate
          >
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Agent task title (e.g. Q4 Churn Audit)"
              aria-label="Custom agent task title"
              className="w-full h-[26px] px-2 text-[11px] bg-[#FAF9F4] border border-[#141412]/50 rounded-[2px] text-[#111110] placeholder:text-[#6C6C65]"
            />
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Objective prompt..."
                aria-label="Custom agent objective"
                className="flex-1 min-w-0 h-[26px] px-2 text-[11px] bg-[#FAF9F4] border border-[#141412]/50 rounded-[2px] text-[#111110] placeholder:text-[#6C6C65]"
              />
              <button
                type="submit"
                className="h-[26px] px-2.5 inline-flex items-center gap-1 text-[10.5px] font-semibold bg-[#141412] text-[#F2F2EC] rounded-[2px] hover:bg-[#2B2B27] cursor-pointer whitespace-nowrap"
              >
                <Send className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Dispatch</span>
              </button>
            </div>
            {formError && (
              <p role="alert" className="text-[9.5px] font-mono text-[#141412]">
                {formError}
              </p>
            )}
          </form>
        )}

        {/* Agent List */}
        <ul className="mt-2 flex-1 overflow-y-auto eink-scroll divide-y divide-[#141412]/18 pr-1">
          {agents.map((agent) => {
            const isSelected = agent.id === selectedAgent?.id;
            const isBusy = agent.status === 'queued' || agent.status === 'running';
            return (
              <li
                key={agent.id}
                className={`py-2 px-2 rounded-[3px] transition-colors ${
                  isSelected ? 'bg-[#DEDED5]' : 'hover:bg-[#E4E4DC]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectAgent(agent.id)}
                    className="min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141412]"
                  >
                    <p className="text-[11.5px] font-semibold text-[#111110] truncate">
                      {agent.name}
                    </p>
                    <p className="font-mono text-[9.5px] text-[#55554F] flex items-center gap-1.5">
                      <span>{agent.role}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        data-testid={`agent-status-${agent.id}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#141412]"
                      >
                        {renderStatusGlyph(agent.status)}
                        <span>{STATUS_LABEL[agent.status]}</span>
                      </span>
                    </p>
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => {
                      onSelectAgent(agent.id);
                      onRunAgent(agent.id);
                    }}
                    aria-label={`Run ${agent.name}`}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold rounded-[3px] whitespace-nowrap shrink-0 cursor-pointer ${
                      isBusy
                        ? 'bg-[#141412]/20 text-[#3F3F3A] cursor-not-allowed'
                        : 'bg-[#141412] text-[#F2F2EC] hover:bg-[#2C2C28]'
                    }`}
                  >
                    <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                    <span>{isBusy ? STATUS_LABEL[agent.status] : 'Run'}</span>
                  </button>
                </div>

                {isBusy && (
                  <div className="mt-1.5">
                    <div className="h-1.5 w-full border border-[#141412] rounded-[1px] overflow-hidden bg-[#EFEFE9]">
                      <div
                        style={{ width: `${agent.progress}%` }}
                        className="h-full bg-[#141412] transition-all duration-300"
                      />
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right: Selected Agent Execution Inspector */}
      {selectedAgent && (
        <div className="flex flex-col p-3.5 justify-between bg-[#E7E7E0] overflow-hidden">
          <div>
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#141412]/25">
              <div className="min-w-0">
                <h2 className="font-display text-[13px] font-bold text-[#111110] truncate">
                  {selectedAgent.name}
                </h2>
                <p className="font-mono text-[9.5px] text-[#55554F]">
                  {selectedAgent.role} · Last run {selectedAgent.lastRunLabel}
                </p>
              </div>
              <span
                data-testid="selected-agent-status"
                className="inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-semibold border border-[#141412] rounded-[3px] bg-[#EFEFE9] text-[#111110] shrink-0"
              >
                {renderStatusGlyph(selectedAgent.status)}
                <span>{STATUS_LABEL[selectedAgent.status]}</span>
              </span>
            </div>

            <p className="mt-2 text-[10.5px] text-[#353531] leading-snug">
              {selectedAgent.prompt}
            </p>

            {/* Lifecycle Stage Tracker: Queued -> Running -> Completed */}
            <div className="mt-2.5 grid grid-cols-3 border border-[#141412] rounded-[3px] overflow-hidden font-mono text-[9.5px] text-center">
              {(['queued', 'running', 'completed'] as const).map((stage, idx) => {
                const active = selectedAgent.status === stage;
                const passed =
                  (stage === 'queued' &&
                    (selectedAgent.status === 'running' || selectedAgent.status === 'completed')) ||
                  (stage === 'running' && selectedAgent.status === 'completed');
                return (
                  <div
                    key={stage}
                    className={`py-1 ${idx > 0 ? 'border-l border-[#141412]' : ''} ${
                      active
                        ? 'bg-[#141412] text-[#F2F2EC] font-semibold'
                        : passed
                        ? 'bg-[#D6D6CE] text-[#141412]'
                        : 'bg-[#EFEFE9] text-[#66665F]'
                    }`}
                  >
                    {STATUS_LABEL[stage]}
                  </div>
                );
              })}
            </div>

            {/* Execution Pipeline Steps */}
            <ol className="mt-2.5 space-y-1.5">
              {selectedAgent.steps.map((step, i) => {
                const st = getStepState(selectedAgent, i);
                return (
                  <li key={step} className="flex items-center gap-2 text-[10.5px]">
                    <span
                      className={`w-4 h-4 rounded-[2px] border border-[#141412] flex items-center justify-center font-mono text-[9px] shrink-0 ${
                        st === 'done'
                          ? 'bg-[#141412] text-[#F2F2EC]'
                          : st === 'active'
                          ? 'eink-dither text-[#111110] font-bold'
                          : 'text-[#6A6A63]'
                      }`}
                    >
                      {st === 'done' ? <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" /> : i + 1}
                    </span>
                    <span
                      className={`truncate ${
                        st === 'pending' ? 'text-[#66665F]' : 'text-[#141412] font-medium'
                      }`}
                    >
                      {step}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Output Briefing Panel */}
          <div className="mt-2.5 p-2.5 border border-[#141412] rounded-[4px] bg-[#F2F2EC]">
            <div className="flex items-center justify-between font-mono text-[9.5px] text-[#55554F] mb-1">
              <span>Output Briefing</span>
              <span className="tabular-nums">{selectedAgent.progress}%</span>
            </div>
            <p
              data-testid="selected-agent-output"
              className="text-[10.5px] leading-[1.38] text-[#181816]"
            >
              {selectedAgent.status === 'queued'
                ? 'Task accepted into local Dristi scheduler. Preparing context window...'
                : selectedAgent.status === 'running'
                ? `${selectedAgent.currentStep}...`
                : selectedAgent.status === 'idle'
                ? 'Click Run to execute this agent and generate an updated E-Ink briefing.'
                : selectedAgent.outputSummary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
